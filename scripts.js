const THEME_KEY = 'ficha-theme';

document.addEventListener('DOMContentLoaded', () => {
  setupTheme();
  setupContactForm();
});

document.querySelector('.modo').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const resetButton = form.querySelector('[data-reset-form]');

  const showError = (field, message) => {
    const errorNode = form.querySelector(`[data-error-for="${field}"]`);
    if (errorNode) errorNode.textContent = message || '';
  };

  const clearErrors = () => {
    form.querySelectorAll('.error-message').forEach((node) => {
      node.textContent = '';
    });
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const formData = new FormData(form);
    const name = formData.get('name').trim();
    const age = parseInt(formData.get('age'), 10);
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();

    let hasError = false;

    if (!name) {
      showError('name', 'Ingresa tu nombre completo.');
      hasError = true;
    }

    if (!Number.isFinite(age) || age <= 0) {
      showError('age', 'Ingresa una edad válida.');
      hasError = true;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('email', 'El email no es válido.');
      hasError = true;
    }

    if (!message) {
      showError('message', 'Escribe tu mensaje.');
      hasError = true;
    }

    if (!hasError) {
      alert('¡Mensaje enviado correctamente!');
      form.reset();
      clearErrors();
    }
  });

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      form.reset();
      clearErrors();
    });
  }
}