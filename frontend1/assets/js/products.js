let allProducts = [];


document.addEventListener(
    "DOMContentLoaded",
    loadProducts
);


async function loadProducts() {

    const productGrid =
        document.querySelector("#productGrid");

    if (!productGrid) return;


    productGrid.innerHTML = `
        <div class="loading-products">
            <div class="spinner"></div>
            <p>Curating products for you...</p>
        </div>
    `;


    try {

        const data =
            await NovaCart.request("/products");


        allProducts =
            Array.isArray(data)
                ? data
                : data.products || data.data || [];


        renderProducts(allProducts);


        createCategoryFilter();


    } catch (error) {

        console.error(error);

        productGrid.innerHTML = `
            <div class="empty-state">

                <div class="empty-icon">
                    ⚠
                </div>

                <h3>
                    Products couldn't be loaded
                </h3>

                <p>
                    Make sure your backend is running
                    on port 5000.
                </p>

                <button onclick="loadProducts()">
                    Try Again
                </button>

            </div>
        `;
    }
}


function renderProducts(products) {

    const grid =
        document.querySelector("#productGrid");

    if (!grid) return;


    if (!products.length) {

        grid.innerHTML = `
            <div class="empty-state">

                <div class="empty-icon">
                    🔎
                </div>

                <h3>
                    No products found
                </h3>

                <p>
                    Try another search or category.
                </p>

            </div>
        `;

        return;
    }


    grid.innerHTML = products
        .map((product, index) => {

            const image =
                product.image ||
                product.imageUrl ||
                product.images?.[0] ||
                `https://picsum.photos/700/700?random=${index + 10}`;


            const rating =
                Number(product.rating || 4.5).toFixed(1);


            return `
                <article
                    class="product-card"
                    data-product-id="${product._id}"
                >

                    <div class="product-image-area">

                        <img
                            src="${NovaCart.escape(image)}"
                            alt="${NovaCart.escape(product.name)}"
                            loading="lazy"
                            onerror="
                                this.src='https://picsum.photos/700/700?random=${index + 50}'
                            "
                        >

                        ${
                            index < 5
                            ?
                            `
                            <span class="product-badge">
                                ${index === 0
                                    ? "BESTSELLER"
                                    : "TRENDING"}
                            </span>
                            `
                            :
                            ""
                        }


                        <button
                            class="product-wishlist"
                            onclick="
                                toggleWishlist(
                                    '${product._id}',
                                    this
                                )
                            "
                        >
                            ♡
                        </button>


                        <button
                            class="quick-view-button"
                            onclick="
                                viewProduct(
                                    '${product._id}'
                                )
                            "
                        >
                            <i class="fa-regular fa-eye"></i>
                            Quick View
                        </button>

                    </div>


                    <div class="product-info">

                        <div class="product-brand">
                            ${NovaCart.escape(
                                product.brand ||
                                "NOVACART"
                            )}
                        </div>


                        <h3 class="product-name">

                            ${NovaCart.escape(
                                product.name
                            )}

                        </h3>


                        <div class="product-rating">

                            ${renderStars(rating)}

                            <strong>
                                ${rating}
                            </strong>

                            <span>
                                (${Math.floor(
                                    Math.random() * 80
                                ) + 20})
                            </span>

                        </div>


                        <div class="product-price-row">

                            <div class="product-price">

                                <strong class="current-price">

                                    ${NovaCart.money(
                                        product.price
                                    )}

                                </strong>

                                <span class="old-price">

                                    ${NovaCart.money(
                                        Number(product.price) * 1.15
                                    )}

                                </span>

                            </div>


                            <button
                                class="add-cart-button"
                                onclick="
                                    addProductToCart(
                                        '${product._id}'
                                    )
                                "
                            >

                                <i class="
                                    fa-solid
                                    fa-bag-shopping
                                "></i>

                            </button>

                        </div>

                    </div>

                </article>
            `;

        })
        .join("");
}


function renderStars(rating) {

    const value =
        Math.round(Number(rating));


    return Array.from(
        { length: 5 },
        (_, index) => {

            return `
                <i class="
                    ${
                        index < value
                        ? "fa-solid"
                        : "fa-regular"
                    }
                    fa-star
                "></i>
            `;
        }
    ).join("");
}


function addProductToCart(id) {

    const product =
        allProducts.find(
            item => item._id === id
        );


    if (!product) return;


    const cart =
        NovaCart.getCart();


    const existing =
        cart.find(
            item => item._id === id
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            _id: product._id,

            name: product.name,

            brand: product.brand,

            price: product.price,

            image:
                product.image ||
                product.imageUrl ||
                product.images?.[0],

            quantity: 1
        });
    }


    NovaCart.saveCart(cart);


    if (typeof showToast === "function") {

        showToast(
            "Added to cart",
            `${product.name} is now in your bag.`
        );

    } else {

        alert(
            `${product.name} added to cart`
        );
    }
}


function toggleWishlist(id, button) {

    let wishlist =
        JSON.parse(
            localStorage.getItem("wishlist") ||
            "[]"
        );


    if (wishlist.includes(id)) {

        wishlist =
            wishlist.filter(
                item => item !== id
            );

        button.classList.remove("active");
        button.textContent = "♡";

    } else {

        wishlist.push(id);

        button.classList.add("active");
        button.textContent = "♥";


        if (typeof showToast === "function") {

            showToast(
                "Saved",
                "Product added to your wishlist."
            );
        }
    }


    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );
}


function viewProduct(id) {

    window.location.href =
        `product.html?id=${encodeURIComponent(id)}`;
}


function createCategoryFilter() {

    const select =
        document.querySelector("#categoryFilter");

    if (!select) return;


    const categories = [
        ...new Set(
            allProducts
                .map(product => product.category)
                .filter(Boolean)
        )
    ];


    select.innerHTML = `
        <option value="all">
            All Products
        </option>

        ${categories.map(category => `
            <option value="${NovaCart.escape(category)}">
                ${NovaCart.escape(category)}
            </option>
        `).join("")}
    `;


    select.addEventListener(
        "change",
        filterProducts
    );
}


function filterProducts() {

    const category =
        document.querySelector(
            "#categoryFilter"
        )?.value || "all";


    const search =
        document.querySelector(
            "#productSearch"
        )?.value
        .trim()
        .toLowerCase() || "";


    const filtered =
        allProducts.filter(product => {

            const categoryMatch =
                category === "all" ||
                String(product.category || "")
                    .toLowerCase() ===
                category.toLowerCase();


            const searchMatch =
                !search ||
                String(product.name || "")
                    .toLowerCase()
                    .includes(search) ||

                String(product.brand || "")
                    .toLowerCase()
                    .includes(search) ||

                String(product.category || "")
                    .toLowerCase()
                    .includes(search);


            return (
                categoryMatch &&
                searchMatch
            );
        });


    renderProducts(filtered);
}


window.addProductToCart =
    addProductToCart;