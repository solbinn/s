import './styles.css';

const scene = document.querySelector('#scene');
const owlButton = document.querySelector('#owlButton');
const closeLetter = document.querySelector('#closeLetter');
const letterImage = document.querySelector('#letterImage');
const imageFallback = document.querySelector('#imageFallback');
const letterCaption = document.querySelector('#letterCaption');

function setOpenState(isOpen) {
  scene.classList.toggle('is-open', isOpen);
  owlButton.setAttribute('aria-expanded', String(isOpen));
  owlButton.setAttribute('aria-label', isOpen ? 'Закрыть письмо' : 'Открыть письмо');

  if (!isOpen) {
    letterCaption.innerHTML = 'Для вас, с тёплым приветом<br /><em>из ночного неба</em>';
  }
}

owlButton.addEventListener('click', () => {
  setOpenState(!scene.classList.contains('is-open'));
});

closeLetter.addEventListener('click', (event) => {
  event.stopPropagation();
  setOpenState(false);
  owlButton.focus({ preventScroll: true });
});

letterImage.addEventListener('error', () => {
  letterImage.hidden = true;
  imageFallback.hidden = false;
});

letterImage.addEventListener('load', () => {
  letterImage.hidden = false;
  imageFallback.hidden = true;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && scene.classList.contains('is-open')) {
    setOpenState(false);
    owlButton.focus({ preventScroll: true });
  }
});
