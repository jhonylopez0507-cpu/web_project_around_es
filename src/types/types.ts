export interface CardData {
  name: string;
  link: string;
}

export interface UserData {
  name: string;
  job: string;
}

export interface UserInfoSelectors {
  nameSelector: string;
  jobSelector: string;
}

export interface FormConfig {
  inputSelector: string;
  submitButtonSelector: string;
  inactiveButtonClass: string;
  inputErrorClass: string;
  errorClass: string;
}

export interface FormValues {
  [key: string]: string;
}

export interface SectionConfig<T> {
  items: T[];
  renderer: RendererFunction<T>;
}

export type RendererFunction<T> = (item: T) => void;

export type CardClickHandler = (cardData: CardData) => void;

export type FormSubmitHandler = (formValues: FormValues) => void;
