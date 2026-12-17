import {isEscapeKey} from './util.js';

const COMMENTS_PER_STEP = 5;

const bigPicture = document.querySelector('.big-picture');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentsList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsList.querySelector('.social__comment').cloneNode(true);
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const shownCountLabel = commentCount.querySelector('.social__comment-shown-count');
const image = bigPicture.querySelector('.big-picture__img img');
const likesCountLabel = bigPicture.querySelector('.likes-count');
const commentsCountLabel = bigPicture.querySelector('.comments-count');
const caption = bigPicture.querySelector('.social__caption');

let currentComments = [];
let shownCommentsCount = 0;

const createComment = (comment) => {
  const commentItem = commentTemplate.cloneNode(true);
  const avatar = commentItem.querySelector('.social__picture');

  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  commentItem.querySelector('.social__text').textContent = comment.message;

  return commentItem;
};

const renderComments = () => {
  const fragment = document.createDocumentFragment();
  const nextCommentsCount = Math.min(shownCommentsCount + COMMENTS_PER_STEP, currentComments.length);

  for (let i = shownCommentsCount; i < nextCommentsCount; i++) {
    fragment.appendChild(createComment(currentComments[i]));
  }

  commentsList.appendChild(fragment);
  shownCommentsCount = nextCommentsCount;

  shownCountLabel.textContent = shownCommentsCount;
  const isCommentListComplete = shownCommentsCount === currentComments.length;
  commentsLoader.classList.toggle('hidden', isCommentListComplete);

  if (isCommentListComplete) {
    commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  }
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
  closeButton.removeEventListener('click', onCloseButtonClick);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
}

function onCloseButtonClick() {
  closeBigPicture();
}

function onCommentsLoaderClick() {
  renderComments();
}

const openBigPicture = (photo) => {
  image.src = photo.url;
  image.alt = photo.description;
  likesCountLabel.textContent = photo.likes;
  commentsCountLabel.textContent = photo.comments.length;
  caption.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;
  commentsList.textContent = '';

  commentCount.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  renderComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.addEventListener('click', onCloseButtonClick);

  if (shownCommentsCount < currentComments.length) {
    commentsLoader.addEventListener('click', onCommentsLoaderClick);
  }
};

export {openBigPicture};
