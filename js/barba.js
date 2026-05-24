// ============================================
// BARBA.JS PAGE TRANSITIONS
// Column-reveal transition with GSAP
// ============================================

function initBarba() {
    const overlay = document.getElementById('transition-overlay');
    const columns = overlay ? overlay.querySelectorAll('.col') : [];

    /**
     * Column-reveal LEAVE animation.
     * Columns scale up from bottom one-by-one, covering the page.
     */
    function leaveAnimation() {
        return new Promise((resolve) => {
            const tl = gsap.timeline({
                onComplete: resolve,
            });

            tl.set(columns, {
                scaleY: 0,
                transformOrigin: 'bottom',
            });

            tl.to(columns, {
                scaleY: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: 'power4.inOut',
            });
        });
    }

    /**
     * Column-reveal ENTER animation.
     * Columns scale down from top, revealing the new page.
     */
    function enterAnimation(container) {
        return new Promise((resolve) => {
            // Scroll to top before revealing
            window.scrollTo(0, 0);

            const tl = gsap.timeline({
                onComplete: resolve,
            });

            tl.set(columns, {
                transformOrigin: 'top',
            });

            tl.to(columns, {
                scaleY: 0,
                duration: 0.5,
                stagger: 0.08,
                ease: 'power4.inOut',
                delay: 0.1,
            });

            // Animate page content in
            tl.call(
                () => {
                    Animations.pageEnter(container);
                },
                null,
                '-=0.3'
            );
        });
    }

    /**
     * Update active nav link based on current page.
     */
    function updateActiveNav(namespace) {
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach((link) => {
            link.classList.remove('active');
            const href = link.getAttribute('href');

            if (namespace === 'home' && (href === 'index.html' || href === '/')) {
                link.classList.add('active');
            } else if (href === `${namespace}.html`) {
                link.classList.add('active');
            }
        });
    }

    // Initialize Barba.js
    barba.init({
        // Prevent Barba from handling external links or anchors
        prevent: ({ el }) => el.classList && el.classList.contains('no-barba'),

        transitions: [
            {
                name: 'column-reveal',

                leave(data) {
                    return leaveAnimation();
                },

                enter(data) {
                    // Update active nav state
                    updateActiveNav(data.next.namespace);

                    return enterAnimation(data.next.container);
                },

                afterEnter(data) {
                    // Re-init scroll animations for the new page
                    Animations.init();
                },
            },
        ],
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initBarba();
});
