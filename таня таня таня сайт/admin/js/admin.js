// ===== AUTHENTICATION =====
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'tatiana2026'
};

let currentSection = 'dashboard';
let editingItem = null;
let editingType = null;

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_CREDENTIALS.username && 
        password === ADMIN_CREDENTIALS.password) {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'flex';
        localStorage.setItem('adminLoggedIn', 'true');
        initAdmin();
    } else {
        alert('Неверный логин или пароль!');
    }
}

function logout() {
    localStorage.removeItem('adminLoggedIn');
    location.reload();
}

// Check if already logged in
if (localStorage.getItem('adminLoggedIn') === 'true') {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'flex';
}

// ===== NAVIGATION =====
document.querySelectorAll('.nav-item[data-section]').forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Update active nav
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        
        // Show section
        const section = this.dataset.section;
        document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
        document.getElementById(section).classList.add('active');
        
        currentSection = section;
        updatePageTitle();
        
        // Load data for section
        if (section !== 'dashboard') {
            loadSectionData(section);
        }
    });
});

function updatePageTitle() {
    const titles = {
        dashboard: 'Панель управления',
        services: 'Управление услугами',
        portfolio: 'Управление портфолио',
        promos: 'Управление акциями',
        news: 'Управление новостями',
        faq: 'Управление FAQ'
    };
    document.getElementById('pageTitle').textContent = titles[currentSection] || 'Панель управления';
}

// ===== DATA MANAGEMENT =====
function loadData() {
    const saved = localStorage.getItem('salonData');
    return saved ? JSON.parse(saved) : getDefaultData();
}

function saveData(data) {
    localStorage.setItem('salonData', JSON.stringify(data));
}

function getDefaultData() {
    return {
        services: [
            { id: 1, title: 'Окрашивание волос', description: 'Профессиональное окрашивание на косметике Estel.', price: 'от 2500 ₽', icon: '🎨' },
            { id: 2, title: 'Стрижки и укладки', description: 'Женские и мужские стрижки, вечерние укладки.', price: 'от 800 ₽', icon: '✂️' },
            { id: 3, title: 'Маникюр и педикюр', description: 'Классический, аппаратный маникюр. Покрытие гель-лаком.', price: 'от 1200 ₽', icon: '💅' }
        ],
        portfolio: [
            { id: 1, category: 'color', title: 'Балаяж', image: 'https://via.placeholder.com/400x400/c9a96e/ffffff?text=Балаяж' },
            { id: 2, category: 'cut', title: 'Каре', image: 'https://via.placeholder.com/400x400/2d2d2d/ffffff?text=Каре' }
        ],
        promos: [
            { id: 1, badge: 'Акция', title: 'Первое посещение - скидка 20%', description: 'Для новых клиентов.', validUntil: '31 декабря 2026' }
        ],
        news: [
            { id: 1, date: '1 декабря 2026', title: 'Новогодние акции!', excerpt: 'Встречайте Новый год красиво!' }
        ],
        faq: [
            { id: 1, question: 'Как записаться?', answer: 'По телефону +7 (928) 417-53-57 или через WhatsApp.' }
        ]
    };
}

let salonData = loadData();

// ===== INITIALIZATION =====
function initAdmin() {
    updateStats();
}

function updateStats() {
    document.getElementById('statServices').textContent = salonData.services.length;
    document.getElementById('statPortfolio').textContent = salonData.portfolio.length;
    document.getElementById('statPromos').textContent = salonData.promos.length;
    document.getElementById('statNews').textContent = salonData.news.length;
}

function loadSectionData(section) {
    switch(section) {
        case 'services':
            renderServicesList();
            break;
        case 'portfolio':
            renderPortfolioList();
            break;
        case 'promos':
            renderPromosList();
            break;
        case 'news':
            renderNewsList();
            break;
        case 'faq':
            renderFAQList();
            break;
    }
}

// ===== RENDER FUNCTIONS =====
function renderServicesList() {
    const container = document.getElementById('servicesList');
    container.innerHTML = salonData.services.map(service => `
        <div class="item-card">
            <div class="item-info">
                <div class="item-title">${service.icon} ${service.title}</div>
                <div class="item-desc">${service.description}</div>
                <div class="item-price">${service.price}</div>
            </div>
            <div class="item-actions">
                <button class="btn-edit" onclick="editService(${service.id})">✏️ Редактировать</button>
                <button class="btn-danger" onclick="deleteService(${service.id})">🗑️ Удалить</button>
            </div>
        </div>
    `).join('');
}

function renderPortfolioList() {
    const container = document.getElementById('portfolioList');
    container.innerHTML = salonData.portfolio.map(item => `
        <div class="portfolio-card">
            <img src="${item.image}" alt="${item.title}">
            <div class="portfolio-card-content">
                <div class="portfolio-card-title">${item.title}</div>
                <div class="portfolio-card-category">${getCategoryName(item.category)}</div>
            </div>
            <div class="portfolio-card-actions">
                <button class="btn-edit" onclick="editPortfolioItem(${item.id})">✏️</button>
                <button class="btn-danger" onclick="deletePortfolioItem(${item.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function renderPromosList() {
    const container = document.getElementById('promosList');
    container.innerHTML = salonData.promos.map(promo => `
        <div class="item-card">
            <div class="item-info">
                <div class="item-title"><span style="background: #c9a96e; color: white; padding: 0.2rem 0.8rem; border-radius: 15px; font-size: 0.8rem;">${promo.badge}</span> ${promo.title}</div>
                <div class="item-desc">${promo.description}</div>
                <div class="item-desc" style="color: #c9a96e; margin-top: 0.3rem;">Действует до: ${promo.validUntil}</div>
            </div>
            <div class="item-actions">
                <button class="btn-edit" onclick="editPromo(${promo.id})">✏️ Редактировать</button>
                <button class="btn-danger" onclick="deletePromo(${promo.id})">🗑️ Удалить</button>
            </div>
        </div>
    `).join('');
}

function renderNewsList() {
    const container = document.getElementById('newsList');
    container.innerHTML = salonData.news.map(news => `
        <div class="item-card">
            <div class="item-info">
                <div class="item-title">${news.title}</div>
                <div class="item-desc" style="color: #c9a96e; margin-bottom: 0.3rem;">${news.date}</div>
                <div class="item-desc">${news.excerpt}</div>
            </div>
            <div class="item-actions">
                <button class="btn-edit" onclick="editNews(${news.id})">✏️ Редактировать</button>
                <button class="btn-danger" onclick="deleteNews(${news.id})">🗑️ Удалить</button>
            </div>
        </div>
    `).join('');
}

function renderFAQList() {
    const container = document.getElementById('faqList');
    container.innerHTML = salonData.faq.map(faq => `
        <div class="item-card">
            <div class="item-info">
                <div class="item-title">${faq.question}</div>
                <div class="item-desc">${faq.answer}</div>
            </div>
            <div class="item-actions">
                <button class="btn-edit" onclick="editFAQ(${faq.id})">✏️ Редактировать</button>
                <button class="btn-danger" onclick="deleteFAQ(${faq.id})">🗑️ Удалить</button>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const categories = {
        color: 'Окрашивание',
        cut: 'Стрижки',
        nails: 'Маникюр',
        brows: 'Брови'
    };
    return categories[category] || category;
}

// ===== ADD FUNCTIONS =====
function addService() {
    editingType = 'service';
    editingItem = null;
    document.getElementById('modalTitle').textContent = 'Добавить услугу';
    document.getElementById('editForm').innerHTML = `
        <label>Название:</label>
        <input type="text" id="editTitle" required>
        
        <label>Описание:</label>
        <textarea id="editDescription" required></textarea>
        
        <label>Цена:</label>
        <input type="text" id="editPrice" placeholder="например: от 2500 ₽" required>
        
        <label>Иконка (эмодзи):</label>
        <input type="text" id="editIcon" placeholder="например: ✂️" value="💇">
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

function addPortfolioItem() {
    editingType = 'portfolio';
    editingItem = null;
    document.getElementById('modalTitle').textContent = 'Добавить работу';
    document.getElementById('editForm').innerHTML = `
        <label>Название:</label>
        <input type="text" id="editTitle" required>
        
        <label>Категория:</label>
        <select id="editCategory" required>
            <option value="color">Окрашивание</option>
            <option value="cut">Стрижки</option>
            <option value="nails">Маникюр</option>
            <option value="brows">Брови</option>
        </select>
        
        <label>URL изображения:</label>
        <input type="url" id="editImage" placeholder="https://..." required>
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

function addPromo() {
    editingType = 'promo';
    editingItem = null;
    document.getElementById('modalTitle').textContent = 'Добавить акцию';
    document.getElementById('editForm').innerHTML = `
        <label>Бейдж:</label>
        <input type="text" id="editBadge" placeholder="например: Акция" required>
        
        <label>Заголовок:</label>
        <input type="text" id="editTitle" required>
        
        <label>Описание:</label>
        <textarea id="editDescription" required></textarea>
        
        <label>Действует до:</label>
        <input type="text" id="editValidUntil" placeholder="например: 31 декабря 2026" required>
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

function addNews() {
    editingType = 'news';
    editingItem = null;
    document.getElementById('modalTitle').textContent = 'Добавить новость';
    document.getElementById('editForm').innerHTML = `
        <label>Дата:</label>
        <input type="text" id="editDate" placeholder="например: 1 декабря 2026" required>
        
        <label>Заголовок:</label>
        <input type="text" id="editTitle" required>
        
        <label>Краткое описание:</label>
        <textarea id="editExcerpt" required></textarea>
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

function addFAQ() {
    editingType = 'faq';
    editingItem = null;
    document.getElementById('modalTitle').textContent = 'Добавить вопрос';
    document.getElementById('editForm').innerHTML = `
        <label>Вопрос:</label>
        <input type="text" id="editQuestion" required>
        
        <label>Ответ:</label>
        <textarea id="editAnswer" required></textarea>
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

// ===== EDIT FUNCTIONS =====
function editService(id) {
    const service = salonData.services.find(s => s.id === id);
    if (!service) return;
    
    editingType = 'service';
    editingItem = service;
    document.getElementById('modalTitle').textContent = 'Редактировать услугу';
    document.getElementById('editForm').innerHTML = `
        <label>Название:</label>
        <input type="text" id="editTitle" value="${service.title}" required>
        
        <label>Описание:</label>
        <textarea id="editDescription" required>${service.description}</textarea>
        
        <label>Цена:</label>
        <input type="text" id="editPrice" value="${service.price}" required>
        
        <label>Иконка (эмодзи):</label>
        <input type="text" id="editIcon" value="${service.icon}">
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить изменения</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

function editPortfolioItem(id) {
    const item = salonData.portfolio.find(p => p.id === id);
    if (!item) return;
    
    editingType = 'portfolio';
    editingItem = item;
    document.getElementById('modalTitle').textContent = 'Редактировать работу';
    document.getElementById('editForm').innerHTML = `
        <label>Название:</label>
        <input type="text" id="editTitle" value="${item.title}" required>
        
        <label>Категория:</label>
        <select id="editCategory" required>
            <option value="color" ${item.category === 'color' ? 'selected' : ''}>Окрашивание</option>
            <option value="cut" ${item.category === 'cut' ? 'selected' : ''}>Стрижки</option>
            <option value="nails" ${item.category === 'nails' ? 'selected' : ''}>Маникюр</option>
            <option value="brows" ${item.category === 'brows' ? 'selected' : ''}>Брови</option>
        </select>
        
        <label>URL изображения:</label>
        <input type="url" id="editImage" value="${item.image}" required>
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить изменения</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

function editPromo(id) {
    const promo = salonData.promos.find(p => p.id === id);
    if (!promo) return;
    
    editingType = 'promo';
    editingItem = promo;
    document.getElementById('modalTitle').textContent = 'Редактировать акцию';
    document.getElementById('editForm').innerHTML = `
        <label>Бейдж:</label>
        <input type="text" id="editBadge" value="${promo.badge}" required>
        
        <label>Заголовок:</label>
        <input type="text" id="editTitle" value="${promo.title}" required>
        
        <label>Описание:</label>
        <textarea id="editDescription" required>${promo.description}</textarea>
        
        <label>Действует до:</label>
        <input type="text" id="editValidUntil" value="${promo.validUntil}" required>
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить изменения</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

function editNews(id) {
    const news = salonData.news.find(n => n.id === id);
    if (!news) return;
    
    editingType = 'news';
    editingItem = news;
    document.getElementById('modalTitle').textContent = 'Редактировать новость';
    document.getElementById('editForm').innerHTML = `
        <label>Дата:</label>
        <input type="text" id="editDate" value="${news.date}" required>
        
        <label>Заголовок:</label>
        <input type="text" id="editTitle" value="${news.title}" required>
        
        <label>Краткое описание:</label>
        <textarea id="editExcerpt" required>${news.excerpt}</textarea>
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить изменения</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

function editFAQ(id) {
    const faq = salonData.faq.find(f => f.id === id);
    if (!faq) return;
    
    editingType = 'faq';
    editingItem = faq;
    document.getElementById('modalTitle').textContent = 'Редактировать вопрос';
    document.getElementById('editForm').innerHTML = `
        <label>Вопрос:</label>
        <input type="text" id="editQuestion" value="${faq.question}" required>
        
        <label>Ответ:</label>
        <textarea id="editAnswer" required>${faq.answer}</textarea>
        
        <button type="submit" class="btn-primary" style="margin-top: 1rem;">Сохранить изменения</button>
    `;
    document.getElementById('editModal').classList.add('active');
}

// ===== DELETE FUNCTIONS =====
function deleteService(id) {
    if (confirm('Удалить эту услугу?')) {
        salonData.services = salonData.services.filter(s => s.id !== id);
        saveData(salonData);
        renderServicesList();
        updateStats();
    }
}

function deletePortfolioItem(id) {
    if (confirm('Удалить эту работу?')) {
        salonData.portfolio = salonData.portfolio.filter(p => p.id !== id);
        saveData(salonData);
        renderPortfolioList();
        updateStats();
    }
}

function deletePromo(id) {
    if (confirm('Удалить эту акцию?')) {
        salonData.promos = salonData.promos.filter(p => p.id !== id);
        saveData(salonData);
        renderPromosList();
        updateStats();
    }
}

function deleteNews(id) {
    if (confirm('Удалить эту новость?')) {
        salonData.news = salonData.news.filter(n => n.id !== id);
        saveData(salonData);
        renderNewsList();
        updateStats();
    }
}

function deleteFAQ(id) {
    if (confirm('Удалить этот вопрос?')) {
        salonData.faq = salonData.faq.filter(f => f.id !== id);
        saveData(salonData);
        renderFAQList();
        updateStats();
    }
}

// ===== SAVE & SUBMIT =====
function handleEditSubmit(e) {
    e.preventDefault();
    
    const newItem = {
        id: editingItem ? editingItem.id : Date.now()
    };
    
    switch(editingType) {
        case 'service':
            newItem.title = document.getElementById('editTitle').value;
            newItem.description = document.getElementById('editDescription').value;
            newItem.price = document.getElementById('editPrice').value;
            newItem.icon = document.getElementById('editIcon').value || '💇';
            
            if (editingItem) {
                const index = salonData.services.findIndex(s => s.id === editingItem.id);
                salonData.services[index] = newItem;
            } else {
                salonData.services.push(newItem);
            }
            renderServicesList();
            break;
            
        case 'portfolio':
            newItem.title = document.getElementById('editTitle').value;
            newItem.category = document.getElementById('editCategory').value;
            newItem.image = document.getElementById('editImage').value;
            
            if (editingItem) {
                const index = salonData.portfolio.findIndex(p => p.id === editingItem.id);
                salonData.portfolio[index] = newItem;
            } else {
                salonData.portfolio.push(newItem);
            }
            renderPortfolioList();
            break;
            
        case 'promo':
            newItem.badge = document.getElementById('editBadge').value;
            newItem.title = document.getElementById('editTitle').value;
            newItem.description = document.getElementById('editDescription').value;
            newItem.validUntil = document.getElementById('editValidUntil').value;
            
            if (editingItem) {
                const index = salonData.promos.findIndex(p => p.id === editingItem.id);
                salonData.promos[index] = newItem;
            } else {
                salonData.promos.push(newItem);
            }
            renderPromosList();
            break;
            
        case 'news':
            newItem.date = document.getElementById('editDate').value;
            newItem.title = document.getElementById('editTitle').value;
            newItem.excerpt = document.getElementById('editExcerpt').value;
            
            if (editingItem) {
                const index = salonData.news.findIndex(n => n.id === editingItem.id);
                salonData.news[index] = newItem;
            } else {
                salonData.news.push(newItem);
            }
            renderNewsList();
            break;
            
        case 'faq':
            newItem.question = document.getElementById('editQuestion').value;
            newItem.answer = document.getElementById('editAnswer').value;
            
            if (editingItem) {
                const index = salonData.faq.findIndex(f => f.id === editingItem.id);
                salonData.faq[index] = newItem;
            } else {
                salonData.faq.push(newItem);
            }
            renderFAQList();
            break;
    }
    
    saveData(salonData);
    updateStats();
    closeEditModal();
}

function saveAllData() {
    saveData(salonData);
    alert('✅ Все данные сохранены!');
}

function closeEditModal() {
    document.getElementById('editModal').classList.remove('active');
    editingItem = null;
    editingType = null;
}

// Close modal on Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeEditModal();
    }
});
