export class FormValidator {
    constructor(config, formElement) {
        this.handleInput = (evt) => {
            this.checkInputValidity(evt.target);
            this.toggleButtonState();
        };
        this.config = config;
        this.formElement = formElement;
        this.inputElements = Array.from(this.formElement.querySelectorAll(config.inputSelector));
        this.submitButton = this.formElement.querySelector(config.submitButtonSelector);
    }
    getErrorElement(inputElement) {
        return this.formElement.querySelector(`#${inputElement.id}-error`);
    }
    showInputError(inputElement) {
        const errorElement = this.getErrorElement(inputElement);
        inputElement.classList.add(this.config.inputErrorClass);
        errorElement.textContent = inputElement.validationMessage;
        errorElement.classList.add(this.config.errorClass);
    }
    hideInputError(inputElement) {
        const errorElement = this.getErrorElement(inputElement);
        inputElement.classList.remove(this.config.inputErrorClass);
        errorElement.classList.remove(this.config.errorClass);
        errorElement.textContent = "";
    }
    checkInputValidity(inputElement) {
        if (inputElement.validity.valid) {
            this.hideInputError(inputElement);
        }
        else {
            this.showInputError(inputElement);
        }
    }
    hasInvalidInput() {
        return this.inputElements.some((inputElement) => !inputElement.validity.valid);
    }
    toggleButtonState() {
        const isFormInvalid = this.hasInvalidInput();
        this.submitButton.classList.toggle(this.config.inactiveButtonClass, isFormInvalid);
        this.submitButton.disabled = isFormInvalid;
    }
    setEventListeners() {
        this.inputElements.forEach((inputElement) => {
            inputElement.addEventListener("input", this.handleInput);
        });
    }
    enableValidation() {
        this.setEventListeners();
        this.toggleButtonState();
    }
    resetValidation() {
        this.inputElements.forEach((inputElement) => {
            this.hideInputError(inputElement);
        });
        this.toggleButtonState();
    }
}
