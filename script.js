// ==========================================
// AGROFARM WEBSITE JAVASCRIPT
// ==========================================


// ==========================================
// 1. MOBILE MENU
// ==========================================

const menuIcon = document.getElementById("menuIcon");
const navMenu = document.getElementById("navMenu");

if (menuIcon && navMenu) {

    menuIcon.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        const icon = menuIcon.querySelector("i");

        if (navMenu.classList.contains("active")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });


    // Close menu after clicking a link

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            const icon = menuIcon.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        });

    });

}


// ==========================================
// 2. LOGIN / REGISTER MODAL
// ==========================================

const authModal = document.getElementById("authModal");

const loginBtn = document.getElementById("loginBtn");

const registerBtn = document.getElementById("registerBtn");

const closeModal = document.getElementById("closeModal");

const loginForm = document.getElementById("loginForm");

const registerForm = document.getElementById("registerForm");

const showRegister = document.getElementById("showRegister");

const showLogin = document.getElementById("showLogin");


// ==========================================
// OPEN LOGIN
// ==========================================

if (loginBtn) {

    loginBtn.addEventListener("click", function (e) {

        e.preventDefault();

        authModal.classList.add("active");

        loginForm.classList.remove("hidden");

        registerForm.classList.remove("active");

    });

}


// ==========================================
// OPEN REGISTER
// ==========================================

if (registerBtn) {

    registerBtn.addEventListener("click", function (e) {

        e.preventDefault();

        authModal.classList.add("active");

        loginForm.classList.add("hidden");

        registerForm.classList.add("active");

    });

}


// ==========================================
// LOGIN → REGISTER
// ==========================================

if (showRegister) {

    showRegister.addEventListener("click", function (e) {

        e.preventDefault();

        loginForm.classList.add("hidden");

        registerForm.classList.add("active");

    });

}


// ==========================================
// REGISTER → LOGIN
// ==========================================

if (showLogin) {

    showLogin.addEventListener("click", function (e) {

        e.preventDefault();

        registerForm.classList.remove("active");

        loginForm.classList.remove("hidden");

    });

}


// ==========================================
// CLOSE MODAL
// ==========================================

if (closeModal) {

    closeModal.addEventListener("click", function () {

        authModal.classList.remove("active");

    });

}


// ==========================================
// CLICK OUTSIDE MODAL
// ==========================================

if (authModal) {

    authModal.addEventListener("click", function (e) {

        if (e.target === authModal) {

            authModal.classList.remove("active");

        }

    });

}


// ==========================================
// ESC KEY
// ==========================================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape" && authModal) {

        authModal.classList.remove("active");

    }

});


// ==========================================
// 3. LOGIN FORM
// ==========================================

if (loginForm) {

    const loginHTMLForm = loginForm.querySelector("form");

    loginHTMLForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = loginHTMLForm
            .querySelector('input[type="email"]')
            .value.trim();

        const password = loginHTMLForm
            .querySelector('input[type="password"]')
            .value.trim();


        if (email === "" || password === "") {

            alert("Please enter your email and password.");

            return;

        }


        if (password.length < 6) {

            alert("Password must be at least 6 characters.");

            return;

        }


        alert("Login successful! Welcome to AgroFarm.");

        loginHTMLForm.reset();

        authModal.classList.remove("active");

    });

}


// ==========================================
// 4. REGISTER FORM
// ==========================================

if (registerForm) {

    const registerHTMLForm = registerForm.querySelector("form");

    registerHTMLForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = registerHTMLForm.querySelectorAll("input");

        const name = inputs[0].value.trim();

        const email = inputs[1].value.trim();

        const phone = inputs[2].value.trim();

        const password = inputs[3].value.trim();

        const confirmPassword = inputs[4].value.trim();


        // Empty check

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            password === "" ||
            confirmPassword === ""
        ) {

            alert("Please fill in all fields.");

            return;

        }


        // Password length

        if (password.length < 6) {

            alert("Password must be at least 6 characters.");

            return;

        }


        // Password match

        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;

        }


        alert("Registration successful! Welcome to AgroFarm.");

        registerHTMLForm.reset();

        authModal.classList.remove("active");

    });

}

// ==========================================
// 5. CONTACT FORM
// ==========================================

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();


        if (name === "" || email === "" || message === "") {

            alert("Please fill in all required fields.");

            return;

        }


        alert(
            "Thank you, " +
            name +
            "! Your message has been sent successfully."
        );


        contactForm.reset();

    });

}


// ==========================================
// 6. NEWSLETTER
// ==========================================

const newsletter = document.querySelector(".newsletter");

if (newsletter) {

    newsletter.addEventListener("submit", function (e) {

        e.preventDefault();

        const emailInput = newsletter.querySelector("input");

        const email = emailInput.value.trim();


        if (email === "") {

            alert("Please enter your email address.");

            return;

        }


        alert(
            "Thank you for subscribing to AgroFarm Newsletter!"
        );


        newsletter.reset();

    });

}


// ==========================================
// 7. ADD TO CART BUTTON
// ==========================================

const cartButtons = document.querySelectorAll(
    ".product-bottom button"
);

let cartCount = 0;


cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        cartCount++;

        alert(
            "Product added to cart! 🛒\n" +
            "Cart Items: " +
            cartCount
        );

    });

});


// ==========================================
// 8. SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (
            targetId !== "#" &&
            document.querySelector(targetId)
        ) {

            e.preventDefault();

            document.querySelector(targetId).scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ==========================================
// 9. SCROLL NAVBAR EFFECT
// ==========================================

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


// ==========================================
// 10. ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    document.querySelectorAll(".nav-menu a").forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});

