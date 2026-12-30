const menu = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.getElementById('nav');

function closeMenu(): void {
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Abrir menú');
  nav?.classList.remove('open');
}

menu?.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
  } else {
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Cerrar menú');
    nav?.classList.add('open');
  }
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

const dialog = document.querySelector<HTMLDialogElement>('#photo-dialog');
const expanded = document.querySelector<HTMLImageElement>('#dialog-image');

document.querySelectorAll<HTMLButtonElement>('.gallery-item').forEach(button => {
  button.addEventListener('click', () => {
    if (!dialog || !expanded || !button.dataset.image) return;
    expanded.src = button.dataset.image;
    expanded.alt = button.querySelector('img')?.alt ?? '';
    dialog.showModal();
  });
});

document.querySelector('.close-dialog')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
