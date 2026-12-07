/* =========================
   ДАННЫЕ ДЛЯ ПОРТФОЛИО
   ========================= */
const portfolioItems = [
    { img: 'img/work1.jpg',  label: 'Свадебный',   alt: 'Свадебный макияж' },
    { img: 'img/work2.jpg',  label: 'Вечерний',    alt: 'Вечерний макияж' },
    { img: 'img/work3.jpg',  label: 'Editorial',   alt: 'Editorial макияж' },
    { img: 'img/work4.jpg',  label: 'Свадебный',   alt: 'Свадебный образ' },
    { img: 'img/work5.jpg',  label: 'Natural',     alt: 'Естественный макияж' },
    { img: 'img/work6.jpg',  label: 'Вечерний',    alt: 'Вечерний образ' },
    { img: 'img/work7.jpg',  label: 'Editorial',   alt: 'Съёмка' },
    { img: 'img/work8.jpg',  label: 'Свадебный',   alt: 'Невеста' },
    { img: 'img/work9.jpg',  label: 'Natural',     alt: 'Дневной макияж' }
];

function renderPortfolio() {
    const grid = document.getElementById('portfolioGrid');
    let html = '';
    portfolioItems.forEach(item => {
        html += `
            <div class="portfolio-item" data-img="${item.img}" data-alt="${item.alt}">
                <img src="${item.img}" alt="${item.alt}" loading="lazy"
                     onerror="this.style.opacity=0.25; this.alt='Фото: ${item.img}'">
                <div class="overlay">
                    <span class="portfolio-label">${item.label}</span>
                </div>
            </div>`;
    });
    grid.innerHTML = html;

    grid.querySelectorAll('.portfolio-item').forEach(card => {
        card.addEventListener('click', () => {
            openLightbox(card.dataset.img, card.dataset.alt);
        });
    });
}

/* =========================
   ЛАЙТБОКС
   ========================= */
function openLightbox(src, alt) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    img.src = src;
    img.alt = alt || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

/* =========================
   ИНИЦИАЛИЗАЦИЯ
   ========================= */
document.addEventListener('DOMContentLoaded', () => {
    renderPortfolio();

    // Мобильное меню
    const burger = document.querySelector('.burger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');

    function openMobileMenu() {
        mobileMenu.classList.add('open');
        mobileMenuBackdrop.classList.add('active');
        burger.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeMobileMenu() {
        mobileMenu.classList.remove('open');
        mobileMenuBackdrop.classList.remove('active');
        burger.classList.remove('active');
        if (!document.getElementById('lightbox').classList.contains('active')) {
            document.body.style.overflow = '';
        }
    }

    burger.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenu.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
    });
    mobileMenuBackdrop.addEventListener('click', closeMobileMenu);
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Лайтбокс
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxImg = document.getElementById('lightboxImg');

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    lightboxImg.addEventListener('click', closeLightbox);

    // Escape
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (lightbox.classList.contains('active')) {
            closeLightbox();
        } else if (mobileMenu.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    // Плавный скролл по якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});