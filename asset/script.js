(() => {
    const hero = document.querySelector(".hero");

    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    let frame = 0;

    const updateParallax = () => {
        frame = 0;
        const scrollDistance = Math.max(0, -hero.getBoundingClientRect().top);
        const offset = -Math.min(12, scrollDistance * 0.04);
        hero.style.setProperty("--hero-parallax-y", `${offset.toFixed(2)}px`);
    };

    const requestParallaxUpdate = () => {
        if (!frame) {
            frame = window.requestAnimationFrame(updateParallax);
        }
    };

    window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
    window.addEventListener("resize", requestParallaxUpdate, { passive: true });
    updateParallax();
})();
