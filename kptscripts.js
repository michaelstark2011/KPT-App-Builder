
    const dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector(".dropbtn");

        button.addEventListener("click", function(e) {
            e.preventDefault();

            dropdowns.forEach(item => {
                if (item !== dropdown) {
                    item.classList.remove("active");
                }
            });

            dropdown.classList.toggle("active");
        });
    });

    document.addEventListener("click", function(e) {
        if (!e.target.closest(".dropdown")) {
            dropdowns.forEach(item => {
                item.classList.remove("active");
            });
        }
    });

    /* KPT UNIVERSAL LOADER CONTROLLER */

(function () {
    function runKPTLoader() {
        const loader = document.getElementById("kptPageLoader");

        if (!loader || loader.dataset.started === "true") return;

        loader.dataset.started = "true";

        loader.classList.remove("hidden");
        loader.style.opacity = "1";
        loader.style.visibility = "visible";
        loader.setAttribute("aria-hidden", "false");

        setTimeout(function () {
            loader.classList.add("hidden");
            loader.setAttribute("aria-hidden", "true");

            setTimeout(function () {
                loader.remove();
            }, 500);

        }, 3000);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", runKPTLoader, {
            once: true
        });
    } else {
        runKPTLoader();
    }
})();