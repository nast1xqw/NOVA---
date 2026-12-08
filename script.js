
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
        'Спасибо, ' + name + '! Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.';

    formStatus.style.color = '#71845f';

    contactForm.reset();

});


/* INTERACTIVE PROJECT PORTFOLIO */

const projectDialog = document.querySelector('#projectDialog');
const projectCards = document.querySelectorAll('.project-card');
const dialogClose = document.querySelector('.dialog-close');
const dialogImage = document.querySelector('#dialogImage');
const dialogTitle = document.querySelector('#dialogTitle');
const dialogDescription = document.querySelector('#dialogDescription');
const dialogIndex = document.querySelector('#dialogIndex');
const dialogLocation = document.querySelector('#dialogLocation');
const dialogArea = document.querySelector('#dialogArea');
const dialogStyle = document.querySelector('#dialogStyle');


/* OPEN PROJECT */

projectCards.forEach((card, index) => {

    const openButton = card.querySelector('.project-open');

    openButton.addEventListener('click', () => {

        const image = card.querySelector('.project-image img');

        dialogImage.src = image.src;
        dialogImage.alt = image.alt;

        dialogTitle.textContent = card.dataset.title;
        dialogDescription.textContent = card.dataset.description;

        dialogIndex.textContent = `PROJECT / 0${index + 1}`;

        dialogLocation.textContent = card.dataset.location;
        dialogArea.textContent = card.dataset.area;
        dialogStyle.textContent = card.dataset.style;

        projectDialog.showModal();

        document.body.classList.add('dialog-open');

    });

});


/* CLOSE PROJECT */

function closeProjectDialog() {

    projectDialog.close();

    document.body.classList.remove('dialog-open');

}

dialogClose.addEventListener('click', closeProjectDialog);


/* CLOSE WHEN CLICKING OUTSIDE */

projectDialog.addEventListener('click', (event) => {

    if (event.target === projectDialog) {

        closeProjectDialog();

    }

});


projectDialog.addEventListener('close', () => {

    document.body.classList.remove('dialog-open');

});

document.querySelector('.dialog-cta').addEventListener('click', closeProjectDialog);
