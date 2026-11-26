// ==========================================
// UNIFORM — 30 ТОВАРІВ І ФУНКЦІЇ МАГАЗИНУ
// ==========================================

// Формат: ID, категорія, назва UA, назва EN, опис UA, опис EN, ціна, фото
const productData = [

    // ЧОЛОВІЧИЙ ОДЯГ
    ["men-01", "men", "UNIFORM PRO JACKET", "UNIFORM PRO JACKET",
        "Чоловіча робоча куртка оливкового та чорного кольорів із функціональними кишенями.",
        "Men's olive and black work jacket with functional pockets.",
        2490, "images/products/men-01.jpg"],

    ["men-02", "men", "UNIFORM CARGO SET", "UNIFORM CARGO SET",
        "Комплект для роботи: футболка та практичні штани карго.",
        "Work outfit with a T-shirt and practical cargo trousers.",
        1890, "images/products/men-02.png"],

    ["men-03", "men", "UNIFORM COVERALL", "UNIFORM COVERALL",
        "Чоловічий робочий комбінезон у бежевому кольорі.",
        "Men's beige work coverall.",
        2790, "images/products/men-03.png"],

    ["men-04", "men", "UNIFORM INDUSTRY SET", "UNIFORM INDUSTRY SET",
        "Практичний комплект із темної футболки та робочих штанів.",
        "Practical outfit with a dark T-shirt and work trousers.",
        2690, "images/products/men-04.png"],

    ["men-05", "men", "UNIFORM WORK OVERALL", "UNIFORM WORK OVERALL",
        "Цілісний темний комбінезон для повсякденних робочих завдань.",
        "Dark one-piece coverall for everyday work tasks.",
        3190, "images/products/men-05.png"],

    ["men-06", "men", "UNIFORM LONG JACKET", "UNIFORM LONG JACKET",
        "Подовжена робоча куртка з контрастними деталями та кишенями.",
        "Long work jacket with contrasting details and pockets.",
        3490, "images/products/men-06.png"],

    ["men-07", "men", "UNIFORM FLEX SET", "UNIFORM FLEX SET",
        "Комплект із футболки та робочих штанів для активного руху.",
        "T-shirt and work trousers set for active movement.",
        1990, "images/products/men-07.png"],

    ["men-08", "men", "UNIFORM CARGO PANTS", "UNIFORM CARGO PANTS",
        "Чорні робочі штани з функціональними кишенями.",
        "Black work trousers with functional pockets.",
        1790, "images/products/men-08.png"],

    ["men-09", "men", "UNIFORM THERMO FLEECE", "UNIFORM THERMO FLEECE",
        "Флісова кофта оливково-бежевого кольору з коміром на блискавці.",
        "Olive and beige fleece top with a zip collar.",
        1590, "images/products/men-09.png"],

    ["men-10", "men", "UNIFORM BASIC SWEATSHIRT", "UNIFORM BASIC SWEATSHIRT",
        "Базова кофта для роботи та повсякденного використання.",
        "Basic sweatshirt for work and everyday wear.",
        1490, "images/products/men-10.png"],

    // ЖІНОЧИЙ ОДЯГ
    ["women-01", "women", "UNIFORM WOMEN PRO", "UNIFORM WOMEN PRO",
        "Жіноча робоча куртка оливкового та чорного кольорів.",
        "Women's olive and black work jacket.",
        2390, "images/products/women-01.png"],

    ["women-02", "women", "UNIFORM WOMEN CARGO", "UNIFORM WOMEN CARGO",
        "Жіночі робочі штани карго бежевого кольору.",
        "Women's beige cargo work trousers.",
        1790, "images/products/women-02.jpg"],

    ["women-03", "women", "UNIFORM WOMEN COVERALL", "UNIFORM WOMEN COVERALL",
        "Жіночий робочий комбінезон у бежевому кольорі.",
        "Women's beige work coverall.",
        2690, "images/products/women-03.png"],

    ["women-04", "women", "UNIFORM WOMEN FLEX", "UNIFORM WOMEN FLEX",
        "Жіночий комплект із футболки та практичних робочих штанів.",
        "Women's outfit with a T-shirt and practical work trousers.",
        1890, "images/products/women-04.png"],

    ["women-05", "women", "UNIFORM WOMEN FLEECE", "UNIFORM WOMEN FLEECE",
        "Жіноча флісова кофта оливково-бежевого кольору.",
        "Women's olive and beige fleece top.",
        1590, "images/products/women-05.png"],

    ["women-06", "women", "UNIFORM WOMEN LONG", "UNIFORM WOMEN LONG",
        "Жіночий подовжений робочий одяг у темних кольорах.",
        "Women's long workwear in dark colours.",
        2990, "images/products/women-06.png"],

    ["women-07", "women", "UNIFORM WOMEN INDUSTRY", "UNIFORM WOMEN INDUSTRY",
        "Жіноча подовжена куртка бежевого кольору з функціональними кишенями.",
        "Women's beige long jacket with functional pockets.",
        2590, "images/products/women-07.png"],

    ["women-08", "women", "UNIFORM WOMEN CARGO SET", "UNIFORM WOMEN CARGO SET",
        "Жіночий комплект із темної футболки та робочих штанів.",
        "Women's outfit with a dark T-shirt and work trousers.",
        1990, "images/products/women-08.png"],

    ["women-09", "women", "UNIFORM WOMEN PANTS", "UNIFORM WOMEN PANTS",
        "Чорні жіночі робочі штани прямого крою.",
        "Black women's straight-cut work trousers.",
        1690, "images/products/women-09.png"],

    ["women-10", "women", "UNIFORM WOMEN BASIC", "UNIFORM WOMEN BASIC",
        "Базова жіноча кофта оливково-бежевого кольору.",
        "Basic women's olive and beige sweatshirt.",
        1490, "images/products/women-10.png"],

    // ВЗУТТЯ
    ["acc-08", "shoes", "STEP PRO", "STEP PRO",
        "Робочі черевики оливкового та чорного кольорів.",
        "Olive and black work boots.",
        2890, "images/products/acc-08.png"],

    // АКСЕСУАРИ ТА ЗАХИСТ
    ["acc-01", "accessories", "GRIP PRO", "GRIP PRO",
        "Робочі рукавиці оливкового та чорного кольорів.",
        "Olive and black work gloves.",
        290, "images/products/acc-01.png"],

    ["acc-02", "accessories", "GRIP BASIC", "GRIP BASIC",
        "Чорні робочі рукавиці для повсякденних завдань.",
        "Black work gloves for everyday tasks.",
        250, "images/products/acc-02.png"],

    ["acc-03", "accessories", "SAFE OLIVE", "SAFE OLIVE",
        "Захисна каска оливкового кольору.",
        "Olive safety helmet.",
        650, "images/products/acc-03.png"],

    ["acc-04", "accessories", "SAFE YELLOW", "SAFE YELLOW",
        "Захисна каска жовтого кольору.",
        "Yellow safety helmet.",
        650, "images/products/acc-04.png"],

    ["acc-05", "accessories", "VISION PRO", "VISION PRO",
        "Захисні окуляри з жовтими деталями оправи.",
        "Safety glasses with yellow frame details.",
        390, "images/products/acc-05.png"],

    ["acc-06", "accessories", "GRIP MAX", "GRIP MAX",
        "Посилені чорні робочі рукавиці.",
        "Reinforced black work gloves.",
        420, "images/products/acc-06.png"],

    ["acc-07", "accessories", "FACE PROTECT", "FACE PROTECT",
        "Балаклава оливкового кольору для захисту обличчя.",
        "Olive balaclava for face coverage.",
        350, "images/products/acc-07.png"],

    ["acc-09", "accessories", "GRIP SAND", "GRIP SAND",
        "Робочі рукавиці бежевого та чорного кольорів.",
        "Beige and black work gloves.",
        390, "images/products/acc-09.png"],

    ["acc-10", "accessories", "VISION CLEAR", "VISION CLEAR",
        "Захисні окуляри з прозорими лінзами.",
        "Safety glasses with clear lenses.",
        390, "images/products/acc-10.png"]
];

// Перетворення даних товарів у формат каталогу
const products = productData.map((item, index) => ({
    id: item[0],
    category: item[1],
    name: { uk: item[2], en: item[3] },
    description: { uk: item[4], en: item[5] },
    price: item[6],
    image: item[7],
    sizes: item[1] === "shoes"
        ? ["39", "40", "41", "42", "43", "44", "45", "46"]
        : item[1] === "accessories"
            ? []
            : ["XS", "S", "M", "L", "XL", "XXL"],
    popular: productData.length - index
}));

// Список товарів доступний для сторінки обраного
window.uniformProducts = products;
try {
    localStorage.setItem("uniform-products", JSON.stringify(products));
} catch (error) {}

// ==========================================
// ПЕРЕКЛАДИ
// ==========================================

const translations = {
    uk: {
        home: "Головна",
        catalog: "Каталог",
        about: "Про нас",
        contacts: "Контакти",
        search: "Пошук товарів...",
        cart: "Кошик",
        favorites: "Обране",
        size: "Розмір",
        chooseSize: "Оберіть розмір",
        quantity: "Кількість",
        size: "Розмір",
        chooseSize: "Оберіть розмір",
        add: "Додати в кошик",
        remove: "Видалити товар",
        checkout: "Оформити замовлення",
        checkoutTitle: "Оформлення замовлення",
        checkoutIntro: "Заповніть контактні дані для оформлення замовлення.",
        orderAmount: "Сума замовлення:",
        checkoutSubmit: "Підтвердити замовлення",
        continueShopping: "Продовжити покупки",
        successTitle: "Дякуємо за замовлення!",
        successText: "Ваше демонстраційне замовлення успішно оформлено. Дякуємо, що обрали UNIFORM!",
        emptyCartAlert: "Ваш кошик порожній.",
        title: "Каталог робочого одягу",
        back: "Назад",
        intro: "Практичний одяг для роботи, комфорту та щоденного використання.",
        color: "Колір",
        sizes: "Розміри",
        universal: "Універсальний",
        currency: "грн",
        all: "Усі товари",
        men: "Чоловічий одяг",
        women: "Жіночий одяг",
        shoes: "Взуття",
        accessories: "Аксесуари",
        sort: "Сортувати:",
        popular: "За популярністю",
        low: "Спочатку дешевші",
        high: "Спочатку дорожчі",
        add: "Додати в кошик",
        empty: "На жаль, товарів не знайдено.",
        cartTitle: "Ваш кошик",
        cartEmpty: "Ваш кошик поки порожній.",
        total: "Разом:",
        clearCart: "Очистити кошик",
        demoNote: "Демонстраційний кошик. Оформлення замовлення поки недоступне.",
        rights: "Усі права захищені.",
        products: "товарів",
        added: "Товар додано до кошика",
        ddFavorite: "Додати в обране",
        removeFavorite: "Видалити з обраного",
        sizeLabel: "Розмір:",
        removeItem: "Видалити товар",
        nameError: "Введіть ім'я та прізвище.",
        lettersError: "Використовуйте лише літери.",
        phoneError: "Введіть номер у форматі 0XXXXXXXXX або +380XXXXXXXXX.",
        emailError: "Введіть коректну електронну адресу.",
        cityError: "Введіть назву міста.",
        addressError: "Вкажіть адресу доставки.",
        emptyCartCheckout: "Ваш кошик порожній. Спочатку додайте товари.",
        nameLabel: "Ім'я та прізвище *",
        namePlaceholder: "Наприклад, Іван Петренко",
        phoneLabel: "Номер телефону *",
        phonePlaceholder: "0XX XXX XX XX",
        emailLabel: "Електронна пошта *",
        emailPlaceholder: "example@email.com",
        cityLabel: "Місто *",
        cityPlaceholder: "Ваше місто",
        addressLabel: "Адреса доставки *",
        addressPlaceholder: "Вулиця, будинок, відділення",
        commentLabel: "Коментар до замовлення",
        commentPlaceholder: "Додаткова інформація (необов'язково)",
        requiredNote: "* Обов'язкові поля"
    },
    en: {
        home: "Home",
        catalog: "Catalog",
        about: "About us",
        contacts: "Contacts",
        search: "Search products...",
        cart: "Cart",
        favorites: "Favorites",
        size: "Size",
        chooseSize: "Choose a size",
        quantity: "Quantity",
        size: "Size",
        add: "Add to cart",
        remove: "Remove item",
        checkout: "Checkout",
        checkoutTitle: "Checkout",
        checkoutIntro: "Enter your contact details to complete the order.",
        orderAmount: "Order total:",
        checkoutSubmit: "Place order",
        continueShopping: "Continue shopping",
        successTitle: "Thank you for your order!",
        successText: "Your demo order has been successfully placed. Thank you for choosing UNIFORM!",
        emptyCartAlert: "Your cart is empty.",
        title: "Workwear catalog",
        back: "Back",
        intro: "Practical clothing for work, comfort and everyday use.",
        color: "Color",
        sizes: "Sizes",
        universal: "One size",
        currency: "UAH",
        all: "All products",
        men: "Men's clothing",
        women: "Women's clothing",
        shoes: "Footwear",
        accessories: "Accessories",
        sort: "Sort by:",
        popular: "Popularity",
        low: "Price: low to high",
        high: "Price: high to low",
        add: "Add to cart",
        empty: "Sorry, no products found.",
        cartTitle: "Your cart",
        cartEmpty: "Your cart is currently empty.",
        total: "Total:",
        clearCart: "Clear cart",
        demoNote: "Demo cart. Checkout is not available yet.",
        rights: "All rights reserved.",
        products: "products",
        added: "Product added to cart",
        addFavorite: "Add to favorites",
        removeFavorite: "Remove from favorites",
        sizeLabel: "Size:",
        removeItem: "Remove item",
        nameError: "Enter your first and last name.",
        lettersError: "Please use letters only.",
        phoneError: "Enter a phone number in the format 0XXXXXXXXX or +380XXXXXXXXX.",
        emailError: "Enter a valid email address.",
        cityError: "Enter a city.",
        addressError: "Enter a delivery address.",
        emptyCartCheckout: "Your cart is empty. Please add products first.",
        nameLabel: "Full name *",
        namePlaceholder: "For example, John Smith",
        phoneLabel: "Phone number *",
        phonePlaceholder: "0XX XXX XX XX",
        emailLabel: "Email address *",
        emailPlaceholder: "example@email.com",
        cityLabel: "City *",
        cityPlaceholder: "Your city",
        addressLabel: "Delivery address *",
        addressPlaceholder: "Street, building, branch",
        commentLabel: "Order comment",
        commentPlaceholder: "Additional information (optional)",
        requiredNote: "* Required fields"
    }
};

// ==========================================
// СТАН МАГАЗИНУ
// ==========================================

let currentLanguage = localStorage.getItem("uniform-language") || "uk";
if (!translations[currentLanguage]) currentLanguage = "uk";

const allowedCategories = ["men", "women", "shoes", "accessories"];
const requestedCategory = new URLSearchParams(window.location.search).get("category");

let activeCategory = allowedCategories.includes(requestedCategory)
    ? requestedCategory
    : "all";
let activeSort = "popular";
let searchQuery = "";

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("uniform-cart")) || [];
    if (!Array.isArray(cart)) cart = [];
    cart = cart.map(item => ({ ...item, size: item.size || "" }));
} catch (error) {
    cart = [];
}

const productsContainer = document.getElementById("productsContainer");

const productModal = document.getElementById("productModal");
const productModalClose = document.getElementById("productModalClose");
const productModalImage = document.getElementById("productModalImage");
const productModalCategory = document.getElementById("productModalCategory");
const productModalName = document.getElementById("productModalName");
const productModalDescription = document.getElementById("productModalDescription");
const productModalPrice = document.getElementById("productModalPrice");
const productModalSize = document.getElementById("productModalSize");
const productModalQuantity = document.getElementById("productModalQuantity");
const productModalAdd = document.getElementById("productModalAdd");

const searchInput = document.getElementById("productSearch");
const sortSelect = document.getElementById("catalogSort");
const productsCount = document.getElementById("productsCount");
const favoritesCount = document.getElementById("favoritesCount");
const emptyMessage = document.getElementById("emptyMessage");

let selectedProduct = null;

// ==========================================
// ВІДОБРАЖЕННЯ КАТАЛОГУ
// ==========================================

function renderProducts() {
    let visible = [...products];

    if (activeCategory !== "all") {
        visible = visible.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
        visible = visible.filter(p => {
            const text = (
                p.name[currentLanguage] + " " +
                p.description[currentLanguage]
            ).toLowerCase();
            return text.includes(searchQuery);
        });
    }

    if (activeSort === "low") {
        visible.sort((a, b) => a.price - b.price);
    } else if (activeSort === "high") {
        visible.sort((a, b) => b.price - a.price);
    } else {
        visible.sort((a, b) => b.popular - a.popular);
    }

    const t = translations[currentLanguage];
    let favorites = [];
    try {
        favorites = JSON.parse(localStorage.getItem("uniform-favorites") || "[]");
    } catch (error) {
        favorites = [];
    }
    // Оновлення лічильника обраного
   if (favoritesCount) {
    favoritesCount.textContent = favorites.length;
   }

    productsContainer.innerHTML = visible.map(product => {
        const isFavorite = favorites.includes(product.id);

        const sizeText = product.sizes.length
            ? product.sizes.join(", ")
            : t.universal;

        return `
            <article class="product-card" data-product-id="${product.id}">

                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name[currentLanguage]}"
                        loading="lazy"
                    >

                    <button
                        type="button"
                        class="favorite-button ${isFavorite ? "is-favorite" : ""}"
                        data-favorite="${product.id}"
                        aria-label="${isFavorite ? t.removeFavorite : t.addFavorite}"
                    >
                        ${isFavorite ? "♥" : "♡"}
                    </button>
                </div>

                <div class="product-info">

                    <h3>${product.name[currentLanguage]}</h3>

                    <p class="product-description">
                        ${product.description[currentLanguage]}
                    </p>

                    <p class="product-detail">
                        <strong>${t.sizes}:</strong> ${sizeText}
                    </p>

                    <div class="product-card-bottom">

                        <strong class="product-price">
                            ${product.price.toLocaleString(currentLanguage === "uk" ? "uk-UA" : "en-US")} ${t.currency}
                        </strong>

                        <button
                            class="product-button"
                            type="button"
                            data-add-cart="${product.id}"
                        >
                            ${t.add}
                        </button>

                    </div>

                </div>
            </article>
        `;
    }).join("");

    productsCount.textContent = `${visible.length} ${t.products}`;
    emptyMessage.hidden = visible.length !== 0;
}

// ==========================================
// ФІЛЬТРИ
// ==========================================

document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;

        document.querySelectorAll(".filter-button").forEach(item => {
            item.classList.toggle("active", item === button);
        });

        renderProducts();
    });
});
// Встановлюємо активну категорію з URL
if (activeCategory !== "all") {
    const activeButton = document.querySelector(
        `.filter-button[data-category="${activeCategory}"], .filter-button[data-filter="${activeCategory}"]`
    );

    if (activeButton) {
        document.querySelectorAll(".filter-button").forEach(button => {
            button.classList.remove("active");
        });

        activeButton.classList.add("active");
    }
}

// ==========================================
// ПОШУК
// ==========================================

function applySearch() {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderProducts();
}

searchInput.addEventListener("input", applySearch);

const searchForm = document.getElementById("searchForm");
if (searchForm) {
    searchForm.addEventListener("submit", event => {
        event.preventDefault();
        applySearch();
    });
}

// ==========================================
// СОРТУВАННЯ
// ==========================================

sortSelect.addEventListener("change", () => {
    activeSort = sortSelect.value;
    renderProducts();
});

// ==========================================
// МОВА
// ==========================================

function changeLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;
    localStorage.setItem("uniform-language", language);
    document.documentElement.lang = language;

    const t = translations[language];

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (t[key]) element.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        if (t[key]) element.placeholder = t[key];
    });

    document.querySelectorAll(".language-switch").forEach(button => {
        button.classList.toggle("active", button.dataset.lang === language);
    });

    document.querySelectorAll("#catalogSort option").forEach(option => {
        const key = option.dataset.i18n;
        if (t[key]) option.textContent = t[key];
    });

    renderProducts();
    renderCart();
}

document.querySelectorAll(".language-switch").forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});

// ==========================================
// КОШИК
// ==========================================

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function saveCart() {
    localStorage.setItem("uniform-cart", JSON.stringify(cart));
}

function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
    document.body.classList.add("cart-is-open");
}
// Відкриваємо кошик, якщо перейшли з головної сторінки
if (window.location.hash === "#cart") {
    openCart();
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
    document.body.classList.remove("cart-is-open");
}

document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function addToCart(id, size = "", quantity = 1) {
    const existing = cart.find(item => item.id === id && item.size === size);

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ id, size, quantity });
    }

    saveCart();
    renderCart();
}

function changeQuantity(id, size, amount) {
    const item = cart.find(product => product.id === id && product.size === size);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => !(product.id === id && product.size === size));
    }

    saveCart();
    renderCart();
}

function removeFromCart(id, size) {
    cart = cart.filter(item => !(item.id === id && item.size === size));
    saveCart();
    renderCart();
}

function renderCart() {
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    cartCount.textContent = totalQuantity;
    const t = translations[currentLanguage];
cartTotal.textContent = `${totalPrice.toLocaleString(currentLanguage === "uk" ? "uk-UA" : "en-US")} ${t.currency}`;
    cartEmpty.hidden = cart.length !== 0;

    cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return "";

        return `
            <div class="cart-item">

                <img src="${product.image}" alt="">

                <div class="cart-item-info">

                    <strong>${product.name[currentLanguage]}</strong>

                    ${item.size ? `<span>${t.sizeLabel} ${item.size}</span>` : ""}

                    ${product.price.toLocaleString(currentLanguage === "uk" ? "uk-UA" : "en-US")} ${t.currency}

                    <div class="cart-quantity">
                        <button
                            type="button"
                            data-quantity="${product.id}"
                            data-size="${item.size || ""}"
                            data-change="-1"
                        >−</button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            data-quantity="${product.id}"
                            data-size="${item.size || ""}"
                            data-change="1"
                        >+</button>
                    </div>
                </div>

                <button
                    type="button"
                    class="cart-remove"
                    data-remove="${product.id}"
                    data-size="${item.size || ""}"
                    aria-label="${t.removeItem}"
                >×</button>

            </div>
        `;
    }).join("");
}

cartItems.addEventListener("click", event => {
    const quantityButton = event.target.closest("[data-quantity]");
    const removeButton = event.target.closest("[data-remove]");

    if (quantityButton) {
        changeQuantity(
            quantityButton.dataset.quantity,
            quantityButton.dataset.size,
            Number(quantityButton.dataset.change)
        );
    }

    if (removeButton) {
        removeFromCart(removeButton.dataset.remove, removeButton.dataset.size);
    }
});

document.getElementById("cartClear").addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
});

// ==========================================
// ДЕТАЛЬНА КАРТКА ТОВАРУ
// ==========================================

 function openProductModal(product) {
    selectedProduct = product;

    productModalImage.src = product.image;
    productModalImage.alt = product.name[currentLanguage];

    productModalCategory.textContent =
        translations[currentLanguage][product.category] || product.category;

    productModalName.textContent = product.name[currentLanguage];
    productModalDescription.textContent = product.description[currentLanguage];
    productModalPrice.textContent = product.price.toLocaleString(currentLanguage === "uk" ? "uk-UA" : "en-US") +
    " " + translations[currentLanguage].currency;

   
const sizeWrapper = productModalSize.closest(".product-modal-option");

if (product.sizes.length > 0) {
    productModalSize.innerHTML = `
        <option value="">${translations[currentLanguage].chooseSize}</option>
        ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join("")}
    `;

    if (sizeWrapper) sizeWrapper.style.display = "";
} else {
    productModalSize.innerHTML = `
        <option value="">${translations[currentLanguage].universal}</option>
    `;

    if (sizeWrapper) sizeWrapper.style.display = "none";
}


    productModalQuantity.value = 1;

    productModal.classList.add("is-open");
    document.body.style.overflow = "hidden";
}

function closeProductModal() {
    productModal.classList.remove("is-open");
    document.body.style.overflow = "";
}

productModalClose.addEventListener("click", closeProductModal);

productModal.addEventListener("click", event => {
    if (event.target === productModal) closeProductModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && productModal.classList.contains("is-open")) {
        closeProductModal();
    }
});

// ==========================================
// НАТИСКАННЯ НА КАРТКИ ТОВАРІВ
// ==========================================

productsContainer.addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
        const id = favoriteButton.dataset.favorite;

        let favorites = [];
        try {
            favorites = JSON.parse(localStorage.getItem("uniform-favorites") || "[]");
        } catch (error) {
            favorites = [];
        }

        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        localStorage.setItem("uniform-favorites", JSON.stringify(favorites));
        renderProducts();
        return;
    }

    const addButton = event.target.closest("[data-add-cart]");
    const productCard = event.target.closest(".product-card");

    const productId = addButton
        ? addButton.dataset.addCart
        : productCard
            ? productCard.dataset.productId
            : null;

    if (!productId) return;

    const product = products.find(item => item.id === productId);
    if (product) openProductModal(product);
});

productModalAdd.addEventListener("click", () => {
    if (!selectedProduct) return;

    const size = selectedProduct.sizes.length ? productModalSize.value : "";

    if (selectedProduct.sizes.length > 0 && !size) {
        alert("Будь ласка, оберіть розмір.");
        productModalSize.focus();
        return;
    }

    const quantity = Math.max(
        1,
        Number.parseInt(productModalQuantity.value, 10) || 1
    );

    addToCart(selectedProduct.id, size, quantity);

    closeProductModal();
    openCart();
});

// ==========================================
// КНОПКА «НАЗАД»
// ==========================================

const backButton = document.getElementById("catalogBack");

if (backButton) {
    backButton.addEventListener("click", () => {
        if (
            document.referrer &&
            new URL(document.referrer).origin === location.origin
        ) {
            history.back();
        } else {
            location.href = "index.html";
        }
    });
}

// ==========================================
// CHECKOUT ТА ВАЛІДАЦІЯ
// ==========================================

const checkoutModal = document.getElementById("checkoutModal");
const checkoutSuccess = document.getElementById("checkoutSuccess");
const checkoutForm = document.getElementById("checkoutForm");

const checkoutOpen = document.getElementById("checkoutOpen");
const checkoutClose = document.getElementById("checkoutClose");
const checkoutSuccessClose = document.getElementById("checkoutSuccessClose");

const checkoutTotal = document.getElementById("checkoutTotal");

// Поля форми
const checkoutFields = {
    name: document.getElementById("checkoutName"),
    phone: document.getElementById("checkoutPhone"),
    email: document.getElementById("checkoutEmail"),
    city: document.getElementById("checkoutCity"),
    address: document.getElementById("checkoutAddress")
};

function closeCheckout() {
    checkoutModal.classList.remove("open");
}

function checkoutError(field, message) {
    const input = checkoutFields[field];
    const error = document.getElementById(
        `checkout${field.charAt(0).toUpperCase() + field.slice(1)}Error`
    );

    input.classList.remove("field-valid");
    input.classList.add("field-invalid");
    if (error) error.textContent = message;
}

function checkoutValid(field) {
    const input = checkoutFields[field];
    const error = document.getElementById(
        `checkout${field.charAt(0).toUpperCase() + field.slice(1)}Error`
    );

    input.classList.remove("field-invalid");
    input.classList.add("field-valid");
    if (error) error.textContent = "";
}

function validateCheckoutName() {
    const value = checkoutFields.name.value.trim();
    const words = value.split(/\s+/);

    if (words.length < 2 || words.some(word => word.length < 2)) {
        checkoutError("name", "Введіть ім'я та прізвище.");
        return false;
    }

    if (!/^[\p{L}\s'-]+$/u.test(value)) {
        checkoutError("name", "Використовуйте лише літери.");
        return false;
    }

    checkoutValid("name");
    return true;
}

function validateCheckoutPhone() {
    let value = checkoutFields.phone.value.trim();
    value = value.replace(/[\s()-]/g, "");

    if (value.startsWith("+")) value = value.slice(1);

    if (/^380\d{9}$/.test(value)) {
        checkoutFields.phone.value = `+${value}`;
    } else if (/^0\d{9}$/.test(value)) {
        checkoutFields.phone.value = `+38${value}`;
    } else {
        checkoutError("phone", "Введіть номер у форматі 0XXXXXXXXX або +380XXXXXXXXX.");
        return false;
    }

    checkoutValid("phone");
    return true;
}

function validateCheckoutEmail() {
    const value = checkoutFields.email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(value)) {
        checkoutError("email", "Введіть коректну електронну адресу.");
        return false;
    }

    checkoutValid("email");
    return true;
}

function validateCheckoutCity() {
    if (checkoutFields.city.value.trim().length < 2) {
        checkoutError("city", "Введіть назву міста.");
        return false;
    }

    checkoutValid("city");
    return true;
}

function validateCheckoutAddress() {
    if (checkoutFields.address.value.trim().length < 4) {
        checkoutError("address", "Вкажіть адресу доставки.");
        return false;
    }

    checkoutValid("address");
    return true;
}

if (checkoutOpen && checkoutModal && checkoutForm) {

    // Відкриття форми оформлення
    checkoutOpen.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Ваш кошик порожній. Спочатку додайте товари.");
            return;
        }

        const total = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);

        if (checkoutTotal) {
            checkoutTotal.textContent = `${total.toLocaleString("uk-UA")} грн`;
        }

        closeCart();
        checkoutModal.classList.add("open");
    });

    if (checkoutClose) checkoutClose.addEventListener("click", closeCheckout);

    checkoutModal.addEventListener("click", event => {
        if (event.target === checkoutModal) closeCheckout();
    });

    // Перевірка під час введення
    checkoutFields.name.addEventListener("input", validateCheckoutName);
    checkoutFields.phone.addEventListener("input", validateCheckoutPhone);
    checkoutFields.email.addEventListener("input", validateCheckoutEmail);
    checkoutFields.city.addEventListener("input", validateCheckoutCity);
    checkoutFields.address.addEventListener("input", validateCheckoutAddress);

    // Відправлення форми
    checkoutForm.addEventListener("submit", event => {
        event.preventDefault();

        const isFormValid = [
            validateCheckoutName(),
            validateCheckoutPhone(),
            validateCheckoutEmail(),
            validateCheckoutCity(),
            validateCheckoutAddress()
        ].every(Boolean);

        if (!isFormValid) {
            const firstInvalid = checkoutForm.querySelector(".field-invalid");
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        if (cart.length === 0) {
            closeCheckout();
            alert("Ваш кошик порожній.");
            return;
        }

        // Демонстраційне оформлення замовлення
        closeCheckout();

        cart = [];
        saveCart();
        renderCart();

        checkoutForm.reset();

        Object.values(checkoutFields).forEach(input => {
            input.classList.remove("field-valid", "field-invalid");
        });

        document.querySelectorAll(".checkout-error").forEach(error => {
            error.textContent = "";
        });

        if (checkoutSuccess) checkoutSuccess.classList.add("open");
    });
}

if (checkoutSuccess) {
    if (checkoutSuccessClose) {
        checkoutSuccessClose.addEventListener("click", () => {
            checkoutSuccess.classList.remove("open");
        });
    }

    checkoutSuccess.addEventListener("click", event => {
        if (event.target === checkoutSuccess) {
            checkoutSuccess.classList.remove("open");
        }
    });
}

// Закриття вікон клавішею Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (checkoutModal) checkoutModal.classList.remove("open");
        if (checkoutSuccess) checkoutSuccess.classList.remove("open");
    }
});

// ==========================================
// СТАРТ
// ==========================================

changeLanguage(currentLanguage);

console.log(`UNIFORM: каталог із ${products.length} товарами завантажено.`);