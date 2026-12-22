const steps = document.querySelectorAll('.recipe ol li');

steps.forEach(step => {
  step.addEventListener('click', () => {
    const wasOn = step.classList.contains('highlight');
    steps.forEach(s => s.classList.remove('highlight'));
    if (!wasOn) step.classList.add('highlight');
  });
});
