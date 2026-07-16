// ===============================
// Typing Effect
// ===============================

const titles = [
    "Cybersecurity Enthusiast",
    "SOC Analyst Aspirant",
    "Defensive Security Learner",
    "Python Developer"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

const typingElement = document.querySelector(".home-content h3");

function type() {

    if (!typingElement) return;

    if (!isDeleting) {
        currentText = titles[index].substring(0, charIndex++);
    } else {
        currentText = titles[index].substring(0, charIndex--);
    }

    typingElement.textContent = currentText;

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === titles[index].length + 1) {
        speed = 1500;
        isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % titles.length;
    }

    setTimeout(type, speed);
}

type();


// ===============================
// Active Navigation Link
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ===============================
// Fade Animation
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});


// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});