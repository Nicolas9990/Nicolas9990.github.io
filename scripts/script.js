// ============================
// TYPING EFFECT HERO
// ============================

const heroTypingElement = document.getElementById("typing");
const heroRoles = ["UX Designer", "Web Developer", "Ingeniero Multimedia"];
let heroRoleIndex = 0;
let heroCharIndex = 0;

function typeHeroEffect() {
    if (heroCharIndex < heroRoles[heroRoleIndex].length) {
        heroTypingElement.textContent += heroRoles[heroRoleIndex].charAt(heroCharIndex);
        heroCharIndex++;
        setTimeout(typeHeroEffect, 80);
    } else {
        setTimeout(eraseHeroEffect, 1500);
    }
}

function eraseHeroEffect() {
    if (heroCharIndex > 0) {
        heroTypingElement.textContent =
            heroRoles[heroRoleIndex].substring(0, heroCharIndex - 1);
        heroCharIndex--;
        setTimeout(eraseHeroEffect, 50);
    } else {
        heroRoleIndex = (heroRoleIndex + 1) % heroRoles.length;
        setTimeout(typeHeroEffect, 500);
    }
}

document.addEventListener("DOMContentLoaded", typeHeroEffect);


// ============================
// INTERSECTION OBSERVER (animaciones)
// ============================



const revealSections = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.3
});

revealSections.forEach(section => {
    observer.observe(section);
});


// ============================
// NAVBAR EFECTO SCROLL
// ============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(0, 0, 0, 0.9)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.4)";
    } else {
        header.style.background = "rgba(15, 15, 15, 0.7)";
        header.style.boxShadow = "none";
    }
});


// ============================
// VALIDACIÓN FORMULARIO PRO
// ============================

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = formulario.querySelector("input[type='text']");
    const correo = formulario.querySelector("input[type='email']");
    const mensaje = formulario.querySelector("textarea");

    if (!nombre.value || !correo.value || !mensaje.value) {
        alert("Completa todos los campos.");
        return;
    }

    if (!correo.value.includes("@")) {
        alert("Correo inválido.");
        return;
    }

    alert("Mensaje enviado correctamente 🚀");
    formulario.reset();
});

// ================= INTRO CINEMATOGRÁFICO =================

window.addEventListener("load", () => {
    const loader = document.getElementById("intro-loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 3000);
});

// ============================
// HABILIDADES ULTRA PRO
// ============================

const skillsSection = document.querySelector(".skills-section");
const chartContainer = document.querySelector(".chart-container");

let chartCreated = false;

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !chartCreated) {

            chartCreated = true;

            skillsSection.classList.add("active");

            // Activar efecto energía previo
            chartContainer.classList.add("loading");

            setTimeout(() => {

                chartContainer.classList.remove("loading");

                const ctx = document.getElementById("skillsChart");

                Chart.register(ChartDataLabels);

                new Chart(ctx, {
                    type: "doughnut",
                    data: {
                        labels: [
                            "UX Designer",
                            "Web Development",
                            "Motion Graphics",
                            "Videogame Developer"
                        ],
                        datasets: [{
                            data: [40, 25, 20, 15],
                            backgroundColor: [
                                "#00f5c4",
                                "#00c9a7",
                                "#1f4068",
                                "#16213e"
                            ],
                            borderWidth: 0,
                            hoverOffset: 30 // 💥 efecto expansión
                        }]
                    },
                    options: {
                        responsive: true,
                        cutout: "60%",
                        animation: {
                            animateRotate: true,
                            animateScale: true,
                            duration: 2500,
                            easing: "easeOutElastic"
                        },
                        plugins: {
                            legend: {
                                labels: {
                                    color: "white",
                                    font: { size: 14 }
                                }
                            },
                            datalabels: {
                                color: "#fff",
                                font: {
                                    weight: "bold",
                                    size: 18
                                },
                                formatter: (value) => value + "%"
                            }
                        }
                    }
                });

                createParticles();

            }, 1200);

        }
    });
}, { threshold: 0.5 });

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

function createParticles() {

    const container = document.querySelector(".chart-container");

    for (let i = 0; i < 20; i++) {

        const particle = document.createElement("span");
        particle.classList.add("skill-particle");

        const size = Math.random() * 6 + 4;

        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.left = "50%";
        particle.style.top = "50%";

        container.appendChild(particle);

        const angle = Math.random() * 360;
        const distance = Math.random() * 150 + 50;

        particle.animate([
            {
                transform: "translate(-50%, -50%) scale(1)",
                opacity: 1
            },
            {
                transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px),
                           calc(-50% + ${Math.sin(angle) * distance}px)) scale(0.5)`,
                opacity: 0
            }
        ], {
            duration: 1500,
            easing: "ease-out"
        });

        setTimeout(() => particle.remove(), 1500);
    }
}

//MISION Y VISION

const mvItems = document.querySelectorAll(".mv-item");

mvItems.forEach(item => {
    item.addEventListener("click", () => {

        mvItems.forEach(el => {
            el.classList.remove("active", "inactive");
        });

        item.classList.add("active");

        mvItems.forEach(el => {
            if (el !== item) {
                el.classList.add("inactive");
            }
        });

    });
});

const mvSection = document.querySelector(".reveal-mv");

const mvObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.4
});

if (mvSection) {
    mvObserver.observe(mvSection);
}

//Animacion proyectos

const proyectosSection = document.querySelector(".projects-section");

const observerProyectos = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.3 });

observerProyectos.observe(proyectosSection);

//typing en seccion sobre mi

const aboutSection = document.querySelector(".about-section");
const aboutTypingElement = document.getElementById("typing-text");

const aboutText = "Soy un desarrollador y diseñador enfocado en crear experiencias digitales modernas, combinando diseño UX/UI con desarrollo web para construir proyectos funcionales y atractivos.";

let aboutIndex = 0;
let aboutTypingStarted = false;

function typeAboutEffect() {
    if (aboutIndex < aboutText.length) {
        aboutTypingElement.textContent += aboutText.charAt(aboutIndex);
        aboutIndex++;
        setTimeout(typeAboutEffect, 50);
    }
}

const observerAbout = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !aboutTypingStarted) {
            aboutTypingStarted = true;
            typeAboutEffect();
        }
    });
}, { threshold: 0.4 });

if (aboutSection) {
    observerAbout.observe(aboutSection);
}

// ============================
// SERVICES ANIMATION
// ============================

const servicesSection = document.querySelector(".services");

const servicesObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.3 });

if (servicesSection) {
    servicesObserver.observe(servicesSection);
}

// ============================
// ANIMACIÓN CONTACTO
// ============================

const contactSection = document.querySelector(".contact-section");

if (contactSection) {
    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                contactSection.classList.add("active");
                contactObserver.unobserve(contactSection); // solo se ejecuta una vez
            }
        });
    }, { threshold: 0.4 });

    contactObserver.observe(contactSection);
}