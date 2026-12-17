import {isEscapeKey} from './util.js';
import {resetEditor, setPreview} from './editor.js';
import {sendData} from './api.js';
import {showSuccessMessage, showErrorMessage} from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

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

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtags = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => HASHTAG_PATTERN.test(hashtag));
};

const validateHashtagsCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;

const validateUniqueHashtags = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());

  return new Set(hashtags).size === hashtags.length;
};

const validateDescription = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Хэш-тег должен начинаться с # и содержать от 2 до 20 символов',
  3,
  true
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagsCount,
  'Нельзя указать больше пяти хэш-тегов',
  2,
  true
);

pristine.addValidator(
  hashtagsInput,
  validateUniqueHashtags,
  'Хэш-теги не должны повторяться',
  1,
  true
);

pristine.addValidator(
  descriptionInput,
  validateDescription,
  'Комментарий не должен превышать 140 символов'
);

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
  resetEditor();

  document.removeEventListener('keydown', onDocumentKeydown);
}

const openForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

const onTextFieldKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
};

const onFileInputChange = () => {
  const file = fileInput.files[0];

  if (file) {
    setPreview(file);
    openForm();
  }
};

fileInput.addEventListener('change', onFileInputChange);

closeButton.addEventListener('click', (evt) => {
  evt.preventDefault();

  if (!submitButton.disabled) {
    closeForm();
  }
});

hashtagsInput.addEventListener('keydown', onTextFieldKeydown);
descriptionInput.addEventListener('keydown', onTextFieldKeydown);

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  const formData = new FormData(uploadForm);

  submitButton.disabled = true;
  submitButton.textContent = 'Публикую...';

  try {
    await sendData(formData);
    closeForm();
    showSuccessMessage();
  } catch (error) {
    showErrorMessage();
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Опубликовать';
  }
};

uploadForm.addEventListener('submit', onFormSubmit);
