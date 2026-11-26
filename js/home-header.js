
// ==========================================
// UNIFORM — ЛІЧИЛЬНИКИ ГОЛОВНОЇ СТОРІНКИ
// ==========================================

function updateHomeHeaderCounters() {

    // КОШИК
    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem("uniform-cart") || "[]");

        if (!Array.isArray(cart)) {
            cart = [];
        }
    } catch (error) {
        console.warn("Помилка читання кошика:", error);
    }

    const cartQuantity = cart.reduce((sum, item) => {
        return sum + (Number(item.quantity) || 0);
    }, 0);

    const homeCartCount = document.getElementById("homeCartCount");

    if (homeCartCount) {
        homeCartCount.textContent = cartQuantity;
    }

    // ОБРАНЕ
    let favorites = [];

    try {
        favorites = JSON.parse(
            localStorage.getItem("uniform-favorites") || "[]"
        );

        if (!Array.isArray(favorites)) {
            favorites = [];
        }
    } catch (error) {
        console.warn("Помилка читання обраного:", error);
    }

    const homeFavoritesCount = document.getElementById("homeFavoritesCount");

    if (homeFavoritesCount) {
        homeFavoritesCount.textContent = favorites.length;
    }
}

// Запуск після завантаження HTML
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateHomeHeaderCounters);
} else {
    updateHomeHeaderCounters();
}

// Оновлення при поверненні на головну
window.addEventListener("pageshow", updateHomeHeaderCounters);

// Оновлення при поверненні до вкладки
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        updateHomeHeaderCounters();
    }
});

// Оновлення при зміні localStorage в іншій вкладці
window.addEventListener("storage", event => {
    if (
        event.key === "uniform-cart" ||
        event.key === "uniform-favorites"
    ) {
        updateHomeHeaderCounters();
    }
});
