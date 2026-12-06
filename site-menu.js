(() => {
    const overlay = document.getElementById("navOverlay");
    const button = document.querySelector(".site-menu-toggle");
    const header = document.querySelector("header");

    if (!overlay || !button) return;

    const updatePosition = () => {
        const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
        overlay.style.setProperty("--site-menu-top", `${Math.ceil(headerBottom + 8)}px`);
    };

    const setOpen = (isOpen) => {
        updatePosition();
        overlay.classList.toggle("active", isOpen);
        button.setAttribute("aria-expanded", String(isOpen));
        button.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
        document.body.classList.toggle("menu-open", isOpen);
    };

    window.toggleMenu = () => setOpen(!overlay.classList.contains("active"));
    window.closeMenu = () => setOpen(false);

    button.addEventListener("click", window.toggleMenu);
    overlay.addEventListener("click", (event) => {
        if (event.target.closest("a, .close-menu")) window.closeMenu();
    });

    document.addEventListener("click", (event) => {
        if (
            overlay.classList.contains("active") &&
            !overlay.contains(event.target) &&
            !button.contains(event.target)
        ) {
            window.closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && overlay.classList.contains("active")) {
            window.closeMenu();
        }
    });

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", () => {
        if (overlay.classList.contains("active")) updatePosition();
    }, { passive: true });

    updatePosition();
})();
