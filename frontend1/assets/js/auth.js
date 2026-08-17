document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupLogin();

        setupRegister();

        setupLogout();

    }
);


function setupLogin() {

    const form =
        document.querySelector(
            "#loginForm"
        );

    if (!form) return;


    form.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const email =
                form.querySelector(
                    "[name='email']"
                ).value.trim();


            const password =
                form.querySelector(
                    "[name='password']"
                ).value;


            if (!email || !password) {

                showAuthMessage(
                    "Please enter your email and password.",
                    "error"
                );

                return;
            }


            try {

                const data =
                    await NovaCart.request(
                        "/auth/login",
                        {
                            method: "POST",

                            body: JSON.stringify({
                                email,
                                password
                            })
                        }
                    );


                NovaCart.setUser(
                    data.user,
                    data.token
                );


                showAuthMessage(
                    "Login successful! Redirecting...",
                    "success"
                );


                setTimeout(() => {

                    window.location.href =
                        "index.html";

                }, 700);


            } catch (error) {

                showAuthMessage(
                    error.message ||
                    "Login failed.",
                    "error"
                );
            }

        }
    );
}


function setupRegister() {

    const form =
        document.querySelector(
            "#registerForm"
        );

    if (!form) return;


    form.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const name =
                form.querySelector(
                    "[name='name']"
                ).value.trim();


            const email =
                form.querySelector(
                    "[name='email']"
                ).value.trim();


            const password =
                form.querySelector(
                    "[name='password']"
                ).value;


            const confirmPassword =
                form.querySelector(
                    "[name='confirmPassword']"
                )?.value;


            if (password !== confirmPassword) {

                showAuthMessage(
                    "Passwords do not match.",
                    "error"
                );

                return;
            }


            try {

                const data =
                    await NovaCart.request(
                        "/auth/register",
                        {
                            method: "POST",

                            body: JSON.stringify({

                                name,

                                email,

                                password

                            })
                        }
                    );


                if (data.token) {

                    NovaCart.setUser(
                        data.user,
                        data.token
                    );

                    window.location.href =
                        "index.html";

                } else {

                    window.location.href =
                        "login.html";
                }


            } catch (error) {

                showAuthMessage(
                    error.message ||
                    "Registration failed.",
                    "error"
                );
            }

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


function showAuthMessage(
    message,
    type
) {

    const box =
        document.querySelector(
            "#authMessage"
        );


    if (!box) {

        alert(message);

        return;
    }


    box.textContent = message;

    box.className =
        `auth-message ${type}`;

    box.style.display =
        "block";
}