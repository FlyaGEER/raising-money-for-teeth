// ========== Данные ==========
const CONFIG = {
    targetAmount: 500000,
    currentAmount: 275000,
    startDate: '2026-02-22',
    endDate: '2026-03-24', // 30 дней сбора
    cardNumber: '4441111074745203',
    cardOwner: 'Турык Артем',
    bankName: 'ПриватБанк',
    whatsapp: '+380501234567',
    telegram: '@artem_turyk',
    email: 'artem.fund@gmail.com'
};

// Последние донаты (пример)
const recentDonations = [
    { name: 'Анна', amount: 500, message: 'Одужуй, Артем!', time: '5 минут назад' },
    { name: 'Максим', amount: 1000, message: 'Здоров\'я тобі!', time: '15 минут назад' },
    { name: 'Елена', amount: 300, message: 'Тримайся!', time: '1 час назад' },
    { name: 'Дмитрий', amount: 2000, message: 'Збираємо далі!', time: '2 часа назад' },
    { name: 'Ольга', amount: 150, message: 'Нехай все буде добре', time: '3 часа назад' }
];

// ========== Инициализация ==========
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    startCountdown();
    loadRecentDonations();
    hidePreloader();
});

function initializeApp() {
    updateProgress();
    updateDailyIncrease();
    updateRemainingDays();
    setupAmountButtons();
}

// ========== Прелоадер ==========
function hidePreloader() {
    setTimeout(() => {
        document.body.classList.add('loaded');
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    }, 1500);
}

// ========== Прогресс ==========
function updateProgress() {
    const percent = (CONFIG.currentAmount / CONFIG.targetAmount) * 100;
    const progressFill = document.getElementById('progressFill');
    const currentAmountEl = document.getElementById('currentAmount');
    const progressPercent = document.getElementById('progressPercent');
    const remainingAmount = document.getElementById('remainingAmount');
    
    if (progressFill) {
        progressFill.style.width = percent + '%';
    }
    
    if (currentAmountEl) {
        currentAmountEl.textContent = formatMoney(CONFIG.currentAmount);
    }
    
    if (progressPercent) {
        progressPercent.textContent = Math.round(percent) + '%';
    }
    
    if (remainingAmount) {
        const remaining = CONFIG.targetAmount - CONFIG.currentAmount;
        remainingAmount.textContent = `осталось ${formatMoney(remaining)} ₴`;
    }
}

function updateDailyIncrease() {
    const dailyIncrease = document.getElementById('dailyIncrease');
    if (dailyIncrease) {
        const increase = Math.floor(Math.random() * 3000) + 1000;
        dailyIncrease.textContent = `+${formatMoney(increase)} ₴ сегодня`;
    }
}

// ========== Таймер ==========
function startCountdown() {
    const countdownTimer = document.getElementById('countdownTimer');
    const daysLeftEl = document.getElementById('daysLeft');
    
    if (!countdownTimer && !daysLeftEl) return;
    
    const endDate = new Date(CONFIG.endDate).getTime();
    
    function updateTimer() {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        
        if (countdownTimer) {
            countdownTimer.textContent = `${days} дней ${hours} часов`;
        }
        
        if (daysLeftEl) {
            daysLeftEl.textContent = days;
        }
        
        if (distance < 0) {
            clearInterval(timerInterval);
            if (countdownTimer) countdownTimer.textContent = 'Сбор завершен';
            if (daysLeftEl) daysLeftEl.textContent = '0';
        }
    }
    
    updateTimer();
    const timerInterval = setInterval(updateTimer, 60000);
}

// ========== Форматирование ==========
function formatMoney(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// ========== Кнопки сумм ==========
function setupAmountButtons() {
    document.querySelectorAll('.amount-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            document.getElementById('customAmount').value = this.dataset.amount;
        });
    });
}

// ========== Копирование ==========
function copyToClipboard(text, type = 'default') {
    navigator.clipboard.writeText(text).then(function() {
        showNotification('Скопировано!', 'Текст скопирован в буфер обмена', 'success');
    }).catch(function() {
        showNotification('Ошибка', 'Не удалось скопировать текст', 'error');
    });
}

function copyForwardMessage() {
    const message = document.getElementById('forwardMessage').textContent;
    copyToClipboard(message, 'message');
}

// ========== Платежные методы ==========
function showCrypto() {
    const details = document.getElementById('additionalDetails');
    details.innerHTML = `
        <div class="crypto-details">
            <h4 style="margin-bottom: 15px;">Криптовалюта</h4>
            <p style="margin-bottom: 10px;"><strong>BTC:</strong> 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa</p>
            <p style="margin-bottom: 10px;"><strong>ETH:</strong> 0x742d35Cc6634C0532925a3b844Bc454e4438f44e</p>
            <p style="margin-bottom: 10px;"><strong>USDT (TRC20):</strong> TXgh6jN7QqHqQqHqQqHqQqHqQqHqQqHqQq</p>
            <button class="copy-btn" onclick="copyToClipboard('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa')" style="margin-top: 10px;">
                <i class="fas fa-copy"></i> Копировать BTC
            </button>
        </div>
    `;
    details.style.display = 'block';
}

function showPayPal() {
    const details = document.getElementById('additionalDetails');
    details.innerHTML = `
        <div class="paypal-details">
            <h4 style="margin-bottom: 15px;">PayPal</h4>
            <p>Email: artem.fund@paypal.com</p>
            <p>Ссылка: paypal.me/artemfund</p>
            <button class="copy-btn" onclick="window.open('https://paypal.me/artemfund', '_blank')" style="margin-top: 10px;">
                <i class="fab fa-paypal"></i> Перейти на PayPal
            </button>
        </div>
    `;
    details.style.display = 'block';
}

function showBankTransfer() {
    const details = document.getElementById('additionalDetails');
    details.innerHTML = `
        <div class="bank-details">
            <h4 style="margin-bottom: 15px;">Банковский перевод</h4>
            <p><strong>Банк:</strong> ПриватБанк</p>
            <p><strong>Получатель:</strong> Турык Артем</p>
            <p><strong>IBAN:</strong> UA123456789012345678901234567</p>
            <p><strong>ЄДРПОУ:</strong> 12345678</p>
            <button class="copy-btn" onclick="copyToClipboard('UA123456789012345678901234567')" style="margin-top: 10px;">
                <i class="fas fa-copy"></i> Копировать IBAN
            </button>
        </div>
    `;
    details.style.display = 'block';
}

// ========== Социальные сети ==========
function shareFacebook() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Помогите Артему собрати 500 000 грн на лечение зубов!');
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank');
}

function shareTelegram() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Помогите Артему собрати 500 000 грн на лечение зубов!');
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
}

function shareWhatsApp() {
    const text = encodeURIComponent('Помогите Артему собрати 500 000 грн на лечение зубов! Ссылка на сбор: ' + window.location.href);
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

function shareTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Помогите Артему собрати 500 000 грн на лечение зубов!');
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
}

// ========== Донаты ==========
function loadRecentDonations() {
    const donationsList = document.getElementById('donationsList');
    if (!donationsList) return;
    
    donationsList.innerHTML = '';
    
    recentDonations.forEach(donation => {
        const donationItem = document.createElement('div');
        donationItem.className = 'donation-item';
        
        donationItem.innerHTML = `
            <div class="donation-avatar">${donation.name.charAt(0)}</div>
            <div class="donation-info">
                <div class="donation-name">${donation.name}</div>
                <div class="donation-message">${donation.message}</div>
            </div>
            <div class="donation-amount">${formatMoney(donation.amount)} ₴</div>
            <div class="donation-time">${donation.time}</div>
        `;
        
        donationsList.appendChild(donationItem);
    });
}

function showAllDonations() {
    alert('Все донаты можно посмотреть в Telegram канале: @artem_donations');
}

// ========== Уведомления ==========
function showNotification(title, message, type = 'success') {
    const container = document.getElementById('notificationContainer');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
    `;
    
    container.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========== Обновление дней ==========
function updateRemainingDays() {
    const daysLeft = document.getElementById('daysLeft');
    if (!daysLeft) return;
    
    const endDate = new Date(CONFIG.endDate);
    const now = new Date();
    const diffTime = endDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    daysLeft.textContent = Math.max(0, diffDays);
}

// ========== Обработчики событий ==========
function setupEventListeners() {
    // Звуковая волна
    const soundWave = document.querySelector('.sound-wave');
    if (soundWave) {
        soundWave.addEventListener('click', function() {
            this.style.opacity = this.style.opacity === '1' ? '0.5' : '1';
        });
    }
    
    // Скролл индикатор
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }
    
    // Закрытие уведомлений по клику
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('notification')) {
            e.target.remove();
        }
    });
}

// ========== Экспорт функций ==========
// Все функции уже глобальные, так как объявлены через function