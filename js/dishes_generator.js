const dishes = [
    {
        id: "pilaf-lamb",
        name: "Плов из баранины по узб.",
        price: 450,
        image: "img/menu/pilaf.png",
        category: "hot-products"
    },
    {
        id: "pilaf-lamb",
        name: "Плов из баранины по узб.",
        price: 450,
        image: "img/menu/pilaf.png",
        category: "hot-products"
    },
    {
        id: "pilaf-lamb",
        name: "Плов из баранины по узб.",
        price: 450,
        image: "img/menu/pilaf.png",
        category: "hot-products"
    },
    {
        id: "pilaf-lamb",
        name: "Плов из баранины по узб.",
        price: 450,
        image: "img/menu/pilaf.png",
        category: "hot-products"
    },


    {
        id: "roasted-potato",
        name: "Картофель по-деревенски с зеленью",
        price: 350,
        image: "img/menu/roasted_potato.jpg",
        category: "side-products"
    },
    {
        id: "roasted-potato",
        name: "Картофель по-деревенски с зеленью",
        price: 350,
        image: "img/menu/roasted_potato.jpg",
        category: "side-products"
    },
    {
        id: "roasted-potato",
        name: "Картофель по-деревенски с зеленью",
        price: 350,
        image: "img/menu/roasted_potato.jpg",
        category: "side-products"
    },


    {
        id: "khachapuri",
        name: "Мини-хачапури по аджарски.",
        price: 520,
        image: "img/menu/khachapuri.png",
        category: "hot-snack-products"
    },
    {
        id: "khachapuri",
        name: "Мини-хачапури по аджарски.",
        price: 520,
        image: "img/menu/khachapuri.png",
        category: "hot-snack-products"
    },
    {
        id: "khachapuri",
        name: "Мини-хачапури по аджарски.",
        price: 520,
        image: "img/menu/khachapuri.png",
        category: "hot-snack-products"
    },
    {
        id: "khachapuri",
        name: "Мини-хачапури по аджарски.",
        price: 520,
        image: "img/menu/khachapuri.png",
        category: "hot-snack-products"
    },
    {
        id: "khachapuri",
        name: "Мини-хачапури по аджарски.",
        price: 520,
        image: "img/menu/khachapuri.png",
        category: "hot-snack-products"
    },
    {
        id: "khachapuri",
        name: "Мини-хачапури по аджарски.",
        price: 520,
        image: "img/menu/khachapuri.png",
        category: "hot-snack-products"
    },


    {
        id: "rolls_walnuts",
        name: "Рулетики из баклажанов с грецким орехом и гранатом",
        price: 420,
        image: "img/menu/rolls_walnuts.jpeg",
        category: "snack-products"
    },
    {
        id: "rolls_walnuts",
        name: "Рулетики из баклажанов с грецким орехом и гранатом",
        price: 420,
        image: "img/menu/rolls_walnuts.jpeg",
        category: "snack-products"
    },
    {
        id: "rolls_walnuts",
        name: "Рулетики из баклажанов с грецким орехом и гранатом",
        price: 420,
        image: "img/menu/rolls_walnuts.jpeg",
        category: "snack-products"
    },
    {
        id: "rolls_walnuts",
        name: "Рулетики из баклажанов с грецким орехом и гранатом",
        price: 420,
        image: "img/menu/rolls_walnuts.jpeg",
        category: "snack-products"
    },


    {

    },
]

const template = document.querySelector("#dish-template");

dishes.forEach(dish => {
    const card = template.content.cloneNode(true);

    card.querySelector('[data-field="image"]').src = dish.image;
    card.querySelector('[data-field="image"]').alt = dish.name;

    card.querySelector('[data-field="name"]').textContent = dish.name;
    card.querySelector('[data-field="price"]').textContent = `${dish.price} ₽`

    const container = document.getElementById(dish.category);
    if (container) {
        container.append(card)
    }
})

