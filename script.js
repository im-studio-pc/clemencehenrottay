/* ==========================================================
   1. MENU BURGER (mobile)
   ========================================================== */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", function () {
    const ouvert = navLinks.classList.toggle("open");
    burger.classList.toggle("active", ouvert);
    burger.setAttribute("aria-expanded", ouvert);
});

/* ==========================================================
   2. FERMETURE DU MENU APRÈS UN CLIC
   Le défilement doux est géré en CSS (scroll-behavior).
   ========================================================== */
document.querySelectorAll('a[href^="#"]').forEach(function (lien) {
    lien.addEventListener("click", function () {
        navLinks.classList.remove("open");
        burger.classList.remove("active");
        burger.setAttribute("aria-expanded", "false");
    });
});

/* ==========================================================
   3. APPARITION DOUCE DES BLOCS AU DÉFILEMENT
   Si le navigateur ne supporte pas la fonction, tout reste visible.
   ========================================================== */
if ("IntersectionObserver" in window) {
    const elements = document.querySelectorAll(".exp-card, .motif, .aud, .step, .price-card, .info-card, .faq details, .about-grid > *");
    const observateur = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.12 });

    elements.forEach(function (el) {
        el.classList.add("reveal");
        observateur.observe(el);
    });
}
