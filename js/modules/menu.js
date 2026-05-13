import { SELECTORS } from "./constants.js";

let mobileMenu, burgerBtn, closeBtn, mobileLinks, body;

function openMenu() {
    if (!mobileMenu || !burgerBtn) return console.log('Не найдено');

    mobileMenu.removeAttribute('hidden');
    mobileMenu.setAttribute('aria-hidden', 'false');
    burgerBtn.setAttribute('aria-expanded', 'true');
    body.classList.add('mobile-menu-open');
}

function closeMenu() {
    if (!mobileMenu || !burgerBtn) return;

    mobileMenu.setAttribute('hidden', '');
    mobileMenu.setAttribute('aria-hidden', 'true');
    burgerBtn.setAttribute('aria-expanded', 'false');
    body.classList.remove('mobile-menu-open');
}

function handleMobileLinks(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetLink = document.querySelector(targetId);

    if (targetLink) {
        closeMenu();
        targetLink.scrollIntoView({ behavior: 'smooth' });
    }
}

export function initMenu() {
    mobileMenu = SELECTORS.menu;
    burgerBtn = SELECTORS.openMenu;
    closeBtn = SELECTORS.closeMenu;
    mobileLinks = SELECTORS.mobileNav;
    body = document.querySelector('body');

    if (!mobileMenu || !burgerBtn) return;

    burgerBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', handleMobileLinks);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.hasAttribute('hidden')) {
            closeMenu();
        }
    });
}