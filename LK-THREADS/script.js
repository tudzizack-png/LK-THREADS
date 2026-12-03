document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // LK THREADS SETTINGS
    // =====================================

    const WHATSAPP_NUMBER = "233203394324";


    // =====================================
    // PRODUCT DATABASE
    // Add actual products here later.
    // =====================================

   let products = [

    // =====================================
    // CASUAL WEAR
    // =====================================

    {
        id: 1,
        name: "Casual Wear 01",
        category: "Clothing",
        price: 0,
        description: "LK Threads casual clothing collection.",
        image: "images/CASUAL_WEAR/photo_2026-12-01_12-45-17.jpg"
    },
    {
        id: 2,
        name: "Casual Wear 02",
        category: "Casual Wear",
        price: 0,
        description: "LK Threads casual clothing collection.",
        image: "images/CASUAL_WEAR/photo_2026-12-01_12-45-21.jpg"
    },
    {
        id: 3,
        name: "Casual Wear 03",
        category: "Casual Wear",
        price: 0,
        description: "LK Threads casual clothing collection.",
        image: "images/CASUAL_WEAR/photo_2026-12-01_12-45-26.jpg"
    },
    {
        id: 4,
        name: "Casual Wear 04",
        category: "Casual Wear",
        price: 0,
        description: "LK Threads casual clothing collection.",
        image: "images/CASUAL_WEAR/photo_2026-12-01_12-45-31.jpg"
    },
    {
        id: 5,
        name: "Casual Wear 05",
        category: "Casual Wear",
        price: 0,
        description: "LK Threads casual clothing collection.",
        image: "images/CASUAL_WEAR/photo_2026-12-01_12-45-37.jpg"
    },
    {
        id: 6,
        name: "Casual Wear 06",
        category: "Casual Wear",
        price: 0,
        description: "LK Threads casual clothing collection.",
        image: "images/CASUAL_WEAR/photo_2026-12-01_12-46-55.jpg"
    },
    {
        id: 7,
        name: "Casual Wear 07",
        category: "Casual Wear",
        price: 0,
        description: "LK Threads casual clothing collection.",
        image: "images/CASUAL_WEAR/photo_2026-12-01_12-46-59.jpg"
    },

    // =====================================
    // EVERYDAY SLIDES
    // =====================================

    {
        id: 8,
        name: "Everyday Slides 01",
        category: "Everyday Slides",
        price: 0,
        description: "Comfortable everyday slides.",
        image: "images/EVERYDAY_SLIDES/photo_2026-12-01_12-44-32.jpg"
    },
    {
        id: 9,
        name: "Everyday Slides 02",
        category: "Everyday Slides",
        price: 0,
        description: "Comfortable everyday slides.",
        image: "images/EVERYDAY_SLIDES/photo_2026-12-01_12-44-39.jpg"
    },
    {
        id: 10,
        name: "Everyday Slides 03",
        category: "Everyday Slides",
        price: 0,
        description: "Comfortable everyday slides.",
        image: "images/EVERYDAY_SLIDES/photo_2026-12-01_12-44-44.jpg"
    },
    {
        id: 11,
        name: "Everyday Slides 04",
        category: "Everyday Slides",
        price: 0,
        description: "Comfortable everyday slides.",
        image: "images/EVERYDAY_SLIDES/photo_2026-12-01_12-44-49.jpg"
    },
    {
        id: 12,
        name: "Everyday Slides 05",
        category: "Everyday Slides",
        price: 0,
        description: "Comfortable everyday slides.",
        image: "images/EVERYDAY_SLIDES/photo_2026-12-01_12-45-11.jpg"
    },

    // =====================================
    // HEADWEAR & ACCESSORIES
    // =====================================

    {
        id: 13,
        name: "Headwear 01",
        category: "Headwear & Accessories",
        price: 0,
        description: "LK Threads headwear collection.",
        image: "images/HEADWEAR_&_ACCESSORIES/photo_2026-12-01_12-43-38.jpg"
    },
    {
        id: 14,
        name: "Headwear 02",
        category: "Headwear & Accessories",
        price: 0,
        description: "LK Threads headwear collection.",
        image: "images/HEADWEAR_&_ACCESSORIES/photo_2026-12-01_12-46-21.jpg"
    },

    // =====================================
    // LEATHER FOOTWEAR
    // =====================================

    {
        id: 15,
        name: "Leather Footwear 01",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-41-56.jpg"
    },
    {
        id: 16,
        name: "Leather Footwear 02",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-42-04.jpg"
    },
    {
        id: 17,
        name: "Leather Footwear 03",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-42-14.jpg"
    },
    {
        id: 18,
        name: "Leather Footwear 04",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-42-22.jpg"
    },
    {
        id: 19,
        name: "Leather Footwear 05",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-42-27.jpg"
    },
    {
        id: 20,
        name: "Leather Footwear 06",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-42-57.jpg"
    },
    {
        id: 21,
        name: "Leather Footwear 07",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-43-05.jpg"
    },
    {
        id: 22,
        name: "Leather Footwear 08",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-43-28.jpg"
    },
    {
        id: 23,
        name: "Leather Footwear 09",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-43-47.jpg"
    },
    {
        id: 24,
        name: "Leather Footwear 10",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-43-53.jpg"
    },
    {
        id: 25,
        name: "Leather Footwear 11",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-45-48.jpg"
    },
    {
        id: 26,
        name: "Leather Footwear 12",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-45-52.jpg"
    },
    {
        id: 27,
        name: "Leather Footwear 13",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-46-15.jpg"
    },
    {
        id: 28,
        name: "Leather Footwear 14",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-46-27.jpg"
    },
    {
        id: 29,
        name: "Leather Footwear 15",
        category: "Leather Footwear",
        price: 0,
        description: "Premium leather footwear.",
        image: "images/LEATHER_FOOTWEAR/photo_2026-12-01_12-46-40.jpg"
    }

];
// =====================================
// GOOGLE SHEETS PRODUCT CONNECTION
// =====================================

const GOOGLE_SHEET_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQpXYVjYrLz35x-eGoRInfufKGB9437yU2lxUoh3mdG92dhlrwxdntS9jiUFAx5K1_cxsdzDkzIJTDt/pub?gid=0&single=true&output=csv";

function parseCSV(csv) {
    const rows = [];
    let row = [];
    let value = "";
    let insideQuotes = false;

    for (let i = 0; i < csv.length; i++) {
        const char = csv[i];
        const next = csv[i + 1];

        if (char === '"' && insideQuotes && next === '"') {
            value += '"';
            i++;
        } else if (char === '"') {
            insideQuotes = !insideQuotes;
        } else if (char === "," && !insideQuotes) {
            row.push(value);
            value = "";
        } else if (
            (char === "\n" || char === "\r") &&
            !insideQuotes
        ) {
            if (char === "\r" && next === "\n") i++;

            row.push(value);

            if (row.some(cell => cell.trim() !== "")) {
                rows.push(row);
            }

            row = [];
            value = "";
        } else {
            value += char;
        }
    }

    row.push(value);

    if (row.some(cell => cell.trim() !== "")) {
        rows.push(row);
    }

    return rows;
}

// CONVERT GOOGLE DRIVE IMAGE LINKS
function getDisplayImageUrl(url) {
    if (!url) return "";

    url = url.trim();

    const match = url.match(
        /drive\.google\.com\/file\/d\/([^/?]+)|[?&]id=([^&]+)/
    );

    if (match) {
        const fileId = match[1] || match[2];

        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
    }

    return url;
}
async function loadProductsFromSheet() {

    try {
        const response = await fetch(GOOGLE_SHEET_URL);

        if (!response.ok) {
            throw new Error("Could not load Google Sheets.");
        }

        const csv = await response.text();
        const rows = parseCSV(csv);

        const headers = rows.shift().map(header =>
            header.replace(/^\uFEFF/, "").trim().toLowerCase()
        );

        const column = name => headers.indexOf(name.toLowerCase());

        const localProducts = new Map(
            products.map(product => [product.id, product])
        );

        const updatedProducts = rows
            .map(row => {

                const id = Number(row[column("Product ID")]);

                const existing = localProducts.get(id);

                if (!existing) return null;

                const name = row[column("Product Name")]?.trim();
                const category = row[column("Category")]?.trim();
                const price = row[column("Price")]?.trim();
                const image = row[column("Image URL")]?.trim();
                const description = row[column("Description")]?.trim();
                const stock = row[column("Stock")]?.trim();

                return {
                    ...existing,

                    name: name || existing.name,

                    category: category === "Casual Wear"
                        ? "Clothing"
                        : category || existing.category,

                    price: price === "" || price == null
                        ? 0
                        : Number(price),

                    image: image ? getDisplayImageUrl(image) : existing.image,
                    description: description || existing.description,

                    stock: stock === "" || stock == null
                        ? 0
                        : Number(stock)
                };
            })
            .filter(product => product !== null);

        if (updatedProducts.length > 0) {
            products = updatedProducts;
            displayProducts();
            console.log("LK THREADS products loaded from Google Sheets.");
        }

    } catch (error) {
        console.error("Google Sheets connection error:", error);
        console.log("Using existing local product information.");
    }
}


    // =====================================
    // HTML ELEMENTS
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    const cartButton = document.getElementById("cartButton");
    const closeCart = document.getElementById("closeCart");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    const checkoutButton = document.getElementById("checkoutButton");

    const productGrid = document.getElementById("productGrid");
    const productSearch = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");

    const toast = document.getElementById("toast");

    const brandVideo = document.getElementById("brandVideo");
    const brandVideoSection = document.getElementById("brandVideoSection");


    // =====================================
    // SHOPPING CART DATA
    // =====================================

    let cart = [];


    // =====================================
    // CURRENT YEAR
    // =====================================

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            navigation.classList.toggle("active");

        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("active");

            });

        });

    }


    // =====================================
    // TOAST NOTIFICATIONS
    // =====================================

    let toastTimer;

    function showToast(message) {

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {

            toast.classList.remove("show");

        }, 2500);

    }


    // =====================================
    // OPEN SHOPPING CART
    // =====================================

    function openCart() {

        cartDrawer.classList.add("active");
        cartOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    // =====================================
    // CLOSE SHOPPING CART
    // =====================================

    function closeShoppingCart() {

        cartDrawer.classList.remove("active");
        cartOverlay.classList.remove("active");

        document.body.style.overflow = "";

    }


    cartButton.addEventListener("click", openCart);

    closeCart.addEventListener("click", closeShoppingCart);

    cartOverlay.addEventListener("click", closeShoppingCart);


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeShoppingCart();

        }

    });


    // =====================================
    // DISPLAY PRODUCTS
    // =====================================

    function displayProducts() {

        const searchTerm = productSearch.value.toLowerCase().trim();

        const selectedCategory = categoryFilter.value;

        const filteredProducts = products.filter(function (product) {

            const matchesSearch =
                product.name.toLowerCase().includes(searchTerm);

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;

        });

        productGrid.innerHTML = "";

        if (filteredProducts.length === 0) {

            productGrid.innerHTML = `
                <div class="empty-products">
                    <span>LK</span>
                    <h3>Something Beautiful Is Coming</h3>
                    <p>Our product collection will appear here shortly.</p>
                </div>
            `;

            return;

        }


        filteredProducts.forEach(function (product) {

            const card = document.createElement("article");

            card.className = "product-card";

            const image = document.createElement("img");

            image.className = "product-image";

            image.src = product.image;

            image.alt = product.name;

            image.loading = "lazy";

            image.onerror = function () {

                this.style.display = "none";

            };


            const details = document.createElement("div");

            details.className = "product-details";

            const category = document.createElement("span");

            category.className = "product-category";

            category.textContent = product.category;


            const name = document.createElement("h3");

            name.textContent = product.name;


            const price = document.createElement("p");

            price.className = "product-price";

        price.textContent = Number(product.price) > 0
    ? "GH₵" + Number(product.price).toFixed(2)
    : "Price coming soon";


            const button = document.createElement("button");

            button.className = "add-to-cart";


            if (product.stock) {

                button.textContent = "ADD TO BAG";

                button.addEventListener("click", function () {

                    addToCart(product.id);

                });

            } else {

                button.textContent = "OUT OF STOCK";

                button.classList.add("out-of-stock");

                button.disabled = true;

            }


            details.appendChild(category);

            details.appendChild(name);

            details.appendChild(price);

            details.appendChild(button);


            card.appendChild(image);

            card.appendChild(details);

            productGrid.appendChild(card);

        });

    }


    productSearch.addEventListener("input", displayProducts);

    categoryFilter.addEventListener("change", displayProducts);


    // =====================================
    // COLLECTION SHORTCUTS
    // =====================================

    document.querySelectorAll(".collection-card").forEach(function (card) {

        card.addEventListener("click", function () {

            const category = this.dataset.category;

            categoryFilter.value = category;

            displayProducts();

        });

    });


    // =====================================
    // ADD PRODUCT TO CART
    // =====================================

    function addToCart(productId) {

        const product = products.find(function (item) {

            return item.id === productId;

        });

        if (!product || !product.stock) {

            showToast("This product is unavailable.");

            return;

        }


        const existingItem = cart.find(function (item) {

            return item.id === productId;

        });


        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({

                id: product.id,
                name: product.name,
                price: Number(product.price),
                quantity: 1

            });

        }


        updateCart();

        showToast("Added to your shopping bag.");

    }


    // =====================================
    // UPDATE CART
    // =====================================

    function updateCart() {

        cartItems.innerHTML = "";

        let total = 0;

        let count = 0;


        if (cart.length === 0) {

            cartItems.innerHTML = `
                <p class="cart-empty">
                    Your shopping bag is empty.
                </p>
            `;

        }


        cart.forEach(function (item) {

            const itemTotal = item.price * item.quantity;

            total += itemTotal;

            count += item.quantity;


            const row = document.createElement("div");

            row.className = "cart-item";


            const information = document.createElement("div");

            const name = document.createElement("h4");

            name.textContent = item.name;


            const price = document.createElement("p");

            price.textContent =
                "GH₵" + item.price.toFixed(2) +
                " × " + item.quantity;


            information.appendChild(name);

            information.appendChild(price);


            const removeButton = document.createElement("button");

            removeButton.className = "remove-item";

            removeButton.textContent = "REMOVE";


            removeButton.addEventListener("click", function () {

                removeFromCart(item.id);

            });


            row.appendChild(information);

            row.appendChild(removeButton);

            cartItems.appendChild(row);

        });


        cartCount.textContent = count;

        cartTotal.textContent = "GH₵" + total.toFixed(2);

    }


    // =====================================
    // REMOVE PRODUCT FROM CART
    // =====================================

    function removeFromCart(productId) {

        cart = cart.filter(function (item) {

            return item.id !== productId;

        });

        updateCart();

        showToast("Item removed.");

    }


    // =====================================
    // WHATSAPP CHECKOUT
    // =====================================

    checkoutButton.addEventListener("click", function () {

        if (cart.length === 0) {

            showToast("Your shopping bag is empty.");

            return;

        }


       let message = "Hello LK THREADS, I would like to place an order:\n\n";

        message += "I would like to order:\n\n";


        let total = 0;


        cart.forEach(function (item, index) {

            const subtotal = item.price * item.quantity;

            total += subtotal;


            message +=
                (index + 1) + ". " +
                item.name + "\n" +
                "Quantity: " + item.quantity + "\n" +
                "Price: GH₵" + subtotal.toFixed(2) + "\n\n";

        });


        message +=
            "TOTAL: GH₵" + total.toFixed(2) + "\n\n";

        message += "Please assist me with my order. Thank you.";


        const whatsappURL =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(message);


        window.open(whatsappURL, "_blank");

    });


    // =====================================
    // AUTOMATIC VIDEO PLAYBACK
    // =====================================

    if (brandVideo && brandVideoSection) {

        brandVideo.muted = true;

        brandVideo.loop = true;

        brandVideo.playsInline = true;


        const videoObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        const playPromise = brandVideo.play();

                        if (playPromise !== undefined) {

                            playPromise.catch(function () {

                                // Browser may restrict autoplay.
                                // Video remains available to the visitor.

                            });

                        }

                    } else {

                        brandVideo.pause();

                    }

                });

            },

            {
                threshold: 0.35
            }

        );


        videoObserver.observe(brandVideoSection);

    }


    // =====================================
    // INITIALIZE WEBSITE
    // =====================================

  displayProducts();

loadProductsFromSheet();

updateCart();
});
// =====================================
// LK THREADS ASSISTANT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const launcher = document.getElementById("lkAssistantLauncher");
    const chatWindow = document.getElementById("lkChatWindow");
    const closeButton = document.getElementById("lkChatClose");
    const chatForm = document.getElementById("lkChatForm");
    const chatInput = document.getElementById("lkChatInput");
    const chatMessages = document.getElementById("lkChatMessages");
    const quickButtons = document.querySelectorAll(".lk-quick-actions button");

    if (!launcher || !chatWindow || !chatForm) return;

   // =====================================
// PREMIUM TWO-TAP ASSISTANT INTERACTION
// =====================================

let assistantTapCount = 0;
let assistantTapTimer;

launcher.addEventListener("click", function () {

    if (chatWindow.classList.contains("active")) {
        return;
    }

    assistantTapCount++;

    if (assistantTapCount === 1) {

        // First tap: thumbs-up reaction
        launcher.classList.add("show-thumbs-up");

        setTimeout(function () {
            launcher.classList.remove("show-thumbs-up");
        }, 1200);

        assistantTapTimer = setTimeout(function () {
            assistantTapCount = 0;
        }, 3000);

    } else if (assistantTapCount === 2) {

        // Second tap: open assistant
        clearTimeout(assistantTapTimer);

        assistantTapCount = 0;

        chatWindow.classList.add("active");

        if (chatInput) {
            chatInput.focus();
        }
    }

});
    closeButton.addEventListener("click", function () {
        chatWindow.classList.remove("active");
    });

    function addMessage(message, type) {
        const messageElement = document.createElement("div");

        messageElement.className = "lk-message " +
            (type === "user" ? "user-message" : "assistant-message");

        messageElement.textContent = message;

        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getLKResponse(message) {

        const text = message.toLowerCase();
                // WEBSITE CREATOR / DEVELOPER
        if (
            text.includes("creator") ||
            text.includes("created") ||
            text.includes("developer") ||
            text.includes("developed") ||
            text.includes("designed") ||
            text.includes("designer") ||
            text.includes("who built") ||
            text.includes("who made") ||
            text.includes("who created") ||
            text.includes("who designed") ||
            text.includes("website author") ||
            text.includes("website maker") ||
            text.includes("zackora")
        ) {
            return "LK THREADS was designed and developed by ZACKORA.\n\nTo learn more about the developer or get in touch, visit the ZACKORA website using the link below.";
        }

       

        if (
            text.includes("collection") ||
            text.includes("category") ||
            text.includes("clothes") ||
            text.includes("products")
        ) {
            return "Welcome to our collections!\n\nYou can explore:\n\n• Casual Wear\n• Leather Footwear\n• Everyday Slides\n• Headwear & Accessories\n\nBrowse the product section on our website to see the available items.";
        }

        if (
            text.includes("casual") ||
            text.includes("shirt") ||
            text.includes("trouser") ||
            text.includes("short")
        ) {
            return "Our Casual Wear collection is where you can explore everyday clothing. Visit the Casual Wear section to view the available photos and products.";
        }

        if (
            text.includes("leather") ||
            text.includes("shoe") ||
            text.includes("footwear")
        ) {
            return "You can explore our Leather Footwear collection in the product section. Select an item you like to find out more.";
        }

        if (
            text.includes("slide") ||
            text.includes("slippers")
        ) {
            return "Check out our Everyday Slides collection on the website to see the available styles.";
        }

        if (
            text.includes("hat") ||
            text.includes("cap") ||
            text.includes("accessories") ||
            text.includes("headwear")
        ) {
            return "Our Headwear & Accessories collection is available on the website. Browse the section to see the styles.";
        }

        if (
            text.includes("order") ||
            text.includes("buy") ||
            text.includes("purchase") ||
            text.includes("checkout")
        ) {
            return "Ordering is simple!\n\n1. Browse our products.\n2. Choose the item you want.\n3. Add it to your cart.\n4. Follow the checkout instructions.\n\nYou can also contact us directly on WhatsApp for assistance.";
        }

        if (
            text.includes("price") ||
            text.includes("cost") ||
            text.includes("how much")
        ) {
            return "Please check the product listing for its price. If you need help confirming a price, contact LK THREADS directly on WhatsApp.";
        }

        if (
            text.includes("contact") ||
            text.includes("whatsapp") ||
            text.includes("phone") ||
            text.includes("number")
        ) {
            return "You can contact LK THREADS directly on WhatsApp using the button below.";
        }

        if (
            text.includes("owner") ||
            text.includes("drummer") ||
            text.includes("music")
        ) {
            return "Music and rhythm are part of the LK THREADS personality! I'm the LK THREADS Assistant, ready to help you explore the store.";
        }

        if (
            text.includes("thank")
        ) {
            return "You're welcome! Thank you for choosing LK THREADS.";
        }

        return "Thanks for your message! I can help you explore our collections, find products, understand how to order, and contact LK THREADS. What would you like to know?";
    }

    function sendMessage(message) {

        if (!message.trim()) return;

        addMessage(message, "user");

        const response = getLKResponse(message);

        setTimeout(function () {
            addMessage(response, "assistant");

                       const lowerMessage = message.toLowerCase();

            const asksAboutCreator =
                lowerMessage.includes("creator") ||
                lowerMessage.includes("created") ||
                lowerMessage.includes("developer") ||
                lowerMessage.includes("developed") ||
                lowerMessage.includes("designed") ||
                lowerMessage.includes("designer") ||
                lowerMessage.includes("who built") ||
                lowerMessage.includes("who made") ||
                lowerMessage.includes("who created") ||
                lowerMessage.includes("who designed") ||
                lowerMessage.includes("website author") ||
                lowerMessage.includes("website maker") ||
                lowerMessage.includes("zackora");

            if (asksAboutCreator) {
                const link = document.createElement("a");

                link.href = "https://zackora.onrender.com/";
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "Visit ZACKORA — Website Developer";
                link.style.display = "block";
                link.style.margin = "5px 16px 12px";
                link.style.color = "#987431";
                link.style.fontWeight = "bold";
                link.style.fontSize = "13px";

                chatMessages.appendChild(link);
                chatMessages.scrollTop = chatMessages.scrollHeight;

            } else if (
                lowerMessage.includes("contact") ||
                lowerMessage.includes("whatsapp") ||
                lowerMessage.includes("phone") ||
                lowerMessage.includes("number")
            ) {
                const link = document.createElement("a");

                link.href = "https://wa.me/233203394324";
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "Chat with LK THREADS on WhatsApp";
                link.style.display = "block";
                link.style.margin = "5px 16px 12px";
                link.style.color = "#987431";
                link.style.fontWeight = "bold";
                link.style.fontSize = "13px";

                chatMessages.appendChild(link);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }

        }, 500);
    }

    chatForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const message = chatInput.value.trim();

        if (!message) return;

        sendMessage(message);
        chatInput.value = "";
    });

    quickButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            sendMessage(button.dataset.message);
        });
    });
    /* =====================================
   LK THREADS - CHRISTMAS WELCOME
===================================== */

(function () {
    if (sessionStorage.getItem("lkChristmasCelebration")) {
        return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    sessionStorage.setItem("lkChristmasCelebration", "shown");

    const colours = [
        "#b28a43",
        "#174b36",
        "#a52d32",
        "#e4d2a8",
        "#ffffff"
    ];

    function launchChristmasConfetti() {
        for (let i = 0; i < 65; i++) {
            const piece = document.createElement("span");

            piece.className = "christmas-confetti";

            piece.style.left = Math.random() * 100 + "vw";
            piece.style.backgroundColor =
                colours[Math.floor(Math.random() * colours.length)];

            piece.style.animationDelay = Math.random() * 0.8 + "s";
            piece.style.animationDuration =
                (2.2 + Math.random() * 1.2) + "s";

            document.body.appendChild(piece);

            setTimeout(function () {
                piece.remove();
            }, 4500);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            launchChristmasConfetti,
            { once: true }
        );
    } else {
        launchChristmasConfetti();
    }
})();

});
