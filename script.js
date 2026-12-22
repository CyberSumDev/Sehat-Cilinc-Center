
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.getAttribute("data-filter");

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        serviceCards.forEach(function(card) {

            const service = card.getAttribute("data-category");

            if (category === "all" || category === service) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }

        });

    });

});
