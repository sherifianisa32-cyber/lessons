
"use strict";

/* =================================
   LEERANOL - JAVASCRIPT
================================= */

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    // Close menu after clicking a link

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

// 2. MENU FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Activate clicked button

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        foodCards.forEach(function (card) {

            const category = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                selectedCategory === category;

            if (shouldShow) {

                card.hidden = false;
                card.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(20px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 400,
                        easing: "ease-out"
                    }
                );

            } else {

                card.hidden = true;

            }

        });

    });

});

// 3. SCROLL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries, observerInstance) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}

// 4. RESERVATION DATE

const dateInput = document.getElementById("date");

function getLocalDate() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

if (dateInput) {
    dateInput.min = getLocalDate();
}

// 5. RESERVATION FORM

const reservationForm =
    document.getElementById("reservationForm");

const formMessage =
    document.getElementById("formMessage");

if (reservationForm && formMessage) {

    reservationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Read form values

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const guests =
            document.getElementById("guests").value;

        const date =
            document.getElementById("date").value;

        const time =
            document.getElementById("time").value;

        const message =
            document.getElementById("message").value.trim();

        // Validate information

        if (!name || !email || !phone || !guests || !date || !time) {

            formMessage.className = "form-message error";

            formMessage.textContent =
                "Please complete all required fields.";

            return;

        }

        if (date < getLocalDate()) {

            formMessage.className = "form-message error";

            formMessage.textContent =
                "Please choose a valid future date.";

            return;

        }

        // Show confirmation

        formMessage.className = "form-message success";

        formMessage.textContent =
            `Thank you ${name}! Your reservation request has been prepared.`;

        // Show reservation details

        const details = document.createElement("p");

        details.textContent =
            `Date: ${date} | Time: ${time} | Guests: ${guests}`;

        formMessage.appendChild(details);

        // Demonstration only:
        // No database or real reservation is connected.

        console.log("LEERANOL Reservation:", {
            name,
            email,
            phone,
            guests,
            date,
            time,
            message
        });

        reservationForm.reset();

        dateInput.min = getLocalDate();

    });

}

// 6. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}

// 7. CONSOLE MESSAGE

console.log(
    "%c LEERANOL LUXURY RESTAURANT ",
    "background: #f28c28; color: #000; font-size: 18px; padding: 12px;"
);

console.log("Website successfully loaded!");
