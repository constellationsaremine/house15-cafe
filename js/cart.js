
const CART_KEY = "house15-cart";

// Загружаем корзину из sessionStorage
function loadCart() {
    try {
        const saved = JSON.parse(
            sessionStorage.getItem(CART_KEY) || "[]"
        );

        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

let cartItems = loadCart();

// Сохранение изменений
function saveCart() {
    sessionStorage.setItem(
        CART_KEY,
        JSON.stringify(cartItems)
    );

    renderCart();
}

// Добавление товара
function addToCart(product) {
    if (!product.id || !product.name || !Number.isFinite(product.price)) {
        return;
    }

    const existing = cartItems.find(
        item => item.id === product.id
    );

    if (existing) {
        existing.quantity++;
    } else {
        cartItems.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
}

// Изменение количества
function changeQuantity(id, difference) {
    const item = cartItems.find(item => item.id === id);

    if (!item) return;

    item.quantity += difference;

    if (item.quantity <= 0) {
        cartItems = cartItems.filter(item => item.id !== id);
    }

    saveCart();
}

// Удаление товара
function removeFromCart(id) {
    cartItems = cartItems.filter(item => item.id !== id);
    saveCart();
}

// Очистка корзины
function clearCart() {
    cartItems = [];
    saveCart();
}

// Возвращаем копию товаров
function getItems() {
    return cartItems.map(item => ({ ...item }));
}

// Форматирование рублей
function formatPrice(price) {
    return new Intl.NumberFormat("ru-RU").format(price) + " ₽";
}

// Создание кнопки
function createButton(text, className, action, id) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.dataset[action] = id;

    return button;
}

// Отрисовка корзины и счётчика
function renderCart() {
    const container = document.getElementById("cartItems");
    const totalElement = document.getElementById("cartTotal");
    const checkoutButton = document.getElementById("checkoutButton");

    // Количество всех порций
    const count = cartItems.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    // Обновляем все счётчики на странице
    document.querySelectorAll("[data-cart-count]").forEach(badge => {
        badge.textContent = count;
        badge.hidden = count === 0;
    });

    // Если разметки корзины на странице нет
    if (!container || !totalElement) return;

    container.replaceChildren();

    // Пустая корзина
    if (cartItems.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.className = "text-muted text-center mt-4";
        emptyMessage.textContent = "Корзина пока пуста.";

        container.append(emptyMessage);

        totalElement.textContent = formatPrice(0);

        if (checkoutButton) {
            checkoutButton.disabled = true;
        }

        return;
    }

    let total = 0;

    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const row = document.createElement("div");
        row.className = "cart-item d-flex gap-3 align-items-center border-bottom pb-3 mb-3";

        // Изображение
        const image = document.createElement("img");

        image.src = item.image;
        image.alt = item.name;
        image.className = "cart-item-image";

        // Основная информация
        const info = document.createElement("div");
        info.className = "flex-grow-1";

        const name = document.createElement("h6");
        name.className = "mb-1";
        name.textContent = item.name;

        const price = document.createElement("small");
        price.className = "text-muted";
        price.textContent = formatPrice(item.price) + " / шт.";

        // Управление количеством
        const controls = document.createElement("div");
        controls.className = "d-flex align-items-center gap-2 mt-2";

        const decrease = createButton(
            "−", "btn btn-sm btn-outline-secondary",
            "cartDecrease", item.id
        );

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = createButton(
            "+", "btn btn-sm btn-outline-secondary",
            "cartIncrease", item.id
        );

        const remove = createButton(
            "Удалить", "btn btn-sm btn-link text-danger",
            "cartRemove", item.id
        );

        controls.append(decrease, quantity, increase, remove);

        const itemSum = document.createElement("strong");
        itemSum.className = "text-nowrap";
        itemSum.textContent = formatPrice(itemTotal);

        info.append(name, price, controls);
        row.append(image, info, itemSum);

        container.append(row);
    });

    totalElement.textContent = formatPrice(total);

    if (checkoutButton) {
        checkoutButton.disabled = false;
    }
}

// Объединённая обработка кнопок
document.addEventListener("click", event => {

    const addButton = event.target.closest("[data-cart-add]");

    if (addButton) {
        addToCart({
            id: addButton.dataset.productId,
            name: addButton.dataset.productName,
            price: Number(addButton.dataset.productPrice),
            image: addButton.dataset.productImage
        });

        return;
    }

    // Открытие корзины
    const openButton = event.target.closest("[data-cart-open]");

    if (openButton) {
        const cartElement = document.getElementById("cartOffcanvas");

        if (!cartElement || !window.bootstrap) return;

        const showCart = () => {
            bootstrap.Offcanvas
                .getOrCreateInstance(cartElement)
                .show();
        };

        // Если корзину открывают из мобильной навигации
        const mobileMenu = openButton.closest("#siteMobileMenu");

        if (mobileMenu) {
            mobileMenu.addEventListener(
                "hidden.bs.offcanvas",
                showCart,
                { once: true }
            );

            bootstrap.Offcanvas
                .getOrCreateInstance(mobileMenu)
                .hide();
        } else {
            showCart();
        }

        return;
    }

    // Увеличение количества
    const increaseButton = event.target.closest("[data-cart-increase]");

    if (increaseButton) {
        changeQuantity(increaseButton.dataset.cartIncrease, 1);
        return;
    }

    // Уменьшение количества
    const decreaseButton = event.target.closest("[data-cart-decrease]");

    if (decreaseButton) {
        changeQuantity(decreaseButton.dataset.cartDecrease, -1);
        return;
    }

    // Удаление товара
    const removeButton = event.target.closest("[data-cart-remove]");

    if (removeButton) {
        removeFromCart(removeButton.dataset.cartRemove);
    }
});

// Переход к оформлению
document.getElementById("checkoutButton")?.addEventListener("click", () => {
    if (cartItems.length === 0) return;

    window.location.href = "auth.html";
});

// Обновляем интерфейс после загрузки страницы
renderCart();

// Публичный интерфейс корзины
window.cartStore = {
    getItems,
    add: addToCart,
    changeQuantity,
    remove: removeFromCart,
    clear: clearCart
};

const floatingCart = document.querySelector(".floating-cart");

if (floatingCart) {
    window.addEventListener("scroll", () => {
        floatingCart.classList.toggle(
            "d-none",
            window.scrollY < 300
        );
    });

    floatingCart.classList.toggle(
        "d-none",
        window.scrollY < 300
    );
}