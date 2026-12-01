let navMenu;

function toggleMenu() {
    navMenu = navMenu || document.getElementById('nav-menu');
    const button = document.querySelector('.hamburger');
    if (!navMenu) return;

    const open = navMenu.classList.toggle('active');
    if (button) button.setAttribute('aria-expanded', String(open));
}

function closeMenu() {
    navMenu = navMenu || document.getElementById('nav-menu');
    const button = document.querySelector('.hamburger');
    if (navMenu) navMenu.classList.remove('active');
    if (button) button.setAttribute('aria-expanded', 'false');
}

window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) closeMenu();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
});

const modal = document.getElementById('random-modal');
const closeBtn = modal ? modal.querySelector('.close') : null;

function closeModal() {
    if (modal) modal.style.display = 'none';
}

if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}

if (modal) {
    window.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
    });
}
