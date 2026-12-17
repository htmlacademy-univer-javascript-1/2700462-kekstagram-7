import {isEscapeKey} from './util.js';

const messageTemplates = {
  success: document.querySelector('#success').content.firstElementChild,
  error: document.querySelector('#error').content.firstElementChild
};

const showMessage = (type) => {
  const message = messageTemplates[type].cloneNode(true);
  const button = message.querySelector(`.${type}__button`);

  function closeMessage() {
    message.removeEventListener('click', onMessageClick);
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown, true);
  }

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  function onMessageClick(evt) {
    if (evt.target === message || button.contains(evt.target)) {
      closeMessage();
    }
  }

  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onDocumentKeydown, true);

  document.body.appendChild(message);
  button.focus();
};

const showSuccessMessage = () => showMessage('success');

const showErrorMessage = () => showMessage('error');

const showDataError = () => {
  const message = document.createElement('div');

  message.classList.add('data-error');
  message.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  document.body.appendChild(message);
};

export {showSuccessMessage, showErrorMessage, showDataError};
