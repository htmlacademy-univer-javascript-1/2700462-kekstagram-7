import {isEscapeKey} from './util.js';

const COMMENTS_PER_STEP = 5;

const bigPicture = document.querySelector('.big-picture');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentsList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsList.querySelector('.social__comment').cloneNode(true);
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const shownCountElement = commentCount.querySelector('.social__comment-shown-count');

let currentComments = [];
let shownCommentsCount = 0;

const createComment = (comment) => {
  const commentElement = commentTemplate.cloneNode(true);
  const avatar = commentElement.querySelector('.social__picture');

  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  commentElement.querySelector('.social__text').textContent = comment.message;

  return commentElement;
};

const renderComments = () => {
  const fragment = document.createDocumentFragment();
  const nextCommentsCount = Math.min(shownCommentsCount + COMMENTS_PER_STEP, currentComments.length);

  for (let i = shownCommentsCount; i < nextCommentsCount; i++) {
    fragment.appendChild(createComment(currentComments[i]));
  }

  commentsList.appendChild(fragment);
  shownCommentsCount = nextCommentsCount;

  shownCountElement.textContent = shownCommentsCount;
  commentsLoader.classList.toggle('hidden', shownCommentsCount === currentComments.length);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

const openBigPicture = (photo) => {
  const image = bigPicture.querySelector('.big-picture__img img');

  image.src = photo.url;
  image.alt = photo.description;
  bigPicture.querySelector('.likes-count').textContent = photo.likes;
  bigPicture.querySelector('.comments-count').textContent = photo.comments.length;
  bigPicture.querySelector('.social__caption').textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;
  commentsList.textContent = '';

  commentCount.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  renderComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

closeButton.addEventListener('click', closeBigPicture);
commentsLoader.addEventListener('click', renderComments);

export {openBigPicture};
