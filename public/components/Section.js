export class Section {
    constructor({ items, renderer }, containerSelector) {
        this.items = items;
        this.renderer = renderer;
        this.container = document.querySelector(containerSelector);
    }
    renderItems() {
        // addItem() antepone cada elemento, así que se recorre la lista al revés
        // para que los elementos iniciales conserven su orden original
        [...this.items].reverse().forEach((item) => {
            this.renderer(item);
        });
    }
    addItem(element) {
        this.container.prepend(element);
    }
}
