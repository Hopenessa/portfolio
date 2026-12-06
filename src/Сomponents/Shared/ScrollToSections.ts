export const getSection = (id: string) =>
    document.querySelector<HTMLElement>('[data-section="' + CSS.escape(id) + '"]');

export const scrollToSection = (id: string) => {
    const el = getSection(id);
    if (!el) return false;

    const focusTarget = el.querySelector<HTMLElement>('[data-section-focus]');
    focusTarget?.focus({preventScroll: true});

    el.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? "instant" : "smooth",
        block: "start",
    });
    return focusTarget !== null;
};
