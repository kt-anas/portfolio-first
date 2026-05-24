// ============================================
// ANIMATIONS ENGINE
// Handles scroll-triggered entrance animations
// and page-load reveals using GSAP
// ============================================

const Animations = {
    /**
     * Initialize all entrance animations on the current page.
     * Called on initial load and after each Barba transition.
     */
    init() {
        this.observeFadeUps();
        this.initNavScroll();
    },

    /**
     * Use IntersectionObserver to add .visible class
     * to .fade-up elements when they enter the viewport.
     */
    observeFadeUps() {
        const elements = document.querySelectorAll('.fade-up');

        if (!elements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        elements.forEach((el) => observer.observe(el));
    },

    /**
     * Add/remove .scrolled class on nav for
     * background blur effect on scroll.
     */
    initNavScroll() {
        const nav = document.getElementById('main-nav');
        if (!nav) return;

        const handleScroll = () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // run once on init
    },

    /**
     * Reset all .fade-up elements (remove .visible)
     * so they can re-animate on next page.
     */
    resetFadeUps() {
        document.querySelectorAll('.fade-up').forEach((el) => {
            el.classList.remove('visible');
        });
    },

    /**
     * GSAP entrance: fade-up elements with stagger.
     * Used after Barba page transition completes.
     */
    pageEnter(container) {
        const fadeUps = container.querySelectorAll('.fade-up');

        if (fadeUps.length) {
            gsap.fromTo(
                fadeUps,
                {
                    opacity: 0,
                    y: 40,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.08,
                    ease: 'power3.out',
                    onComplete: () => {
                        // Ensure CSS classes are in sync
                        fadeUps.forEach((el) => el.classList.add('visible'));
                    },
                }
            );
        }
    },
};
