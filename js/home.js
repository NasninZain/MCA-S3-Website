// hero-section enhancement using JS 

document.addEventListener("DOMContentLoaded", () => {
    const hero = document.querySelector(".hero-overlay");
    const buttons = document.querySelector(".hero-buttons");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(20px)";

    setTimeout(() => {
        hero.style.transition = "0.8s ease";
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";
    }, 200);

    buttons.style.opacity = "0";

    setTimeout(() => {
        buttons.style.transition = "0.6s ease";
        buttons.style.opacity = "1";
    }, 800);

    const slides = document.querySelectorAll(".hero-bg");
    // if (!heroSection) return;

    const heroImages = [
        "../assets/slider1.png",
        "../assets/slider2.png",
        "../assets/slider3.png",
        "../assets/slider4.png",
        "../assets/slider5.png",
        "../assets/slider6.png",
        "../assets/slider7.png",
        "../assets/slider11.png",
    ];

    let index = 0;
    let current = 0;

    slides[0].style.backgroundImage = `url(${heroImages[0]})`;
    slides[0].classList.add("active");

    setInterval(() => {
        const next = (current + 1) % 2;
        index = (index + 1) % heroImages.length;

        slides[next].className = "hero-bg reset"
        slides[next].style.backgroundImage = `url(${heroImages[index]})`;

        slides[next].offsetHeight;

        slides[next].classList.remove("reset");
        slides[next].classList.add("active");

        slides[current].classList.add("exit");

        setTimeout(() => {
            slides[current].classList.remove("active", "exit");
            current = next;
        }, 1000);

    }, 1900);


});

