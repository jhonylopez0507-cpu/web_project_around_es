import { escapeKey, popupCloseButtonSelector, popupOpenedClass, } from "../utils/constants.js";
export class Popup {
    constructor(popupSelector) {
        this.handleEscClose = (evt) => {
            if (evt.key === escapeKey) {
                this.close();
            }
        };
        this.handleOverlayClick = (evt) => {
            if (evt.target === this.popupElement) {
                this.close();
            }
        };
        this.popupElement = document.querySelector(popupSelector);
    }
    open() {
        this.popupElement.classList.add(popupOpenedClass);
        document.addEventListener("keydown", this.handleEscClose);
    }
    close() {
        this.popupElement.classList.remove(popupOpenedClass);
        document.removeEventListener("keydown", this.handleEscClose);
    }
    setEventListeners() {
        const closeButton = this.popupElement.querySelector(popupCloseButtonSelector);
        closeButton.addEventListener("click", () => this.close());
        // "mousedown" evita cerrar la ventana si se suelta el clic fuera tras seleccionar texto
        this.popupElement.addEventListener("mousedown", this.handleOverlayClick);
    }
}
