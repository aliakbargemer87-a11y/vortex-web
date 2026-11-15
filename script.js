/* =========================================
   VORTEX | MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* 1. LOADING SCREEN */
function hideLoader() {
    const loader = document.querySelector(".loader");

    if (loader) {
        loader.classList.add("hide");
    }
}

document.addEventListener("DOMContentLoaded", hideLoader);
window.addEventListener("load", hideLoader);

setTimeout(hideLoader, 2000);
    

    /* 2. TYPING ANIMATION */

    const typingElement = document.querySelector(".typing");

    const typingTexts = {
        fa: [
            "طراح وب و توسعه‌دهنده",
            "علاقه‌مند به تکنولوژی",
            "خالق تجربه‌های دیجیتال"
        ],
        en: [
            "Web Designer & Developer",
            "Technology Enthusiast",
            "Digital Experience Creator"
        ]
    };

    let textIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let typingTimer;

    function startTyping() {
        if (!typingElement) return;

        clearTimeout(typingTimer);

        const lang = document.documentElement.lang === "en"
            ? "en"
            : "fa";

        const texts = typingTexts[lang];
        const currentText = texts[textIndex % texts.length];

        if (!deleting) {
            typingElement.textContent =
                currentText.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex >= currentText.length) {
                deleting = true;
                typingTimer = setTimeout(startTyping, 1500);
                return;
            }
        } else {
            typingElement.textContent =
                currentText.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex <= 0) {
                deleting = false;
                textIndex++;
            }
        }

        typingTimer = setTimeout(
            startTyping,
            deleting ? 45 : 90
        );
    }

    startTyping();


    /* 3. LANGUAGE CHANGE */

    document.addEventListener("languageChanged", function () {
        clearTimeout(typingTimer);

        textIndex = 0;
        charIndex = 0;
        deleting = false;

        startTyping();
    });


    /* 4. STATISTICS COUNTER */

    const counters = document.querySelectorAll("[data-target]");

    function animateCounter(counter) {
        if (counter.dataset.started === "true") return;

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target)) return;

        counter.dataset.started = "true";

        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(now) {
            const progress = Math.min(
                (now - startTime) / duration,
                1
            );

            const value = Math.floor(target * progress);

            counter.textContent = value.toLocaleString(
                document.documentElement.lang === "en"
                    ? "en-US"
                    : "fa-IR"
            );

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        counterObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.4 }
        );

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    } else {
        counters.forEach(animateCounter);
    }


    /* 5. BACK TO TOP */

    const topButton = document.getElementById("topBtn");

    if (topButton) {
        function checkScroll() {
            if (window.scrollY > 300) {
                topButton.classList.add("show");
            } else {
                topButton.classList.remove("show");
            }
        }

        window.addEventListener("scroll", checkScroll);
        checkScroll();

        topButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    /* 6. SMOOTH SCROLL */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });


    /* 7. SCROLL REVEAL */

    const revealElements = document.querySelectorAll(
        ".about, .skills, .services, .contact, .stat-box, .service-card"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("active");
        });
    }


    /* 8. VORTEX CONSOLE */

    console.log(
        "%c VORTEX ",
        "background:#111;color:#2563eb;font-size:25px;font-weight:bold;padding:10px;"
    );

    console.log("Welcome to VORTEX | Ali Akbar");

});
