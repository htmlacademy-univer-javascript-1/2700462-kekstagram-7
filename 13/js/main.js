import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {showDataError} from './messages.js';
import {initFilters} from './filters.js';
import './form.js';

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => {
    showDataError();
  });
