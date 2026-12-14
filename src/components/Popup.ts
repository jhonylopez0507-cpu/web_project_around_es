import {
  escapeKey,
  popupCloseButtonSelector,
  popupOpenedClass,
} from "../utils/constants.js";

export class Popup {
  protected popupElement: HTMLElement;

  constructor(popupSelector: string) {
    this.popupElement = document.querySelector(popupSelector) as HTMLElement;
  }

  private handleEscClose = (evt: KeyboardEvent): void => {
    if (evt.key === escapeKey) {
      this.close();
    }
  };

  private handleOverlayClick = (evt: MouseEvent): void => {
    if (evt.target === this.popupElement) {
      this.close();
    }
  };

  public open(): void {
    this.popupElement.classList.add(popupOpenedClass);
    document.addEventListener("keydown", this.handleEscClose);
  }

  public close(): void {
    this.popupElement.classList.remove(popupOpenedClass);
    document.removeEventListener("keydown", this.handleEscClose);
  }

  public setEventListeners(): void {
    const closeButton = this.popupElement.querySelector(
      popupCloseButtonSelector,
    ) as HTMLButtonElement;

    closeButton.addEventListener("click", () => this.close());
    // "mousedown" evita cerrar la ventana si se suelta el clic fuera tras seleccionar texto
    this.popupElement.addEventListener("mousedown", this.handleOverlayClick);
  }
}
