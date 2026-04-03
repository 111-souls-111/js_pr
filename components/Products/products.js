class Products {
    constructor() {
        this.labelAdd = "Добавить в корзину";
        this.labelRemove = "Удалить из корзины";
        this.classNameActive = "products-element__btn_active";
    }

    HandleSetLocationStorage(element, id) {
        const { pushProduct, products } = localStorageUtil.putProducts(id);

        if (pushProduct) {
            element.classList.add(this.classNameActive);
            element.innerHTML = this.labelRemove;
        } else {
            element.classList.remove(this.classNameActive);
            element.innerHTML = this.labelAdd;
        }
        // console.log(element, id, result);
        headerPage.render(products.length)
    }

    render() {
        const productStore = localStorageUtil.getProducts();
        let htmlCatalog = "";

        CATALOG.forEach(({ id, name, price, img }) => {
            let ActiveClass = "";
            let ActiveText = "";

            if (productStore.indexOf(id) === -1) {
                ActiveText = this.labelAdd;
                ActiveClass = "";
            } else {
                ActiveText = this.labelRemove;
                ActiveClass = this.classNameActive;
            }

            // ВАЖНО: проверьте правильность кавычек здесь
            htmlCatalog += `
                <li class="product-element" id="${id}">
                    <span class="products-element__name">${name}</span>
                    <img class="products-element__img" src="${img}" />
                    <span class="products-element__price">
                        ✨ ${price.toLocaleString()} USD
                    </span>
                    <button class="products-element__btn ${ActiveClass}" onclick="productsPage.HandleSetLocationStorage(this, '${id}')">
                        ${ActiveText}
                    </button>
                </li>
            `;
        });

        const html = `
            <ul class="products-container">
                ${htmlCatalog}
            </ul>
        `;

        ROOT_PRODUCTS.innerHTML = html;
    }
}

const productsPage = new Products();