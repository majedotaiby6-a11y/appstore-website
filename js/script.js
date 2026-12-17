document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#form-status');
    status.textContent = `Thanks, ${form.elements.name.value.trim()}! Your message is ready. (Demo form — it has not been sent.)`;
    form.reset();
  });
});
