Active link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(a => {
        a.classList.remove("active");
        if (a.getAttribute("href") === "#" + current) {
            a.classList.add("active");
        }
    });
});

document.querySelector("#contactForm").addEventListener("submit", function(e){
    e.preventDefault(); // Empêche le rechargement de la page

    alert("Votre message a bien été envoyé !");
});
const prenom = document.querySelector("#prenom").value;
const nom = document.querySelector("#nom").value;
const sujet = document.querySelector("#sujet").value;
const message = document.querySelector("#message").value;
