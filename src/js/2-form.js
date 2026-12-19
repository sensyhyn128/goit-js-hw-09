const formState = { email: '', message: '' };

const form = document.querySelector('.feedback-form');

form.addEventListener('input', inputHandler);
form.addEventListener('submit', submitHandler);

function inputHandler(event) {
  const name = event.target.name;
  const value = event.target.value.trim();
  formState[name] = value;

  const json = JSON.stringify(formState);
  localStorage.setItem('feedback-form-state', json);
}

const saveData = localStorage.getItem('feedback-form-state');

if (saveData) {
  const saveObj = JSON.parse(saveData);
  formState.email = saveObj.email;
  formState.message = saveObj.message;

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

function submitHandler(event) {
  event.preventDefault();
  if (formState.email === '' || formState.message === '') {
    return alert('Fill please all fields');
  }
  console.log({ ...formState });
  localStorage.removeItem('feedback-form-state');
  form.reset();
  formState.email = '';
  formState.message = '';
}
