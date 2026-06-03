const button = document.getElementById('toggle-theme');
const body = document.body;

button.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  button.textContent = isDark ? 'Tema claro' : 'Tema oscuro';
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.card').forEach((card) => {
  card.classList.add('hidden-card');
  observer.observe(card);
});
