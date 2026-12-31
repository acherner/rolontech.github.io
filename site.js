const menu = document.querySelector('.menu');
menu.hidden = false;
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', open);
  if (open) document.querySelector('#nav a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.setAttribute('aria-expanded', 'false');
});
document.querySelector('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const gallery = document.querySelector('.gallery');
gallery.hidden = false;
gallery.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    const terrain = document.querySelector('.hero').classList.toggle('terrain');
    gallery.querySelector('b').textContent = terrain ? '02' : '01';
    gallery.querySelector('.caption').textContent = terrain ? 'Terrain concept' : 'UAV concept';
  });
});

const player = document.querySelector('dialog');
const frame = player.querySelector('iframe');
document.querySelector('.film').addEventListener('click', event => {
  if (!player.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  player.showModal();
  frame.src = 'https://player.vimeo.com/video/528602815?autoplay=1&dnt=1';
});
player.addEventListener('close', () => frame.removeAttribute('src'));
player.addEventListener('click', event => {
  if (event.target === player) player.close();
});

const copy = document.querySelector('.email button');
const statusText = document.querySelector('.email span');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('.email a').textContent.trim());
      statusText.textContent = 'Email address copied';
    } catch {
      statusText.textContent = 'Select the address to copy it manually.';
    }
    setTimeout(() => { statusText.textContent = ''; }, 3500);
  });
}
