function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
}

function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
}

// ------------------- ฟังก์ชันจัดการ Portfolio -------------------
let portfolioData = [];
let nextPortfolioId = 1;

function savePortfolioData() {
    localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
}

function renderPortfolio() {
    const container = document.getElementById('portfolio-management-list');
    if (!container) return;
    container.innerHTML = '';
    portfolioData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'portfolio-item-admin';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="item-details">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
            </div>
            <div class="item-actions">
                <button class="edit-btn" data-id="${item.id}" data-type="portfolio"><i class="fas fa-edit"></i> แก้ไข</button>
                <button class="delete-btn" data-id="${item.id}" data-type="portfolio"><i class="fas fa-trash-alt"></i> ลบ</button>
            </div>
        `;
        container.appendChild(div);
    });
    savePortfolioData();
}

function showPortfolioForm(item = null) {
    const formContainer = document.getElementById('portfolio-form-container');
    const formTitle = document.getElementById('form-title');
    const formDescription = document.getElementById('form-description');
    const formImageInput = document.getElementById('form-image');
    const imagePreview = document.getElementById('image-preview');

    formContainer.style.display = 'block';

    if (item) {
        formContainer.dataset.id = item.id;
        document.querySelector('#portfolio-form-container h4').innerText = 'แก้ไขผลงาน';
        formTitle.value = item.title;
        formDescription.value = item.description;
        imagePreview.src = item.image;
        imagePreview.style.display = 'block';
        formImageInput.required = false;
    } else {
        delete formContainer.dataset.id;
        document.querySelector('#portfolio-form-container h4').innerText = 'เพิ่มผลงานใหม่';
        formTitle.value = '';
        formDescription.value = '';
        formImageInput.value = '';
        imagePreview.src = '#';
        imagePreview.style.display = 'none';
        formImageInput.required = true;
    }
}

function hidePortfolioForm() {
    document.getElementById('portfolio-form-container').style.display = 'none';
}

function handlePortfolioFormSubmit(e) {
    e.preventDefault();
    const formContainer = e.target.closest('#portfolio-form-container');
    const id = formContainer.dataset.id ? parseInt(formContainer.dataset.id) : null;
    const title = document.getElementById('form-title').value;
    const description = document.getElementById('form-description').value;
    const imageFile = document.getElementById('form-image').files[0];
    let imageSrc;

    if (imageFile) {
        imageSrc = URL.createObjectURL(imageFile);
    } else if (id) {
        const currentItem = portfolioData.find(i => i.id === id);
        imageSrc = currentItem ? currentItem.image : '';
    } else {
        alert('กรุณาเลือกรูปภาพ');
        return;
    }

    if (id) {
        const item = portfolioData.find(i => i.id === id);
        if (item) {
            item.title = title;
            item.description = description;
            item.image = imageSrc;
        }
    } else {
        const newItem = {
            id: nextPortfolioId++,
            title: title,
            description: description,
            image: imageSrc
        };
        portfolioData.push(newItem);
    }

    renderPortfolio();
    hidePortfolioForm();
}

function deletePortfolioItem(id) {
    if (confirm('คุณต้องการลบผลงานนี้หรือไม่?')) {
        portfolioData = portfolioData.filter(item => item.id !== id);
        renderPortfolio();
        alert('ลบผลงานเรียบร้อยแล้ว');
    }
}

// ------------------- สิ้นสุดฟังก์ชันจัดการ Portfolio -------------------


// ------------------- ฟังก์ชันจัดการ Services -------------------
let servicesData = [];
let nextServiceId = 1;

function saveServicesData() {
    localStorage.setItem('servicesData', JSON.stringify(servicesData));
}

function renderServices() {
    const container = document.getElementById('service-management-list');
    if (!container) return;
    container.innerHTML = '';
    servicesData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'portfolio-item-admin';
        div.innerHTML = `
            <div class="service-icon-preview"><i class="${item.icon}"></i></div>
            <div class="item-details">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
            </div>
            <div class="item-actions">
                <button class="edit-btn" data-id="${item.id}" data-type="service"><i class="fas fa-edit"></i> แก้ไข</button>
                <button class="delete-btn" data-id="${item.id}" data-type="service"><i class="fas fa-trash-alt"></i> ลบ</button>
            </div>
        `;
        container.appendChild(div);
    });
    saveServicesData();
}

function showServiceForm(item = null) {
    const formContainer = document.getElementById('service-form-container');
    const formTitle = document.getElementById('service-title');
    const formDescription = document.getElementById('service-description');
    const formIcon = document.getElementById('service-icon');
    
    formContainer.style.display = 'block';

    if (item) {
        formContainer.dataset.id = item.id;
        document.querySelector('#service-form-container h4').innerText = 'แก้ไขบริการ';
        formTitle.value = item.title;
        formDescription.value = item.description;
        formIcon.value = item.icon;
    } else {
        delete formContainer.dataset.id;
        document.querySelector('#service-form-container h4').innerText = 'เพิ่มบริการใหม่';
        formTitle.value = '';
        formDescription.value = '';
        formIcon.value = '';
    }
}

function hideServiceForm() {
    document.getElementById('service-form-container').style.display = 'none';
}

function handleServiceFormSubmit(e) {
    e.preventDefault();
    const formContainer = e.target.closest('#service-form-container');
    const id = formContainer.dataset.id ? parseInt(formContainer.dataset.id) : null;
    const title = document.getElementById('service-title').value;
    const description = document.getElementById('service-description').value;
    const icon = document.getElementById('service-icon').value;

    if (id) {
        const item = servicesData.find(i => i.id === id);
        if (item) {
            item.title = title;
            item.description = description;
            item.icon = icon;
        }
    } else {
        const newItem = {
            id: nextServiceId++,
            title: title,
            description: description,
            icon: icon
        };
        servicesData.push(newItem);
    }
    
    renderServices();
    hideServiceForm();
}

function deleteServiceItem(id) {
    if (confirm('คุณต้องการลบบริการนี้หรือไม่?')) {
        servicesData = servicesData.filter(item => item.id !== id);
        renderServices();
        alert('ลบบริการเรียบร้อยแล้ว');
    }
}
// ------------------- สิ้นสุดฟังก์ชันจัดการ Services -------------------

document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();

    // ดึงข้อมูลจาก localStorage เมื่อหน้าโหลด
    const storedPortfolioData = localStorage.getItem('portfolioData');
    if (storedPortfolioData) {
        portfolioData = JSON.parse(storedPortfolioData);
        nextPortfolioId = portfolioData.length > 0 ? Math.max(...portfolioData.map(item => item.id)) + 1 : 1;
    }
    const storedServicesData = localStorage.getItem('servicesData');
    if (storedServicesData) {
        servicesData = JSON.parse(storedServicesData);
        nextServiceId = servicesData.length > 0 ? Math.max(...servicesData.map(item => item.id)) + 1 : 1;
    }

    renderPortfolio();
    renderServices();

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Event Listeners สำหรับ Portfolio
    const addPortfolioBtn = document.getElementById('add-portfolio-btn');
    if (addPortfolioBtn) {
        addPortfolioBtn.addEventListener('click', () => showPortfolioForm());
    }
    const portfolioForm = document.getElementById('portfolio-form');
    if (portfolioForm) {
        portfolioForm.addEventListener('submit', handlePortfolioFormSubmit);
    }
    const cancelPortfolioBtn = document.querySelector('#portfolio-form-container .cancel-btn');
    if (cancelPortfolioBtn) {
        cancelPortfolioBtn.addEventListener('click', hidePortfolioForm);
    }
    const formImageInput = document.getElementById('form-image');
    if (formImageInput) {
        formImageInput.addEventListener('change', function() {
            const file = this.files[0];
            const imagePreview = document.getElementById('image-preview');
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    imagePreview.src = e.target.result;
                    imagePreview.style.display = 'block';
                };
                reader.readAsDataURL(file);
            } else {
                imagePreview.src = '#';
                imagePreview.style.display = 'none';
            }
        });
    }

    // Event Listeners สำหรับ Services
    const addServiceBtn = document.getElementById('add-service-btn');
    if (addServiceBtn) {
        addServiceBtn.addEventListener('click', () => showServiceForm());
    }
    const serviceForm = document.getElementById('service-form');
    if (serviceForm) {
        serviceForm.addEventListener('submit', handleServiceFormSubmit);
    }
    const cancelServiceBtn = document.querySelector('#service-form-container .cancel-btn');
    if (cancelServiceBtn) {
        cancelServiceBtn.addEventListener('click', hideServiceForm);
    }
    
    // Event listener สำหรับปุ่มแก้ไขและลบ (ใช้ event delegation)
    document.addEventListener('click', function(e) {
        const editBtn = e.target.closest('.edit-btn');
        if (editBtn) {
            const id = parseInt(editBtn.dataset.id);
            const type = editBtn.dataset.type;
            if (type === 'portfolio') {
                const item = portfolioData.find(i => i.id === id);
                showPortfolioForm(item);
            } else if (type === 'service') {
                const item = servicesData.find(i => i.id === id);
                showServiceForm(item);
            }
        }
        const deleteBtn = e.target.closest('.delete-btn');
        if (deleteBtn) {
            const id = parseInt(deleteBtn.dataset.id);
            const type = deleteBtn.dataset.type;
            if (type === 'portfolio') {
                deletePortfolioItem(id);
            } else if (type === 'service') {
                deleteServiceItem(id);
            }
        }
    });
});