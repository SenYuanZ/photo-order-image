/**
 * 工具函数
 */

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 生成唯一ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 异步加载图片
function loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

// 格式化价格显示
function formatPrice(price) {
    if (!price) return '¥0';
    if (price.includes('¥')) return price;
    return `¥${price}`;
}

// 显示提示消息
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// 圆角矩形绘制
function roundRect(ctx, x, y, width, height, radius, fill = true, stroke = false) {
    if (typeof radius === 'number') {
        radius = { tl: radius, tr: radius, br: radius, bl: radius };
    }

    ctx.beginPath();
    ctx.moveTo(x + radius.tl, y);
    ctx.lineTo(x + width - radius.tr, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius.tr);
    ctx.lineTo(x + width, y + height - radius.br);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius.br, y + height);
    ctx.lineTo(x + radius.bl, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius.bl);
    ctx.lineTo(x, y + radius.tl);
    ctx.quadraticCurveTo(x, y, x + radius.tl, y);
    ctx.closePath();

    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
}

// 配色方案配置
const colorSchemes = {
    A: {
        name: '紫蓝渐变',
        background: ['#667eea', '#764ba2'],
        leftBg: '#1a1a2e',
        rightBg: '#f8f9fa',
        accent: '#feca57',
        priceColor: '#ff6b6b',
        textDark: '#1a1a2e',
        textLight: '#ffffff'
    },
    B: {
        name: '专业蓝',
        background: ['#1e3c72', '#2a5298'],
        leftBg: '#0d1b2a',
        rightBg: '#e8f4f8',
        accent: '#4a90e2',
        priceColor: '#e74c3c',
        textDark: '#0d1b2a',
        textLight: '#ffffff'
    },
    C: {
        name: '优雅金',
        background: ['#2c3e50', '#34495e'],
        leftBg: '#1a1a1a',
        rightBg: '#faf9f6',
        accent: '#d4af37',
        priceColor: '#c0392b',
        textDark: '#1a1a1a',
        textLight: '#ffffff'
    },
    D: {
        name: '清新绿',
        background: ['#11998e', '#38ef7d'],
        leftBg: '#1a2f2a',
        rightBg: '#f0fff4',
        accent: '#27ae60',
        priceColor: '#e67e22',
        textDark: '#1a2f2a',
        textLight: '#ffffff'
    },
    E: {
        name: '浪漫粉',
        background: ['#ee9ca7', '#ffdde1'],
        leftBg: '#2d1f2f',
        rightBg: '#fff5f7',
        accent: '#e91e63',
        priceColor: '#ff5722',
        textDark: '#2d1f2f',
        textLight: '#ffffff'
    },
    F: {
        name: '极简灰',
        background: ['#434343', '#000000'],
        leftBg: '#1a1a1a',
        rightBg: '#f5f5f5',
        accent: '#95a5a6',
        priceColor: '#3498db',
        textDark: '#1a1a1a',
        textLight: '#ffffff'
    },
    G: {
        name: '暖橙色',
        background: ['#f12711', '#f5af19'],
        leftBg: '#2a1a1a',
        rightBg: '#fffaf0',
        accent: '#ff6b35',
        priceColor: '#d32f2f',
        textDark: '#2a1a1a',
        textLight: '#ffffff'
    },
    H: {
        name: '经典黑白',
        background: ['#000000', '#434343'],
        leftBg: '#000000',
        rightBg: '#ffffff',
        accent: '#ffffff',
        priceColor: '#000000',
        textDark: '#000000',
        textLight: '#ffffff'
    },
    I: {
        name: '樱花粉',
        background: ['#fbc2eb', '#a6c1ee'],
        leftBg: '#8b5a7d',
        rightBg: '#fff5f7',
        accent: '#ff6b9d',
        priceColor: '#e74c3c',
        textDark: '#5a3d4d',
        textLight: '#ffffff'
    },
    J: {
        name: '薄荷绿',
        background: ['#a8edea', '#fed6e3'],
        leftBg: '#4a7c6f',
        rightBg: '#f0fffd',
        accent: '#2ecc71',
        priceColor: '#e67e22',
        textDark: '#2d5a4a',
        textLight: '#ffffff'
    },
    K: {
        name: '夜空蓝',
        background: ['#0f2027', '#2c5364'],
        leftBg: '#0a1628',
        rightBg: '#e8f4f8',
        accent: '#00d2ff',
        priceColor: '#ff6b6b',
        textDark: '#0a1628',
        textLight: '#ffffff'
    },
    L: {
        name: '日落橙',
        background: ['#ff9a9e', '#fecfef'],
        leftBg: '#c0392b',
        rightBg: '#fff5f0',
        accent: '#ff6b35',
        priceColor: '#d32f2f',
        textDark: '#8b2500',
        textLight: '#ffffff'
    }
};

// 布局名称映射
const layoutNames = {
    A: '左右分栏式',
    B: '上下式',
    C: '卡片式',
    D: '网格式',
    E: '画廊式 (8:2)',
    F: '瀑布流式 (8:2)',
    G: '极简单列式 (8:2)',
    H: 'Cosplay海报 (9:16)',
    I: '二次元约拍海报 (9:16)'
};

// 竖版布局列表
const portraitLayouts = ['H', 'I'];

// 布局配置（每个布局支持的最大照片数）
const layoutConfig = {
    A: { maxPhotos: 12 },
    B: { maxPhotos: 4 },
    C: { maxPhotos: 16 },
    D: { maxPhotos: 13 },
    E: { maxPhotos: 8 },
    F: { maxPhotos: 8 },
    G: { maxPhotos: 8 },
    H: { maxPhotos: 20 },
    I: { maxPhotos: 15 }
};

// 智能列数计算
function calculateCols(maxPhotos) {
    if (maxPhotos <= 2) return 1;
    if (maxPhotos <= 4) return 2;
    if (maxPhotos <= 6) return 3;
    return 4; // 7-10 photos
}
