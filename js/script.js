// Находим кнопку-бургер и меню по их id
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

// Вешаем обработчик клика на бургер
burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Находим все ссылки внутри меню
const navLinks = document.querySelectorAll('.nav a');

// Для каждой ссылки добавляем обработчик клика
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// Находим модалку и кнопку закрытия
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const bookingForm = document.getElementById('bookingForm');

// Находим ВСЕ кнопки, которые должны открывать модалку
const bookButtons = document.querySelectorAll('.btn-book, .service-card__btn, .master-card__btn');

// Открытие модалки по клику на любую из этих кнопок
bookButtons.forEach(button => {
    button.addEventListener('click', () => {
        modal.classList.add('active');
    });
});

// Закрытие по крестику
modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Закрытие по клику на затемнённый фон (но не на саму форму)
modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.remove('active');
    }
});

// Закрытие по кнопке Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        modal.classList.remove('active');
    }
});

// Обработка отправки формы
bookingForm.addEventListener('submit', (event) => {
    event.preventDefault(); // отменяем стандартную отправку формы (перезагрузку страницы)
    alert('Спасибо! Мы скоро с вами свяжемся');
    modal.classList.remove('active');
    bookingForm.reset(); // очищаем поля формы
});