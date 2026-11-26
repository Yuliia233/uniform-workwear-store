
const favoritesContainer = document.getElementById("favoritesContainer");
const favoritesEmpty = document.getElementById("favoritesEmpty");

const favoritesTranslations = {
    uk: {
        home: "Головна",
        catalog: "Каталог",
        about: "Про нас",
        contacts: "Контакти",
        backToCatalog: "До каталогу",
        title: "Обране",
        intro: "Товари, які вам сподобалися.",
        empty: "У вас поки немає обраних товарів.",
        goToCatalog: "Перейти до каталогу",
        remove: "Видалити з обраного",
        size: "Розмір",
        universal: "Універсальний",
        productLink: "До товару",
        currency: "грн",
        rights: "Усі права захищені."
    },
    en: {
        home: "Home",
        catalog: "Catalog",
        about: "About us",
        contacts: "Contacts",
        backToCatalog: "Back to catalog",
        title: "Favorites",
        intro: "Products you liked.",
        empty: "You don't have any favorite products yet.",
        goToCatalog: "Go to catalog",
        remove: "Remove from favorites",
        size: "Size",
        universal: "One size",
        productLink: "View product",
        currency: "UAH",
        rights: "All rights reserved."
    }
};

let currentLanguage = localStorage.getItem("uniform-language") || "uk";

if (!favoritesTranslations[currentLanguage]) {
    currentLanguage = "uk";
}

// Переклад статичних елементів сторінки
function applyFavoritesTranslations() {
    const t = favoritesTranslations[currentLanguage];

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-favorites-i18n]").forEach(element => {
        const key = element.dataset.favoritesI18n;

        if (t[key]) {
            element.textContent = t[key];
        }
    });

    document.querySelectorAll(".favorites-language-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.language === currentLanguage
        );
    });

    renderFavorites();
}

// Перемикання мови
document.querySelectorAll(".favorites-language-btn").forEach(button => {
    button.addEventListener("click", () => {
        currentLanguage = button.dataset.language;

        localStorage.setItem("uniform-language", currentLanguage);

        applyFavoritesTranslations();
    });
});

// Відображення обраних товарів
function renderFavorites() {
    const t = favoritesTranslations[currentLanguage];

    const favorites = JSON.parse(
        localStorage.getItem("uniform-favorites") || "[]"
    );

    const products = JSON.parse(
        localStorage.getItem("uniform-products") || "[]"
    );

    const favoriteProducts = products.filter(product =>
        favorites.includes(product.id)
    );

    favoritesContainer.innerHTML = favoriteProducts.map(product => {
        const name = product.name[currentLanguage] || product.name.uk;
        const description =
            product.description[currentLanguage] || product.description.uk;

        const sizes = product.sizes && product.sizes.length
            ? product.sizes.join(", ")
            : t.universal;

        return `
            <article class="product-card" data-product-id="${product.id}">

                <div class="product-image">
                    <img src="${product.image}" alt="${name}">

                    <button
                        type="button"
                        class="favorite-button is-favorite"
                        data-remove-favorite="${product.id}"
                        aria-label="${t.remove}"
                        title="${t.remove}"
                    >♥</button>
                </div>

                <div class="product-info">
                    <h3>${name}</h3>

                    <p class="product-description">
                        ${description}
                    </p>

                    <p class="product-detail">
                        <strong>${t.size}:</strong>
                        ${sizes}
                    </p>

                    <div class="product-card-bottom">
                        <strong class="product-price">
                            ${product.price.toLocaleString(
                                currentLanguage === "uk" ? "uk-UA" : "en-US"
                            )} ${t.currency}
                        </strong>

                        <a href="catalog.html" class="product-button">
                            ${t.productLink}
                        </a>
                    </div>
                </div>

            </article>
        `;
    }).join("");

    favoritesEmpty.hidden = favoriteProducts.length !== 0;
}

favoritesContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-remove-favorite]");

    if (!button) return;

    const id = button.dataset.removeFavorite;

    let favorites = JSON.parse(
        localStorage.getItem("uniform-favorites") || "[]"
    );

    favorites = favorites.filter(item => item !== id);

    localStorage.setItem("uniform-favorites", JSON.stringify(favorites));

    renderFavorites();
});

// Початкове завантаження сторінки
applyFavoritesTranslations();
