// ============================================
// MAIN — Global initializations
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations on first load
    Animations.init();

    // Mobile menu toggle
    initMobileMenu();
});

/**
 * Mobile hamburger menu toggle
 */
function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        menu.classList.toggle('open');
        toggle.classList.toggle('open');
    });

    // Close menu when a link is clicked
    menu.querySelectorAll('.mobile-menu__link').forEach((link) => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            toggle.classList.remove('open');
        });
    });
}
