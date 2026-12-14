const likeActiveClass = "card__like-button_is-active";
export class Card {
    constructor(cardData, templateSelector, handleCardClick) {
        this.handleLikeClick = (evt) => {
            evt.target.classList.toggle(likeActiveClass);
        };
        this.handleDeleteClick = () => {
            this.element.remove();
        };
        this.handleImageClick = () => {
            this.handleCardClick(this.cardData);
        };
        this.cardData = cardData;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;
    }
    getTemplate() {
        const templateElement = document.querySelector(this.templateSelector);
        const cardElement = templateElement.content.querySelector(".card");
        return cardElement.cloneNode(true);
    }
    setEventListeners() {
        const likeButton = this.element.querySelector(".card__like-button");
        const deleteButton = this.element.querySelector(".card__delete-button");
        const cardImage = this.element.querySelector(".card__image");
        likeButton.addEventListener("click", this.handleLikeClick);
        deleteButton.addEventListener("click", this.handleDeleteClick);
        cardImage.addEventListener("click", this.handleImageClick);
    }
    generateCard() {
        this.element = this.getTemplate();
        const cardTitle = this.element.querySelector(".card__title");
        const cardImage = this.element.querySelector(".card__image");
        cardTitle.textContent = this.cardData.name;
        cardImage.src = this.cardData.link;
        cardImage.alt = this.cardData.name;
        this.setEventListeners();
        return this.element;
    }
}
