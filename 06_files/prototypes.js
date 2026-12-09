document.querySelectorAll('.decision-panel fieldset').forEach(fieldset => {
  const choices = [...fieldset.querySelectorAll('[data-note]')];
  const output = fieldset.querySelector('output');
  const actions = document.createElement('div');
  actions.className = 'prototype-actions';
  const progress = document.createElement('p');
  function button(label) {
    const control = document.createElement('button');
    control.type = 'button';
    control.textContent = label;
    return control;
  }
  const back = button('Back');
  const next = button('See the implication');
  let selected;
  function showResult() {
    choices.forEach(choice => { choice.hidden = true; });
    output.textContent = selected.dataset.note;
    progress.textContent = '2 of 2 · Implication';
    fieldset.dataset.stage = 'result';
    next.hidden = true;
    back.hidden = false;
    back.focus();
  }
  function showChoices() {
    choices.forEach(choice => { choice.hidden = false; });
    output.textContent = '';
    progress.textContent = '1 of 2 · Choose a scenario';
    fieldset.dataset.stage = 'choice';
    back.hidden = true;
    next.hidden = false;
  }
  choices.forEach(choice => {
    choice.setAttribute('aria-pressed', 'false');
    choice.addEventListener('click', () => {
      selected = choice;
      choices.forEach(option => option.setAttribute('aria-pressed', String(option === choice)));
      next.disabled = false;
    });
  });
  next.disabled = true;
  next.addEventListener('click', showResult);
  back.addEventListener('click', () => {
    showChoices();
    selected.focus();
  });
  fieldset.querySelector('legend').after(progress);
  actions.append(back, next);
  fieldset.append(actions);
  showChoices();
});
