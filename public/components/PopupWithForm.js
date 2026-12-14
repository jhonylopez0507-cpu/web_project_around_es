import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    constructor(popupSelector, handleFormSubmit) {
        super(popupSelector);
        this.handleSubmit = (evt) => {
            evt.preventDefault();
            this.handleFormSubmit(this.getInputValues());
            this.close();
        };
        this.handleFormSubmit = handleFormSubmit;
        this.formElement = this.popupElement.querySelector("form");
        this.inputElements = Array.from(this.formElement.querySelectorAll("input"));
    }
    getInputValues() {
        const formValues = {};
        this.inputElements.forEach((inputElement) => {
            formValues[inputElement.name] = inputElement.value;
        });
        return formValues;
    }
    setInputValues(formValues) {
        this.inputElements.forEach((inputElement) => {
            var _a;
            inputElement.value = (_a = formValues[inputElement.name]) !== null && _a !== void 0 ? _a : "";
        });
    }
    setEventListeners() {
        super.setEventListeners();
        this.formElement.addEventListener("submit", this.handleSubmit);
    }
    close() {
        super.close();
        this.formElement.reset();
    }
}
