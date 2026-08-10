/* =========================================================
   PLACEPREP AUTHENTICATION - FRONTEND DEMO
   Uses localStorage only. No backend/server required.
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* SHOW / HIDE PASSWORD */
    document.querySelectorAll(".password-button").forEach(function (button) {
        button.addEventListener("click", function () {
            const target = document.getElementById(this.dataset.target);
            if (!target) return;

            if (target.type === "password") {
                target.type = "text";
                this.textContent = "🙈";
            } else {
                target.type = "password";
                this.textContent = "👁";
            }
        });
    });

    /* REGISTER */
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("registerName").value.trim();
            const email = document.getElementById("registerEmail").value.trim().toLowerCase();
            const password = document.getElementById("registerPassword").value;
            const confirm = document.getElementById("confirmPassword").value;
            const terms = document.getElementById("terms");

            if (!name || !email || !password || !confirm) {
                alert("Please fill in all fields.");
                return;
            }

            if (password.length < 6) {
                alert("Password must contain at least 6 characters.");
                return;
            }

            if (password !== confirm) {
                alert("Passwords do not match.");
                return;
            }

            if (terms && !terms.checked) {
                alert("Please agree to the Terms & Conditions.");
                return;
            }

            localStorage.setItem("placeprepName", name);
            localStorage.setItem("placeprepEmail", email);
            localStorage.setItem("placeprepPassword", password);

            alert("Account created successfully! 🎉");
            window.location.href = "login.html";
        });
    }

    /* LOGIN */
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;

            const savedEmail = localStorage.getItem("placeprepEmail");
            const savedPassword = localStorage.getItem("placeprepPassword");

            if (!savedEmail || !savedPassword) {
                alert("No account found. Please register first.");
                window.location.href = "register.html";
                return;
            }

            if (email !== savedEmail || password !== savedPassword) {
                alert("Incorrect email or password.");
                return;
            }

            localStorage.setItem("placeprepLoggedIn", "true");
            alert("Login successful! Welcome to PlacePrep 🎉");
            window.location.href = "index.html";
        });
    }

    /* FORGOT PASSWORD */
    const forgot = document.getElementById("forgotPassword");

    if (forgot) {
        forgot.addEventListener("click", function (event) {
            event.preventDefault();
            alert("Password recovery will be added later.");
        });
    }
});
