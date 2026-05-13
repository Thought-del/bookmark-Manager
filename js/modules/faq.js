import { SELECTORS } from "./constants.js";

let faqBtns, arrowBtns;
let activeFaq = null;

function handleFaqClick() {
    const faqItem = this.closest('.faq-item');
    if (!faqItem) return;

    const questionBtn = faqItem.querySelector('[data-faq-btn]');
    const arrowBtn = faqItem.querySelector('[data-faq-img-btn]');
    const answer = faqItem.querySelector('[id^="answer"]');

    if (activeFaq === faqItem) {
        questionBtn.setAttribute('aria-expanded', 'false');
        arrowBtn.setAttribute('aria-expanded', 'false');
        answer.setAttribute('hidden', '');
        activeFaq = null;
        return;
    }

    if (activeFaq) {
        const prevQuestion = activeFaq.querySelector('[data-faq-btn]');
        const prevArrow = activeFaq.querySelector('[data-faq-img-btn]');
        const prevAnswer = activeFaq.querySelector('[id^="answer"]');
        prevQuestion.setAttribute('aria-expanded', 'false');
        prevArrow.setAttribute('aria-expanded', 'false');
        prevAnswer.setAttribute('hidden', '');
    }

    questionBtn.setAttribute('aria-expanded', 'true');
    arrowBtn.setAttribute('aria-expanded', 'true');
    answer.removeAttribute('hidden');
    activeFaq = faqItem;
}

export function initFaq() {
    faqBtns = SELECTORS.faqBtns;
    arrowBtns = SELECTORS.faqImgBtns;

    if (!faqBtns?.length || !arrowBtns?.length) return;

    faqBtns.forEach(btn => btn.addEventListener('click', handleFaqClick));
    arrowBtns.forEach(btn => btn.addEventListener('click', handleFaqClick));
}