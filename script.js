const menuButton = document.querySelector('[data-menu]');
const nav = document.querySelector('[data-nav]');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav?.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }
});

const actionStyles = {
  silence: { label: 'Silence', color: '#5f836b' },
  response: { label: 'Response', color: '#0b7fd3' },
  standby: { label: 'Standby', color: '#a87b38' }
};

const actionLabel = document.querySelector('[data-action-label]');
const actionCopy = document.querySelector('[data-action-copy]');
const actionDot = document.querySelector('[data-action-dot]');

document.querySelectorAll('.time-step').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.time-step').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const style = actionStyles[button.dataset.action];
    actionLabel.textContent = style.label;
    actionCopy.textContent = button.dataset.copy;
    actionDot.style.background = style.color;
  });
});

const bibtex = `@inproceedings{ranasinghe2027bliplivejev,
  title={BLIP-Live-Jev: Learning Jev-Style Response Decision Controller for Proactive Streaming Video Assistance},
  author={Ranasinghe, Kanchana and Panagopoulou, Artemis and Zhao, Wenting and Heinecke, Shelby and Wang, Huan and Savarese, Silvio and Zhou, Honglu},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  year={2027}
}`;

document.querySelector('[data-copy-citation]')?.addEventListener('click', async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(bibtex);
    button.textContent = 'Copied';
    window.setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 1800);
  } catch {
    button.textContent = 'Copy unavailable';
  }
});
