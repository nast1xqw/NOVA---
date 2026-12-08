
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


/* PROJECT FILTERS */
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedFilter = button.dataset.filter;
        filterButtons.forEach(item => {
            const active = item === button;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-pressed', String(active));
        });
        projectCards.forEach(card => {
            const matches = selectedFilter === 'all' || card.dataset.category === selectedFilter;
            card.classList.toggle('is-filtered-out', !matches);
            card.setAttribute('aria-hidden', String(!matches));
        });
    });
});


/* INTERACTIVE PROJECT GALLERY */
const projectDialog = document.querySelector('#projectDialog');
const dialogClose = document.querySelector('.dialog-close');
const dialogImage = document.querySelector('#dialogImage');
const dialogTitle = document.querySelector('#dialogTitle');
const dialogDescription = document.querySelector('#dialogDescription');
const dialogIndex = document.querySelector('#dialogIndex');
const dialogLocation = document.querySelector('#dialogLocation');
const dialogArea = document.querySelector('#dialogArea');
const dialogStyle = document.querySelector('#dialogStyle');
const galleryPrev = document.querySelector('#galleryPrev');
const galleryNext = document.querySelector('#galleryNext');
const galleryThumbnails = document.querySelector('#galleryThumbnails');
const galleryCounter = document.querySelector('#galleryCounter');

let currentImages = [];
let currentImageIndex = 0;

function renderGallery() {
    if (!currentImages.length) return;
    const image = currentImages[currentImageIndex];
    dialogImage.classList.add('is-changing');

    window.setTimeout(() => {
        dialogImage.onload = () => dialogImage.classList.remove('is-changing');
        dialogImage.src = image;
        dialogImage.alt = `${dialogTitle.textContent} — фотография ${currentImageIndex + 1}`;
        if (dialogImage.complete) dialogImage.classList.remove('is-changing');
    }, 120);

    galleryCounter.textContent = `${currentImageIndex + 1} / ${currentImages.length}`;
    galleryThumbnails.querySelectorAll('.gallery-thumbnail').forEach((thumb, index) => {
        const active = index === currentImageIndex;
        thumb.classList.toggle('is-active', active);
        thumb.setAttribute('aria-pressed', String(active));
    });

    const multiple = currentImages.length > 1;
    galleryPrev.hidden = !multiple;
    galleryNext.hidden = !multiple;
    galleryCounter.hidden = !multiple;
    galleryThumbnails.hidden = !multiple;
}

function changeGalleryImage(direction) {
    if (currentImages.length < 2) return;
    currentImageIndex = (currentImageIndex + direction + currentImages.length) % currentImages.length;
    renderGallery();
}

function openProject(card, index) {
    const coverImage = card.querySelector('.project-image img');
    try {
        currentImages = JSON.parse(card.dataset.images || '[]');
    } catch (error) {
        currentImages = [];
    }
    if (!currentImages.length && coverImage) currentImages = [coverImage.src];

    currentImageIndex = 0;
    dialogTitle.textContent = card.dataset.title;
    dialogDescription.textContent = card.dataset.description;
    dialogIndex.textContent = `PROJECT / ${String(index + 1).padStart(2, '0')}`;
    dialogLocation.textContent = card.dataset.location;
    dialogArea.textContent = card.dataset.area;
    dialogStyle.textContent = card.dataset.style;

    galleryThumbnails.innerHTML = '';
    currentImages.forEach((src, imageIndex) => {
        const thumbnail = document.createElement('button');
        thumbnail.type = 'button';
        thumbnail.className = 'gallery-thumbnail';
        thumbnail.setAttribute('aria-label', `Показать фотографию ${imageIndex + 1}`);
        thumbnail.setAttribute('aria-pressed', String(imageIndex === 0));
        const thumbImage = document.createElement('img');
        thumbImage.src = src;
        thumbImage.alt = '';
        thumbImage.loading = 'lazy';
        thumbnail.appendChild(thumbImage);
        thumbnail.addEventListener('click', () => {
            currentImageIndex = imageIndex;
            renderGallery();
        });
        galleryThumbnails.appendChild(thumbnail);
    });

    renderGallery();
    projectDialog.showModal();
    document.body.classList.add('dialog-open');
}

projectCards.forEach((card, index) => {
    const openButton = card.querySelector('.project-open');
    if (openButton) openButton.addEventListener('click', () => openProject(card, index));
});

galleryPrev.addEventListener('click', () => changeGalleryImage(-1));
galleryNext.addEventListener('click', () => changeGalleryImage(1));

function closeProjectDialog() {
    if (projectDialog.open) projectDialog.close();
    document.body.classList.remove('dialog-open');
}
dialogClose.addEventListener('click', closeProjectDialog);

projectDialog.addEventListener('click', event => {
    if (event.target === projectDialog) closeProjectDialog();
});
projectDialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

projectDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {
        event.preventDefault();
        changeGalleryImage(-1);
    } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        changeGalleryImage(1);
    }
});
document.querySelector('.dialog-cta').addEventListener('click', closeProjectDialog);