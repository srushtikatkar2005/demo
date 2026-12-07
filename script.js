
// ===========================================
// SWEET SCOOPS - PREMIUM WEBSITE JAVASCRIPT
// ===========================================


// STEP 1: PRODUCT DETAILS

const products = [

    {
        id: 1,
        name: "Vanilla",
        category: "Scoops",
        price: 50,
        rating: 4.9,
        description: "Classic smooth vanilla ice cream.",
        image: "image6.webp"
    },

    {
        id: 2,
        name: "Strawberry",
        category: "Scoops",
        price: 50,
        rating: 4.8,
        description: "Sweet and refreshing strawberry.",
        image: "image7.jpg"
    },

    {
        id: 3,
        name: "Black Current",
        category: "Scoops",
        price: 50,
        rating: 4.9,
        description: "Classic smooth vanilla ice cream.",
        image: "image8.jfif"
    },

    {
        id: 4,
        name: "Butter Scotch",
        category: "Scoops",
        price: 50,
        rating: 4.8,
        description: "A delicious tropical mango treat.",
        image: "sweet-corn-ice-cream-with-butterscotch-april-bloomfield-062816.webp"
    },

    {
        id: 5,
        name: "Red Peru",
        category: "Scoops",
        price: 100,
        rating: 4.9,
        description: "A delightful nutty flavour.",
        image: "redperu.jfif"
    },

    {
        id: 6,
        name: "Dark Chocolate",
        category: "Scoops",
        price: 160,
        rating: 4.9,
        description: "Chocolate brownie with ice cream.",
        image: "darkchocolate.jfif"
    },

    {
        id: 7,
        name: "Browne Chocolate",
        category: "Scoops",
        price: 150,
        rating: 4.8,
        description: "A fruity and creamy dessert.",
        image: "brwon chocolate.jfif"
    },

    {
        id: 8,
        name: "Afghan Mewa",
        category: "Scoops",
        price: 170,
        rating: 4.7,
        description: "Sweet caramel dessert.",
        image: "afganmewa.jfif"
    },

    {
        id: 9,
        name: "Chocolate Milkshake",
        category: "Milkshakes",
        price: 120,
        rating: 4.9,
        description: "Thick chocolate milkshake.",
        image: "chocolatemilkshake.png"
    },

    {
        id: 10,
        name: "Vanilla Milkshake",
        category: "Milkshakes",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "vanillamilkshake.jfif"
    },

    {
        id: 11,
        name: "Sitafal Milkshake",
        category: "Milkshakes",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "E108LQ9U.jpg"
    },

    {
        id: 12,
        name: "Mango Milkshake",
        category: "Milkshakes",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "aac8e7495442ea137e4b6d81354d4876.jpg"
    },

    {
        id: 13,
        name: "Butter Scotch Milkshake",
        category: "Milkshakes",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 14,
        name: "Butter Scotch Milkshake",
        category: "Milkshakes",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 15,
        name: "Butter Scotch Milkshake",
        category: "Milkshakes",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 16,
        name: "Butter Scotch Milkshake",
        category: "Milkshakes",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 17,
        name: "Butter Scotch Milkshake",
        category: "Delights",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },
    
    {
        id: 18,
        name: "Butter Scotch Milkshake",
        category: "Delights",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 19,
        name: "Butter Scotch Milkshake",
        category: "Delights",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 20,
        name: "Butter Scotch Milkshake",
        category: "Delights",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 21,
        name: "Butter Scotch Milkshake",
        category: "Delights",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 22,
        name: "Butter Scotch Milkshake",
        category: "Delights",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 23,
        name: "Butter Scotch Milkshake",
        category: "Delights",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 24,
        name: "Butter Scotch Milkshake",
        category: "Delights",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 25,
        name: "Butter Scotch Milkshake",
        category: "Falooda",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 26,
        name: "Butter Scotch Milkshake",
        category: "Falooda",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 27,
        name: "Butter Scotch Milkshake",
        category: "Falooda",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 28,
        name: "Butter Scotch Milkshake",
        category: "Falooda",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 29,
        name: "Butter Scotch Milkshake",
        category: "Falooda",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 30,
        name: "Butter Scotch Milkshake",
        category: "Falooda",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 31,
        name: "Butter Scotch Milkshake",
        category: "Falooda",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

    {
        id: 32,
        name: "Butter Scotch Milkshake",
        category: "Falooda",
        price: 110,
        rating: 4.8,
        description: "Creamy strawberry milkshake.",
        image: "butterscooth.jfif"
    },

        
];


// STEP 2: VARIABLES

let cart = [];

let selectedCategory = "All";

let couponApplied = false;


// STEP 3: DISPLAY PRODUCTS

function displayProducts(productList) {

    const container =
        document.getElementById("product-container");

    container.innerHTML = "";

    if (productList.length === 0) {

        container.innerHTML = `
            <p class="no-products">
                No products found. Please try another flavour.
            </p>
        `;

        return;
    }

    productList.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const details = document.createElement("div");

        details.className = "product-details";

        const category = document.createElement("span");

        category.className = "product-category";
        category.textContent = product.category;

        const title = document.createElement("h3");

        title.textContent = product.name;

        const description = document.createElement("p");

        description.textContent = product.description;

        const rating = document.createElement("div");

        rating.className = "rating";
        rating.textContent = "★★★★★ " + product.rating;

        const bottom = document.createElement("div");

        bottom.className = "product-bottom";

        const price = document.createElement("strong");

        price.className = "price";
        price.textContent = "₹" + product.price;

        const button = document.createElement("button");

        button.className = "add-btn";
        button.textContent = "+ Add to Cart";

        button.addEventListener("click", function() {

            addToCart(product.id);

        });

        bottom.append(price, button);

        details.append(
            category,
            title,
            description,
            rating,
            bottom
        );

        card.append(image, details);

        container.appendChild(card);

    });

}


// STEP 4: SEARCH PRODUCTS

function searchProducts() {

    const searchValue =
        document.getElementById("search-input")
        .value.toLowerCase().trim();

    const filtered = products.filter(function(product) {

        const matchesName =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesName && matchesCategory;

    });

    displayProducts(filtered);

}


document.getElementById("search-btn")
.addEventListener("click", searchProducts);


document.getElementById("search-input")
.addEventListener("input", searchProducts);


// STEP 5: CATEGORY FILTER

function filterCategory(category) {

    selectedCategory = category;

    document.querySelectorAll(".filter-btn")
    .forEach(function(button) {

        button.classList.toggle(
            "active",
            button.textContent.trim() === category
        );

    });

    searchProducts();

    document.getElementById("menu")
    .scrollIntoView({ behavior: "smooth" });

}


// STEP 6: ADD PRODUCT TO CART

function addToCart(productId) {

    const product = products.find(function(item) {

        return item.id === productId;

    });

    if (!product) return;

    const existingItem = cart.find(function(item) {

        return item.id === productId;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1

        });

    }

    displayCart();

}


// STEP 7: DISPLAY SHOPPING CART

function displayCart() {

    const cartContainer =
        document.getElementById("cart-items");

    cartContainer.innerHTML = "";

    let subtotal = 0;

    let totalQuantity = 0;


    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
                Add your favourite scoops!
            </p>
        `;

    }


    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        totalQuantity += item.quantity;


        const row = document.createElement("div");

        row.className = "cart-row";

        const name = document.createElement("strong");

        name.textContent = item.name;

        const quantity = document.createElement("div");

        quantity.className = "quantity-control";

        const minus = document.createElement("button");

        minus.textContent = "-";

        minus.addEventListener("click", function() {

            changeQuantity(item.id, -1);

        });

        const number = document.createElement("span");

        number.textContent = item.quantity;

        const plus = document.createElement("button");

        plus.textContent = "+";

        plus.addEventListener("click", function() {

            changeQuantity(item.id, 1);

        });

        quantity.append(minus, number, plus);


        const price = document.createElement("strong");

        price.textContent = "₹" + itemTotal;


        const remove = document.createElement("button");

        remove.className = "remove-btn";

        remove.textContent = "Remove";

        remove.addEventListener("click", function() {

            removeItem(item.id);

        });


        row.append(name, quantity, price, remove);

        cartContainer.appendChild(row);

    });


    let discount = 0;

    if (couponApplied) {

        discount = subtotal * 0.20;

    }

    const finalTotal = subtotal - discount;


    document.getElementById("cart-count").textContent =
        totalQuantity;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("total-price").textContent =
        finalTotal.toFixed(2);

}


// STEP 8: CHANGE QUANTITY

function changeQuantity(productId, amount) {

    const item = cart.find(function(product) {

        return product.id === productId;

    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(function(product) {

            return product.id !== productId;

        });

    }

    displayCart();

}


// STEP 9: REMOVE ITEM

function removeItem(productId) {

    cart = cart.filter(function(item) {

        return item.id !== productId;

    });

    displayCart();

}


// STEP 10: APPLY COUPON

document.getElementById("apply-coupon")
.addEventListener("click", function() {

    const code =
        document.getElementById("coupon-input")
        .value.trim().toUpperCase();

    const message =
        document.getElementById("coupon-message");


    if (cart.length === 0) {

        couponApplied = false;

        message.textContent =
            "Please add products before using a coupon.";

        message.style.color = "red";

        displayCart();

        return;

    }


    if (code === "SWEET20") {

        couponApplied = true;

        message.textContent =
            "Success! 20% discount applied.";

        message.style.color = "green";

    } else {

        couponApplied = false;

        message.textContent =
            "Invalid coupon. Please use SWEET20.";

        message.style.color = "red";

    }

    displayCart();

});


// STEP 11: CUSTOM ICE CREAM BOWL

const bowlFlavour =
    document.getElementById("bowl-flavour");

const bowlQuantity =
    document.getElementById("bowl-quantity");

const bowlTopping =
    document.getElementById("bowl-topping");

const bowlPrice =
    document.getElementById("bowl-price");


function calculateBowlPrice() {

    const quantity = Number(bowlQuantity.value);

    const topping = bowlTopping.value;

    const toppingPrices = {

        "No topping": 0,
        "Chocolate Chips": 15,
        "Almonds": 20,
        "Oreo Crumbs": 20

    };

    const total =
        (60 * quantity) + toppingPrices[topping];

    bowlPrice.textContent = total;

    return total;

}


bowlFlavour.addEventListener("change", calculateBowlPrice);

bowlQuantity.addEventListener("change", calculateBowlPrice);

bowlTopping.addEventListener("change", calculateBowlPrice);


document.getElementById("add-bowl")
.addEventListener("click", function() {

    const flavour = bowlFlavour.value;

    const quantity = Number(bowlQuantity.value);

    const topping = bowlTopping.value;

    const price = calculateBowlPrice();

    const bowlId = "custom-" + flavour + "-" +
        quantity + "-" + topping;

    const bowlName = flavour + " Bowl (" +
        quantity + " scoops, " + topping + ")";


    const existingItem = cart.find(function(item) {

        return item.id === bowlId;

    });


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: bowlId,
            name: bowlName,
            price: price,
            quantity: 1

        });

    }

    displayCart();

    alert("Your custom ice cream bowl was added to cart!");

});


// STEP 12: PLACE DEMO ORDER

document.getElementById("checkout-btn")
.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty. Please add products!");

        return;

    }

    const total =
        document.getElementById("total-price").textContent;

    const confirmOrder = confirm(
        "Your total bill is ₹" + total +
        ". Do you want to place your demo order?"
    );


    if (confirmOrder) {

        alert(
            "Thank you for choosing Sweet Scoops! " +
            "Your demo order has been placed."
        );

        cart = [];

        couponApplied = false;

        document.getElementById("coupon-input").value = "";

        document.getElementById("coupon-message").textContent = "";

        displayCart();

    }

});


// STEP 13: CONTACT FORM

document.getElementById("contact-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("customer-name")
        .value.trim();

    if (!name) {

        alert("Please enter your name.");

        return;

    }

    alert(
        "Thank you, " + name +
        "! Your demo message has been submitted."
    );

    this.reset();

});


// STEP 14: MOBILE MENU

const menuToggle =
    document.getElementById("menu-toggle");

const navLinks =
    document.getElementById("nav-links");


menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


document.querySelectorAll(".nav-links a")
.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

});


// STEP 15: LOAD WEBSITE

displayProducts(products);

displayCart();

calculateBowlPrice();

