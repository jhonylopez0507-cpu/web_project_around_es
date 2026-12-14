import type { FormConfig } from "../types/types.js";

export class FormValidator {
  private config: FormConfig;
  private formElement: HTMLFormElement;
  private inputElements: HTMLInputElement[];
  private submitButton: HTMLButtonElement;

  constructor(config: FormConfig, formElement: HTMLFormElement) {
    this.config = config;
    this.formElement = formElement;
    this.inputElements = Array.from(
      this.formElement.querySelectorAll<HTMLInputElement>(config.inputSelector),
    );
    this.submitButton = this.formElement.querySelector(
      config.submitButtonSelector,
    ) as HTMLButtonElement;
  }

  private getErrorElement(inputElement: HTMLInputElement): HTMLElement {
    return this.formElement.querySelector(
      `#${inputElement.id}-error`,
    ) as HTMLElement;
  }

  private showInputError(inputElement: HTMLInputElement): void {
    const errorElement = this.getErrorElement(inputElement);
    inputElement.classList.add(this.config.inputErrorClass);
    errorElement.textContent = inputElement.validationMessage;
    errorElement.classList.add(this.config.errorClass);
  }

  private hideInputError(inputElement: HTMLInputElement): void {
    const errorElement = this.getErrorElement(inputElement);
    inputElement.classList.remove(this.config.inputErrorClass);
    errorElement.classList.remove(this.config.errorClass);
    errorElement.textContent = "";
  }

  private checkInputValidity(inputElement: HTMLInputElement): void {
    if (inputElement.validity.valid) {
      this.hideInputError(inputElement);
    } else {
      this.showInputError(inputElement);
    }
  }

  private hasInvalidInput(): boolean {
    return this.inputElements.some(
      (inputElement) => !inputElement.validity.valid,
    );
  }

  private toggleButtonState(): void {
    const isFormInvalid = this.hasInvalidInput();
    this.submitButton.classList.toggle(
      this.config.inactiveButtonClass,
      isFormInvalid,
    );
    this.submitButton.disabled = isFormInvalid;
  }

  private handleInput = (evt: Event): void => {
    this.checkInputValidity(evt.target as HTMLInputElement);
    this.toggleButtonState();
  };

  private setEventListeners(): void {
    this.inputElements.forEach((inputElement) => {
      inputElement.addEventListener("input", this.handleInput);
    });
  }

  public enableValidation(): void {
    this.setEventListeners();
    this.toggleButtonState();
  }

  public resetValidation(): void {
    this.inputElements.forEach((inputElement) => {
      this.hideInputError(inputElement);
    });
    this.toggleButtonState();
  }
}
