/* ==========================================================
   1. MENU BURGER & FERMETURE AU CLIC
   ========================================================== */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");
const navbar = document.getElementById("navbar");

burger.addEventListener("click", function () {
    const ouvert = navLinks.classList.toggle("open");
    burger.classList.toggle("active", ouvert);
    burger.setAttribute("aria-expanded", ouvert);
});

document.querySelectorAll('a[href^="#"]').forEach(function (lien) {
    lien.addEventListener("click", function () {
        navLinks.classList.remove("open");
        burger.classList.remove("active");
        burger.setAttribute("aria-expanded", "false");
    });
});

/* ==========================================================
   2. DÉPLIABLE "ME TÉLÉPHONER" (SECTION 1)
   ========================================================== */
const phoneTrigger = document.querySelector('[data-target="hero-phone-drawer"]');
const phoneDrawer = document.getElementById("hero-phone-drawer");

if (phoneTrigger && phoneDrawer) {
    phoneTrigger.addEventListener("click", function () {
        const isOpen = phoneTrigger.getAttribute("aria-expanded") === "true";
        phoneTrigger.setAttribute("aria-expanded", String(!isOpen));
        phoneDrawer.hidden = isOpen;
    });
}

/* ==========================================================
   3. DÉPLIABLES INDÉPENDANTS (SECTION 2 & SECTION 3)
   ========================================================== */
function setAccordionState(button, panel, open) {
    button.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    const parentCard = button.closest(".audience-card");
    if (parentCard) {
        parentCard.classList.toggle("is-open", open);
    }
}

document.querySelectorAll(".accordion-header, .audience-trigger").forEach(function (btn) {
    const panelId = btn.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);
    if (!panel) return;

    btn.addEventListener("click", function () {
        const currentlyOpen = btn.getAttribute("aria-expanded") === "true";
        setAccordionState(btn, panel, !currentlyOpen);
    });
});

/* Depuis la section 1 : "Découvrir mon approche" ouvre "Les trois piliers de mon approche" */
const discoverBtn = document.getElementById("discover-approach-btn");
const piliersBtn = document.querySelector('[aria-controls="panel-piliers"]');
const piliersPanel = document.getElementById("panel-piliers");

if (discoverBtn && piliersBtn && piliersPanel) {
    discoverBtn.addEventListener("click", function () {
        setAccordionState(piliersBtn, piliersPanel, true);
    });
}

/* ==========================================================
   4. EFFETS AU DÉFILEMENT (PROGRESSION, PARALLAXE GOUTTE, REVEAL)
   ========================================================== */
const progressBar = document.getElementById("scroll-progress");
const heroVisual = document.getElementById("hero-visual");

function handleScrollEffects() {
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar) {
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressBar.style.width = pct + "%";
    }

    if (navbar) {
        navbar.classList.toggle("scrolled", scrollTop > 16);
    }

    if (heroVisual && window.innerWidth > 920) {
        const offset = Math.min(48, scrollTop * 0.08);
        heroVisual.style.setProperty("--scroll-parallax", offset + "px");
    }
}

window.addEventListener("scroll", handleScrollEffects, { passive: true });
handleScrollEffects();

if ("IntersectionObserver" in window) {
    const leftEls = document.querySelectorAll(".arch-wrap");
    const rightEls = document.querySelectorAll(".about-bio");
    const upEls = document.querySelectorAll(
        ".spinoza-quote, .accordion-box, .audience-card, .section-nav-footer, .step, .price-card, .info-card, .faq details"
    );

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

    leftEls.forEach(function (el) {
        el.classList.add("reveal-left");
        observer.observe(el);
    });
    rightEls.forEach(function (el) {
        el.classList.add("reveal-right");
        observer.observe(el);
    });
    upEls.forEach(function (el) {
        el.classList.add("reveal");
        observer.observe(el);
    });
}