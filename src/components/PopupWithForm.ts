import type { FormSubmitHandler, FormValues } from "../types/types.js";
import { Popup } from "./Popup.js";

export class PopupWithForm extends Popup {
  private handleFormSubmit: FormSubmitHandler;
  private formElement: HTMLFormElement;
  private inputElements: HTMLInputElement[];

  constructor(popupSelector: string, handleFormSubmit: FormSubmitHandler) {
    super(popupSelector);
    this.handleFormSubmit = handleFormSubmit;
    this.formElement = this.popupElement.querySelector(
      "form",
    ) as HTMLFormElement;
    this.inputElements = Array.from(
      this.formElement.querySelectorAll<HTMLInputElement>("input"),
    );
  }

  private getInputValues(): FormValues {
    const formValues: FormValues = {};
    this.inputElements.forEach((inputElement) => {
      formValues[inputElement.name] = inputElement.value;
    });
    return formValues;
  }

  private handleSubmit = (evt: SubmitEvent): void => {
    evt.preventDefault();
    this.handleFormSubmit(this.getInputValues());
    this.close();
  };

  public setInputValues(formValues: FormValues): void {
    this.inputElements.forEach((inputElement) => {
      inputElement.value = formValues[inputElement.name] ?? "";
    });
  }

  public setEventListeners(): void {
    super.setEventListeners();
    this.formElement.addEventListener("submit", this.handleSubmit);
  }

  public close(): void {
    super.close();
    this.formElement.reset();
  }
}
