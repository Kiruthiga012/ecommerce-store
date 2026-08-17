const API_BASE = "http://localhost:5000/api";

const NovaCart = {

    async request(endpoint, options = {}) {

        const token = localStorage.getItem("token");

        const config = {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...(options.headers || {})
            }
        };

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE}${endpoint}`, config);

        const text = await response.text();

        let data = {};

        try {
            data = text ? JSON.parse(text) : {};
        } catch {
            data = { message: text };
        }

        if (!response.ok) {
            throw new Error(
                data.message ||
                data.error ||
                `Request failed: ${response.status}`
            );
        }

        return data;
    },

    getUser() {
        try {
            return JSON.parse(localStorage.getItem("user"));
        } catch {
            return null;
        }
    },

    getCart() {
        try {
            return JSON.parse(localStorage.getItem("cart")) || [];
        } catch {
            return [];
        }
    },

    saveCart(cart) {
        localStorage.setItem("cart", JSON.stringify(cart));

        window.dispatchEvent(
            new CustomEvent("cartUpdated")
        );
    },

    setUser(user, token) {

        if (user) {
            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );
        }

        if (token) {
            localStorage.setItem(
                "token",
                token
            );
        }
    },

    logout() {

        localStorage.removeItem("user");
        localStorage.removeItem("token");

        window.location.href = "login.html";
    },

    money(value) {

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(Number(value) || 0);
    },

    escape(value) {

        return String(value ?? "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }
};


document.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

    const user = NovaCart.getUser();

    document.querySelectorAll("[data-user-name]")
        .forEach(element => {
            element.textContent =
                user?.name || "Guest";
        });

});


function updateCartCount() {

    const cart = NovaCart.getCart();

    const count = cart.reduce(
        (total, item) =>
            total + Number(item.quantity || 0),
        0
    );

    document.querySelectorAll("[data-cart-count]")
        .forEach(element => {

            element.textContent = count;

            element.style.display =
                count > 0 ? "grid" : "none";
        });
}


window.addEventListener(
    "cartUpdated",
    updateCartCount
);