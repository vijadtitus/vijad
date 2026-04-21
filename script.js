const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });
}

const cards = document.querySelectorAll(".fade-card");

if (cards.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(function (card) {
        observer.observe(card);
    });
}

const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");

if (loginForm && formMessage) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (email === "" || password === "") {
            formMessage.textContent = "Please enter both email and password.";
            formMessage.className = "message error";
            return;
        }

        if (!email.includes("@")) {
            formMessage.textContent = "Please enter a valid email address.";
            formMessage.className = "message error";
            return;
        }

        formMessage.textContent = "Login details submitted successfully.";
        formMessage.className = "message success";
    });
}
