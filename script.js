
/*
    COLMEIA DOCES
    Catálogo tradicional + Cardápio de Natal
*/

// CONTATOS
const whatsappNumber = "558188236424";
const instagramUrl = "https://instagram.com/colmeiadoces";
const defaultMessage = "Olá! Gostaria de fazer um pedido na Colmeia Doces!";

// PRODUTOS TRADICIONAIS
// Imagens locais originais preservadas.
const products = [
    {
        category: "brownies",
        name: "Brownie Tradicional",
        description: "Brownie artesanal, intenso em chocolate e com textura macia.",
        price: "R$ 00,00",
        image: "images/brownie1.jpg"
    },
    {
        category: "brownies",
        name: "Brownie Especial",
        description: "Uma versão mais indulgente para quem leva chocolate a sério.",
        price: "R$ 00,00",
        image: "images/brownie2.jpg"
    },
    {
        category: "docinhos",
        name: "Brigadeiro Gourmet",
        description: "Brigadeiro artesanal, cremoso e finalizado com delicadeza.",
        price: "R$ 00,00",
        image: "images/docinho2.jpg"
    },
    {
        category: "docinhos",
        name: "Docinhos da Casa",
        description: "Uma seleção especial de docinhos para adoçar qualquer ocasião.",
        price: "R$ 00,00",
        image: "images/docinho1.jpg"
    },
    {
        category: "salgados",
        name: "Brigadeiro Gourmet",
        description: "Brigadeiro artesanal, cremoso e finalizado com delicadeza.",
        price: "R$ 00,00",
        image: "images/empada2.jpg"
    },
    {
        category: "bolos",
        name: "Bolo de Pote",
        description: "Bolo de pote, cremoso e finalizado com delicadeza.",
        price: "R$ 00,00",
        image: "images/bolo1.jpg"
    },
    {
        category: "bolos",
        name: "Bolo de Pote",
        description: "Bolo de pote, cremoso e finalizado com delicadeza.",
        price: "R$ 00,00",
        image: "images/bolo3.jpg"
    },
    {
        category: "doces",
        name: "Cone de Morango",
        description: "sla vei",
        price: "R$ 00,00",
        image: "images/cone.jpg"
    }
];

const categoryNames = {
    brownies: "Brownies",
    docinhos: "Docinhos",
    salgados: "Salgados",
    bolos: "Bolos",
    doces: "Outros doces"
};

// CARDÁPIO DE NATAL
// Somente estes produtos usam imagens externas.
const christmasProducts = [
    {
        id: "empadao",
        name: "Empadão Cremoso",
        description: "Massa dourada e recheio cremoso para compartilhar nas celebrações de Natal.",
        image: "https://images.unsplash.com/photo-1650915850372-a92360254e89?auto=format&fit=crop&w=900&q=85",
        options: [
            {
                label: "Recheio",
                values: [
                    { name: "Camarão com Cream Cheese", prices: { M: 105, G: 130 } },
                    { name: "Frango com Cream Cheese", prices: { M: 90, G: 115 } },
                    { name: "Frango", prices: { M: 80, G: 100 } }
                ]
            },
            {
                label: "Tamanho",
                values: [
                    { name: "M", key: "M" },
                    { name: "G", key: "G" }
                ]
            }
        ]
    },
    {
        id: "guirlanda",
        name: "Guirlanda de Brownie",
        description: "Massa de brownie molhadinha com recheio da sua preferência, decorada com brigadeiros e morangos.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
        options: [
            {
                label: "Recheio",
                values: [
                    { name: "Brigadeiro" },
                    { name: "Ninho" }
                ]
            },
            {
                label: "Peso",
                values: [
                    { name: "500 g", price: 70, note: "Serve de 1 a 3 pessoas" },
                    { name: "1 kg", price: 100, note: "Serve de 3 a 6 pessoas" }
                ]
            }
        ]
    },
    {
        id: "chocotone-recheado",
        name: "Chocotone Recheado",
        description: "Massa fofinha com recheio cremoso. A combinação perfeita para um Natal bem chocolatudo.",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=85",
        options: [
            {
                label: "Recheio",
                values: [
                    { name: "Brigadeiro" },
                    { name: "Ninho com Nutella" }
                ]
            },
            {
                label: "Peso",
                values: [
                    { name: "100 g", price: 35 },
                    { name: "300 g", price: 65 }
                ]
            }
        ]
    },
    {
        id: "chocotone",
        name: "Chocotone",
        description: "Massa caseira macia e fofinha, recheada de gotas de chocolate a cada pedaço.",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=85",
        options: [
            {
                label: "Peso",
                values: [
                    { name: "100 g", price: 25 },
                    { name: "300 g", price: 50 }
                ]
            }
        ]
    },
    {
        id: "panetone",
        name: "Panetone",
        description: "Massa caseira macia, fofinha e delicadamente aromatizada, com frutas cristalizadas.",
        image: "https://images.unsplash.com/photo-1608198093002-ad4e005484df?auto=format&fit=crop&w=900&q=85",
        options: [
            {
                label: "Peso",
                values: [
                    { name: "100 g", price: 20 },
                    { name: "300 g", price: 45 }
                ]
            }
        ]
    }
];

// FUNÇÕES GERAIS
function createWhatsAppLink(message = defaultMessage) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function formatPrice(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function setupWhatsAppLinks() {
    document.querySelectorAll("[data-whatsapp]").forEach(link => {
        const message = link.dataset.message || defaultMessage;
        link.href = createWhatsAppLink(message);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });

    const christmasReservation = document.querySelector(
        "#cardapio-natal [data-whatsapp]"
    );

    if (christmasReservation) {
        christmasReservation.href = createWhatsAppLink(
            "Olá! Gostaria de fazer uma encomenda para o Natal na Colmeia Doces. 🎄"
        );
    }
}

// CATÁLOGO TRADICIONAL
function createProductCard(product) {
    const category = categoryNames[product.category] || product.category;
    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <span class="product-category">${category}</span>
        </div>

        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>

            <div class="product-bottom">
                <span class="product-price">${product.price}</span>
                <button class="product-order" type="button">Pedir</button>
            </div>
        </div>
    `;

    card.querySelector(".product-order").addEventListener("click", () => {
        const message =
            `Olá! Gostaria de pedir o produto "${product.name}" da Colmeia Doces. 🍯`;

        window.open(
            createWhatsAppLink(message),
            "_blank",
            "noopener,noreferrer"
        );
    });

    return card;
}

function renderProducts(category = "todos") {
    const grid = document.querySelector("#products-grid");

    if (!grid) return;

    grid.innerHTML = "";

    const filteredProducts = category === "todos"
        ? products
        : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {
        grid.appendChild(createProductCard(product));
    });
}

function setupCategoryTabs() {
    const tabs = document.querySelectorAll(".category-tab");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-selected", "false");
            });

            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            renderProducts(tab.dataset.category);
        });
    });
}

// CARDÁPIO DE NATAL
function createChristmasCard(product) {
    const card = document.createElement("article");

    card.className = "product-card christmas-product-card";

    const optionsHTML = product.options.map((option, index) => {
        const valuesHTML = option.values.map((value, valueIndex) => {
            const note = value.note ? ` · ${value.note}` : "";

            return `
                <option value="${valueIndex}">
                    ${value.name}${note}
                </option>
            `;
        }).join("");

        return `
            <label class="christmas-option">
                <span>${option.label}</span>
                <select data-option-index="${index}">
                    ${valuesHTML}
                </select>
            </label>
        `;
    }).join("");

    card.innerHTML = `
        <div class="product-image">
            <img
                src="${product.image}"
                alt="Imagem ilustrativa de ${product.name}"
                loading="lazy"
            >
            <span class="product-category">Natal</span>
        </div>

        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>

            <div class="christmas-options">
                ${optionsHTML}
            </div>

            <div class="product-bottom">
                <strong class="product-price christmas-price" aria-live="polite"></strong>
                <button class="product-order christmas-order" type="button">
                    Encomendar
                </button>
            </div>
        </div>
    `;

    function getSelection() {
        const values = product.options.map((option, index) => {
            const select = card.querySelector(
                `[data-option-index="${index}"]`
            );

            return option.values[Number(select.value)];
        });

        let price = null;

        if (product.id === "empadao") {
            price = values[0].prices[values[1].key];
        } else {
            const pricedOption = values.find(
                value => typeof value.price === "number"
            );

            if (pricedOption) {
                price = pricedOption.price;
            }
        }

        const details = product.options.map((option, index) =>
            `${option.label}: ${values[index].name}`
        );

        return { values, price, details };
    }

    function updatePrice() {
        const { price } = getSelection();

        card.querySelector(".christmas-price").textContent =
            price === null ? "Consulte" : formatPrice(price);
    }

    card.querySelectorAll("select").forEach(select => {
        select.addEventListener("change", updatePrice);
    });

    card.querySelector(".christmas-order").addEventListener("click", () => {
        const selection = getSelection();

        const priceText = selection.price === null
            ? "Valor: a confirmar"
            : `Valor: ${formatPrice(selection.price)}`;

        const message = [
            "Olá! Gostaria de fazer uma encomenda de Natal na Colmeia Doces. 🎄",
            "",
            `Produto: ${product.name}`,
            ...selection.details,
            priceText,
            "",
            "Poderia confirmar a disponibilidade e os detalhes para reservar?"
        ].join("\n");

        window.open(
            createWhatsAppLink(message),
            "_blank",
            "noopener,noreferrer"
        );
    });

    updatePrice();

    return card;
}

function renderChristmasProducts() {
    const grid = document.querySelector("#christmas-grid");

    if (!grid) return;

    grid.innerHTML = "";

    christmasProducts.forEach(product => {
        grid.appendChild(createChristmasCard(product));
    });
}

// MENU MOBILE
function setupMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");

        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
            "aria-label",
            isOpen ? "Fechar menu" : "Abrir menu"
        );
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Abrir menu");
        });
    });
}

// INSTAGRAM
function setupInstagram() {
    [
        document.querySelector("#instagram-link"),
        document.querySelector("#footer-instagram")
    ]
        .filter(Boolean)
        .forEach(link => {
            link.href = instagramUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        });
}

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    setupCategoryTabs();
    renderChristmasProducts();
    setupWhatsAppLinks();
    setupMobileMenu();
    setupInstagram();

    const year = document.querySelector("#year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
});
