
// =====================================
// BESTSELLER PERFUME - SAMPLE PRODUCTS
// =====================================

const products = [
    {
        id: 1,
        name: "Luxury Oud Perfume",
        description: "A rich and elegant fragrance.",
        price: 25000,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=500&fit=crop"
    },
    {
        id: 2,
        name: "Vanilla Body Mist",
        description: "A sweet and refreshing scent.",
        price: 8500,
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=500&fit=crop"
    },
    {
        id: 3,
        name: "Royal Blue Fragrance",
        description: "A bold everyday fragrance.",
        price: 15000,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&h=500&fit=crop"
    },
    {
        id: 4,
        name: "Golden Essence",
        description: "A warm and luxurious scent.",
        price: 32000,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=500&fit=crop"
    },
    {
        id: 5,
        name: "Rose Blossom Perfume",
        description: "A soft floral fragrance.",
        price: 18000,
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&h=500&fit=crop"
    },
    {
        id: 6,
        name: "Midnight Oud",
        description: "A deep and captivating scent.",
        price: 28000,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=500&fit=crop"
    },
    {
        id: 7,
        name: "Fresh Aqua Spray",
        description: "Fresh fragrance for daily use.",
        price: 9500,
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=500&fit=crop"
    },
    {
        id: 8,
        name: "Royal Musk",
        description: "A smooth and classic scent.",
        price: 22000,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&h=500&fit=crop"
    },
    {
        id: 9,
        name: "Luxury Gold Mist",
        description: "A beautiful scent for special occasions.",
        price: 12500,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=500&fit=crop"
    },
    {
        id: 10,
        name: "Sweet Amber",
        description: "A warm amber-inspired fragrance.",
        price: 19500,
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&h=500&fit=crop"
    },
    {
        id: 11,
        name: "Classic Black Perfume",
        description: "A timeless and confident scent.",
        price: 27000,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=500&fit=crop"
    },
    {
        id: 12,
        name: "Cherry Blossom Mist",
        description: "A light and fruity fragrance.",
        price: 7500,
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=500&fit=crop"
    },
    {
        id: 13,
        name: "Premium White Musk",
        description: "A clean and gentle fragrance.",
        price: 16500,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&h=500&fit=crop"
    },
    {
        id: 14,
        name: "Executive Collection",
        description: "A sophisticated signature scent.",
        price: 35000,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=500&fit=crop"
    },
    {
        id: 15,
        name: "Sweet Vanilla Perfume",
        description: "A soft and comforting fragrance.",
        price: 11500,
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&h=500&fit=crop"
    }
];

// =====================================
// SELECTION STORAGE
// =====================================

const selection = {};

// FORMAT PRICE IN NAIRA
function formatPrice(amount) {
    return "₦" + amount.toLocaleString("en-NG");
}

// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts() {
    const productGrid = document.getElementById("productGrid");

    productGrid.innerHTML = products.map(product => {
        const isSelected = selection[product.id];

        return `
            <article class="product-card">

                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >
                    <span class="product-number">
                        PRODUCT ${String(product.id).padStart(2, "0")}
                    </span>
                </div>

                <div class="product-details">
                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <strong class="product-price">
                        ${formatPrice(product.price)}
                    </strong>

                    <button
                        class="add-button ${isSelected ? "added" : ""}"
                        onclick="addToSelection(${product.id})"
                    >
                        ${isSelected ? "Added ✓" : "+ Add to Selection"}
                    </button>
                </div>

            </article>
        `;
    }).join("");
}

// =====================================
// ADD PRODUCT TO SELECTION
// =====================================

function addToSelection(id) {
    if (selection[id]) {
        selection[id].quantity++;
    } else {
        const product = products.find(item => item.id === id);

        selection[id] = {
            ...product,
            quantity: 1
        };
    }

    displayProducts();
    updateSelection();
}

// =====================================
// CHANGE PRODUCT QUANTITY
// =====================================

function changeQuantity(id, amount) {
    if (!selection[id]) return;

    selection[id].quantity += amount;

    if (selection[id].quantity <= 0) {
        delete selection[id];
    }

    displayProducts();
    updateSelection();
}

// =====================================
// REMOVE ONE PRODUCT COMPLETELY
// =====================================

function removeProduct(id) {
    delete selection[id];

    displayProducts();
    updateSelection();
}

// =====================================
// UPDATE SELECTION PANEL AND TOTAL
// =====================================

function updateSelection() {
    const selectedItems = document.getElementById("selectedItems");
    const grandTotal = document.getElementById("grandTotal");

    const selectedProducts = Object.values(selection);

    if (selectedProducts.length === 0) {
        selectedItems.innerHTML = `
            <div class="empty-selection">
                <span>🛍️</span>
                <p>No products selected yet.</p>
                <small>Choose a perfume to get started.</small>
            </div>
        `;

        grandTotal.textContent = formatPrice(0);
        return;
    }

    let total = 0;

    selectedItems.innerHTML = selectedProducts.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        return `
            <div class="selected-item">

                <div class="selected-item-top">
                    <span>${item.name}</span>
                    <strong>${formatPrice(itemTotal)}</strong>
                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button
                        class="remove-item"
                        onclick="removeProduct(${item.id})"
                    >
                        Remove
                    </button>

                </div>

            </div>
        `;
    }).join("");

    grandTotal.textContent = formatPrice(total);
}

// =====================================
// CLEAR ALL SELECTED PRODUCTS
// =====================================

document.getElementById("clearSelection").addEventListener("click", function() {
    Object.keys(selection).forEach(id => delete selection[id]);

    displayProducts();
    updateSelection();
});

// =====================================
// START THE PAGE
// =====================================

displayProducts();
updateSelection();
