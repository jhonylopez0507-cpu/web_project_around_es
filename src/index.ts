import { Card } from "./components/Card.js";
import { FormValidator } from "./components/FormValidator.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { Section } from "./components/Section.js";
import { UserInfo } from "./components/UserInfo.js";
import type { CardData } from "./types/types.js";
import {
  addButtonSelector,
  cardsContainerSelector,
  cardTemplateSelector,
  defaultFormConfig,
  editButtonSelector,
  formSelectors,
  initialCards,
  popupSelectors,
  userInfoSelectors,
} from "./utils/constants.js";

const editButton = document.querySelector(editButtonSelector) as HTMLElement;
const addButton = document.querySelector(addButtonSelector) as HTMLElement;
const editProfileForm = document.querySelector(
  formSelectors.editProfile,
) as HTMLFormElement;
const newCardForm = document.querySelector(
  formSelectors.newCard,
) as HTMLFormElement;

const userInfo = new UserInfo(userInfoSelectors);

const imagePopup = new PopupWithImage(popupSelectors.image);

const createCardElement = (cardData: CardData): HTMLElement => {
  const card = new Card(cardData, cardTemplateSelector, (clickedCardData) => {
    imagePopup.open(clickedCardData);
  });
  return card.generateCard();
};

const cardsSection = new Section<CardData>(
  {
    items: initialCards,
    renderer: (cardData) => {
      cardsSection.addItem(createCardElement(cardData));
    },
  },
  cardsContainerSelector,
);

const editProfilePopup = new PopupWithForm(
  popupSelectors.editProfile,
  (formValues) => {
    userInfo.setUserInfo({
      name: formValues["name"],
      job: formValues["description"],
    });
  },
);

const newCardPopup = new PopupWithForm(popupSelectors.newCard, (formValues) => {
  cardsSection.addItem(
    createCardElement({
      name: formValues["place-name"],
      link: formValues["link"],
    }),
  );
});

const editProfileValidator = new FormValidator(
  defaultFormConfig,
  editProfileForm,
);
const newCardValidator = new FormValidator(defaultFormConfig, newCardForm);

editButton.addEventListener("click", () => {
  const { name, job } = userInfo.getUserInfo();
  editProfilePopup.setInputValues({ name, description: job });
  editProfileValidator.resetValidation();
  editProfilePopup.open();
});

addButton.addEventListener("click", () => {
  newCardValidator.resetValidation();
  newCardPopup.open();
});

imagePopup.setEventListeners();
editProfilePopup.setEventListeners();
newCardPopup.setEventListeners();
editProfileValidator.enableValidation();
newCardValidator.enableValidation();
cardsSection.renderItems();
