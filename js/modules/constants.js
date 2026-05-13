export const SELECTORS = {
    // Menu
    mobileNav: document.querySelectorAll('[data-mnav-link]'),
    menu: document.querySelector('[data-menu]'),
    openMenu: document.querySelector('[data-open-menu]'),
    closeMenu: document.querySelector('[data-close-menu]'),

    // Slider
    slideBtns: document.querySelectorAll('[data-slide-btn]'),
    slidesTrack: document.querySelector('[data-slides-track]'),

    // Faq
    faqBtns: document.querySelectorAll('[data-faq-btn]'),
    faqImgBtns: document.querySelectorAll('[data-faq-img-btn]'),

    //Form
    form: document.querySelector('[data-form]'),
    emailInput: document.querySelector('[data-email-input]'),
    errorMessage: document.querySelector('[data-email-error]'),
    errorImages: document.querySelector('[data-error-img]'),
    emailContainer: document.querySelector('[data-email-container]')
};

export const IS_DEV = false;