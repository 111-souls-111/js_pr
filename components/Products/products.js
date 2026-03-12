class Products {

    render() {
        const productStore = localStorageUtil.getProducts();
        let htmlCatalog = ""

        CATALOG.forEach(({ id, name, price, img }) => {
            let ActiveClass = "";
            let ActiveText = "";

            if (productStore.indexOf(id) === -1) {
                ActiveText = "Добавить в корзину"
                    // ActiveClass = "products-element__btn"
            } else {
                ActiveText = "Удалить из корзины"
                ActiveClass = " products-element__btn_active"
            }
            // console.log(id, name, price, img)
            htmlCatalog += `
                <li class="product-element", id=${id}>
                    <span class ="products-element__name">${name}</span>
                    <img class ="products-element__img" src = "${img}" />
                    <span class ="products-element__price" >
                    ✨ ${price.toLocaleString()} USD
                    </span>
                    <button class ="products-element__btn ${ActiveClass}" >${ActiveText}</button>
                </li>

            `;

        });
        const html = `
            <ul class ="products-container">
                ${htmlCatalog}
            </ul>
        `;

        ROOT_PRODUCTS.innerHTML = html;
    }
}

const productsPage = new Products()
productsPage.render()