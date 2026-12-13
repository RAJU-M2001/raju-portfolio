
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
   CONTACT EMAIL ACTIONS
================================= */

const emailButton = document.querySelector(".email-button");
const copyEmailBtn = document.querySelector(".copy-email-btn");
const contactStatus = document.getElementById("contact-status");

emailButton?.addEventListener("click", () => {

    let leftWindow = false;
    const onBlur = () => {
        leftWindow = true;
    };

    window.addEventListener("blur", onBlur, { once: true });

    window.setTimeout(() => {
        window.removeEventListener("blur", onBlur);

        if (!leftWindow && contactStatus) {
            contactStatus.textContent =
                "No default mail app opened? Use 'Open in Gmail ↗' or 'Copy email' above.";
        }
    }, 600);

});

copyEmailBtn?.addEventListener("click", async () => {

    const email = copyEmailBtn.dataset.email || "rajutamilarasan1@gmail.com";

    try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied ✓";
        copyEmailBtn.classList.add("copied");
        if (contactStatus) {
            contactStatus.textContent = `Copied ${email} to clipboard.`;
        }

        window.setTimeout(() => {
            copyEmailBtn.textContent = "Copy email";
            copyEmailBtn.classList.remove("copied");
        }, 2200);
    } catch {
        window.location.href = `mailto:${email}`;
    }

});


/* =================================
   FOOTER YEAR
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
