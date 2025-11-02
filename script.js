const promptForm = document.getElementById('prompt-form');
const promptInput = document.getElementById('prompt-input');
const generationFeedback = document.getElementById('generation-feedback');
const consolePreview = document.getElementById('console-preview');
const openStudio = document.getElementById('open-studio');
const watchDemo = document.getElementById('watch-demo');
const demoModal = document.getElementById('demo-modal');
const closeModal = document.getElementById('close-modal');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

promptForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const prompt = promptInput?.value?.trim();
  if (!prompt) {
    generationFeedback.textContent = 'Please describe your scene to begin.';
    return;
  }

  generationFeedback.textContent = 'Generating cinematic sequence with motion guidance…';

  promptForm.querySelector('button[type="submit"]').disabled = true;

  setTimeout(() => {
    generationFeedback.textContent = 'Preview ready. Fine-tune camera moves or render now.';
    consolePreview.hidden = false;
    promptForm.querySelector('button[type="submit"]').disabled = false;
  }, 2200);
});

openStudio?.addEventListener('click', () => {
  promptInput?.focus({ preventScroll: true });
  promptInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

const toggleModal = (show) => {
  demoModal?.setAttribute('aria-hidden', String(!show));
};

watchDemo?.addEventListener('click', () => {
  toggleModal(true);
});

closeModal?.addEventListener('click', () => {
  toggleModal(false);
});

demoModal?.addEventListener('click', (event) => {
  if (event.target === demoModal) {
    toggleModal(false);
  }
});
