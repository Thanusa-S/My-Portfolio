
// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const menuIcon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);
});


// Close mobile navigation after selecting a link

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    });
});


// =====================================
// TYPING TEXT ANIMATION
// =====================================

const typingText = document.getElementById("typingText");

const roles = [
    "Creative Thinker",
    "Python Developer",
    "Django Developer",
    "Web Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentRole.substring(0, characterIndex);

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && characterIndex === currentRole.length) {
        isDeleting = true;
        speed = 1400;
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 350;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// =====================================
// ACTIVE NAVIGATION ON SCROLL
// =====================================

const pageSections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {

    let currentSection = "home";

    pageSections.forEach(section => {

        const sectionTop = section.offsetTop - 140;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    navigationLinks.forEach(link => {

        const isActive = link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);

    });
}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


// =====================================
// CURRENT YEAR
// =====================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();
// =====================================
// DARK / LIGHT THEME SWITCH
// =====================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

// Update icon
function updateThemeIcon() {

    const isDark = document.body.classList.contains("dark-theme");

    if (isDark) {
        themeIcon.className = "fa-solid fa-sun";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to light theme"
        );

    } else {
        themeIcon.className = "fa-solid fa-moon";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to dark theme"
        );
    }
}

// Initial icon
updateThemeIcon();

// Toggle theme
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();

});

/* =========================================
   SCROLL PROGRESS ANIMATION
========================================= */

const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});

updateScrollProgress();
