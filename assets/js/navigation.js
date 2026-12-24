const navToggle = document.querySelector('.nav-toggle');
const siteMenu = document.querySelector('#site-menu');

if (navToggle && siteMenu) {
    navToggle.closest('nav').classList.add('nav-ready');

    siteMenu.closest('nav').addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && siteMenu.classList.contains('is-open')) {
            siteMenu.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.focus();
        }
    });

    navToggle.addEventListener('click', () => {
        const isOpen = siteMenu.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', isOpen);
    });
}