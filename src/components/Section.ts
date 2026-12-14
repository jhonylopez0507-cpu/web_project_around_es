import type { RendererFunction, SectionConfig } from "../types/types.js";

export class Section<T> {
  private items: T[];
  private renderer: RendererFunction<T>;
  private container: HTMLElement;

  constructor({ items, renderer }: SectionConfig<T>, containerSelector: string) {
    this.items = items;
    this.renderer = renderer;
    this.container = document.querySelector(containerSelector) as HTMLElement;
  }

  public renderItems(): void {
    // addItem() antepone cada elemento, así que se recorre la lista al revés
    // para que los elementos iniciales conserven su orden original
    [...this.items].reverse().forEach((item) => {
      this.renderer(item);
    });
  }

  public addItem(element: HTMLElement): void {
    this.container.prepend(element);
  }
}
