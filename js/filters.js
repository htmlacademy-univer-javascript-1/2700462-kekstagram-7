import {debounce, getRandomItems} from './util.js';
import {renderPictures} from './pictures.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_FILTER_CLASS = 'img-filters__button--active';
const RANDOM_FILTER_ID = 'filter-random';
const DISCUSSED_FILTER_ID = 'filter-discussed';

const filters = document.querySelector('.img-filters');
const filtersForm = filters.querySelector('.img-filters__form');

const initFilters = (photos) => {
  const discussedPhotos = [...photos].sort(
    (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length
  );

  let activeButton = filtersForm.querySelector(`.${ACTIVE_FILTER_CLASS}`);

  const getFilteredPhotos = (filterId) => {
    if (filterId === RANDOM_FILTER_ID) {
      return getRandomItems(photos, RANDOM_PHOTOS_COUNT);
    }

    if (filterId === DISCUSSED_FILTER_ID) {
      return discussedPhotos;
    }

    return photos;
  };

  const renderFilteredPictures = debounce((filterId) => {
    renderPictures(getFilteredPhotos(filterId));
  }, RERENDER_DELAY);

  const onFiltersClick = (evt) => {
    const button = evt.target;

    if (!button.matches('.img-filters__button')) {
      return;
    }

    if (activeButton !== button) {
      activeButton.classList.remove(ACTIVE_FILTER_CLASS);
      button.classList.add(ACTIVE_FILTER_CLASS);
      activeButton = button;
    }

    renderFilteredPictures(button.id);
  };

  filtersForm.addEventListener('click', onFiltersClick);
  filters.classList.remove('img-filters--inactive');
};

export {initFilters};
