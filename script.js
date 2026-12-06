
/* =================================
   NŌVA — INTERACTIVE ELEMENTS
================================= */


/* MOBILE MENU */

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const navigationLinks = document.querySelectorAll('.navigation a');

menuToggle.addEventListener('click', () => {

    const isOpen = navigation.classList.toggle('open');

    menuToggle.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isOpen);

});

navigationLinks.forEach(link => {

    link.addEventListener('click', () => {

        navigation.classList.remove('open');
        menuToggle.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');

    });

});


/* SCROLL ANIMATIONS */

const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);

        }

    });

}, observerOptions);


document.querySelectorAll('.reveal').forEach(element => {

    revealObserver.observe(element);

});


/* CURRENT YEAR */

const yearElement = document.querySelector('#currentYear');

yearElement.textContent = new Date().getFullYear();


/* CONTACT FORM */

const contactForm = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');

contactForm.addEventListener('submit', (event) => {

    event.preventDefault();

    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

    }

    const formData = new FormData(contactForm);

    const name = formData.get('name').trim();
    const contact = formData.get('phone').trim();

    if (!name || !contact) {

        formStatus.textContent = 'Пожалуйста, заполните обязательные поля.';
        return;

    }

    formStatus.textContent =
        'Спасибо, ' + name + '! Демонстрационная форма работает. Для отправки заявки студии потребуется подключить сервер.';

    formStatus.style.color = '#71845f';

    contactForm.reset();

});
