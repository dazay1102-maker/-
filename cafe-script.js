// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. ДАННЫЕ МЕНЮ С ИЗОБРАЖЕНИЯМИ ()
    const menuItems = [
        {
            id: 1,
            name: 'Эспрессо',
            category: 'coffee',
            description: 'Классический итальянский кофе с насыщенным вкусом',
            price: 25000 + "сум" ,
            imageUrl: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=300&h=200&fit=crop',
            fallbackIcon: '☕'
        },
        {
            id: 2,
            name: 'Капучино',
            category: 'coffee',
            description: 'Эспрессо с молочной пенкой и какао',
            price: 300000 + "сум",
            imageUrl: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=300&h=200&fit=crop',
            fallbackIcon: '🥛'
        },
        {
            id: 3,
            name: 'Латте',
            category: 'coffee',
            description: 'Кофе с большим количеством молока',
            price: 150000 + "сум",
            imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop',
            fallbackIcon: '🥤'
        },
        {
            id: 4,
            name: 'Тирамису',
            category: 'dessert',
            description: 'Классический итальянский десерт с кофе и маскарпоне',
            price: 40000 + "сум",
            imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop',
            fallbackIcon: '🍰'
        },
        {
            id: 5,
            name: 'Чизкейк',
            category: 'dessert',
            description: 'Нежный сливочный чизкейк с ягодным соусом',
            price: 35000 + "сум",
            imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&h=200&fit=crop',
            fallbackIcon: '🧀'
        },
        {
            id: 6,
            name: 'Круассан',
            category: 'dessert',
            description: 'Свежий круассан с миндальным кремом',
            price: 45000 + "сум",
            imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=200&fit=crop',
            fallbackIcon: '🥐'
        },
        {
            id: 7,
            name: 'Сэндвич с индейкой',
            category: 'snack',
            description: 'Сэндвич с индейкой, сыром и овощами',
            price: 35000 + "сум",
            imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=200&fit=crop',
            fallbackIcon: '🥪'
        },
        {
            id: 8,
            name: 'Салат Цезарь',
            category: 'snack',
            description: 'Салат с курицей, пармезаном и соусом Цезарь',
            price: 50000 + "сум",
            imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=300&h=200&fit=crop',
            fallbackIcon: '🥗'
        }
    ];

    // 2. ПОЛУЧАЕМ ЭЛЕМЕНТЫ DOM
    const menuContainer = document.getElementById('menuContainer');
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    // Кнопки и модальные окна
    const orderButton = document.getElementById('orderButton');
    const bookingModal = document.getElementById('bookingModal');
    const successModal = document.getElementById('successModal');
    const closeBookingModal = document.getElementById('closeBookingModal');
    const closeSuccessModal = document.getElementById('closeSuccessModal');
    const successOkButton = document.getElementById('successOkButton');
    
    // Формы
    const bookingForm = document.getElementById('bookingForm');
    const contactForm = document.getElementById('contactForm');
    
    // Мобильное меню
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    // 3. ФУНКЦИЯ ОТОБРАЖЕНИЯ МЕНЮ С ИЗОБРАЖЕНИЯМИ
    function displayMenu(category) {
        // Очищаем контейнер
        menuContainer.innerHTML = '';
        
        // Фильтруем блюда
        let filteredItems;
        if (category === 'all') {
            filteredItems = menuItems;
        } else {
            filteredItems = menuItems.filter(function(item) {
                return item.category === category;
            });
        }
        
        // Создаем карточки блюд
        filteredItems.forEach(function(item) {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            
            // Создаем контейнер для изображения
            const imageContainer = document.createElement('div');
            imageContainer.className = 'menu-item-image';
            
            // Создаем элемент изображения
            const img = document.createElement('img');
            img.src = item.imageUrl;
            img.alt = item.name;
            img.className = 'menu-img';
            img.loading = 'lazy';
            
            // Обработка ошибки загрузки
            img.onerror = function() {
                this.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.className = 'menu-fallback';
                fallback.textContent = item.fallbackIcon;
                imageContainer.appendChild(fallback);
            };
            
            imageContainer.appendChild(img);
            
            // Категория на русском
            let categoryName = '';
            if (item.category === 'coffee') categoryName = 'Кофе';
            else if (item.category === 'dessert') categoryName = 'Десерт';
            else if (item.category === 'snack') categoryName = 'Закуска';
            
            // Создаем контейнер с информацией
            const infoContainer = document.createElement('div');
            infoContainer.className = 'menu-item-info';
            infoContainer.innerHTML = `
                <h3 class="menu-item-title">${item.name}</h3>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">${item.price} </span>
                    <span class="menu-item-category">${categoryName}</span>
                </div>
            `;
            
            menuItem.appendChild(imageContainer);
            menuItem.appendChild(infoContainer);
            menuContainer.appendChild(menuItem);
        });
    }

    // 4. ОБРАБОТЧИКИ КАТЕГОРИЙ МЕНЮ
    categoryButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            categoryButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            displayMenu(category);
        });
    });

    // 5. ФУНКЦИИ ДЛЯ МОДАЛЬНЫХ ОКОН
    
    function openBookingModal() {
        bookingModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    function closeBookingModalFunc() {
        bookingModal.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    function openSuccessModal(message) {
        const successMessage = document.getElementById('successMessage');
        if (message) {
            successMessage.textContent = message;
        }
        successModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    function closeSuccessModalFunc() {
        successModal.classList.remove('show');
        document.body.style.overflow = '';
    }

    // 6. ОБРАБОТЧИКИ МОДАЛЬНЫХ ОКОН
    
    if (orderButton) {
        orderButton.addEventListener('click', openBookingModal);
    }
    
    if (closeBookingModal) {
        closeBookingModal.addEventListener('click', closeBookingModalFunc);
    }
    
    if (closeSuccessModal) {
        closeSuccessModal.addEventListener('click', closeSuccessModalFunc);
    }
    
    if (successOkButton) {
        successOkButton.addEventListener('click', closeSuccessModalFunc);
    }
    
    if (bookingModal) {
        bookingModal.addEventListener('click', function(event) {
            if (event.target === bookingModal) {
                closeBookingModalFunc();
            }
        });
    }
    
    if (successModal) {
        successModal.addEventListener('click', function(event) {
            if (event.target === successModal) {
                closeSuccessModalFunc();
            }
        });
    }
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            if (bookingModal && bookingModal.classList.contains('show')) {
                closeBookingModalFunc();
            }
            if (successModal && successModal.classList.contains('show')) {
                closeSuccessModalFunc();
            }
        }
    });

    // 7. ОБРАБОТЧИК ФОРМЫ БРОНИРОВАНИЯ
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const name = document.getElementById('bookingName').value;
            const phone = document.getElementById('bookingPhone').value;
            const date = document.getElementById('bookingDate').value;
            const time = document.getElementById('bookingTime').value;
            const guests = document.getElementById('bookingGuests').value;
            
            if (!name || !phone || !date || !time || !guests) {
                alert('Пожалуйста, заполните все поля формы');
                return;
            }
            
            closeBookingModalFunc();
            bookingForm.reset();
            
            const successMessage = `Спасибо, ${name}! Ваш столик на ${date} в ${time} для ${guests} гостей успешно забронирован. Мы позвоним вам по номеру ${phone} для подтверждения.`;
            openSuccessModal(successMessage);
            
            console.log('Бронирование:', { name, phone, date, time, guests });
        });
    }

    // 8. ОБРАБОТЧИК ФОРМЫ ОБРАТНОЙ СВЯЗИ
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !message) {
                alert('Пожалуйста, заполните все поля формы');
                return;
            }
            
            contactForm.reset();
            
            openSuccessModal(`Спасибо, ${name}! Ваше сообщение отправлено. Мы ответим вам на email ${email} в ближайшее время.`);
            
            console.log('Сообщение:', { name, email, message });
        });
    }

    // 9. МОБИЛЬНОЕ МЕНЮ
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }
    
    const mobileLinks = document.querySelectorAll('.mobile-menu a');
    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
        });
    });

    // 10. ПЛАВНЫЙ СКРОЛЛ
    document.querySelectorAll('nav a, .mobile-menu a, .footer-links a').forEach(function(link) {
        link.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                event.preventDefault();
                
                const sectionId = href;
                const section = document.querySelector(sectionId);
                
                if (section) {
                    section.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 11. УСТАНОВКА МИНИМАЛЬНОЙ ДАТЫ ДЛЯ БРОНИРОВАНИЯ
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const minDate = `${year}-${month}-${day}`;
        dateInput.setAttribute('min', minDate);
    }

    // 12. ИНИЦИАЛИЗАЦИЯ
    displayMenu('all');
    
    console.log('Сайт кофейни "Аромат" загружен с изображениями!');
});

