document.querySelectorAll(".mobile-menu").forEach(menu => {
    menu.addEventListener("click", event => {
        const link = event.target.closest("a");

        if (!link) return;

        const href = link.getAttribute("href");

        if (!href || href.trim() === "") return;

        event.preventDefault();

        const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(menu);

        menu.addEventListener("hidden.bs.offcanvas", () => {
            window.location.assign(href);
        }, { once: true });

        offcanvas.hide();
    });
});