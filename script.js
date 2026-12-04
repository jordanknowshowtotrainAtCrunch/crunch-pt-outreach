const options = document.querySelector('#goal-options');
const goalTitle = document.querySelector('#goal-title');
const goalDescription = document.querySelector('#goal-description');
const selectedGoal = document.querySelector('#selected-goal');
const availability = document.querySelector('#availability');
const inquiryLink = document.querySelector('#inquiry');
const mailto = inquiryLink.href.split('?')[0];

function updateDraft() {
  const goal = options.querySelector('input:checked');
  const subject = 'Personal training at Crunch Bowery';
  const body = [
    'Hi Christian,',
    'I’m interested in personal training at Crunch Bowery.',
    goal && `My goal: ${goal.value}`,
    availability.value.trim() && `Days or times that work for me: ${availability.value.trim()}`,
    'Could you share the current options and how to get started?',
    'Thanks!',
  ].filter(Boolean).join('\r\n\r\n');

  inquiryLink.href = `${mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

options.addEventListener('change', (event) => {
  const goal = event.target;
  goalTitle.textContent = goal.dataset.title;
  goalDescription.textContent = goal.dataset.description;
  selectedGoal.textContent = `Your focus: ${goal.value}`;
  selectedGoal.hidden = false;
  updateDraft();
});

availability.addEventListener('input', updateDraft);
options.hidden = false;
document.querySelector('#availability-field').hidden = false;
