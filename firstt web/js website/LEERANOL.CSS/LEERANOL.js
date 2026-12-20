
/* =========================
   LEERANOL JAVASCRIPT
   ========================= */

// LOADING SCREEN

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 1000);
});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// MENU FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter = button.dataset.filter;

        menuCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


// SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});


// BACK TO TOP

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// RESERVATION FORM

const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");
const dateInput = document.getElementById("date");

// Prevent past dates

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;


reservationForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = dateInput.value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;

    if (!name || !email || !date || !time || !guests) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    if (date < localToday) {
        formMessage.textContent = "Please select a valid future date.";
        return;
    }

    const reservation = {
        name,
        email,
        date,
        time,
        guests,
        message: document.getElementById("message").value
    };

    // Save demo reservation in browser

    try {
        const reservations = JSON.parse(
            localStorage.getItem("leeranolReservations") || "[]"
        );

        reservations.push(reservation);

        localStorage.setItem(
            "leeranolReservations",
            JSON.stringify(reservations)
        );

        formMessage.textContent =
            "Thank you, " + name +
            "! Your reservation request has been saved.";

        reservationForm.reset();
        dateInput.min = localToday;

    } catch (error) {

        formMessage.textContent =
            "Unable to save reservation in this browser.";

    }

});


// GALLERY IMAGE HOVER EFFECT

document.querySelectorAll(".gallery-grid img").forEach(image => {

    image.addEventListener("mouseenter", () => {
        image.style.filter = "brightness(1.2)";
    });

    image.addEventListener("mouseleave", () => {
        image.style.filter = "brightness(1)";
    });

});

console.log("LEERANOL Luxury Website Loaded Successfully!");
