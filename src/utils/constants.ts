import type { CardData, FormConfig, UserInfoSelectors } from "../types/types.js";

export const initialCards: CardData[] = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

export const defaultFormConfig: FormConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

export const userInfoSelectors: UserInfoSelectors = {
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
};

export const popupSelectors = {
  editProfile: "#edit-popup",
  newCard: "#new-card-popup",
  image: "#image-popup",
};

export const formSelectors = {
  editProfile: "#edit-profile-form",
  newCard: "#new-card-form",
};

export const cardTemplateSelector = "#card-template";
export const cardsContainerSelector = ".cards__list";
export const editButtonSelector = ".profile__edit-button";
export const addButtonSelector = ".profile__add-button";

export const popupOpenedClass = "popup_is-opened";
export const popupCloseButtonSelector = ".popup__close";
export const escapeKey = "Escape";
