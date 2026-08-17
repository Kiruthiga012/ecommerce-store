document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupPasswordToggle();

        setupMobileMenu();

        setupModal();

    }
);


function setupPasswordToggle() {

    document.querySelectorAll(
        "[data-password-toggle]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const input =
                    document.querySelector(
                        button.dataset.passwordToggle
                    );


                if (!input) return;


                if (
                    input.type ===
                    "password"
                ) {

                    input.type =
                        "text";

                    button.innerHTML =
                        "🙈";

                } else {

                    input.type =
                        "password";

                    button.innerHTML =
                        "👁";

                }

            }
        );

    });
}


function setupMobileMenu() {

    const button =
        document.querySelector(
            ".mobile-menu-button"
        );

    const nav =
        document.querySelector(
            ".nav-links"
        );


    if (!button || !nav) return;


    button.addEventListener(
        "click",
        () => {

            nav.classList.toggle(
                "mobile-open"
            );

        }
    );
}


function setupModal() {

    const modal =
        document.querySelector(
            "#productModal"
        );


    if (!modal) return;


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                modal
            ) {

                modal.classList.remove(
                    "show"
                );

            }

        }
    );

}