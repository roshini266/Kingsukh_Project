
// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
}

// Active link by pathname (backup to data-page already set)
const current = document.body.dataset.page;
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.textContent.toLowerCase() === current) a.classList.add('active');
});

// Contact form validation
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();

    if (!name || !email || !message) return alert('Please fill in all fields.');
    const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    if (!emailOk) return alert('Please enter a valid email address.');

    alert(`Thank you, ${name}! Your message has been received.`);
    form.reset();
  });
}
