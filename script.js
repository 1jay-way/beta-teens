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

const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        if (!answer) return;
        const open = answer.classList.toggle('open');
        question.setAttribute('aria-expanded', String(open));
    });
});

const counselingForm = document.querySelector('.request-form form');
if (counselingForm) {
    counselingForm.addEventListener('submit', (event) => {
        event.preventDefault();
        let valid = true;

        counselingForm.querySelectorAll('[required]').forEach((field) => {
            if (!field.value.trim()) {
                valid = false;
                field.setAttribute('aria-invalid', 'true');
            } else {
                field.removeAttribute('aria-invalid');
            }
        });

        const status = document.getElementById('form-status');
        if (!status) return;
        status.textContent = valid
            ? 'Your details are ready. Please contact the ministry team to complete your request.'
            : 'Please complete all required fields.';
    });
}
