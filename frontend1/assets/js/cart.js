document.addEventListener(
    "DOMContentLoaded",
    renderCart
);


function renderCart() {

    const container =
        document.querySelector("#cartItems");

    if (!container) return;


    const cart =
        NovaCart.getCart();


    if (!cart.length) {

        container.innerHTML = `
            <div class="cart-empty">

                <div class="cart-empty-icon">
                    🛍️
                </div>

                <h2>
                    Your cart is waiting
                </h2>

                <p>
                    Discover something beautiful
                    and add it to your bag.
                </p>

                <a
                    href="index.html"
                    class="cart-primary-btn"
                >
                    Start Shopping
                </a>

            </div>
        `;

        updateSummary();

        return;
    }


    container.innerHTML =
        cart.map(item => `

            <article class="cart-item">

                <div class="cart-product-image">

                    <img
                        src="${
                            item.image ||
                            "https://placehold.co/300x300?text=Product"
                        }"
                        alt="${NovaCart.escape(
                            item.name
                        )}"
                    >

                </div>


                <div class="cart-product-info">

                    <small>
                        ${NovaCart.escape(
                            item.brand || "NOVACART"
                        )}
                    </small>

                    <h3>
                        ${NovaCart.escape(
                            item.name
                        )}
                    </h3>

                    <strong>
                        ${NovaCart.money(
                            item.price
                        )}
                    </strong>

                </div>


                <div class="cart-quantity">

                    <button
                        onclick="
                            changeQuantity(
                                '${item._id}',
                                -1
                            )
                        "
                    >
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="
                            changeQuantity(
                                '${item._id}',
                                1
                            )
                        "
                    >
                        +
                    </button>

                </div>


                <strong class="cart-line-total">

                    ${NovaCart.money(
                        item.price *
                        item.quantity
                    )}

                </strong>


                <button
                    class="cart-remove"
                    onclick="
                        removeItem(
                            '${item._id}'
                        )
                    "
                >
                    ×
                </button>

            </article>

        `).join("");


    updateSummary();
}


function changeQuantity(id, change) {

    const cart =
        NovaCart.getCart();


    const item =
        cart.find(
            product => product._id === id
        );


    if (!item) return;


    item.quantity += change;


    if (item.quantity <= 0) {

        const updated =
            cart.filter(
                product =>
                    product._id !== id
            );

        NovaCart.saveCart(updated);

    } else {

        NovaCart.saveCart(cart);
    }


    renderCart();
}


function removeItem(id) {

    const cart =
        NovaCart.getCart()
            .filter(
                item => item._id !== id
            );


    NovaCart.saveCart(cart);

    renderCart();
}


function updateSummary() {

    const cart =
        NovaCart.getCart();


    const subtotal =
        cart.reduce(
            (total, item) =>
                total +
                Number(item.price) *
                Number(item.quantity),
            0
        );


    const shipping =
        subtotal === 0
            ? 0
            : subtotal >= 999
                ? 0
                : 79;


    const discount =
        subtotal >= 5000
            ? Math.round(
                subtotal * 0.05
            )
            : 0;


    const total =
        subtotal +
        shipping -
        discount;


    setValue(
        "#cartSubtotal",
        NovaCart.money(subtotal)
    );


    setValue(
        "#cartShipping",
        shipping === 0
            ? "FREE"
            : NovaCart.money(shipping)
    );


    setValue(
        "#cartDiscount",
        discount
            ? `− ${NovaCart.money(discount)}`
            : "—"
    );


    setValue(
        "#cartTotal",
        NovaCart.money(total)
    );
}


function setValue(selector, value) {

    const element =
        document.querySelector(selector);

    if (element) {
        element.textContent = value;
    }
}


async function checkoutCart() {

    const user =
        NovaCart.getUser();


    if (!user) {

        window.location.href =
            "login.html";

        return;
    }


    const cart =
        NovaCart.getCart();


    if (!cart.length) {

        showToast(
            "Your cart is empty",
            "Add a product before checkout."
        );

        return;
    }


    const subtotal =
        cart.reduce(
            (total, item) =>
                total +
                item.price *
                item.quantity,
            0
        );


    const shipping =
        subtotal >= 999 ? 0 : 79;


    const discount =
        subtotal >= 5000
            ? Math.round(
                subtotal * 0.05
            )
            : 0;


    const total =
        subtotal +
        shipping -
        discount;


    try {

        await NovaCart.request(
            "/orders",
            {
                method: "POST",

                body: JSON.stringify({

                    items: cart.map(item => ({

                        product: item._id,

                        name: item.name,

                        price: item.price,

                        quantity: item.quantity

                    })),

                    subtotal,

                    shipping,

                    discount,

                    total

                })
            }
        );


        NovaCart.saveCart([]);

        window.location.href =
            "orders.html";

    } catch (error) {

        alert(
            error.message ||
            "Unable to place order"
        );
    }
}