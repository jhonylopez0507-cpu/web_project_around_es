import type { CardClickHandler, CardData } from "../types/types.js";

const likeActiveClass = "card__like-button_is-active";

export class Card {
  private cardData: CardData;
  private templateSelector: string;
  private handleCardClick: CardClickHandler;
  private element!: HTMLElement;

  constructor(
    cardData: CardData,
    templateSelector: string,
    handleCardClick: CardClickHandler,
  ) {
    this.cardData = cardData;
    this.templateSelector = templateSelector;
    this.handleCardClick = handleCardClick;
  }

  private getTemplate(): HTMLElement {
    const templateElement = document.querySelector(
      this.templateSelector,
    ) as HTMLTemplateElement;
    const cardElement = templateElement.content.querySelector(
      ".card",
    ) as HTMLElement;
    return cardElement.cloneNode(true) as HTMLElement;
  }

  private handleLikeClick = (evt: Event): void => {
    (evt.target as HTMLElement).classList.toggle(likeActiveClass);
  };

  private handleDeleteClick = (): void => {
    this.element.remove();
  };

  private handleImageClick = (): void => {
    this.handleCardClick(this.cardData);
  };

  private setEventListeners(): void {
    const likeButton = this.element.querySelector(
      ".card__like-button",
    ) as HTMLButtonElement;
    const deleteButton = this.element.querySelector(
      ".card__delete-button",
    ) as HTMLButtonElement;
    const cardImage = this.element.querySelector(
      ".card__image",
    ) as HTMLImageElement;

    likeButton.addEventListener("click", this.handleLikeClick);
    deleteButton.addEventListener("click", this.handleDeleteClick);
    cardImage.addEventListener("click", this.handleImageClick);
  }

  public generateCard(): HTMLElement {
    this.element = this.getTemplate();
    const cardTitle = this.element.querySelector(
      ".card__title",
    ) as HTMLElement;
    const cardImage = this.element.querySelector(
      ".card__image",
    ) as HTMLImageElement;

    cardTitle.textContent = this.cardData.name;
    cardImage.src = this.cardData.link;
    cardImage.alt = this.cardData.name;

    this.setEventListeners();
    return this.element;
  }
}
