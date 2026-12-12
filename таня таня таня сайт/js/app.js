// ===== DATA MANAGEMENT =====
const defaultData = {
    services: [
        {
            id: 1,
            title: 'Окрашивание волос',
            description: 'Профессиональное окрашивание на косметике Estel. Однотонное, мелирование, балаяж, шатуш.',
            price: 'от 2500 ₽',
            icon: '🎨'
        },
        {
            id: 2,
            title: 'Стрижки и укладки',
            description: 'Женские и мужские стрижки, вечерние укладки, кератиновое выпрямление.',
            price: 'от 800 ₽',
            icon: '✂️'
        },
        {
            id: 3,
            title: 'Маникюр и педикюр',
            description: 'Классический, аппаратный маникюр. Покрытие гель-лаком, дизайн ногтей.',
            price: 'от 1200 ₽',
            icon: '💅'
        },
        {
            id: 4,
            title: 'Брови и ресницы',
            description: 'Коррекция и окрашивание бровей, ламинирование, наращивание ресниц.',
            price: 'от 600 ₽',
            icon: '👁️'
        },
        {
            id: 5,
            title: 'Уходовые процедуры',
            description: 'SPA-уход для волос, восстановление, питание и увлажнение.',
            price: 'от 1500 ₽',
            icon: '✨'
        },
        {
            id: 6,
            title: 'Макияж',
            description: 'Дневной, вечерний, свадебный макияж. Обучение макияжу.',
            price: 'от 1500 ₽',
            icon: '💄'
        }
    ],
    portfolio: [
        { id: 1, category: 'color', title: 'Балаяж', image: 'https://via.placeholder.com/400x400/c9a96e/ffffff?text=Балаяж' },
        { id: 2, category: 'cut', title: 'Каре', image: 'https://via.placeholder.com/400x400/2d2d2d/ffffff?text=Каре' },
        { id: 3, category: 'nails', title: 'Дизайн', image: 'https://via.placeholder.com/400x400/e8d5b0/2d2d2d?text=Маникюр' },
        { id: 4, category: 'brows', title: 'Ламинирование', image: 'https://via.placeholder.com/400x400/4a4a4a/ffffff?text=Брови' },
        { id: 5, category: 'color', title: 'Мелирование', image: 'https://via.placeholder.com/400x400/c9a96e/ffffff?text=Мелирование' },
        { id: 6, category: 'cut', title: 'Пикси', image: 'https://via.placeholder.com/400x400/2d2d2d/ffffff?text=Пикси' }
    ],
    promos: [
        {
            id: 1,
            badge: 'Акция',
            title: 'Первое посещение - скидка 20%',
            description: 'Для новых клиентов действует скидка 20% на все услуги салона.',
            validUntil: '31 декабря 2026'
        },
        {
            id: 2,
            badge: 'Выгодно',
            title: 'Комплекс "Красота"',
            description: 'Стрижка + окрашивание + укладка по специальной цене 3500 ₽ вместо 4500 ₽.',
            validUntil: 'до конца месяца'
        },
        {
            id: 3,
            badge: 'Подарок',
            title: 'Приведи подругу',
            description: 'Приходите с подругой и получите скидку 15% каждой на следующую услугу.',
            validUntil: 'постоянная акция'
        }
    ],
    news: [
        {
            id: 1,
            date: '1 декабря 2026',
            title: 'Новогодние акции!',
            excerpt: 'Встречайте Новый год красиво! Специальные предложения на декабрьские записи.'
        },
        {
            id: 2,
            date: '15 ноября 2026',
            title: 'Новая коллекция Estel',
            excerpt: 'Мы обновили ассортимент профессиональной косметики. Теперь доступны новые оттенки.'
        },
        {
            id: 3,
            date: '1 ноября 2026',
            title: 'Расширение графика',
            excerpt: 'Теперь мы работаем ежедневно с 9:00 до 21:00 без выходных!'
        }
    ],
    faq: [
        {
            id: 1,
            question: 'Как записаться в салон?',
            answer: 'Вы можете записаться по телефону +7 (928) 417-53-57, через WhatsApp или заполнив форму на сайте.'
        },
        {
            id: 2,
            question: 'Какие способы оплаты принимаете?',
            answer: 'Мы принимаем наличные, банковские карты (Visa, MasterCard, МИР), а также оплату через СБП.'
        },
        {
            id: 3,
            question: 'Нужно ли приходить заранее?',
            answer: 'Рекомендуем приходить за 5-10 минут до назначенного времени. При опоздании более чем на 15 минут запись может быть отменена.'
        },
        {
            id: 4,
            question: 'Есть ли парковка?',
            answer: 'Да, рядом с салоном есть бесплатная парковка для клиентов.'
        },
        {
            id: 5,
            question: 'Можно ли отменить запись?',
            answer: 'Да, вы можете отменить или перенести запись не менее чем за 24 часа до назначенного времени.'
        }
    ]
};

// Load data from localStorage or use defaults
function loadData() {
    const saved = localStorage.getItem('salonData');
    return saved ? JSON.parse(saved) : defaultData;
}

function saveData(data) {
    localStorage.setItem('salonData', JSON.stringify(data));
}

// ===== RENDER FUNCTIONS =====
let currentData = loadData();

function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;
    
    grid.innerHTML = currentData.services.map(service => `
        <div class="service-card">
            <div class="service-img">${service.icon}</div>
            <div class="service-content">
                <h3 class="service-title">${service.title}</h3>
                <p class="service-desc">${service.description}</p>
                <div class="service-price">${service.price}</div>
            </div>
        </div>
    `).join('');
}

function renderPortfolio(filter = 'all') {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;
    
    const items = filter === 'all' 
        ? currentData.portfolio 
        : currentData.portfolio.filter(item => item.category === filter);
    
    grid.innerHTML = items.map(item => `
        <div class="portfolio-item" onclick="openLightbox('${item.image}')">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="portfolio-overlay">
                <span>${item.title}</span>
            </div>
        </div>
    `).join('');
}

function renderPromos() {
    const grid = document.getElementById('promoGrid');
    if (!grid) return;
    
    grid.innerHTML = currentData.promos.map(promo => `
        <div class="promo-card">
            <span class="promo-badge">${promo.badge}</span>
            <h3 class="promo-title">${promo.title}</h3>
            <p class="promo-desc">${promo.description}</p>
            <div class="promo-valid">Действует до: ${promo.validUntil}</div>
        </div>
    `).join('');
}

function renderNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    
    grid.innerHTML = currentData.news.map(news => `
        <div class="news-card">
            <div class="news-img"></div>
            <div class="news-content">
                <div class="news-date">${news.date}</div>
                <h3 class="news-title">${news.title}</h3>
                <p class="news-excerpt">${news.excerpt}</p>
            </div>
        </div>
    `).join('');
}

function renderFAQ() {
    const list = document.getElementById('faqList');
    if (!list) return;
    
    list.innerHTML = currentData.faq.map((item, index) => `
        <div class="faq-item" onclick="toggleFAQ(${index})">
            <div class="faq-question">
                <span>${item.question}</span>
                <span class="faq-icon">+</span>
            </div>
            <div class="faq-answer">${item.answer}</div>
        </div>
    `).join('');
}

// ===== INTERACTIVE FUNCTIONS =====
function toggleFAQ(index) {
    const items = document.querySelectorAll('.faq-item');
    items[index].classList.toggle('active');
}

function openModal(title) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modal').classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

function handleSubmit(e) {
    e.preventDefault();
    alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');
    closeModal();
    e.target.reset();
}

function openLightbox(src) {
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightbox').classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

// Portfolio filters
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        renderPortfolio(e.target.dataset.filter);
    }
});

// Close modal on Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
        closeLightbox();
    }
});

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    renderServices();
    renderPortfolio();
    renderPromos();
    renderNews();
    renderFAQ();
});

// Export data for admin panel
window.getSalonData = function() {
    return currentData;
};

window.updateSalonData = function(newData) {
    currentData = newData;
    saveData(newData);
    renderServices();
    renderPortfolio();
    renderPromos();
    renderNews();
    renderFAQ();
};
