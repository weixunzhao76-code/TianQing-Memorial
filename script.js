// ==================== 页面加载和初始化 ====================

document.addEventListener('DOMContentLoaded', function() {
    createStars();
    addCandleInteraction();
    addScrollAnimations();
    playBackgroundMusic();
});

// ==================== 创建星星背景 ====================

function createStars() {
    const starsContainer = document.querySelector('.stars');
    const numberOfStars = 50;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const delay = Math.random() * 3;
        const duration = 2 + Math.random() * 2;
        
        star.style.left = x + '%';
        star.style.top = y + '%';
        star.style.animationDelay = delay + 's';
        star.style.animationDuration = duration + 's';
        
        starsContainer.appendChild(star);
    }
}

// ==================== 烛火互动 ====================

let candleClickCount = 0;
const maxCandles = 10;

function addCandleInteraction() {
    const candle = document.querySelector('.candle');
    const flameText = document.querySelector('.candle-container p');
    
    candle.addEventListener('click', function() {
        candleClickCount++;
        
        // 烛火闪烁效果
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
        
        // 创建心形粒子
        createHeartParticles(this);
        
        // 显示不同的消息
        updateCandleMessage();
        
        // 播放音效
        playCandleSound();
    });
}

function createHeartParticles(element) {
    const hearts = ['💙', '✨', '🌟', '💫', '⭐'];
    const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];
    
    for (let i = 0; i < 3; i++) {
        const particle = document.createElement('div');
        particle.textContent = randomHeart;
        particle.style.position = 'fixed';
        particle.style.pointerEvents = 'none';
        particle.style.fontSize = '20px';
        particle.style.left = element.offsetLeft + element.offsetWidth / 2 + 'px';
        particle.style.top = element.offsetTop + element.offsetHeight / 2 + 'px';
        particle.style.animation = `floatUp ${2 + Math.random()}s ease-out forwards`;
        particle.style.zIndex = '999';
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 2000);
    }
}

function updateCandleMessage() {
    const messages = [
        '为天青点亮一盏灯...',
        '天青，我在想你...',
        '你永远在我心中闪闪发光...',
        '希望天青在彩虹桥那边开心...',
        '我会永远记得你...',
        '天青，感谢有你的日子...',
        '蓝色的天青，飞向自由的天空...',
        '每一次点烛火，都是一次思念...',
        '你是最美的蓝色精灵...',
        '永远爱你，天青...'
    ];
    
    const messageElement = document.querySelector('.candle-container p');
    if (candleClickCount <= maxCandles) {
        messageElement.textContent = messages[candleClickCount - 1] || '永远爱你，天青 ❤️';
        messageElement.style.animation = 'fadeInOut 2s ease-in-out';
    }
}

// ==================== 滚动动画 ====================

function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    // 观察所有可以动画的元素
    document.querySelectorAll('.about-card, .memory-card, .words-content').forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// ==================== 音效系统 ====================

class SimpleAudioContext {
    constructor() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
        } catch (e) {
            console.log('Web Audio API 不可用');
            this.audioContext = null;
        }
    }

    playTone(frequency, duration, volume = 0.3) {
        if (!this.audioContext) return;

        try {
            const now = this.audioContext.currentTime;
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();

            osc.connect(gain);
            gain.connect(this.audioContext.destination);

            osc.frequency.value = frequency;
            osc.type = 'sine';

            gain.gain.setValueAtTime(volume, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + duration);

            osc.start(now);
            osc.stop(now + duration);
        } catch (e) {
            console.log('音效播放出错');
        }
    }

    playMelody(notes) {
        let delay = 0;
        notes.forEach(note => {
            setTimeout(() => this.playTone(note.freq, note.duration, note.volume || 0.2), delay * 1000);
            delay += note.duration + 0.1;
        });
    }
}

const audioContext = new SimpleAudioContext();

function playCandleSound() {
    // 播放温暖的音调序列
    const melody = [
        { freq: 262, duration: 0.3 },  // C
        { freq: 330, duration: 0.3 },  // E
        { freq: 392, duration: 0.4 }   // G
    ];
    audioContext.playMelody(melody);
}

function playBackgroundMusic() {
    // 页面加载时播放温暖的背景音乐（可选）
    // 这里不自动播放，以尊重用户的音频偏好
}

// ==================== CSS 动画定义（JavaScript 添加） ====================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: scale(0.8);
        }
        50% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0.8;
            transform: scale(1);
        }
    }

    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
`;
document.head.appendChild(style);

// ==================== 页面卸载时的提示 ====================

window.addEventListener('beforeunload', function(e) {
    // 可选：当离开页面时给予提示
});

// ==================== 监听页面焦点 ====================

document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        // 页面获得焦点时的处理
        console.log('欢迎回来！天青会永远在你心中。');
    }
});

// ==================== 页面花式交互 ====================

// 双击页面时创建漂浮的心形
document.addEventListener('dblclick', function(e) {
    if (e.target.tagName !== 'A' && e.target.tagName !== 'BUTTON') {
        createFloatingHeart(e.pageX, e.pageY);
    }
});

function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💙';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '30px';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'floatUp 3s ease-out forwards';
    heart.style.zIndex = '999';
    
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}

// ==================== 键盘快捷键 ====================

document.addEventListener('keydown', function(e) {
    // 按 C 键可以点亮烛火
    if (e.key.toLowerCase() === 'c') {
        document.querySelector('.candle').click();
    }
    
    // 按 R 键可以回到顶部
    if (e.key.toLowerCase() === 'r') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// ==================== 打印友好的控制台消息 ====================

console.log('%c天青永远是你心中的蓝色精灵', 'font-size: 20px; color: #42a5f5; font-weight: bold;');
console.log('%c💙 永远不会被遗忘 💙', 'font-size: 16px; color: #7e57c2; font-weight: bold;');
console.log('%c快捷键: 按 C 键点亮烛火 | 按 R 键回到顶部 | 双击页面创建心形', 'font-size: 12px; color: #999;');
