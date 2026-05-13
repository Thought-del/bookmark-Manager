import { IS_DEV } from "./modules/constants.js";
import { initFaq } from "./modules/faq.js";
import { initMenu } from "./modules/menu.js";
import { initSlider } from "./modules/slider.js";
import { initValidation } from "./modules/validation.js";

if (IS_DEV) {
    window.__APP__ = {
        version: '1.0.0',
        modules: {}
    };
}

function initListener() {
    initMenu();
    initSlider();
    initFaq();
    initValidation();

    if (IS_DEV) {
        console.log('Критические модули загружены')
        window.__APP__.menu = 'initialized';
        window.__APP__.slider = 'initialized';
        window.__APP__.faq = 'initialized';
        window.__APP__.form = 'initialized';
    }
}

document.addEventListener('DOMContentLoaded', initListener);

if (IS_DEV) {
    window.__APP__.reinit = {
        menu: initMenu,
        slider: initSlider,
        faq: initFaq,
        form: initValidation
    };
}