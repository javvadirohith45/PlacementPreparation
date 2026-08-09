/* =========================================================
   PLACEPREP JAVASCRIPT
   Smooth and consistent page transitions
========================================================= */


/* =========================================================
   PAGE LOAD TRANSITION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Start the page normally
    document.body.classList.add("page-loaded");


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".category-card, .benefit, .why-card, .dashboard-card"
    );


    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("reveal");
            element.classList.add("show");

        });

    }


    /* =====================================================
       BUTTON CLICK EFFECT
    ===================================================== */

    document.querySelectorAll(
        ".primary-btn, .secondary-btn, .signup-btn, .login-btn, .cta-button"
    ).forEach(function (button) {

        button.addEventListener("mousedown", function () {

            this.style.transform = "scale(0.97)";

        });


        button.addEventListener("mouseup", function () {

            this.style.transform = "";

        });


        button.addEventListener("mouseleave", function () {

            this.style.transform = "";

        });

    });

});


/* =========================================================
   PAGE EXIT TRANSITION
========================================================= */

document.addEventListener("click", function (event) {

    const link = event.target.closest("a");

    if (!link) {
        return;
    }


    const href = link.getAttribute("href");


    /* Ignore links that aren't pages */

    if (
        !href ||
        href === "#" ||
        href.startsWith("javascript:") ||
        href.startsWith("http") ||
        href.startsWith("mailto:")
    ) {
        return;
    }


    /* Only normal HTML pages */

    if (
        href.endsWith(".html") ||
        href.startsWith("./")
    ) {

        event.preventDefault();


        /*
           Add smooth exit animation
        */

        document.body.classList.add("page-exit");


        /*
           Same timing for EVERY page
        */

        setTimeout(function () {

            window.location.href = href;

        }, 350);

    }

});