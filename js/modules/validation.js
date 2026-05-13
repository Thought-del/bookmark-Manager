import { IS_DEV, SELECTORS } from "./constants.js";

let form, emailInput, errorMessage, errorImg, errorContainer;

function showError() {
    errorMessage.hidden = false;
    emailInput.setAttribute('aria-invalid', 'true');
    errorImg.hidden = false;
    errorContainer.classList.add('error-active');
}

function hideError() {
    errorMessage.hidden = true;
    emailInput.setAttribute('aria-invalid', 'false');
    errorImg.hidden = true;
    errorContainer.classList.remove('error-active');
}

function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
        showError();
        return false;
    }

    if (!value.includes('@') && !value.includes('.com')) {
        showError();
        return false;
    }

    if (!emailInput.validity.typeMismatch) {
        showError();
        return false;
    }
    
    hideError();
    return true;
}

function handleSubmit(e) {
    e.preventDefault();

    const isEmailValid = validateEmail();

    if (isEmailValid) {
        if (IS_DEV) console.log('✅ Форма валидна, отправка...');
        form.reset();
        hideError();
    }
}
 
export function initValidation() {
    form = SELECTORS.form;
    emailInput = SELECTORS.emailInput;
    errorMessage = SELECTORS.errorMessage;
    errorImg = SELECTORS.errorImages;
    errorContainer = SELECTORS.emailContainer;

    if (!form || !emailInput || !errorMessage) return;

    emailInput.addEventListener('blur', validateEmail);
    form.addEventListener('submit', handleSubmit);
}