// Shared counseling-page interactions

const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const open = question.getAttribute('aria-expanded') === 'true';

        faqQuestions.forEach((item) => {
            item.setAttribute('aria-expanded', 'false');
            const itemAnswer = item.nextElementSibling;
            if (itemAnswer) itemAnswer.classList.remove('open');
        });

        if (!open) {
            question.setAttribute('aria-expanded', 'true');
            if (answer) answer.classList.add('open');
        }
    });
});

const form = document.getElementById('counseling-form');
const status = document.getElementById('form-status');

if (form && status) {
    form.addEventListener('submit', (event) => {
        event.preventEvent?.();
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            status.textContent = 'Please complete all required fields.';
            status.className = 'form-status error';
            return;
        }

        status.textContent = 'Your request is complete. Please contact the ministry team to send these details securely.';
        status.className = 'form-status success';
    });
}
