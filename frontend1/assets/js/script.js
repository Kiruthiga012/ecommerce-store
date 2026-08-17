document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupSearch();

        setupCategoryButtons();

        setupNewsletter();

        setupScrollHeader();

        setupLogout();

    }
);


function setupSearch() {

    const search =
        document.querySelector(
            "#productSearch"
        );


    if (!search) return;


    search.addEventListener(
        "input",
        () => {

            if (
                typeof filterProducts ===
                "function"
            ) {

                filterProducts();

            }

        }
    );
}


function setupCategoryButtons() {

    document.querySelectorAll(
        "[data-category]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const category =
                    button.dataset.category;


                const select =
                    document.querySelector(
                        "#categoryFilter"
                    );


                if (select) {

                    select.value =
                        category;

                    select.dispatchEvent(
                        new Event("change")
                    );

                }

            }
        );

    });
}


function setupNewsletter() {

    const form =
        document.querySelector(
            "#newsletterForm"
        );


    if (!form) return;


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const email =
                form.querySelector(
                    "input"
                ).value.trim();


            if (!email) return;


            showToast(
                "You're on the list ✨",
                "We'll send you our latest deals."
            );


            form.reset();

        }
    );
}


function setupScrollHeader() {

    const header =
        document.querySelector(
            ".main-header"
        );


    if (!header) return;


    window.addEventListener(
        "scroll",
        () => {

            header.classList.toggle(
                "scrolled",
                window.scrollY > 20
            );

        }
    );
}


function setupLogout() {

    document.querySelectorAll(
        "[data-logout]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.preventDefault();

                NovaCart.logout();

            }
        );

    });
}


function showToast(
    title,
    message
) {

    let toast =
        document.querySelector(
            "#globalToast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );

        toast.id =
            "globalToast";

        toast.className =
            "toast";


        toast.innerHTML = `

            <div class="toast-icon">
                ✓
            </div>

            <div class="toast-content">

                <strong></strong>

                <span></span>

            </div>

            <button>
                ×
            </button>

        `;


        document.body.appendChild(
            toast
        );


        toast.querySelector(
            "button"
        ).onclick = () => {

            toast.classList.remove(
                "show"
            );

        };
    }


    toast.querySelector(
        "strong"
    ).textContent = title;


    toast.querySelector(
        "span"
    ).textContent = message;


    toast.classList.add(
        "show"
    );


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 3500);
}