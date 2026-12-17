import {openBigPicture} from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

let renderedPictures = [];

const createPicture = (photo) => {
  const picture = pictureTemplate.cloneNode(true);
  const image = picture.querySelector('.picture__img');

  image.src = photo.url;
  image.alt = photo.description;
  picture.querySelector('.picture__likes').textContent = photo.likes;
  picture.querySelector('.picture__comments').textContent = photo.comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  };

  picture.addEventListener('click', onPictureClick);

  return picture;
};

const removePictures = () => {
  renderedPictures.forEach((picture) => {
    picture.remove();
  });
};

const renderPictures = (photos) => {
  removePictures();

  const fragment = document.createDocumentFragment();

  renderedPictures = photos.map((photo) => {
    const picture = createPicture(photo);
    fragment.appendChild(picture);
    return picture;
  });

  picturesContainer.appendChild(fragment);
};

export {renderPictures};
