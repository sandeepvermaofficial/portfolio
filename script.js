/* =========================
AOS INIT
========================= */

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

/* =========================
TYPING EFFECT
========================= */

const words = [
    "AWS Cloud",
    "MERN Stack",
    "Java",
    "Full Stack Development",
    "DSA"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!isDeleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

/* =========================
SCROLL PROGRESS BAR
========================= */

const progressBar =
document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollPercent =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width =
        scrollPercent + "%";
});

/* =========================
SCROLL TO TOP BUTTON
========================= */

const scrollBtn =
document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* =========================
CURSOR GLOW EFFECT
========================= */

const cursorGlow =
document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    if (!cursorGlow) return;

    cursorGlow.style.left =
        e.clientX + "px";

    cursorGlow.style.top =
        e.clientY + "px";

});

/* =========================
SKILL BAR ANIMATION
========================= */

const skillObserver =
new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const skill =
                entry.target;

            const width =
                skill.getAttribute("data-width");

            skill.style.width = width;
        }

    });

}, {
    threshold: 0.4
});

document
.querySelectorAll(".skill-fill")
.forEach(skill => {
    skillObserver.observe(skill);
});

/* =========================
COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter =
                entry.target;

            const target =
                parseInt(
                    counter.getAttribute("data-target")
                );

            let count = 0;

            const increment =
                target / 100;

            const updateCounter = () => {

                if (count < target) {

                    count += increment;

                    counter.innerText =
                        Math.ceil(count);

                    requestAnimationFrame(
                        updateCounter
                    );

                } else {

                    counter.innerText =
                        target;
                }
            };

            updateCounter();

            counterObserver.unobserve(counter);
        }
    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});

/* =========================
THEME TOGGLE
========================= */

const themeBtn =
document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icon =
        themeBtn.querySelector("i");

    if (
        document.body.classList.contains("light")
    ) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem(
            "theme",
            "light"
        );

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem(
            "theme",
            "dark"
        );
    }
});

/* =========================
LOAD SAVED THEME
========================= */

const savedTheme =
localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light");

    const icon =
        document.querySelector(
            "#themeToggle i"
        );

    if (icon) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
}

/* =========================
ACTIVE NAVBAR LINK
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop
        ) {
            current =
                section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {
            link.classList.add("active");
        }
    });
});

/* =========================
SMOOTH NAVIGATION
========================= */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    );
});

/* =========================
CONTACT FORM
========================= */

const contactForm =
document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            alert(
                "Thank you! Your message has been submitted."
            );

            contactForm.reset();
        }
    );
}

/* =========================
GSAP HERO ANIMATION
========================= */

if (typeof gsap !== "undefined") {

    gsap.from(".hero-title", {
        y: 50,
        opacity: 0,
        duration: 1
    });

    gsap.from(".typing-container", {
        y: 50,
        opacity: 0,
        delay: 0.3,
        duration: 1
    });

    gsap.from(".hero-description", {
        y: 50,
        opacity: 0,
        delay: 0.6,
        duration: 1
    });

    gsap.from(".profile-wrapper", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2
    });
}

/* =========================
FLOATING BADGES
========================= */

const badges =
document.querySelectorAll(
    ".floating-badge"
);

badges.forEach((badge, index) => {

    badge.style.animationDelay =
        `${index * 0.5}s`;
});

/* =========================
PRELOADER (OPTIONAL)
========================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );
    }
);

console.log(
    "Portfolio Loaded Successfully 🚀"
);