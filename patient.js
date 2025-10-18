document.querySelectorAll('.patient').forEach((patient) => {
  const details = patient.querySelector('.details');
  const visible = patient.querySelector('.visible');
  const hideBtn = patient.querySelector('.hide');
  const viewBtn = patient.querySelector('.view');

  // Initial setup: show details, hide visible
  details.style.display = 'none';
  visible.style.display = 'block';

  hideBtn.addEventListener('click', () => {
    details.style.display = 'none';
    visible.style.display = 'block';
  });

  viewBtn.addEventListener('click', () => {
    visible.style.display = 'none';
    details.style.display = 'block';
  });
});
