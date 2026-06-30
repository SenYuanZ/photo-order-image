/**
 * Canvas 渲染引擎
 */

class CanvasRenderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = 1200;
        this.height = 800;
        this.baseWidth = 1200;
        this.baseHeight = 800;
    }

    // 渲染主入口
    async render(data, layout = 'A', colorScheme = 'A') {
        const colors = colorSchemes[colorScheme];

        // 根据布局设置画布尺寸
        this.setLayoutDimensions(layout);

        // 清空画布
        this.ctx.clearRect(0, 0, this.width, this.height);

        // 绘制背景
        this.renderBackground(colors);

        // 根据布局渲染
        switch (layout) {
            case 'A':
                await this.renderLayoutA(data, colors);
                break;
            case 'B':
                await this.renderLayoutB(data, colors);
                break;
            case 'C':
                await this.renderLayoutC(data, colors);
                break;
            case 'D':
                await this.renderLayoutD(data, colors);
                break;
            case 'E':
                await this.renderLayoutE(data, colors);
                break;
            case 'F':
                await this.renderLayoutF(data, colors);
                break;
            case 'G':
                await this.renderLayoutG(data, colors);
                break;
            case 'H':
                await this.renderLayoutH(data, colors);
                break;
            case 'I':
                await this.renderLayoutI(data, colors);
                break;
        }
    }

    // 设置布局尺寸
    setLayoutDimensions(layout) {
        if (portraitLayouts.includes(layout)) {
            // 竖版布局 9:16
            this.width = 720;
            this.height = 1280;
        } else {
            // 横版布局 3:2
            this.width = 1200;
            this.height = 800;
        }
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    // 绘制背景
    renderBackground(colors) {
        const gradient = this.ctx.createLinearGradient(0, 0, this.width, this.height);
        gradient.addColorStop(0, colors.background[0]);
        gradient.addColorStop(1, colors.background[1]);
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    // 布局A: 左右分栏式
    async renderLayoutA(data, colors) {
        // 主容器
        this.ctx.fillStyle = '#ffffff';
        roundRect(this.ctx, 20, 20, 1160, 760, 20, true, false);

        // 左侧深色背景
        this.ctx.fillStyle = colors.leftBg;
        roundRect(this.ctx, 20, 20, 460, 760, 20, true, false);

        // 绘制头像
        this.renderAvatar(250, 120, 60, colors);

        // 摄影师名称
        this.ctx.fillStyle = colors.textLight;
        this.ctx.font = 'bold 28px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(data.personal.name || '光影工作室', 250, 210);

        // 职位头衔
        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.personal.title || '专业摄影师', 250, 240);

        // 分割线
        const dividerGradient = this.ctx.createLinearGradient(50, 270, 430, 270);
        dividerGradient.addColorStop(0, 'transparent');
        dividerGradient.addColorStop(0.5, colors.accent);
        dividerGradient.addColorStop(1, 'transparent');
        this.ctx.strokeStyle = dividerGradient;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(50, 270);
        this.ctx.lineTo(430, 270);
        this.ctx.stroke();

        // 信息项
        const infoItems = [
            ['从业经验', data.personal.experience || '8年专业摄影'],
            ['拍摄风格', data.personal.style || '唯美/时尚/纪实'],
            ['联系电话', data.personal.contact || '138-0000-0000'],
            ['微信', data.personal.wechat || 'photo_studio']
        ];

        this.ctx.font = '14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        infoItems.forEach((item, index) => {
            const y = 320 + index * 50;

            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
            this.ctx.textAlign = 'left';
            this.ctx.fillText(item[0], 50, y);

            this.ctx.fillStyle = colors.textLight;
            this.ctx.textAlign = 'right';
            this.ctx.fillText(item[1], 430, y);

            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(50, y + 20);
            this.ctx.lineTo(430, y + 20);
            this.ctx.stroke();
        });

        // 二维码区域（替换统计数据）
        const qrSize = 50;
        const qrGap = 10;
        const qrStartX = 50;
        const qrY = 540;

        // 二维码1
        if (data.qrCodeImage) {
            try {
                const qrImg = await loadImage(data.qrCodeImage);
                this.ctx.save();
                roundRect(this.ctx, qrStartX, qrY, qrSize, qrSize, 6, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg, qrStartX, qrY, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = '#f8f9fa';
                roundRect(this.ctx, qrStartX, qrY, qrSize, qrSize, 6, true, false);
                this.ctx.fillStyle = colors.accent;
                this.ctx.font = '14px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('📱', qrStartX + qrSize / 2, qrY + 32);
            }
        } else {
            this.ctx.fillStyle = '#f8f9fa';
            roundRect(this.ctx, qrStartX, qrY, qrSize, qrSize, 6, true, false);
            this.ctx.fillStyle = colors.accent;
            this.ctx.font = '14px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('📱', qrStartX + qrSize / 2, qrY + 32);
        }

        // 二维码2
        if (data.qrCodeImage2) {
            try {
                const qrImg2 = await loadImage(data.qrCodeImage2);
                this.ctx.save();
                roundRect(this.ctx, qrStartX + qrSize + qrGap, qrY, qrSize, qrSize, 6, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg2, qrStartX + qrSize + qrGap, qrY, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = '#f8f9fa';
                roundRect(this.ctx, qrStartX + qrSize + qrGap, qrY, qrSize, qrSize, 6, true, false);
                this.ctx.fillStyle = colors.accent;
                this.ctx.font = '14px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('💬', qrStartX + qrSize + qrGap + qrSize / 2, qrY + 32);
            }
        } else {
            this.ctx.fillStyle = '#f8f9fa';
            roundRect(this.ctx, qrStartX + qrSize + qrGap, qrY, qrSize, qrSize, 6, true, false);
            this.ctx.fillStyle = colors.accent;
            this.ctx.font = '14px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('💬', qrStartX + qrSize + qrGap + qrSize / 2, qrY + 32);
        }

        // 价目套餐区域
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        roundRect(this.ctx, 40, 620, 400, 120, 12, true, false);

        this.ctx.fillStyle = colors.accent;
        this.ctx.font = 'bold 14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('💰 价目套餐', 60, 650);

        const packages = data.packages || [];
        this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        packages.forEach((pkg, index) => {
            const x = 60 + (index % 2) * 200;
            const y = 675 + Math.floor(index / 2) * 28;

            this.ctx.fillStyle = colors.textLight;
            this.ctx.textAlign = 'left';
            this.ctx.fillText(pkg.name, x, y);

            this.ctx.fillStyle = colors.priceColor;
            this.ctx.font = 'bold 13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.fillText(pkg.price, x + 100, y);
            this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        });

        // 右侧作品展示区
        this.ctx.fillStyle = colors.rightBg;
        roundRect(this.ctx, 500, 20, 680, 760, 20, true, false);

        // 标题
        this.ctx.fillStyle = colors.textDark;
        this.ctx.font = 'bold 24px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('📸 精选作品', 530, 70);

        this.ctx.fillStyle = '#666';
        this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText('Previous Works Showcase', 530, 90);

        // 作品网格 - 使用4:3横版网格 (4行×3列=12张)
        await this.renderLandscapeGrid(data.photos, 530, 120, 3, 4, colors, 640);
    }

    // 布局B: 上下式
    async renderLayoutB(data, colors) {
        // 主容器
        this.ctx.fillStyle = '#ffffff';
        roundRect(this.ctx, 20, 20, 1160, 760, 20, true, false);

        // 上半部分 - 作品展示
        this.ctx.fillStyle = colors.rightBg;
        roundRect(this.ctx, 20, 20, 1160, 380, 20, true, false);

        this.ctx.fillStyle = colors.textDark;
        this.ctx.font = 'bold 24px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('📸 精选作品', 50, 70);

        // 4张作品横排 - 使用4:3横版网格 (1行×4列=4张)
        await this.renderLandscapeGrid(data.photos, 50, 100, 4, 1, colors);

        // 下半部分 - 左右分栏
        // 左侧 - 个人信息
        this.ctx.fillStyle = colors.leftBg;
        roundRect(this.ctx, 20, 420, 560, 360, 20, true, false);

        this.renderAvatar(300, 500, 50, colors);

        this.ctx.fillStyle = colors.textLight;
        this.ctx.font = 'bold 24px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(data.personal.name || '光影工作室', 300, 580);

        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.personal.title || '专业摄影师', 300, 605);

        const infoText = [
            data.personal.experience || '8年专业摄影',
            data.personal.style || '唯美/时尚/纪实',
            data.personal.contact || '138-0000-0000'
        ];

        this.ctx.font = '13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        infoText.forEach((text, index) => {
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            this.ctx.fillText(text, 300, 640 + index * 25);
        });

        // 右侧 - 价目套餐
        this.ctx.fillStyle = colors.rightBg;
        roundRect(this.ctx, 600, 420, 580, 360, 20, true, false);

        this.ctx.fillStyle = colors.textDark;
        this.ctx.font = 'bold 20px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('💰 价目套餐', 640, 470);

        const packages = data.packages || [];
        packages.forEach((pkg, index) => {
            if (index >= 6) return;
            const y = 510 + index * 45;

            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            roundRect(this.ctx, 640, y - 15, 500, 40, 8, true, false);

            this.ctx.fillStyle = colors.textDark;
            this.ctx.font = '14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'left';
            this.ctx.fillText(pkg.name, 660, y + 8);

            this.ctx.fillStyle = colors.priceColor;
            this.ctx.font = 'bold 16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'right';
            this.ctx.fillText(pkg.price, 1120, y + 8);
        });
    }

    // 布局C: 卡片式
    async renderLayoutC(data, colors) {
        // 主容器
        this.ctx.fillStyle = '#ffffff';
        roundRect(this.ctx, 20, 20, 1160, 760, 20, true, false);

        // 顶部名片卡片
        const cardGradient = this.ctx.createLinearGradient(100, 40, 1100, 40);
        cardGradient.addColorStop(0, colors.leftBg);
        cardGradient.addColorStop(1, colors.background[1]);
        this.ctx.fillStyle = cardGradient;
        roundRect(this.ctx, 100, 40, 1000, 160, 16, true, false);

        this.renderAvatar(200, 120, 50, colors);

        this.ctx.fillStyle = colors.textLight;
        this.ctx.font = 'bold 28px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(data.personal.name || '光影工作室', 280, 100);

        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.personal.title || '专业摄影师', 280, 130);

        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = '13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(`📞 ${data.personal.contact || '138-0000-0000'}`, 280, 165);
        this.ctx.fillText(`💬 ${data.personal.wechat || 'photo_studio'}`, 500, 165);

        // 二维码放在名片区域内（右下角）
        const qrSize = 45;
        const qrGap = 10;
        const qrX = 850;
        const qrY = 100;

        if (data.qrCodeImage) {
            try {
                const qrImg = await loadImage(data.qrCodeImage);
                this.ctx.save();
                roundRect(this.ctx, qrX, qrY, qrSize, qrSize, 6, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = '#f8f9fa';
                roundRect(this.ctx, qrX, qrY, qrSize, qrSize, 6, true, false);
                this.ctx.fillStyle = colors.accent;
                this.ctx.font = '14px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('📱', qrX + qrSize / 2, qrY + 28);
            }
        } else {
            this.ctx.fillStyle = '#f8f9fa';
            roundRect(this.ctx, qrX, qrY, qrSize, qrSize, 6, true, false);
            this.ctx.fillStyle = colors.accent;
            this.ctx.font = '14px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('📱', qrX + qrSize / 2, qrY + 28);
        }

        if (data.qrCodeImage2) {
            try {
                const qrImg2 = await loadImage(data.qrCodeImage2);
                this.ctx.save();
                roundRect(this.ctx, qrX + qrSize + qrGap, qrY, qrSize, qrSize, 6, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg2, qrX + qrSize + qrGap, qrY, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = '#f8f9fa';
                roundRect(this.ctx, qrX + qrSize + qrGap, qrY, qrSize, qrSize, 6, true, false);
                this.ctx.fillStyle = colors.accent;
                this.ctx.font = '14px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('💬', qrX + qrSize + qrGap + qrSize / 2, qrY + 28);
            }
        } else {
            this.ctx.fillStyle = '#f8f9fa';
            roundRect(this.ctx, qrX + qrSize + qrGap, qrY, qrSize, qrSize, 6, true, false);
            this.ctx.fillStyle = colors.accent;
            this.ctx.font = '14px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('💬', qrX + qrSize + qrGap + qrSize / 2, qrY + 28);
        }

        // 中部 - 作品展示 + 价目套餐
        // 左侧作品展示
        this.ctx.fillStyle = colors.rightBg;
        roundRect(this.ctx, 100, 200, 520, 320, 16, true, false);

        this.ctx.fillStyle = colors.textDark;
        this.ctx.font = 'bold 16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText('📸 作品展示', 130, 235);

        await this.renderLandscapeGrid(data.photos, 130, 250, 4, 1, colors, 460);

        // 3:4 竖版照片 (1行×5列=5张)
        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '9px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('3:4 竖版', 130, 370);

        await this.renderPortraitGrid(data.photos.slice(4), 130, 380, 5, 1, colors, 460);

        // 右侧价目套餐
        this.ctx.fillStyle = colors.rightBg;
        roundRect(this.ctx, 640, 200, 460, 320, 16, true, false);

        this.ctx.fillStyle = colors.textDark;
        this.ctx.font = 'bold 16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText('💰 价目套餐', 670, 235);

        const services = data.packages.slice(0, 5);
        services.forEach((service, index) => {
            const y = 270 + index * 42;

            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
            roundRect(this.ctx, 670, y - 15, 400, 45, 10, true, false);

            this.ctx.fillStyle = colors.textDark;
            this.ctx.font = '14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'left';
            this.ctx.fillText(service.name, 690, y + 10);

            this.ctx.fillStyle = colors.priceColor;
            this.ctx.font = 'bold 16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'right';
            this.ctx.fillText(service.price, 1050, y + 10);
        });

        // 底部区域全部用于作品展示 - 额外添加一行3:4竖版
        const extraPortraitY = 535;
        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '9px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('更多作品', 60, extraPortraitY - 5);

        await this.renderPortraitGrid(data.photos.slice(9), 60, extraPortraitY, 7, 1, colors, 1092);
    }

    // 布局D: 网格式 (左侧4:3横版 + 右侧3:4竖版)
    async renderLayoutD(data, colors) {
        // 主容器
        this.ctx.fillStyle = '#ffffff';
        roundRect(this.ctx, 20, 20, 1160, 760, 20, true, false);

        // 左侧 - 4:3横版网格 (3行×3列=9张)
        await this.renderLandscapeGrid(data.photos, 50, 50, 3, 3, colors, 700, 580);

        // 右侧 - 3:4竖版网格 (2行×2列=4张)
        const rightX = 780;
        const rightWidth = 370;
        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '10px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('3:4 竖版', rightX, 45);

        await this.renderPortraitGrid(data.photos.slice(9), rightX, 55, 2, 2, colors, rightWidth, 380);

        // 底部信息栏 - 放在最底部 (左:摄影信息 | 中:二维码 | 右:价目套餐)
        const infoBarY = 660;
        this.ctx.fillStyle = colors.leftBg;
        roundRect(this.ctx, 50, infoBarY, 1100, 100, 16, true, false);

        // 左侧 - 摄影信息
        this.ctx.fillStyle = colors.textLight;
        this.ctx.font = 'bold 18px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(data.personal.name || '光影工作室', 80, infoBarY + 35);

        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.personal.title || '专业摄影师', 80, infoBarY + 58);

        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = '11px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(`📞 ${data.personal.contact || '138-0000-0000'}`, 80, infoBarY + 80);
        this.ctx.fillText(`💬 ${data.personal.wechat || 'photo_studio'}`, 250, infoBarY + 80);

        // 中间 - 二维码
        const qrSize = 55;
        const qrGap = 10;
        const qrX = 500;
        const qrY = infoBarY + 20;

        if (data.qrCodeImage) {
            try {
                const qrImg = await loadImage(data.qrCodeImage);
                this.ctx.save();
                roundRect(this.ctx, qrX, qrY, qrSize, qrSize, 6, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = 'rgba(255,255,255,0.1)';
                roundRect(this.ctx, qrX, qrY, qrSize, qrSize, 6, true, false);
                this.ctx.fillStyle = colors.accent;
                this.ctx.font = '22px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('📱', qrX + qrSize / 2, qrY + 35);
            }
        } else {
            this.ctx.fillStyle = 'rgba(255,255,255,0.1)';
            roundRect(this.ctx, qrX, qrY, qrSize, qrSize, 6, true, false);
            this.ctx.fillStyle = colors.accent;
            this.ctx.font = '22px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('📱', qrX + qrSize / 2, qrY + 35);
        }

        if (data.qrCodeImage2) {
            try {
                const qrImg2 = await loadImage(data.qrCodeImage2);
                this.ctx.save();
                roundRect(this.ctx, qrX + qrSize + qrGap, qrY, qrSize, qrSize, 6, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg2, qrX + qrSize + qrGap, qrY, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = 'rgba(255,255,255,0.1)';
                roundRect(this.ctx, qrX + qrSize + qrGap, qrY, qrSize, qrSize, 6, true, false);
                this.ctx.fillStyle = colors.accent;
                this.ctx.font = '22px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('💬', qrX + qrSize + qrGap + qrSize / 2, qrY + 35);
            }
        } else {
            this.ctx.fillStyle = 'rgba(255,255,255,0.1)';
            roundRect(this.ctx, qrX + qrSize + qrGap, qrY, qrSize, qrSize, 6, true, false);
            this.ctx.fillStyle = colors.accent;
            this.ctx.font = '22px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('💬', qrX + qrSize + qrGap + qrSize / 2, qrY + 35);
        }

        // 右侧 - 价目套餐 (整体左移)
        const services = data.packages ? data.packages.slice(0, 3) : [];
        services.forEach((service, index) => {
            const x = 820 + index * 100;

            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            roundRect(this.ctx, x, infoBarY + 25, 90, 50, 8, true, false);

            this.ctx.fillStyle = colors.textLight;
            this.ctx.font = '10px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(service.name, x + 45, infoBarY + 48);

            this.ctx.fillStyle = colors.priceColor;
            this.ctx.font = 'bold 12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.fillText(service.price, x + 45, infoBarY + 68);
        });
    }

    // 绘制头像
    renderAvatar(x, y, radius, colors) {
        const avatarGradient = this.ctx.createRadialGradient(x, y, 0, x, y, radius);
        avatarGradient.addColorStop(0, colors.priceColor);
        avatarGradient.addColorStop(1, colors.accent);

        this.ctx.fillStyle = avatarGradient;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();

        // 相机图标
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = `${radius * 0.6}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('📷', x, y);
    }

    // 绘制照片网格
    async renderPhotoGrid(photos, startX, startY, width, height, colors, maxPhotos = 6) {
        const cols = maxPhotos <= 4 ? 4 : 3;
        const rows = Math.ceil(maxPhotos / cols);
        const gap = 15;
        const photoWidth = (width - gap * (cols - 1)) / cols;
        const photoHeight = (height - gap * (rows - 1)) / rows;

        const gradients = [
            ['#ff9a9e', '#fecfef'],
            ['#a18cd1', '#fbc2eb'],
            ['#fad0c4', '#ffd1ff'],
            ['#667eea', '#764ba2'],
            ['#ffecd2', '#fcb69f'],
            ['#a8edea', '#fed6e3']
        ];

        for (let i = 0; i < maxPhotos; i++) {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = startX + col * (photoWidth + gap);
            const y = startY + row * (photoHeight + gap);

            if (photos && photos[i]) {
                try {
                    const img = await loadImage(photos[i].src);
                    this.ctx.save();
                    roundRect(this.ctx, x, y, photoWidth, photoHeight, 12, false, false);
                    this.ctx.clip();

                    const scale = Math.max(photoWidth / img.width, photoHeight / img.height);
                    const w = img.width * scale;
                    const h = img.height * scale;
                    this.ctx.drawImage(img, x + (photoWidth - w) / 2, y + (photoHeight - h) / 2, w, h);
                    this.ctx.restore();
                } catch (e) {
                    // 使用渐变背景作为占位
                    const gradient = this.ctx.createLinearGradient(x, y, x + photoWidth, y + photoHeight);
                    gradient.addColorStop(0, gradients[i % gradients.length][0]);
                    gradient.addColorStop(1, gradients[i % gradients.length][1]);
                    this.ctx.fillStyle = gradient;
                    roundRect(this.ctx, x, y, photoWidth, photoHeight, 12, true, false);
                }
            } else {
                // 使用渐变背景作为占位
                const gradient = this.ctx.createLinearGradient(x, y, x + photoWidth, y + photoHeight);
                gradient.addColorStop(0, gradients[i % gradients.length][0]);
                gradient.addColorStop(1, gradients[i % gradients.length][1]);
                this.ctx.fillStyle = gradient;
                roundRect(this.ctx, x, y, photoWidth, photoHeight, 12, true, false);
            }

            // 添加标题覆盖层
            const overlayGradient = this.ctx.createLinearGradient(x, y + photoHeight - 40, x, y + photoHeight);
            overlayGradient.addColorStop(0, 'transparent');
            overlayGradient.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
            this.ctx.fillStyle = overlayGradient;
            roundRect(this.ctx, x, y + photoHeight - 40, photoWidth, 40, 12, true, false);

            // 标题文字
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'left';
            this.ctx.fillText(`作品 ${i + 1}`, x + 12, y + photoHeight - 15);
        }
    }

    // 布局E: 画廊式 (8:2 - 作品为主，支持竖版/横版混合)
    async renderLayoutE(data, colors) {
        // 主容器
        this.ctx.fillStyle = '#ffffff';
        roundRect(this.ctx, 20, 20, 1160, 760, 20, true, false);

        // 作品画廊区域 (80% - 上方 640px)
        const galleryY = 50;
        const galleryHeight = 640;

        // 标题
        this.ctx.fillStyle = colors.textDark;
        this.ctx.font = 'bold 20px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('📸 精选作品', 50, galleryY + 30);

        // 8张照片 - 使用4:3横版网格 (2行×4列=8张)
        await this.renderLandscapeGrid(data.photos, 50, 120, 4, 2, colors);

// 基础信息区域 (20% - 下方 160px)
        const infoY = 710;
        this.ctx.fillStyle = colors.leftBg;
        roundRect(this.ctx, 20, infoY, 1160, 70, 0, true, false);

        // 左侧：工作室名称 + 头衔 + 联系方式
        this.ctx.fillStyle = colors.textLight;
        this.ctx.font = 'bold 18px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(data.personal.name || '光影工作室', 50, infoY + 32);

        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.personal.title || '专业摄影师', 50, infoY + 55);

        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(`📞 ${data.personal.contact || '138-0000-0000'}`, 250, infoY + 55);

        // 右侧：价目套餐（横向排列）
        const services = data.packages.slice(0, 4);
        const serviceStartX = 600;
        services.forEach((service, index) => {
            const x = serviceStartX + index * 150;

            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            roundRect(this.ctx, x, infoY + 15, 130, 40, 8, true, false);

            this.ctx.fillStyle = colors.textLight;
            this.ctx.font = '11px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(service.name, x + 65, infoY + 33);

            this.ctx.fillStyle = colors.priceColor;
            this.ctx.font = 'bold 13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.fillText(service.price, x + 65, infoY + 50);
        });
    }

    // 布局F: 瀑布流式 (8:2 - 作品为主，支持竖版/横版混合)
    async renderLayoutF(data, colors) {
        // 主容器
        this.ctx.fillStyle = '#ffffff';
        roundRect(this.ctx, 20, 20, 1160, 760, 20, true, false);

        // 作品画廊区域 (80%)
        const galleryY = 50;

        // 标题
        this.ctx.fillStyle = colors.textDark;
        this.ctx.font = 'bold 20px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('📸 精选作品', 50, galleryY + 30);

        // 加载图片信息
        const photoInfos = [];
        for (let i = 0; i < 8; i++) {
            if (data.photos && data.photos[i]) {
                try {
                    const img = await loadImage(data.photos[i].src);
                    photoInfos.push({
                        index: i,
                        img: img,
                        isPortrait: img.height > img.width,
                        aspectRatio: img.width / img.height
                    });
                } catch (e) {
                    photoInfos.push({ index: i, img: null, isPortrait: true, aspectRatio: 1 });
                }
            } else {
                photoInfos.push({ index: i, img: null, isPortrait: true, aspectRatio: 1 });
            }
        }

        const largePhotoY = galleryY + 60;
        const gap = 15;

                // 8张照片 - 使用4:3横版网格 (2行×4列=8张)
        await this.renderLandscapeGrid(data.photos, 50, 100, 4, 2, colors);

// 基础信息区域 (20%)
        const infoY = 710;
        this.ctx.fillStyle = colors.leftBg;
        roundRect(this.ctx, 20, infoY, 1160, 70, 0, true, false);

        // 左侧信息
        this.ctx.fillStyle = colors.textLight;
        this.ctx.font = 'bold 18px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(data.personal.name || '光影工作室', 50, infoY + 32);

        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.personal.title || '专业摄影师', 50, infoY + 55);

        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(`📞 ${data.personal.contact || '138-0000-0000'}`, 250, infoY + 55);

        // 右侧：价目套餐
        const services = data.packages.slice(0, 4);
        const serviceStartX = 600;
        services.forEach((service, index) => {
            const x = serviceStartX + index * 150;

            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            roundRect(this.ctx, x, infoY + 15, 130, 40, 8, true, false);

            this.ctx.fillStyle = colors.textLight;
            this.ctx.font = '11px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(service.name, x + 65, infoY + 33);

            this.ctx.fillStyle = colors.priceColor;
            this.ctx.font = 'bold 13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.fillText(service.price, x + 65, infoY + 50);
        });
    }

    // 布局G: 极简单列式 (8:2 - 作品为主，支持竖版/横版混合)
    async renderLayoutG(data, colors) {
        // 主容器
        this.ctx.fillStyle = '#ffffff';
        roundRect(this.ctx, 20, 20, 1160, 760, 20, true, false);

        // 作品画廊区域 (80%)
        let currentY = 50;

        // 标题
        this.ctx.fillStyle = colors.textDark;
        this.ctx.font = 'bold 20px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('📸 精选作品', 50, currentY + 20);
        currentY += 60;

        // 加载图片信息
        const photoInfos = [];
        for (let i = 0; i < 8; i++) {
            if (data.photos && data.photos[i]) {
                try {
                    const img = await loadImage(data.photos[i].src);
                    photoInfos.push({ index: i, img: img, isPortrait: img.height > img.width });
                } catch (e) {
                    photoInfos.push({ index: i, img: null, isPortrait: true });
                }
            } else {
                photoInfos.push({ index: i, img: null, isPortrait: true });
            }
        }

        const gap = 15;

                // 8张照片 - 使用4:3横版网格 (2行×4列=8张)
        await this.renderLandscapeGrid(data.photos, 50, 100, 4, 2, colors);

// 基础信息区域 (20%)
        const infoY = 710;
        this.ctx.fillStyle = colors.leftBg;
        roundRect(this.ctx, 20, infoY, 1160, 70, 0, true, false);

        // 左侧信息
        this.ctx.fillStyle = colors.textLight;
        this.ctx.font = 'bold 18px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(data.personal.name || '光影工作室', 50, infoY + 32);

        this.ctx.fillStyle = colors.accent;
        this.ctx.font = '13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.personal.title || '专业摄影师', 50, infoY + 55);

        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText('📞 ' + (data.personal.contact || '138-0000-0000'), 250, infoY + 55);

        // 右侧：价目套餐
        const services = data.packages.slice(0, 4);
        const serviceStartX = 600;
        services.forEach((service, index) => {
            const x = serviceStartX + index * 150;
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            roundRect(this.ctx, x, infoY + 15, 130, 40, 8, true, false);
            this.ctx.fillStyle = colors.textLight;
            this.ctx.font = '11px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(service.name, x + 65, infoY + 33);
            this.ctx.fillStyle = colors.priceColor;
            this.ctx.font = 'bold 13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.fillText(service.price, x + 65, infoY + 50);
        });
    }

// 渲染占位符
    renderPlaceholder(x, y, width, height, index, colors) {
        const gradients = [
            ['#ff9a9e', '#fecfef'],
            ['#a18cd1', '#fbc2eb'],
            ['#fad0c4', '#ffd1ff'],
            ['#667eea', '#764ba2'],
            ['#ffecd2', '#fcb69f'],
            ['#a8edea', '#fed6e3'],
            ['#d4fc79', '#96e6a1'],
            ['#fbc2eb', '#a6c1ee']
        ];

        const gradient = this.ctx.createLinearGradient(x, y, x + width, y + height);
        const colorPair = gradients[index % gradients.length];
        gradient.addColorStop(0, colorPair[0]);
        gradient.addColorStop(1, colorPair[1]);

        this.ctx.fillStyle = gradient;
        roundRect(this.ctx, x, y, width, height, 12, true, false);
    }


    // 绘制单张照片（带圆角裁剪）
    async drawPhoto(x, y, width, height, photo, colors) {
        try {
            const img = await loadImage(photo.src);
            this.ctx.save();
            roundRect(this.ctx, x, y, width, height, 4, false, false);
            this.ctx.clip();

            const scale = Math.max(width / img.width, height / img.height);
            const w = img.width * scale;
            const h = img.height * scale;
            this.ctx.drawImage(img, x + (width - w) / 2, y + (height - h) / 2, w, h);
            this.ctx.restore();
        } catch (e) {
            this.renderPlaceholder(x, y, width, height, 0, colors);
        }
    }

    // 渲染 4:3 横版照片网格
    async renderLandscapeGrid(photos, startX, startY, cols, rows, colors, containerWidth, maxHeight) {
        const gap = 4;
        // 如果没有传入containerWidth，自动计算
        if (!containerWidth) {
            containerWidth = this.width - startX * 2;
        }
        let photoWidth = (containerWidth - gap * (cols - 1)) / cols;
        let photoHeight = photoWidth * 0.75; // 4:3

        // 如果传入了maxHeight，限制照片高度
        if (maxHeight) {
            const maxPhotoHeight = (maxHeight - gap * (rows - 1)) / rows;
            if (photoHeight > maxPhotoHeight) {
                photoHeight = maxPhotoHeight;
                photoWidth = photoHeight / 0.75;
            }
        }

        for (let i = 0; i < cols * rows; i++) {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = startX + col * (photoWidth + gap);
            const y = startY + row * (photoHeight + gap);

            if (photos && photos[i]) {
                await this.drawPhoto(x, y, photoWidth, photoHeight, photos[i], colors);
            } else {
                this.renderPlaceholder(x, y, photoWidth, photoHeight, i, colors);
            }
        }

        return rows * (photoHeight + gap);
    }

    // 渲染 3:4 竖版照片网格
    async renderPortraitGrid(photos, startX, startY, cols, rows, colors, containerWidth) {
        const gap = 4;
        // 如果没有传入containerWidth，自动计算
        if (!containerWidth) {
            containerWidth = this.width - startX * 2;
        }
        const photoWidth = (containerWidth - gap * (cols - 1)) / cols;
        const photoHeight = photoWidth * 1.33; // 3:4

        for (let i = 0; i < cols * rows; i++) {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = startX + col * (photoWidth + gap);
            const y = startY + row * (photoHeight + gap);

            if (photos && photos[i]) {
                await this.drawPhoto(x, y, photoWidth, photoHeight, photos[i], colors);
            } else {
                this.renderPlaceholder(x, y, photoWidth, photoHeight, i, colors);
            }
        }

        return rows * (photoHeight + gap);
    }


    // 布局H: Cosplay 9:16 竖版海报 (优化版 - 使用配色方案)
    async renderLayoutH(data, colors) {
        const W = this.width; // 720
        const H = this.height; // 1280

        // 使用配色方案 - 让颜色更明显
        const textDark = colors.accent || '#feca57';  // 使用强调色作为标题颜色
        const accentColor = colors.accent || '#feca57';
        const priceColor = colors.priceColor || '#ff6b6b';
        const schemeBg = colors.background ? colors.background[0] : '#667eea';

        // 纯白背景
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, W, H);

        // 顶部装饰条 - 使用渐变效果
        const topGradient = this.ctx.createLinearGradient(0, 0, W, 0);
        topGradient.addColorStop(0, schemeBg);
        topGradient.addColorStop(1, accentColor);
        this.ctx.fillStyle = topGradient;
        this.ctx.fillRect(0, 0, W, 5);

        // === 顶部区域：标题 + 昵称 + 联系方式一排 ===
        const topY = 45;

        // 主标题 - 使用方案背景色（更醒目）
        this.ctx.fillStyle = schemeBg;
        this.ctx.font = 'bold 36px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(data.personal.name || 'Cosplay 约拍', 35, topY);

        // 副标题 - 使用强调色
        this.ctx.fillStyle = accentColor;
        this.ctx.font = '18px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.personal.title || '专业二次元摄影', 35, topY + 28);

        // 昵称和联系方式（同一行，右侧）
        let rightX = W - 35;
        let contactInfo = '';

        if (data.personal.nickname) {
            contactInfo = '@' + data.personal.nickname;
        }
        if (data.personal.qq) {
            contactInfo += (contactInfo ? ' | ' : '') + 'QQ: ' + data.personal.qq;
        }
        if (data.personal.wechat) {
            contactInfo += (contactInfo ? ' | ' : '') + '微信: ' + data.personal.wechat;
        }

        if (contactInfo) {
            this.ctx.fillStyle = '#666666';
            this.ctx.font = '13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'right';
            this.ctx.fillText(contactInfo, rightX, topY + 15);
        }

        // === 二维码区域（标题下方，居中偏右） ===
        const qrY = topY + 48;

        // 扫码提示文字（动态）- 在二维码上方
        const scanPrompt = data.scanPrompt || '扫码预约 · 先到先得';
        this.ctx.fillStyle = accentColor;
        this.ctx.font = 'bold 12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'center';

        // 二维码1图片 - 居中偏右
        const qrSize = 75;
        const qrGap = 15;
        const qrTotalWidth = qrSize * 2 + qrGap;
        const qrCenterX = W * 0.65; // 放在65%位置（居中偏右）
        const qrStartX = qrCenterX - qrTotalWidth / 2;

        this.ctx.fillText(scanPrompt, qrCenterX, qrY + 8);

        if (data.qrCodeImage) {
            try {
                const qrImg = await loadImage(data.qrCodeImage);
                this.ctx.save();
                roundRect(this.ctx, qrStartX, qrY + 15, qrSize, qrSize, 6, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg, qrStartX, qrY + 15, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = '#f8f9fa';
                roundRect(this.ctx, qrStartX, qrY + 15, qrSize, qrSize, 6, true, false);
                this.ctx.fillStyle = accentColor;
                this.ctx.font = '22px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('📱', qrStartX + qrSize / 2, qrY + 58);
            }
        } else {
            this.ctx.fillStyle = '#f8f9fa';
            roundRect(this.ctx, qrStartX, qrY + 15, qrSize, qrSize, 6, true, false);
            this.ctx.fillStyle = accentColor;
            this.ctx.font = '22px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('📱', qrStartX + qrSize / 2, qrY + 48);
        }

        // 二维码2图片
        const qr2X = qrStartX + qrSize + qrGap;
        if (data.qrCodeImage2) {
            try {
                const qrImg2 = await loadImage(data.qrCodeImage2);
                this.ctx.save();
                roundRect(this.ctx, qr2X, qrY + 15, qrSize, qrSize, 6, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg2, qr2X, qrY + 15, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = '#f8f9fa';
                roundRect(this.ctx, qr2X, qrY + 15, qrSize, qrSize, 6, true, false);
                this.ctx.fillStyle = accentColor;
                this.ctx.font = '22px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('💬', qr2X + qrSize / 2, qrY + 58);
            }
        } else {
            this.ctx.fillStyle = '#f8f9fa';
            roundRect(this.ctx, qr2X, qrY + 15, qrSize, qrSize, 6, true, false);
            this.ctx.fillStyle = accentColor;
            this.ctx.font = '22px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('💬', qr2X + qrSize / 2, qrY + 58);
        }

        // === 简化的价目表 (单行紧凑) ===
        const priceStartY = qrY + 85;

        // 价目表标题 - 使用方案背景色
        this.ctx.fillStyle = schemeBg;
        this.ctx.font = 'bold 16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('📋 价目套餐', 35, priceStartY);

        // 分割线
        this.ctx.strokeStyle = accentColor;
        this.ctx.lineWidth = 1.5;
        this.ctx.beginPath();
        this.ctx.moveTo(35, priceStartY + 10);
        this.ctx.lineTo(W - 35, priceStartY + 10);
        this.ctx.stroke();

        // 简化的套餐列表 (紧凑布局) - 动态数据
        const packages = data.packages || [
            { name: '基础场拍', price: '¥299' },
            { name: '标准场拍', price: '¥499' },
            { name: '精品场拍', price: '¥799' },
            { name: '全程跟拍', price: '¥1299' }
        ];

        let currentY = priceStartY + 30;

        // 套餐名称行 - 使用方案背景色
        this.ctx.fillStyle = schemeBg;
        this.ctx.font = 'bold 13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        packages.forEach((pkg, index) => {
            const x = 35 + index * 170;
            this.ctx.fillText(pkg.name, x, currentY);
        });

        // 价格行
        currentY += 20;
        this.ctx.fillStyle = priceColor;
        this.ctx.font = 'bold 15px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        packages.forEach((pkg, index) => {
            const x = 35 + index * 170;
            this.ctx.fillText(pkg.price, x, currentY);
        });

        // 简化的服务说明 (单行)
        currentY += 20;
        this.ctx.fillStyle = '#666666';
        this.ctx.font = '11px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText(data.serviceNote || '漫展场拍 · 外景约拍 · 棚拍 · 7天交付精修 · 原片全送', 35, currentY);

        // === 作品展示网格 (主体，占60%以上) ===
        currentY += 25;
        this.ctx.fillStyle = schemeBg;
        this.ctx.font = 'bold 16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('📷 场拍样片', 35, currentY);

        currentY += 22;

        // 8张 4:3 横版样片 (2行×4列)
        this.ctx.fillStyle = accentColor;
        this.ctx.font = '9px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText('4:3 横版', 30, currentY - 3);

        await this.renderLandscapeGrid(data.photos, 30, currentY, 4, 2, colors, W - 60);

        const landscapeHeight = ((W - 60) - 4 * 3) / 4 * 0.75;
        currentY += 2 * (landscapeHeight + 4) + 10;

        // 12张 3:4 竖版样片 (3行×4列)
        this.ctx.fillStyle = accentColor;
        this.ctx.font = '9px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillText('3:4 竖版', 30, currentY - 3);

        await this.renderPortraitGrid(data.photos.slice(8), 30, currentY, 4, 3, colors, W - 60);

        const portraitHeight = ((W - 60) - 4 * 3) / 4 * 1.33;
        currentY += 3 * (portraitHeight + 4) + 5;

        // 底部装饰条 - 使用渐变效果
        const bottomGradient = this.ctx.createLinearGradient(0, H - 5, W, H - 5);
        bottomGradient.addColorStop(0, schemeBg);
        bottomGradient.addColorStop(1, accentColor);
        this.ctx.fillStyle = bottomGradient;
        this.ctx.fillRect(0, H - 5, W, 5);
    }

    // 布局I: 二次元约拍海报 (9:16 竖版)
    async renderLayoutI(data, colors) {
        const W = this.width; // 720
        const H = this.height; // 1280

        // 使用配色方案动态调节颜色
        const schemeBg = colors.background ? colors.background[0] : '#9b59b6';
        const schemeBgLight = colors.background ? colors.background[1] : '#c39bd3';
        const bgColor = this.lightenColor(schemeBgLight, 0.9); // 浅色背景
        const accentColor = colors.accent || '#9b59b6';
        const textColor = colors.textDark || '#2d1f2f';
        const priceColor = colors.priceColor || '#e74c3c';
        const headerBg = textColor; // 顶部背景使用深色
        const bottomBarBg = textColor; // 底部横栏使用深色

        // 背景填充
        this.ctx.fillStyle = bgColor;
        this.ctx.fillRect(0, 0, W, H);

        // === 1. 顶部价目标题区 (紧凑设计, y: 0-200) ===
        // 使用配色方案的深色作为顶部背景
        this.ctx.fillStyle = headerBg;
        this.ctx.globalAlpha = 0.92;
        this.ctx.fillRect(0, 0, W, 195);
        this.ctx.globalAlpha = 1.0;

        // 左上角装饰菱形
        this.ctx.fillStyle = accentColor;
        this.ctx.save();
        this.ctx.translate(40, 45);
        this.ctx.rotate(Math.PI / 4);
        this.ctx.fillRect(-8, -8, 16, 16);
        this.ctx.restore();

        // 主标题（工作室名称）
        this.ctx.font = 'bold 38px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.strokeStyle = textColor;
        this.ctx.lineWidth = 2;
        this.ctx.strokeText(data.personal.name || '摄影工作室', 68, 50);
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillText(data.personal.name || '摄影工作室', 68, 50);

        // 副标题（头衔）
        if (data.personal.title) {
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.globalAlpha = 0.85;
            this.ctx.fillText(data.personal.title, 68, 72);
            this.ctx.globalAlpha = 1.0;
        }

        // 联系方式右侧（包含昵称）
        let contactRight = '';
        if (data.personal.nickname) contactRight += '@' + data.personal.nickname;
        if (data.personal.qq) contactRight += (contactRight ? ' | ' : '') + 'QQ: ' + data.personal.qq;
        if (data.personal.wechat) contactRight += (contactRight ? ' | ' : '') + '微信: ' + data.personal.wechat;
        if (contactRight) {
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'right';
            this.ctx.globalAlpha = 0.9;
            this.ctx.fillText(contactRight, W - 30, 50);
            this.ctx.globalAlpha = 1.0;
        }

        // 服务说明（联系方式下方）
        if (data.serviceNote) {
            this.ctx.fillStyle = accentColor;
            this.ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'right';
            this.ctx.globalAlpha = 0.85;
            this.ctx.fillText(data.serviceNote, W - 30, 72);
            this.ctx.globalAlpha = 1.0;
        }

        // 价格分类列表（使用现有套餐字段）
        const priceCats = (data.packages && data.packages.length >= 3) ? data.packages.slice(0, 3) : [
            { name: '基础场拍', price: '¥299' },
            { name: '标准场拍', price: '¥499' },
            { name: '精品场拍', price: '¥799' }
        ];

        const priceStartY = 100;
        const priceLineHeight = 32;

        priceCats.forEach((cat, index) => {
            const y = priceStartY + index * priceLineHeight;

            // 分类名（带下划线强调）
            this.ctx.fillStyle = accentColor;
            this.ctx.font = 'bold 16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'left';
            this.ctx.fillText(cat.name, 40, y);

            // 下划线
            const nameWidth = this.ctx.measureText(cat.name).width;
            this.ctx.strokeStyle = accentColor;
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(40, y + 4);
            this.ctx.lineTo(40 + nameWidth, y + 4);
            this.ctx.stroke();

            // 价格（右侧白色）
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = 'bold 15px "Noto Sans SC", "Microsoft YaHei", sans-serif';
            this.ctx.textAlign = 'left';
            this.ctx.fillText(cat.price, 160, y);
        });

        // === 2. 中部样片展示区 (更大更紧凑, y: 200-1080) ===
        const cardX = 30;
        const cardY = 200;
        const cardWidth = W - 60;
        const cardHeight = 870; // 更大的照片区域
        const cardRadius = 16;
        const imgGap = 5;
        const imgCols = 3;
        const imgPad = 15;

        // 绘制白色圆角卡片（带锯齿顶部）
        this.ctx.fillStyle = '#ffffff';
        this.ctx.beginPath();

        // 左侧边
        this.ctx.moveTo(cardX, cardY + cardRadius);
        this.ctx.lineTo(cardX, cardY + cardHeight - cardRadius);
        this.ctx.quadraticCurveTo(cardX, cardY + cardHeight, cardX + cardRadius, cardY + cardHeight);

        // 底边
        this.ctx.lineTo(cardX + cardWidth - cardRadius, cardY + cardHeight);
        this.ctx.quadraticCurveTo(cardX + cardWidth, cardY + cardHeight, cardX + cardWidth, cardY + cardHeight - cardRadius);

        // 右侧边
        this.ctx.lineTo(cardX + cardWidth, cardY + cardRadius);
        this.ctx.quadraticCurveTo(cardX + cardWidth, cardY, cardX + cardWidth - cardRadius, cardY);

        // 顶部（锯齿/邮票齿边造型）
        const toothWidth = 12;
        const toothHeight = 8;
        const toothCount = Math.floor((cardWidth - cardRadius * 2) / toothWidth);
        this.ctx.lineTo(cardX + cardRadius + toothCount * toothWidth, cardY);

        for (let i = toothCount; i >= 0; i--) {
            const tx = cardX + cardRadius + i * toothWidth;
            this.ctx.lineTo(tx, cardY - toothHeight);
            this.ctx.lineTo(tx - toothWidth / 2, cardY);
        }

        this.ctx.closePath();
        this.ctx.fill();

        // 内部图片网格（3列，4:3比例）
        const gridX = cardX + imgPad;
        const gridY = cardY + imgPad + toothHeight;
        const gridWidth = cardWidth - imgPad * 2;
        const maxGridHeight = cardHeight - imgPad * 2 - toothHeight;

        const imgWidth = (gridWidth - imgGap * (imgCols - 1)) / imgCols;
        const imgHeight = imgWidth * 0.75; // 4:3 比例

        // 计算能显示多少行
        const maxRows = Math.floor((maxGridHeight + imgGap) / (imgHeight + imgGap));
        const maxPhotos = imgCols * maxRows;

        const photos = data.photos || [];

        for (let i = 0; i < maxPhotos; i++) {
            const col = i % imgCols;
            const row = Math.floor(i / imgCols);
            const x = gridX + col * (imgWidth + imgGap);
            const y = gridY + row * (imgHeight + imgGap);

            if (photos[i]) {
                try {
                    const img = await loadImage(photos[i].src);
                    this.ctx.save();
                    roundRect(this.ctx, x, y, imgWidth, imgHeight, 6, false, false);
                    this.ctx.clip();

                    const scale = Math.max(imgWidth / img.width, imgHeight / img.height);
                    const w = img.width * scale;
                    const h = img.height * scale;
                    this.ctx.drawImage(img, x + (imgWidth - w) / 2, y + (imgHeight - h) / 2, w, h);
                    this.ctx.restore();
                } catch (e) {
                    this.renderPlaceholder(x, y, imgWidth, imgHeight, i, colors);
                }
            } else {
                this.renderPlaceholder(x, y, imgWidth, imgHeight, i, colors);
            }
        }

        // === 3. 底部联系二维码区 (约13%, y: 1100-1280) ===
        const bottomY = 1100;
        const bottomH = 140;
        const bottomRadius = 14;

        // 深色圆角横条（使用配色方案的深色）
        this.ctx.fillStyle = bottomBarBg;
        roundRect(this.ctx, 25, bottomY, W - 50, bottomH, bottomRadius, true, false);

        // 左侧二维码
        const qrSize = 85;
        const qr1X = 55;
        const qr1Y = bottomY + 25;

        if (data.qrCodeImage) {
            try {
                const qrImg = await loadImage(data.qrCodeImage);
                this.ctx.save();
                roundRect(this.ctx, qr1X, qr1Y, qrSize, qrSize, 8, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg, qr1X, qr1Y, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = '#333';
                roundRect(this.ctx, qr1X, qr1Y, qrSize, qrSize, 8, true, false);
            }
        } else {
            this.ctx.fillStyle = '#333';
            roundRect(this.ctx, qr1X, qr1Y, qrSize, qrSize, 8, true, false);
        }

        // 左侧二维码右侧文字（可编辑）
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 16px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(data.scanPrompt || '扫码预约 · 先到先得', qr1X + qrSize + 12, qr1Y + 30);

        this.ctx.font = '14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.fillStyle = '#cccccc';
        this.ctx.fillText('微信: ' + (data.personal.wechat || 'photo_studio'), qr1X + qrSize + 12, qr1Y + 55);

        // 右侧二维码
        const qr2X = W - 55 - qrSize;
        const qr2Y = bottomY + 25;

        if (data.qrCodeImage2) {
            try {
                const qrImg2 = await loadImage(data.qrCodeImage2);
                this.ctx.save();
                roundRect(this.ctx, qr2X, qr2Y, qrSize, qrSize, 8, false, false);
                this.ctx.clip();
                this.ctx.drawImage(qrImg2, qr2X, qr2Y, qrSize, qrSize);
                this.ctx.restore();
            } catch (e) {
                this.ctx.fillStyle = '#333';
                roundRect(this.ctx, qr2X, qr2Y, qrSize, qrSize, 8, true, false);
            }
        } else {
            this.ctx.fillStyle = '#333';
            roundRect(this.ctx, qr2X, qr2Y, qrSize, qrSize, 8, true, false);
        }

        // 右侧二维码左侧文字
        this.ctx.fillStyle = '#aaaaaa';
        this.ctx.font = '13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
        this.ctx.textAlign = 'right';
        this.ctx.fillText('扫码看更多样片', qr2X - 12, qr2Y + 45);
    }

    // 辅助方法：调亮颜色
    lightenColor(hex, factor) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        const nr = Math.min(255, Math.round(r + (255 - r) * factor));
        const ng = Math.min(255, Math.round(g + (255 - g) * factor));
        const nb = Math.min(255, Math.round(b + (255 - b) * factor));
        return `#${nr.toString(16).padStart(2, '0')}${ng.toString(16).padStart(2, '0')}${nb.toString(16).padStart(2, '0')}`;
    }

}