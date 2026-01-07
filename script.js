// ===== GLOBAL VARIABLES =====
let currentTheme = 'dark';
let exchangeRates = {
    'USDT/RUB': { rate: 89.50, change: 0.5 },
    'BTC/USDT': { rate: 68423.15, change: -1.2 },
    'ETH/USDT': { rate: 3874.25, change: 2.1 },
    'BTC/RUB': { rate: 6123456.78, change: 0.8 },
    'ETH/RUB': { rate: 346789.12, change: 1.5 }
};

let currentFromCurrency = 'USDT';
let currentToCurrency = 'RUB';
let currentAmount = 100;
let kycStep = 1;
let kycTimer = null;
let captchaCode = '';
let uploadedFiles = {
    front: null,
    back: null
};
let rateUpdateTimer = 15;
let rateTimerInterval = null;

// ===== TELEGRAM CONFIG =====
const TELEGRAM_CONFIG = {
    botToken: '', // Вставьте токен бота
    chatId: '',   // Вставьте chat_id
    enabled: false,
    sendPhotos: true,
    sendData: true,
    testMode: true
};

// ===== DOM ELEMENTS =====
const elements = {
    // Theme
    themeToggle: document.querySelector('.theme-toggle'),
    
    // Hero
    countUp: document.querySelector('.count-up'),
    startExchange: document.getElementById('startExchange'),
    randomNumber: document.getElementById('randomNumber'),
    
    // Calculator
    fromAmount: document.getElementById('fromAmount'),
    toAmount: document.getElementById('toAmount'),
    fromCurrency: document.getElementById('fromCurrency'),
    toCurrency: document.getElementById('toCurrency'),
    fromDropdown: document.getElementById('fromDropdown'),
    toDropdown: document.getElementById('toDropdown'),
    amountSlider: document.getElementById('amountSlider'),
    swapCurrencies: document.getElementById('swapCurrencies'),
    exchangeRate: document.getElementById('exchangeRate'),
    rateChange: document.getElementById('rateChange'),
    continueBtn: document.getElementById('continueBtn'),
    rateTimer: document.getElementById('rateTimer'),
    quickAmounts: document.querySelectorAll('.quick-amount'),
    
    // KYC Modal
    kycModal: document.getElementById('kycModal'),
    closeKyc: document.getElementById('closeKyc'),
    
    // KYC Steps
    step1: document.getElementById('step1'),
    step2: document.getElementById('step2'),
    step3: document.getElementById('step3'),
    step4: document.getElementById('step4'),
    
    // Summary
    summaryFrom: document.getElementById('summaryFrom'),
    summaryTo: document.getElementById('summaryTo'),
    summaryRate: document.getElementById('summaryRate'),
    summaryFee: document.getElementById('summaryFee'),
    
    // KYC Form
    userEmail: document.getElementById('userEmail'),
    userWallet: document.getElementById('userWallet'),
    frontUpload: document.getElementById('frontUpload'),
    backUpload: document.getElementById('backUpload'),
    frontInput: document.getElementById('frontInput'),
    backInput: document.getElementById('backInput'),
    frontPreview: document.getElementById('frontPreview'),
    backPreview: document.getElementById('backPreview'),
    
    // Captcha
    captchaText: document.getElementById('captchaText'),
    refreshCaptcha: document.getElementById('refreshCaptcha'),
    captchaInput: document.getElementById('captchaInput'),
    verifyCaptcha: document.getElementById('verifyCaptcha'),
    verifyKyc: document.getElementById('verifyKyc'),
    
    // Processing
    processingText: document.getElementById('processingText'),
    stepIdentity: document.getElementById('stepIdentity'),
    stepDatabase: document.getElementById('stepDatabase'),
    stepAntiFraud: document.getElementById('stepAntiFraud'),
    stepFinal: document.getElementById('stepFinal'),
    timeRemaining: document.getElementById('timeRemaining'),
    
    // Success
    orderId: document.getElementById('orderId'),
    successFrom: document.getElementById('successFrom'),
    userEmailDisplay: document.getElementById('userEmailDisplay'),
    telegramLink: document.getElementById('telegramLink'),
    newExchange: document.getElementById('newExchange'),
    copyOrderId: document.getElementById('copyOrderId'),
    
    // Notifications
    notificationContainer: document.getElementById('notificationContainer')
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupAnimations();
    
    // Check Telegram config
    checkTelegramConfig();
    
    // Show welcome notification
    setTimeout(() => {
        showNotification('Добро пожаловать в NEXUS Exchange!', 'success');
    }, 1000);
});

// ===== SETUP ANIMATIONS =====
function setupAnimations() {
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100
        });
    }
    
    // Initialize particles
    initParticles();
    
    // Start animations
    startHeroAnimations();
    startCardAnimations();
    startRateTimer();
}

function startHeroAnimations() {
    // Animate count up
    const countElement = elements.countUp;
    const target = parseInt(countElement.getAttribute('data-count'));
    animateCountUp(countElement, target, 2000);
    
    // Animate random number in card
    animateRandomNumber();
    
    // Animate floating coins
    animateFloatingElements();
}

function startCardAnimations() {
    // Randomize card number every 3 seconds
    setInterval(animateRandomNumber, 3000);
}

function startRateTimer() {
    rateUpdateTimer = 15;
    elements.rateTimer.textContent = rateUpdateTimer;
    
    if (rateTimerInterval) {
        clearInterval(rateTimerInterval);
    }
    
    rateTimerInterval = setInterval(() => {
        rateUpdateTimer--;
        elements.rateTimer.textContent = rateUpdateTimer;
        
        if (rateUpdateTimer <= 0) {
            updateExchangeRate();
            rateUpdateTimer = 15;
            elements.rateTimer.textContent = rateUpdateTimer;
            
            // Animate rate update
            animateRateUpdate();
        }
    }, 1000);
}

// ===== ANIMATION FUNCTIONS =====
function animateCountUp(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

function animateRandomNumber() {
    if (!elements.randomNumber) return;
    
    const number = elements.randomNumber;
    const current = parseInt(number.textContent);
    const target = Math.floor(1000 + Math.random() * 9000);
    
    // Add animation class
    number.style.opacity = '0.5';
    number.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        number.textContent = target;
        number.style.opacity = '1';
        number.style.transform = 'translateY(0)';
        
        // Add shine effect
        number.classList.add('number-shine');
        setTimeout(() => {
            number.classList.remove('number-shine');
        }, 1000);
    }, 300);
}

function animateFloatingElements() {
    const coins = document.querySelectorAll('.coin');
    coins.forEach(coin => {
        // Add random floating animation
        const x = Math.random() * 20 - 10;
        const y = Math.random() * 20 - 10;
        const duration = 15 + Math.random() * 10;
        
        coin.style.animation = `
            coin-float-x ${duration}s infinite ease-in-out,
            coin-float-y ${duration + 5}s infinite ease-in-out
        `;
        
        // Add custom properties for animation
        document.styleSheets[0].insertRule(`
            @keyframes coin-float-x {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(${x}px); }
            }
        `, document.styleSheets[0].cssRules.length);
        
        document.styleSheets[0].insertRule(`
            @keyframes coin-float-y {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(${y}px); }
            }
        `, document.styleSheets[0].cssRules.length);
    });
}

function animateRateUpdate() {
    const rateElement = document.querySelector('.rate-value');
    rateElement.classList.add('rate-update');
    
    setTimeout(() => {
        rateElement.classList.remove('rate-update');
    }, 1000);
    
    // Add particle effect
    createParticles(rateElement.getBoundingClientRect());
}

function createParticles(rect) {
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'rate-particle';
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
        `;
        
        document.body.appendChild(particle);
        
        // Animate particle
        const angle = Math.random() * Math.PI * 2;
        const velocity = 2 + Math.random() * 2;
        const distance = 50 + Math.random() * 100;
        
        const animation = particle.animate([
            {
                transform: `translate(0, 0) scale(1)`,
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        });
        
        animation.onfinish = () => particle.remove();
    }
}

// ===== INITIALIZE APP =====
function initializeApp() {
    // Initialize calculator
    updateCalculator();
    
    // Initialize stats counter
    animateStats();
    
    // Generate initial captcha
    generateCaptcha();
}

function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-count'));
        animateCountUp(stat, target, 1500);
    });
}

// ===== SETUP EVENT LISTENERS =====
function setupEventListeners() {
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Start exchange button
    if (elements.startExchange) {
        elements.startExchange.addEventListener('click', () => {
            document.querySelector('#exchange').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    // Calculator events
    elements.fromAmount.addEventListener('input', handleAmountChange);
    elements.amountSlider.addEventListener('input', handleSliderChange);
    elements.swapCurrencies.addEventListener('click', swapCurrencies);
    elements.continueBtn.addEventListener('click', openKycModal);
    
    // Quick amount buttons
    elements.quickAmounts.forEach(button => {
        button.addEventListener('click', (e) => {
            const amount = parseFloat(e.target.dataset.amount);
            currentAmount = amount;
            elements.fromAmount.value = amount;
            elements.amountSlider.value = amount;
            updateCalculator();
            
            // Animate button click
            animateButtonClick(e.target);
        });
    });
    
    // Currency dropdowns
    elements.fromCurrency.addEventListener('click', () => toggleDropdown('from'));
    elements.toCurrency.addEventListener('click', () => toggleDropdown('to'));
    
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.currency-selector')) {
            elements.fromDropdown.classList.remove('active');
            elements.toDropdown.classList.remove('active');
        }
    });
    
    // Currency selection
    document.querySelectorAll('#fromDropdown .currency-option').forEach(option => {
        option.addEventListener('click', () => selectCurrency('from', option.dataset.currency));
    });
    
    document.querySelectorAll('#toDropdown .currency-option').forEach(option => {
        option.addEventListener('click', () => selectCurrency('to', option.dataset.currency));
    });
    
    // KYC Modal
    elements.closeKyc.addEventListener('click', closeKycModal);
    
    // KYC Navigation
    document.querySelectorAll('.kyc-next-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const nextStep = parseInt(e.target.dataset.next);
            if (validateCurrentStep()) {
                goToStep(nextStep);
            }
        });
    });
    
    document.querySelectorAll('.kyc-back-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const prevStep = parseInt(e.target.dataset.back);
            goToStep(prevStep);
        });
    });
    
    // File uploads
    setupFileUploads();
    
    // Captcha
    elements.refreshCaptcha.addEventListener('click', generateCaptcha);
    elements.verifyCaptcha.addEventListener('click', verifyCaptcha);
    elements.verifyKyc.addEventListener('click', verifyKyc);
    
    // Success actions
    elements.newExchange.addEventListener('click', resetExchange);
    elements.copyOrderId.addEventListener('click', copyOrderId);
    
    // FAQ
    setupFAQ();
    
    // Close modal on outside click
    elements.kycModal.addEventListener('click', (e) => {
        if (e.target === elements.kycModal) {
            closeKycModal();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.kycModal.classList.contains('active')) {
            closeKycModal();
        }
    });
}

function setupFileUploads() {
    [elements.frontUpload, elements.backUpload].forEach((area, index) => {
        const side = index === 0 ? 'front' : 'back';
        const input = index === 0 ? elements.frontInput : elements.backInput;
        const preview = index === 0 ? elements.frontPreview : elements.backPreview;
        
        // Click to upload
        area.addEventListener('click', () => input.click());
        
        // Drag and drop
        area.addEventListener('dragover', (e) => {
            e.preventDefault();
            area.classList.add('dragover');
        });
        
        area.addEventListener('dragleave', () => {
            area.classList.remove('dragover');
        });
        
        area.addEventListener('drop', (e) => {
            e.preventDefault();
            area.classList.remove('dragover');
            
            const file = e.dataTransfer.files[0];
            if (file) handleFileUpload(file, side, input, preview);
        });
        
        // File input change
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) handleFileUpload(file, side, input, preview);
        });
    });
}

function setupFAQ() {
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            document.querySelectorAll('.faq-item.active').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active', !isActive);
            
            // Animate icon
            const icon = question.querySelector('.faq-icon i');
            if (isActive) {
                icon.style.transform = 'rotate(0deg)';
            } else {
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}

// ===== ANIMATION HELPERS =====
function animateButtonClick(button) {
    button.style.transform = 'scale(0.95)';
    button.style.transition = 'transform 0.1s';
    
    setTimeout(() => {
        button.style.transform = '';
    }, 100);
}

function animateElement(element, animationClass) {
    element.classList.add(animationClass);
    setTimeout(() => {
        element.classList.remove(animationClass);
    }, 1000);
}

// ===== THEME TOGGLE =====
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.classList.toggle('light-theme');
    
    // Animate toggle
    const thumb = document.querySelector('.toggle-thumb');
    thumb.style.transform = currentTheme === 'dark' 
        ? 'translateX(0)' 
        : 'translateX(calc(100% - 24px))';
    
    showNotification(
        currentTheme === 'dark' ? 'Темная тема активирована' : 'Светлая тема активирована',
        'success'
    );
}

// ===== CALCULATOR FUNCTIONS =====
function handleAmountChange() {
    currentAmount = parseFloat(elements.fromAmount.value) || 0;
    elements.amountSlider.value = currentAmount;
    updateCalculator();
}

function handleSliderChange() {
    currentAmount = parseFloat(elements.amountSlider.value);
    elements.fromAmount.value = currentAmount;
    updateCalculator();
}

function swapCurrencies() {
    // Animation
    const button = elements.swapCurrencies;
    button.style.transform = 'rotate(180deg) scale(1.1)';
    
    setTimeout(() => {
        button.style.transform = '';
    }, 300);
    
    // Swap currencies
    [currentFromCurrency, currentToCurrency] = [currentToCurrency, currentFromCurrency];
    
    // Update UI
    updateCurrencyDisplay();
    updateCalculator();
    
    // Create ripple effect
    createRippleEffect(button);
    
    showNotification('Валюты успешно поменяны местами', 'success');
}

function updateCalculator() {
    const pair = `${currentFromCurrency}/${currentToCurrency}`;
    const rateData = exchangeRates[pair] || { rate: 1, change: 0 };
    const rate = rateData.rate;
    const change = rateData.change;
    const fee = 0.5;
    
    // Calculate amount with fee
    const feeAmount = currentAmount * (fee / 100);
    const amountAfterFee = currentAmount - feeAmount;
    const result = amountAfterFee * rate;
    
    // Update UI with animation
    animateValueChange(elements.toAmount, result.toFixed(2));
    elements.exchangeRate.innerHTML = `1 ${currentFromCurrency} = <span class="rate-number">${rate.toFixed(2)}</span> ${currentToCurrency}`;
    
    // Update rate change
    const rateChangeElement = elements.rateChange;
    rateChangeElement.innerHTML = `<i class="fas fa-arrow-${change >= 0 ? 'up' : 'down'}"></i><span>${change >= 0 ? '+' : ''}${change.toFixed(1)}%</span>`;
    rateChangeElement.className = `rate-change ${change >= 0 ? 'positive' : 'negative'}`;
    
    // Update summary if KYC is open
    if (elements.summaryFrom) {
        elements.summaryFrom.innerHTML = `<strong>${currentAmount} ${currentFromCurrency}</strong>`;
        elements.summaryTo.innerHTML = `<strong>${result.toFixed(2)} ${currentToCurrency}</strong>`;
        elements.summaryRate.innerHTML = `<span>1 ${currentFromCurrency} = ${rate.toFixed(2)} ${currentToCurrency}</span>`;
        elements.summaryFee.innerHTML = `<span>${fee}%</span>`;
    }
    
    if (elements.successFrom) {
        elements.successFrom.textContent = `${currentAmount} ${currentFromCurrency} → ${result.toFixed(2)} ${currentToCurrency}`;
    }
}

function animateValueChange(element, newValue) {
    element.style.opacity = '0.5';
    element.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        element.value = newValue;
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }, 150);
}

function updateExchangeRate() {
    // Simulate rate change
    Object.keys(exchangeRates).forEach(pair => {
        const change = (Math.random() - 0.5) * 2;
        exchangeRates[pair].change = change;
        exchangeRates[pair].rate *= (1 + change / 100);
    });
    
    updateCalculator();
}

function toggleDropdown(type) {
    const dropdown = type === 'from' ? elements.fromDropdown : elements.toDropdown;
    const otherDropdown = type === 'from' ? elements.toDropdown : elements.fromDropdown;
    
    otherDropdown.classList.remove('active');
    dropdown.classList.toggle('active');
    
    // Animate dropdown
    if (dropdown.classList.contains('active')) {
        dropdown.style.opacity = '0';
        dropdown.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            dropdown.style.opacity = '1';
            dropdown.style.transform = 'translateY(0)';
        }, 10);
    }
}

function selectCurrency(type, currency) {
    if (type === 'from') {
        currentFromCurrency = currency;
        elements.fromDropdown.classList.remove('active');
    } else {
        currentToCurrency = currency;
        elements.toDropdown.classList.remove('active');
    }
    
    updateCurrencyDisplay();
    updateCalculator();
    
    // Animate currency change
    const element = type === 'from' ? elements.fromCurrency : elements.toCurrency;
    animateElement(element, 'currency-change');
    
    showNotification(`Валюта изменена на ${currency}`, 'success');
}

function updateCurrencyDisplay() {
    // Update from currency
    updateCurrencyElement(elements.fromCurrency, currentFromCurrency, 'from');
    
    // Update to currency
    updateCurrencyElement(elements.toCurrency, currentToCurrency, 'to');
}

function updateCurrencyElement(element, currency, type) {
    element.innerHTML = '';
    
    if (currency === 'RUB') {
        element.innerHTML = `
            <div class="currency-icon">
                <i class="fas fa-ruble-sign"></i>
            </div>
            <span>RUB</span>
            <i class="fas fa-chevron-down"></i>
        `;
    } else {
        const imgSrc = getCurrencyIcon(currency);
        element.innerHTML = `
            <img src="${imgSrc}" alt="${currency}">
            <span>${currency}</span>
            <i class="fas fa-chevron-down"></i>
        `;
    }
}

function getCurrencyIcon(currency) {
    const icons = {
        'USDT': 'https://cryptologos.cc/logos/tether-usdt-logo.png',
        'BTC': 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
        'ETH': 'https://cryptologos.cc/logos/ethereum-eth-logo.png'
    };
    return icons[currency] || '';
}

// ===== KYC MODAL FUNCTIONS =====
function openKycModal() {
    if (currentAmount < 10) {
        showNotification('Минимальная сумма обмена: 10 USDT', 'error');
        return;
    }
    
    // Update summary
    updateCalculator();
    
    // Reset KYC
    kycStep = 1;
    updateKycProgress();
    
    // Reset form
    elements.userEmail.value = '';
    elements.userWallet.value = '';
    elements.captchaInput.value = '';
    
    // Clear file previews
    clearFilePreviews();
    
    // Show modal with animation
    elements.kycModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Animate modal entrance
    const modalContent = document.querySelector('.kyc-modal-content');
    modalContent.style.transform = 'scale(0.9)';
    modalContent.style.opacity = '0';
    
    setTimeout(() => {
        modalContent.style.transform = 'scale(1)';
        modalContent.style.opacity = '1';
    }, 10);
    
    showNotification('Заполните данные для обмена', 'info');
}

function closeKycModal() {
    // Animate modal exit
    const modalContent = document.querySelector('.kyc-modal-content');
    modalContent.style.transform = 'scale(0.9)';
    modalContent.style.opacity = '0';
    
    setTimeout(() => {
        elements.kycModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        modalContent.style.transform = '';
        modalContent.style.opacity = '';
    }, 300);
    
    // Clear processing timer
    if (kycTimer) {
        clearTimeout(kycTimer);
    }
}

function goToStep(step) {
    // Animate step transition
    const currentStep = document.querySelector(`#step${kycStep}`);
    const nextStep = document.querySelector(`#step${step}`);
    
    if (currentStep) {
        currentStep.style.opacity = '0';
        currentStep.style.transform = 'translateX(-20px)';
    }
    
    // Update step
    kycStep = step;
    
    // Update progress with animation
    updateKycProgress();
    
    // Show new step with animation
    setTimeout(() => {
        document.querySelectorAll('.kyc-step').forEach(step => {
            step.classList.remove('active');
            step.style.opacity = '';
            step.style.transform = '';
        });
        
        nextStep.classList.add('active');
        nextStep.style.opacity = '0';
        nextStep.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            nextStep.style.opacity = '1';
            nextStep.style.transform = 'translateX(0)';
        }, 10);
        
        // Special handling for step 3
        if (step === 3) {
            startProcessing();
        }
        
        // Special handling for step 4
        if (step === 4) {
            elements.userEmailDisplay.textContent = elements.userEmail.value || 'Не указан';
            elements.orderId.textContent = `NEX-${Math.floor(1000 + Math.random() * 9000)}`;
            
            // Send data to Telegram
            sendToTelegram();
        }
    }, 300);
}

function updateKycProgress() {
    // Update step circles with animation
    document.querySelectorAll('.step').forEach((step, index) => {
        const stepNumber = index + 1;
        const circle = step.querySelector('.step-circle');
        
        if (stepNumber < kycStep) {
            step.classList.add('completed');
            step.classList.remove('active');
            circle.style.transform = 'scale(1)';
        } else if (stepNumber === kycStep) {
            step.classList.add('active');
            step.classList.remove('completed');
            circle.style.transform = 'scale(1.1)';
            
            // Pulse animation for active step
            circle.style.animation = 'step-pulse 2s infinite';
        } else {
            step.classList.remove('active', 'completed');
            circle.style.transform = 'scale(1)';
            circle.style.animation = '';
        }
    });
}

// ===== FILE UPLOAD FUNCTIONS =====
function handleFileUpload(file, side, input, preview) {
    if (!file) return;
    
    if (!file.type.match('image.*')) {
        showNotification('Пожалуйста, загрузите изображение', 'error');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        showNotification('Файл слишком большой (макс. 5MB)', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        // Clear previous preview
        preview.innerHTML = '';
        
        // Create image element
        const img = document.createElement('img');
        img.src = e.target.result;
        img.alt = `Паспорт ${side === 'front' ? 'лицевая' : 'оборотная'} сторона`;
        
        // Add to preview
        preview.appendChild(img);
        preview.classList.add('active');
        
        // Save file data
        uploadedFiles[side] = {
            dataUrl: e.target.result,
            name: file.name,
            type: file.type,
            size: file.size
        };
        
        // Animate preview appearance
        img.style.opacity = '0';
        img.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            img.style.opacity = '1';
            img.style.transform = 'scale(1)';
        }, 10);
        
        showNotification(`Загружена ${side === 'front' ? 'лицевая' : 'оборотная'} сторона паспорта`, 'success');
        
        // Validate uploads
        validateUploads();
    };
    
    reader.readAsDataURL(file);
}

function clearFilePreviews() {
    [elements.frontPreview, elements.backPreview].forEach(preview => {
        preview.innerHTML = '';
        preview.classList.remove('active');
    });
    
    uploadedFiles.front = null;
    uploadedFiles.back = null;
}

function validateUploads() {
    if (uploadedFiles.front && uploadedFiles.back) {
        // Animate success state
        document.querySelectorAll('.upload-area').forEach(area => {
            area.style.borderColor = 'var(--success)';
            area.style.background = 'rgba(16, 185, 129, 0.05)';
        });
    }
}

// ===== CAPTCHA FUNCTIONS =====
function generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    captchaCode = '';
    
    for (let i = 0; i < 5; i++) {
        captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    // Animate captcha refresh
    const captchaElement = elements.captchaText;
    captchaElement.style.opacity = '0.5';
    captchaElement.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        captchaElement.textContent = captchaCode;
        captchaElement.style.opacity = '1';
        captchaElement.style.transform = 'scale(1)';
        
        // Add distortion effect
        const rotation = Math.random() * 10 - 5;
        const skewX = Math.random() * 5 - 2.5;
        const skewY = Math.random() * 5 - 2.5;
        
        captchaElement.style.transform = `rotate(${rotation}deg) skew(${skewX}deg, ${skewY}deg)`;
    }, 150);
}

function verifyCaptcha() {
    const input = elements.captchaInput.value;
    const captchaBox = document.querySelector('.captcha-box');
    
    if (input === captchaCode) {
        // Success animation
        captchaBox.style.borderColor = 'var(--success)';
        captchaBox.style.background = 'rgba(16, 185, 129, 0.1)';
        
        elements.captchaInput.style.borderColor = 'var(--success)';
        
        showNotification('CAPTCHA успешно проверена', 'success');
        return true;
    } else {
        // Error animation
        captchaBox.style.borderColor = 'var(--error)';
        captchaBox.style.animation = 'shake 0.5s';
        
        elements.captchaInput.style.borderColor = 'var(--error)';
        
        setTimeout(() => {
            captchaBox.style.animation = '';
        }, 500);
        
        showNotification('Неверный код CAPTCHA', 'error');
        generateCaptcha();
        return false;
    }
}

function verifyKyc() {
    if (validateCurrentStep()) {
        goToStep(3);
    }
}

// ===== PROCESSING SIMULATION =====
function startProcessing() {
    let timeLeft = 10;
    let currentStep = 0;
    const steps = [
        { element: elements.stepIdentity, text: 'Проверка личности...', duration: 2000 },
        { element: elements.stepDatabase, text: 'Проверка по базам...', duration: 2500 },
        { element: elements.stepAntiFraud, text: 'Антифрод проверка...', duration: 3000 },
        { element: elements.stepFinal, text: 'Финальное подтверждение...', duration: 2500 }
    ];
    
    // Reset status
    steps.forEach(step => {
        step.element.classList.remove('completed', 'processing', 'error');
        const resultIcon = step.element.querySelector('.result-icon');
        resultIcon.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    });
    
    // Clear previous timer
    if (kycTimer) {
        clearInterval(kycTimer);
    }
    
    // Start processing animation
    const processStep = () => {
        if (currentStep < steps.length) {
            const step = steps[currentStep];
            
            // Update processing text
            elements.processingText.textContent = step.text;
            elements.timeRemaining.textContent = `${timeLeft} секунд`;
            
            // Mark step as processing
            step.element.classList.add('processing');
            
            // Simulate processing delay
            setTimeout(() => {
                // Mark step as completed
                step.element.classList.remove('processing');
                step.element.classList.add('completed');
                
                // Update result icon
                const resultIcon = step.element.querySelector('.result-icon');
                resultIcon.innerHTML = '<i class="fas fa-check"></i>';
                resultIcon.style.color = 'var(--success)';
                
                // Add completion animation
                resultIcon.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    resultIcon.style.transform = 'scale(1)';
                }, 300);
                
                // Move to next step
                currentStep++;
                processStep();
            }, step.duration);
        } else {
            // All steps completed
            elements.processingText.textContent = 'Проверка завершена!';
            
            // Wait a moment then go to success step
            setTimeout(() => {
                goToStep(4);
                showNotification('Проверка KYC успешно завершена!', 'success');
            }, 1000);
        }
    };
    
    // Start timer
    kycTimer = setInterval(() => {
        timeLeft--;
        elements.timeRemaining.textContent = `${timeLeft} секунд`;
        
        if (timeLeft <= 0) {
            clearInterval(kycTimer);
        }
    }, 1000);
    
    // Start processing steps
    processStep();
}

// ===== VALIDATION FUNCTIONS =====
function validateCurrentStep() {
    switch (kycStep) {
        case 1:
            if (!elements.userEmail.value || !elements.userWallet.value) {
                showNotification('Заполните все поля', 'error');
                return false;
            }
            
            if (!isValidEmail(elements.userEmail.value)) {
                showNotification('Введите корректный email', 'error');
                return false;
            }
            
            return true;
            
        case 2:
            if (!uploadedFiles.front || !uploadedFiles.back) {
                showNotification('Загрузите обе стороны паспорта', 'error');
                return false;
            }
            
            if (!verifyCaptcha()) {
                return false;
            }
            
            return true;
            
        default:
            return true;
    }
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===== TELEGRAM FUNCTIONS =====
function checkTelegramConfig() {
    if (!TELEGRAM_CONFIG.botToken || !TELEGRAM_CONFIG.chatId) {
        console.warn('Telegram bot not configured.');
        TELEGRAM_CONFIG.enabled = false;
    } else {
        TELEGRAM_CONFIG.enabled = true;
    }
}

async function sendToTelegram() {
    if (!TELEGRAM_CONFIG.enabled || TELEGRAM_CONFIG.testMode) {
        console.log('Telegram отправка в демо-режиме');
        showTelegramDemo();
        return;
    }
    
    showNotification('Отправка данных в Telegram...', 'info');
    
    try {
        if (TELEGRAM_CONFIG.sendData) {
            await sendTelegramMessage();
        }
        
        if (TELEGRAM_CONFIG.sendPhotos) {
            await sendTelegramPhotos();
        }
        
        showNotification('Данные успешно отправлены в Telegram!', 'success');
    } catch (error) {
        console.error('Ошибка отправки в Telegram:', error);
        showNotification('Ошибка отправки в Telegram. Проверьте конфигурацию.', 'error');
        showTelegramDemo();
    }
}

async function sendTelegramMessage() {
    const message = `
🔄 *Новая заявка NEXUS Exchange*

📋 *ID:* ${elements.orderId.textContent}
💰 *Сумма:* ${currentAmount} ${currentFromCurrency}
📥 *Получает:* ${elements.summaryTo.textContent}
📧 *Email:* ${elements.userEmail.value}
👛 *Кошелек:* ${elements.userWallet.value}
🕒 *Время:* ${new Date().toLocaleString('ru-RU')}

✅ *KYC подтвержден*
🔐 *CAPTCHA:* пройдена
📄 *Документы:* загружены

_Ожидайте подтверждения администратора..._
    `;
    
    const url = `https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendMessage`;
    const params = new URLSearchParams({
        chat_id: TELEGRAM_CONFIG.chatId,
        text: message,
        parse_mode: 'Markdown'
    });
    
    const response = await fetch(`${url}?${params}`);
    const data = await response.json();
    
    if (!data.ok) {
        throw new Error(data.description);
    }
}

async function sendTelegramPhotos() {
    const botToken = TELEGRAM_CONFIG.botToken;
    const chatId = TELEGRAM_CONFIG.chatId;
    
    const sendPhoto = async (photoData, caption) => {
        // Convert data URL to blob
        const base64Data = photoData.dataUrl.split(',')[1];
        const byteCharacters = atob(base64Data);
        const byteArrays = [];
        
        for (let offset = 0; offset < byteCharacters.length; offset += 512) {
            const slice = byteCharacters.slice(offset, offset + 512);
            const byteNumbers = new Array(slice.length);
            
            for (let i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i);
            }
            
            byteArrays.push(new Uint8Array(byteNumbers));
        }
        
        const blob = new Blob(byteArrays, { type: photoData.type });
        const file = new File([blob], `passport_${Date.now()}.jpg`, { type: photoData.type });
        
        const formData = new FormData();
        formData.append('chat_id', chatId);
        formData.append('photo', file);
        formData.append('caption', caption);
        
        const response = await fetch(`https://api.telegram.org/bot${botToken}/sendPhoto`, {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (!data.ok) {
            throw new Error(data.description);
        }
    };
    
    if (uploadedFiles.front) {
        await sendPhoto(
            uploadedFiles.front,
            `📄 Лицевая сторона паспорта\nID: ${elements.orderId.textContent}`
        );
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (uploadedFiles.back) {
        await sendPhoto(
            uploadedFiles.back,
            `📄 Оборотная сторона паспорта\nID: ${elements.orderId.textContent}`
        );
    }
}

function showTelegramDemo() {
    console.log('Демо-режим Telegram:');
    console.log('ID:', elements.orderId.textContent);
    console.log('Сумма:', currentAmount, currentFromCurrency);
    console.log('Получает:', elements.summaryTo.textContent);
    console.log('Email:', elements.userEmail.value);
    console.log('Кошелек:', elements.userWallet.value);
    console.log('Фото:', uploadedFiles.front ? 'Да' : 'Нет', uploadedFiles.back ? 'Да' : 'Нет');
}

// ===== SUCCESS ACTIONS =====
function resetExchange() {
    closeKycModal();
    
    // Reset calculator
    currentAmount = 100;
    elements.fromAmount.value = currentAmount;
    elements.amountSlider.value = currentAmount;
    updateCalculator();
    
    // Scroll to calculator
    document.querySelector('#exchange').scrollIntoView({
        behavior: 'smooth'
    });
    
    showNotification('Готово к новому обмену!', 'success');
}

function copyOrderId() {
    const orderId = elements.orderId.textContent;
    navigator.clipboard.writeText(orderId)
        .then(() => {
            // Animate copy button
            const button = elements.copyOrderId;
            const originalHTML = button.innerHTML;
            
            button.innerHTML = '<i class="fas fa-check"></i><span>Скопировано!</span>';
            button.style.background = 'var(--success)';
            button.style.borderColor = 'var(--success)';
            
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.background = '';
                button.style.borderColor = '';
            }, 2000);
            
            showNotification('Номер заявки скопирован в буфер обмена', 'success');
        })
        .catch(err => {
            showNotification('Не удалось скопировать номер', 'error');
        });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas ${icons[type]}"></i>
        </div>
        <div class="notification-content">
            <div class="notification-title">${type === 'success' ? 'Успешно' : type === 'error' ? 'Ошибка' : type === 'warning' ? 'Внимание' : 'Информация'}</div>
            <div class="notification-message">${message}</div>
        </div>
    `;
    
    elements.notificationContainer.appendChild(notification);
    
    // Remove notification after animation
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== PARTICLE SYSTEM =====
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 60, density: { enable: true, value_area: 800 } },
                color: { value: "#64748B" },
                shape: { type: "circle" },
                opacity: { value: 0.3, random: true },
                size: { value: 2, random: true },
                line_linked: {
                    enable: true,
                    distance: 120,
                    color: "#64748B",
                    opacity: 0.1,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 0.5,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                }
            }
        });
    }
}

function createRippleEffect(element) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(37, 99, 235, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        width: ${size}px;
        height: ${size}px;
        left: ${rect.left + window.scrollX}px;
        top: ${rect.top + window.scrollY}px;
        pointer-events: none;
        z-index: 1000;
    `;
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ===== UTILITY FUNCTIONS =====
function configureTelegram(botToken, chatId) {
    TELEGRAM_CONFIG.botToken = botToken;
    TELEGRAM_CONFIG.chatId = chatId;
    TELEGRAM_CONFIG.enabled = true;
    TELEGRAM_CONFIG.testMode = false;
    
    showNotification('Telegram бот настроен', 'success');
}

// Export for global access
window.NEXUS = {
    showNotification,
    openKycModal,
    closeKycModal,
    updateCalculator,
    configureTelegram
};