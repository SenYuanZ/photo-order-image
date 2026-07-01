/**
 * 主应用逻辑
 */

class App {
    constructor() {
        this.canvasRenderer = new CanvasRenderer('previewCanvas');
        this.currentLayout = 'A';
        this.currentColorScheme = 'A';
        this.photos = [];

        this.init();
    }

    init() {
        this.qrCodeImage = null;
        this.qrCodeImage2 = null;
        this.bindEvents();
        this.loadFromLocalStorage();
        this.renderPreview();

        // 自动保存
        setInterval(() => this.saveToLocalStorage(), 30000);
        window.addEventListener('beforeunload', () => this.saveToLocalStorage());
    }

    bindEvents() {
        // 布局切换
        document.querySelectorAll('.layout-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.layout-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.currentLayout = e.currentTarget.dataset.layout;
                this.updateLayoutInfo();
                this.updateCanvasContainer();
                this.renderPreview();
            });
        });

        // 初始化画布容器状态
        this.updateCanvasContainer();

        // 配色切换
        document.getElementById('colorScheme').addEventListener('change', (e) => {
            this.currentColorScheme = e.target.value;
            this.updateColorInfo();
            this.updateCSSVariables();
            this.renderPreview();
        });

        // 文件上传
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        uploadArea.addEventListener('click', () => fileInput.click());

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            this.handleFiles(e.dataTransfer.files);
        });

        fileInput.addEventListener('change', (e) => {
            this.handleFiles(e.target.files);
            fileInput.value = '';
        });

        // 二维码上传
        const qrUploadArea = document.getElementById('qrUploadArea');
        const qrCodeUpload = document.getElementById('qrCodeUpload');
        const qrPreview = document.getElementById('qrPreview');
        const qrImage = document.getElementById('qrImage');
        const removeQrBtn = document.getElementById('removeQrBtn');

        qrUploadArea.addEventListener('click', () => qrCodeUpload.click());

        qrCodeUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    this.qrCodeImage = event.target.result;
                    qrImage.src = this.qrCodeImage;
                    qrPreview.style.display = 'block';
                    qrUploadArea.style.display = 'none';
                    this.renderPreview();
                };
                reader.readAsDataURL(file);
            }
            qrCodeUpload.value = '';
        });

        removeQrBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.qrCodeImage = null;
            qrPreview.style.display = 'none';
            qrUploadArea.style.display = 'block';
            this.renderPreview();
        });

        // 二维码2上传
        const qrUploadArea2 = document.getElementById('qrUploadArea2');
        const qrCodeUpload2 = document.getElementById('qrCodeUpload2');
        const qrPreview2 = document.getElementById('qrPreview2');
        const qrImage2 = document.getElementById('qrImage2');
        const removeQrBtn2 = document.getElementById('removeQrBtn2');

        qrUploadArea2.addEventListener('click', () => qrCodeUpload2.click());

        qrCodeUpload2.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    this.qrCodeImage2 = event.target.result;
                    qrImage2.src = this.qrCodeImage2;
                    qrPreview2.style.display = 'block';
                    qrUploadArea2.style.display = 'none';
                    this.renderPreview();
                };
                reader.readAsDataURL(file);
            }
            qrCodeUpload2.value = '';
        });

        removeQrBtn2.addEventListener('click', (e) => {
            e.stopPropagation();
            this.qrCodeImage2 = null;
            qrPreview2.style.display = 'none';
            qrUploadArea2.style.display = 'block';
            this.renderPreview();
        });

        // 下载按钮
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadImage());

        // 表单输入实时更新（包括所有输入框和文本区域）
        const formInputs = document.querySelectorAll('input[type="text"], textarea');
        formInputs.forEach(input => {
            input.addEventListener('input', debounce(() => {
                this.renderPreview();
            }, 300));
        });
    }

    handleFiles(files) {
        const maxFiles = layoutConfig[this.currentLayout]?.maxPhotos || 10;
        const maxSize = 30 * 1024 * 1024; // 30MB

        // 计算当前有效照片数（排除 null 空位）
        const currentCount = this.photos.filter(p => p).length;
        // 计算还可以上传多少张
        const remainingSlots = maxFiles - currentCount;

        if (remainingSlots <= 0) {
            showToast(`当前模板最多只能上传${maxFiles}张图片`, 'error');
            return;
        }

        // 只处理能容纳的文件
        const filesToProcess = Array.from(files).slice(0, remainingSlots);

        if (files.length > remainingSlots) {
            showToast(`最多还能上传${remainingSlots}张图片，已自动截取`, 'info');
        }

        filesToProcess.forEach(file => {
            if (file.size > maxSize) {
                showToast('图片大小不能超过30MB', 'error');
                return;
            }

            if (!file.type.startsWith('image/')) {
                showToast('请上传图片文件', 'error');
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                const newPhoto = {
                    id: generateId(),
                    src: e.target.result,
                    name: file.name
                };
                // 先找空位填补，没有空位才添加到末尾
                const emptyIndex = this.photos.findIndex(p => !p);
                if (emptyIndex !== -1) {
                    this.photos[emptyIndex] = newPhoto;
                } else {
                    this.photos.push(newPhoto);
                }
                this.renderThumbnails();
                this.renderPreview();
            };
            reader.readAsDataURL(file);
        });
    }

    renderThumbnails() {
        const grid = document.getElementById('thumbnailGrid');
        grid.innerHTML = '';

        this.photos.forEach((photo, index) => {
            const item = document.createElement('div');
            item.className = 'thumbnail-item';

            if (photo) {
                item.innerHTML = `
                    <img src="${photo.src}" alt="${photo.name}">
                    <button class="delete-btn" data-id="${photo.id}">×</button>
                `;

                item.querySelector('.delete-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    // 设为 null 保留空位，而不是删除
                    this.photos = this.photos.map(p => p && p.id === photo.id ? null : p);
                    this.renderThumbnails();
                    this.renderPreview();
                });
            } else {
                // 空位显示占位符
                item.classList.add('empty-slot');
                item.innerHTML = `<span class="empty-icon">+</span>`;
            }

            grid.appendChild(item);
        });
    }

    collectFormData() {
        return {
            personal: {
                name: document.getElementById('studioName').value,
                title: document.getElementById('photographerTitle').value,
                nickname: document.getElementById('nickname').value,
                contact: document.getElementById('contact').value,
                wechat: document.getElementById('wechat').value,
                qq: document.getElementById('qq').value
            },
            packages: [
                { name: document.getElementById('pkgAName').value, price: document.getElementById('pkgAPrice').value },
                { name: document.getElementById('pkgBName').value, price: document.getElementById('pkgBPrice').value },
                { name: document.getElementById('pkgCName').value, price: document.getElementById('pkgCPrice').value },
                { name: document.getElementById('pkgDName').value, price: document.getElementById('pkgDPrice').value }
            ],
            serviceNote: document.getElementById('serviceNote').value,
            scanPrompt: document.getElementById('scanPrompt').value,
            qrCodeImage: this.qrCodeImage,
            qrCodeImage2: this.qrCodeImage2,
            // I模板使用现有字段
            priceCategories: [
                { name: document.getElementById('pkgAName').value, price: document.getElementById('pkgAPrice').value },
                { name: document.getElementById('pkgBName').value, price: document.getElementById('pkgBPrice').value },
                { name: document.getElementById('pkgCName').value, price: document.getElementById('pkgCPrice').value }
            ],
            photos: this.photos.filter(p => p) // 过滤掉 null 空位
        };
    }

    async renderPreview() {
        const data = this.collectFormData();
        await this.canvasRenderer.render(data, this.currentLayout, this.currentColorScheme);
    }

    updateLayoutInfo() {
        document.getElementById('layoutInfo').textContent = `布局: ${layoutNames[this.currentLayout]}`;
        // 更新上传限制提示
        const maxPhotos = layoutConfig[this.currentLayout]?.maxPhotos || 10;
        document.getElementById('uploadLimitText').textContent = `最多${maxPhotos}张，每张不超过30MB`;
    }

    updateColorInfo() {
        const scheme = colorSchemes[this.currentColorScheme];
        document.getElementById('colorInfo').textContent = `配色: ${scheme.name}`;
    }

    updateCanvasContainer() {
        const container = document.getElementById('canvasContainer');
        if (portraitLayouts.includes(this.currentLayout)) {
            container.classList.add('portrait');
        } else {
            container.classList.remove('portrait');
        }
    }

    updateCSSVariables() {
        const colors = colorSchemes[this.currentColorScheme];
        const root = document.documentElement;

        root.style.setProperty('--primary-gradient-start', colors.background[0]);
        root.style.setProperty('--primary-gradient-end', colors.background[1]);
        root.style.setProperty('--left-bg', colors.leftBg);
        root.style.setProperty('--right-bg', colors.rightBg);
        root.style.setProperty('--accent-color', colors.accent);
        root.style.setProperty('--price-color', colors.priceColor);
        root.style.setProperty('--text-dark', colors.textDark);
        root.style.setProperty('--text-light', colors.textLight);
    }

    async downloadImage() {
        showToast('正在生成图片...', 'info');

        try {
            // 创建高分辨率画布
            const scale = 2;
            const highResCanvas = document.createElement('canvas');
            highResCanvas.width = this.canvasRenderer.width * scale;
            highResCanvas.height = this.canvasRenderer.height * scale;
            const highResCtx = highResCanvas.getContext('2d');

            // 缩放并绘制
            highResCtx.scale(scale, scale);

            // 使用高分辨率渲染器
            const tempRenderer = new CanvasRenderer('previewCanvas');
            const data = this.collectFormData();

            // 临时替换canvas进行渲染
            const originalCanvas = this.canvasRenderer.canvas;
            const originalWidth = this.canvasRenderer.width;
            const originalHeight = this.canvasRenderer.height;

            this.canvasRenderer.canvas = highResCanvas;
            this.canvasRenderer.ctx = highResCtx;
            this.canvasRenderer.width = highResCanvas.width;
            this.canvasRenderer.height = highResCanvas.height;

            await this.canvasRenderer.render(data, this.currentLayout, this.currentColorScheme);

            // 恢复原始canvas
            this.canvasRenderer.canvas = originalCanvas;
            this.canvasRenderer.ctx = originalCanvas.getContext('2d');
            this.canvasRenderer.width = originalWidth;
            this.canvasRenderer.height = originalHeight;
            await this.renderPreview();

            // 下载
            const blob = await new Promise(resolve => {
                highResCanvas.toBlob(resolve, 'image/png', 1.0);
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            const isPortrait = this.canvasRenderer.height > this.canvasRenderer.width;
            link.download = isPortrait ? `Cosplay约拍海报_${new Date().toISOString().slice(0, 10)}.png` : `摄影接单图_${new Date().toISOString().slice(0, 10)}.png`;
            link.click();
            URL.revokeObjectURL(url);

            showToast('图片下载成功！', 'success');
        } catch (error) {
            console.error('下载失败:', error);
            showToast('下载失败，请重试', 'error');
        }
    }

    saveToLocalStorage() {
        const data = {
            personal: {
                name: document.getElementById('studioName').value,
                title: document.getElementById('photographerTitle').value,
                nickname: document.getElementById('nickname').value,
                contact: document.getElementById('contact').value,
                wechat: document.getElementById('wechat').value,
                qq: document.getElementById('qq').value
            },
            packages: [
                { name: document.getElementById('pkgAName').value, price: document.getElementById('pkgAPrice').value },
                { name: document.getElementById('pkgBName').value, price: document.getElementById('pkgBPrice').value },
                { name: document.getElementById('pkgCName').value, price: document.getElementById('pkgCPrice').value },
                { name: document.getElementById('pkgDName').value, price: document.getElementById('pkgDPrice').value }
            ],
            serviceNote: document.getElementById('serviceNote').value,
            scanPrompt: document.getElementById('scanPrompt').value,
            qrCodeImage: this.qrCodeImage,
            qrCodeImage2: this.qrCodeImage2,
            priceCategories: [
                { name: document.getElementById('pkgAName').value, price: document.getElementById('pkgAPrice').value },
                { name: document.getElementById('pkgBName').value, price: document.getElementById('pkgBPrice').value },
                { name: document.getElementById('pkgCName').value, price: document.getElementById('pkgCPrice').value }
            ],
            layout: this.currentLayout,
            colorScheme: this.currentColorScheme
        };

        localStorage.setItem('photoOrderData', JSON.stringify(data));
    }

    loadFromLocalStorage() {
        const saved = localStorage.getItem('photoOrderData');
        if (!saved) return;

        try {
            const data = JSON.parse(saved);

            // 恢复表单数据
            if (data.personal) {
                document.getElementById('studioName').value = data.personal.name || '';
                document.getElementById('photographerTitle').value = data.personal.title || '';
                document.getElementById('nickname').value = data.personal.nickname || '';
                document.getElementById('contact').value = data.personal.contact || '';
                document.getElementById('wechat').value = data.personal.wechat || '';
                document.getElementById('qq').value = data.personal.qq || '';
            }

            // 恢复套餐
            if (data.packages && data.packages.length >= 4) {
                document.getElementById('pkgAName').value = data.packages[0].name || '';
                document.getElementById('pkgAPrice').value = data.packages[0].price || '';
                document.getElementById('pkgBName').value = data.packages[1].name || '';
                document.getElementById('pkgBPrice').value = data.packages[1].price || '';
                document.getElementById('pkgCName').value = data.packages[2].name || '';
                document.getElementById('pkgCPrice').value = data.packages[2].price || '';
                document.getElementById('pkgDName').value = data.packages[3].name || '';
                document.getElementById('pkgDPrice').value = data.packages[3].price || '';
            }

            // 恢复服务说明
            if (data.serviceNote) {
                document.getElementById('serviceNote').value = data.serviceNote;
            }

            // 恢复扫码提示
            if (data.scanPrompt) {
                document.getElementById('scanPrompt').value = data.scanPrompt;
            }


            // 恢复二维码1
            if (data.qrCodeImage) {
                this.qrCodeImage = data.qrCodeImage;
                qrImage.src = this.qrCodeImage;
                qrPreview.style.display = 'block';
                qrUploadArea.style.display = 'none';
            }

            // 恢复二维码2
            if (data.qrCodeImage2) {
                this.qrCodeImage2 = data.qrCodeImage2;
                qrImage2.src = this.qrCodeImage2;
                qrPreview2.style.display = 'block';
                qrUploadArea2.style.display = 'none';
            }

            // 恢复布局和配色
            if (data.layout) {
                this.currentLayout = data.layout;
                document.querySelectorAll('.layout-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.layout === data.layout);
                });
                this.updateLayoutInfo();
            }

            if (data.colorScheme) {
                this.currentColorScheme = data.colorScheme;
                document.getElementById('colorScheme').value = data.colorScheme;
                this.updateColorInfo();
                this.updateCSSVariables();
            }
        } catch (e) {
            console.error('加载保存数据失败:', e);
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
