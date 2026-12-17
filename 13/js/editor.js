const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const uploadForm = document.querySelector('.img-upload__form');
const preview = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
const defaultPreviewSrc = preview.src;
const smallerButton = uploadForm.querySelector('.scale__control--smaller');
const biggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleInput = uploadForm.querySelector('.scale__control--value');

const effects = uploadForm.querySelector('.effects__list');
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectValue = uploadForm.querySelector('.effect-level__value');
const slider = uploadForm.querySelector('.effect-level__slider');

const EFFECTS = {
  chrome: {
    filter: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: ''
  },
  sepia: {
    filter: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: ''
  },
  marvin: {
    filter: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%'
  },
  phobos: {
    filter: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px'
  },
  heat: {
    filter: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: ''
  }
};

let currentEffect = 'none';
let previewUrl = null;

const resetPreview = () => {
  if (!previewUrl) {
    return;
  }

  preview.src = defaultPreviewSrc;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });

  URL.revokeObjectURL(previewUrl);
  previewUrl = null;
};

const setPreview = (file) => {
  resetPreview();
  previewUrl = URL.createObjectURL(file);
  preview.src = previewUrl;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const setScale = (value) => {
  scaleInput.value = `${value}%`;
  preview.style.transform = `scale(${value / MAX_SCALE})`;
};

smallerButton.addEventListener('click', () => {
  const value = parseInt(scaleInput.value, 10);
  setScale(Math.max(MIN_SCALE, value - SCALE_STEP));
});

biggerButton.addEventListener('click', () => {
  const value = parseInt(scaleInput.value, 10);
  setScale(Math.min(MAX_SCALE, value + SCALE_STEP));
});

noUiSlider.create(slider, {
  range: {
    min: 0,
    max: 1
  },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

slider.noUiSlider.on('update', () => {
  if (currentEffect === 'none') {
    return;
  }

  const effect = EFFECTS[currentEffect];
  const value = Number(slider.noUiSlider.get());

  effectValue.value = value;
  preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const setEffect = (effectName) => {
  currentEffect = effectName;

  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
    preview.style.filter = '';
    effectValue.value = '';
    return;
  }

  const effect = EFFECTS[currentEffect];

  effectLevel.classList.remove('hidden');

  slider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step,
    start: effect.max
  });
};

effects.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

const resetEditor = () => {
  resetPreview();
  setScale(MAX_SCALE);
  uploadForm.querySelector('#effect-none').checked = true;
  setEffect('none');
};

resetEditor();

export {resetEditor, setPreview};
