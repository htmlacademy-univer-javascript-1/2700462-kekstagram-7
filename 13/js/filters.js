import {debounce, shuffleArray} from './util.js';
import {renderPictures} from './pictures.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_FILTER_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const filtersForm = filters.querySelector('.img-filters__form');

const availableFilters = {
  'filter-default': (photos) => [...photos],
  'filter-random': (photos) => shuffleArray(photos).slice(0, RANDOM_PHOTOS_COUNT),
  'filter-discussed': (photos) => [...photos].sort(
    (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length
  )
};

const initFilters = (photos) => {
  const renderFilteredPictures = debounce((filterId) => {
    renderPictures(availableFilters[filterId](photos));
  }, RERENDER_DELAY);

  const onFiltersClick = (evt) => {
    const button = evt.target;

    if (!button.matches('.img-filters__button')) {
      return;
    }

    const activeButton = filtersForm.querySelector(`.${ACTIVE_FILTER_CLASS}`);

    activeButton.classList.remove(ACTIVE_FILTER_CLASS);
    button.classList.add(ACTIVE_FILTER_CLASS);

    renderFilteredPictures(button.id);
  };

  filtersForm.addEventListener('click', onFiltersClick);
  filters.classList.remove('img-filters--inactive');
};

export {initFilters};
