
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuToggle.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";
});

// CLOSE MOBILE MENU

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});

// MENU FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.filter;

        foodCards.forEach(card => {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.style.display = "block";
                card.animate(
                    [
                        { opacity: 0, transform: "translateY(20px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ],
                    { duration: 400, easing: "ease-out" }
                );
            } else {
                card.style.display = "none";
            }

        });

    });

});

// SCROLL ANIMATIONS

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll(
    ".about, .food-card, .gallery-grid img, .contact-grid > div, .reservation-form"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

// RESERVATION DATE VALIDATION

const dateInput = document.getElementById("date");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// RESERVATION FORM

const reservationForm =
    document.getElementById("reservationForm");

const formMessage =
    document.getElementById("formMessage");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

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

    if (!name || !email || !phone || !guests || !date || !time) {
        formMessage.style.color = "#ff5555";
        formMessage.textContent =
            "Please complete all required fields.";
        return;
    }

    if (date < localToday) {
        formMessage.style.color = "#ff5555";
        formMessage.textContent =
            "Please select a valid future date.";
        return;
    }

    formMessage.style.color = "#f28c28";

    formMessage.innerHTML =
        `Thank you, ${name}! Your reservation request has been received. 
        <br> Date: ${date} | Time: ${time} 
        <br> Guests: ${guests}`;

    reservationForm.reset();
    dateInput.min = localToday;

});

// FOOTER YEAR

document.querySelector("footer p").textContent =
    `© ${new Date().getFullYear()} LEERANOL Luxury Restaurant. All rights reserved.`;

console.log("LEERANOL Luxury Restaurant loaded successfully!");
