document.addEventListener("DOMContentLoaded", () => {

    /* =====================
       HAMBURGER MENU
    ===================== */
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navLinks");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            navMenu.classList.toggle("open");
        });

        // Close menu when link clicked (mobile)
        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
            });
        });
    }

    /* =====================
       ACTIVE NAV LINK
    ===================== */
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    /* =====================
       DARK / LIGHT MODE
    ===================== */
    const toggleBtn = document.getElementById("themeToggle");

    if (toggleBtn) {
        // Load saved theme
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark");
            toggleBtn.textContent = "☀️";
        }

        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark");

            if (document.body.classList.contains("dark")) {
                localStorage.setItem("theme", "dark");
                toggleBtn.textContent = "☀️";
            } else {
                localStorage.setItem("theme", "light");
                toggleBtn.textContent = "🌙";
            }
        });
    }

    /* =====================
       CONTACT FORM
    ===================== */
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", e => {
            e.preventDefault();

            const name = contactForm.querySelector("input[type='text']").value.trim();
            const email = contactForm.querySelector("input[type='email']").value.trim();
            const message = contactForm.querySelector("textarea").value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all fields.");
                return;
            }

            alert("Thank you! Your message has been sent.");
            contactForm.reset();
        });
    }

});
