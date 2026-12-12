
/* =================================
   MOBILE NAVIGATION
================================= */

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuButton?.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* =================================
   TYPING ANIMATION
================================= */

const typed = document.getElementById("typed-text");

const roles = [
    "Analyst",
    "QA Engineer",
    "Test Automation Enthusiast"
];

let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function typeRole() {

    if (!typed) return;

    const current = roles[roleIndex];

    typed.textContent = deleting
        ? current.slice(0, charIndex--)
        : current.slice(0, charIndex++);

    let delay = deleting ? 55 : 95;

    if (!deleting && charIndex > current.length) {

        deleting = true;
        delay = 1300;

    } else if (deleting && charIndex < 0) {

        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
        delay = 350;

    }

    window.setTimeout(typeRole, delay);

}

window.setTimeout(typeRole, 1800);


/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(section => {

    observer.observe(section);

});


/* =================================
   ACTIVE NAVIGATION
================================= */

const sections = document.querySelectorAll(
    "main section[id]"
);

const navLinks = document.querySelectorAll(
    ".nav-links a[href^='#']"
);

const activeObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") ===
                    `#${entry.target.id}`
                );

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {

    activeObserver.observe(section);

});


/* =================================
   FOOTER YEAR
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
