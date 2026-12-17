import {isEscapeKey} from './util.js';
import {enableEditor, disableEditor, setPreview} from './editor.js';
import {sendData} from './api.js';
import {showSuccessMessage, showErrorMessage} from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;
const HASHTAG_FORMAT_ERROR = 'Хэш-тег должен начинаться с # и содержать от 2 до 20 символов';
const HASHTAG_COUNT_ERROR = 'Нельзя указать больше пяти хэш-тегов';
const HASHTAG_REPEAT_ERROR = 'Хэш-теги не должны повторяться';
const DESCRIPTION_ERROR = 'Комментарий не должен превышать 140 символов';
const SUBMIT_TEXT = 'Опубликовать';
const SUBMITTING_TEXT = 'Публикую...';

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-error'
}, false);

let hashtagError = '';

const getHashtagError = (value) => {
  const text = value.trim();

  if (!text) {
    return '';
  }

  const hashtags = text.split(/\s+/);

  if (hashtags.length > MAX_HASHTAGS) {
    return HASHTAG_COUNT_ERROR;
  }

  const uniqueHashtags = new Set();

  for (const hashtag of hashtags) {
    if (!HASHTAG_PATTERN.test(hashtag)) {
      return HASHTAG_FORMAT_ERROR;
    }

    const normalizedHashtag = hashtag.toLowerCase();

    if (uniqueHashtags.has(normalizedHashtag)) {
      return HASHTAG_REPEAT_ERROR;
    }

    uniqueHashtags.add(normalizedHashtag);
  }

  return '';
};

const validateHashtags = (value) => {
  hashtagError = getHashtagError(value);
  return !hashtagError;
};

const validateDescription = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagsInput, validateHashtags, () => hashtagError);
pristine.addValidator(descriptionInput, validateDescription, DESCRIPTION_ERROR);

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !submitButton.disabled) {
    evt.preventDefault();
    closeForm();
  }
}

function closeForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  pristine.reset();
  disableEditor();
  document.removeEventListener('keydown', onDocumentKeydown);
  closeButton.removeEventListener('click', onCloseButtonClick);
  hashtagsInput.removeEventListener('keydown', onTextFieldKeydown);
  descriptionInput.removeEventListener('keydown', onTextFieldKeydown);
  uploadForm.removeEventListener('submit', onFormSubmit);
}

const openForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  enableEditor();
  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.addEventListener('click', onCloseButtonClick);
  hashtagsInput.addEventListener('keydown', onTextFieldKeydown);
  descriptionInput.addEventListener('keydown', onTextFieldKeydown);
  uploadForm.addEventListener('submit', onFormSubmit);
};

function onTextFieldKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
}

const onFileInputChange = () => {
  const file = fileInput.files[0];

  if (file) {
    setPreview(file);
    openForm();
  }
};

function onCloseButtonClick(evt) {
  evt.preventDefault();

  if (!submitButton.disabled) {
    closeForm();
  }
}

async function onFormSubmit(evt) {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  const formData = new FormData(uploadForm);

  submitButton.disabled = true;
  submitButton.textContent = SUBMITTING_TEXT;

  try {
    await sendData(formData);
    closeForm();
    showSuccessMessage();
  } catch (error) {
    showErrorMessage();
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = SUBMIT_TEXT;
  }
}

fileInput.addEventListener('change', onFileInputChange);
