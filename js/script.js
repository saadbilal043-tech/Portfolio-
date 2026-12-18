// close the mobile menu after a link is tapped
document.querySelectorAll('#menu .nav-link').forEach(a => a.addEventListener('click', () => {
  const menu = document.getElementById('menu');
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('note').classList.remove('d-none');
});
