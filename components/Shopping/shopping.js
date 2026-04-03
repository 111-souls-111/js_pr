class Shopping {

    handleClear() {
        ROOT_SHOPPING.innerHTML = ""
    }

    render() {
        const productsStore = localStorageUtil.getProducts();
        let htmlСatalog = "";
        let summCatalog = 0;

        CATALOG.forEach(({ id, name, price }) => {
            if (productsStore.indexOf(id) !== -1) {
                htmlСatalog += `
                    <tr>
                        <td class = "shopping-container__name">🛒${name}</td>
                        <td class = "shopping-container__price">💰${price.toLocaleString()} </td>
                    </tr>
                `;
                summCatalog += price;

            }

        });


        const html = `
        <div class = "shopping-container">
            <div class="shopping-close" onClick = "shoppingPage.handleClear()"></div>
            <table>
                ${htmlСatalog}
                <tr>
                        <td class = "shopping-container__name">💵 Сумма</td>
                        <td class = "shopping-container__price">💰${summCatalog.toLocaleString()} </td>
                </tr>
            </table>
            `;
        ROOT_SHOPPING.innerHTML = html;

    }
}

const shoppingPage = new Shopping()