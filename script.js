// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. МАССИВ С ПРОЕКТАМИ 
    const projects = [
        {
            id: 1,
            title: 'Сайт кофейни',
            category: 'landing',
            description: 'Адаптивный лендинг с меню и формой бронирования столиков',
            imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=300&fit=crop',
            fallbackIcon: '☕',
            link: 'cafe.html'
        },
        {
            id: 2,
            title: 'Калькулятор',
            category: 'app',
            description: 'Приложение для расчета стоимости услуг с сохранением истории',
            imageUrl: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400&h=300&fit=crop',
            fallbackIcon: '🧮',
            link: '#'
        },
        {
            id: 3,
            title: 'Портфолио фотографа',
            category: 'landing',
            description: 'Галерея с фильтрацией по категориям и слайдером',
            imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop',
            fallbackIcon: '📷',
            link: '#'
        },
        {
            id: 4,
            title: 'Список задач',
            category: 'app',
            description: 'Todo-лист с сохранением задач в LocalStorage браузера',
            imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop',
            fallbackIcon: '✅',
            link: '#'
        },
        {
            id: 5,
            title: 'Интернет-магазин',
            category: 'landing',
            description: 'Каталог товаров с корзиной покупок и фильтрацией',
            imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=300&fit=crop',
            fallbackIcon: '🛍️',
            link: '#'
        },
        {
            id: 6,
            title: 'Погодное приложение',
            category: 'app',
            description: 'Прогноз погоды с использованием OpenWeather API',
            imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b0e?w=400&h=300&fit=crop',
            fallbackIcon: '🌤️',
            link: '#'
        }
    ];

    // 2. ПОЛУЧАЕМ ЭЛЕМЕНТЫ DOM
    const projectsContainer = document.getElementById('projectsContainer');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const contactButton = document.getElementById('contactButton');
    const modal = document.getElementById('modal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalOkButton = document.getElementById('modalOkButton');

    // 3. ФУНКЦИЯ ДЛЯ ОТОБРАЖЕНИЯ ПРОЕКТОВ С ИЗОБРАЖЕНИЯМИ
    function displayProjects(category) {
        // Очищаем контейнер
        projectsContainer.innerHTML = '';
        
        // Фильтруем проекты
        let filteredProjects;
        if (category === 'all') {
            filteredProjects = projects;
        } else {
            filteredProjects = projects.filter(function(project) {
                return project.category === category;
            });
        }
        
        // Создаем карточки проектов
        filteredProjects.forEach(function(project) {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            
            // Создаем контейнер для изображения
            const imageContainer = document.createElement('div');
            imageContainer.className = 'project-image';
            
            // Создаем элемент изображения
            const img = document.createElement('img');
            img.src = project.imageUrl;
            img.alt = project.title;
            img.className = 'project-img';
            img.loading = 'lazy'; // Ленивая загрузка для производительности
            
            // Обработка ошибки загрузки изображения
            img.onerror = function() {
                // Если картинка не загрузилась, скрываем её
                this.style.display = 'none';
                // Создаем запасной вариант с эмодзи
                const fallback = document.createElement('div');
                fallback.className = 'project-fallback';
                fallback.textContent = project.fallbackIcon || '🖼️';
                imageContainer.appendChild(fallback);
            };
            
            imageContainer.appendChild(img);
            
            // Создаем контейнер с информацией
            const infoContainer = document.createElement('div');
            infoContainer.className = 'project-info';
            
            // Определяем название категории
            const categoryName = project.category === 'landing' ? 'Лендинг' : 'Приложение';
            
            infoContainer.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <span class="project-category">${categoryName}</span>
                <a href="${project.link}" class="project-link" target="_blank">Посмотреть проект</a>
            `;
            
            projectCard.appendChild(imageContainer);
            projectCard.appendChild(infoContainer);
            projectsContainer.appendChild(projectCard);
        });
    }

    // 4. ОБРАБОТЧИКИ ДЛЯ КНОПОК ФИЛЬТРАЦИИ
    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Убираем класс active у всех кнопок
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Добавляем active на нажатую кнопку
            this.classList.add('active');
            
            // Получаем категорию и отображаем проекты
            const category = this.getAttribute('data-category');
            displayProjects(category);
        });
    });

    // 5. РАБОТА С МОДАЛЬНЫМ ОКНОМ
    
    // Функция открытия модального окна
    function openModal() {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    // Функция закрытия модального окна
    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    // Открываем при клике на кнопку "Написать мне"
    contactButton.addEventListener('click', openModal);
    
    // Закрываем при клике на крестик
    closeModalBtn.addEventListener('click', closeModal);
    
    // Закрываем при клике на кнопку OK
    modalOkButton.addEventListener('click', closeModal);
    
    // Закрываем при клике вне модального окна
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Закрываем по клавише ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });

    // 6. ПЛАВНЫЙ СКРОЛЛ ДЛЯ НАВИГАЦИИ
    document.querySelectorAll('nav a').forEach(function(link) {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            
            const sectionId = this.getAttribute('href');
            const section = document.querySelector(sectionId);
            
            if (section) {
                section.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 7. ИНИЦИАЛИЗАЦИЯ
    displayProjects('all');
    
    console.log('Сайт портфолио загружен с изображениями!');
});