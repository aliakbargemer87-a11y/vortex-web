document.addEventListener("DOMContentLoaded", () => {

    // Loading Screen
    const loader = document.querySelector(".loader");

    function hideLoader() {
        if (loader) {
            loader.classList.add("hide");
        }
    }

    window.addEventListener("load", hideLoader);
    setTimeout(hideLoader, 2000);


    // Typing Animation
    const typingElement = document.querySelector(".typing");

    const typingTexts = [
        "طراح وب و توسعه‌دهنده",
        "علاقه‌مند به تکنولوژی",
        "خالق تجربه‌های دیجیتال"
    ];

    let textIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function startTyping() {
        if (!typingElement) return;

        const currentText = typingTexts[textIndex];

        typingElement.textContent = currentText.substring(
            0,
            deleting ? charIndex - 1 : charIndex + 1
        );

        charIndex += deleting ? -1 : 1;

        let delay = deleting ? 45 : 90;

        if (!deleting && charIndex === currentText.length) {
            deleting = true;
            delay = 1500;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            textIndex = (textIndex + 1) % typingTexts.length;
        }

        setTimeout(startTyping, delay);
    }

    startTyping();


    // Back To Top
    const topButton = document.getElementById("topBtn");

    if (topButton) {
        window.addEventListener("scroll", () => {
            topButton.classList.toggle("show", window.scrollY > 300);
        });

        topButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // Scroll Reveal
    const revealElements = document.querySelectorAll(
        ".about, .skills, .services, .contact, .stat-box, .service-card"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("active"));
    }


    console.log("%c VORTEX ", 
        "background:#111;color:#2563eb;font-size:25px;font-weight:bold;padding:10px;"
    );

    console.log("Welcome to VORTEX | Ali Akbar");

});
