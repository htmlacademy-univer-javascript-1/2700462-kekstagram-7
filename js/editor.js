const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const ORIGINAL_EFFECT = 'none';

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
const originalEffectInput = uploadForm.querySelector('#effect-none');

let currentEffect = ORIGINAL_EFFECT;
let previewUrl = null;

const setEffectPreviews = (backgroundImage) => {
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = backgroundImage;
  });
};

const resetPreview = () => {
  if (!previewUrl) {
    return;
  }

  preview.src = defaultPreviewSrc;
  setEffectPreviews('');

  URL.revokeObjectURL(previewUrl);
  previewUrl = null;
};

const setPreview = (file) => {
  resetPreview();
  previewUrl = URL.createObjectURL(file);
  preview.src = previewUrl;

  setEffectPreviews(`url("${previewUrl}")`);
};

const setScale = (value) => {
  scaleInput.value = `${value}%`;
  preview.style.transform = `scale(${value / MAX_SCALE})`;
};

const getScale = () => parseInt(scaleInput.value, 10);

const onSmallerButtonClick = () => {
  setScale(Math.max(MIN_SCALE, getScale() - SCALE_STEP));
};

const onBiggerButtonClick = () => {
  setScale(Math.min(MAX_SCALE, getScale() + SCALE_STEP));
};

const onSliderUpdate = () => {
  if (currentEffect === ORIGINAL_EFFECT) {
    return;
  }

  const effect = EFFECTS[currentEffect];
  const value = slider.noUiSlider.get();

  effectValue.value = value;
  preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
};

const setEffect = (effectName) => {
  currentEffect = effectName;

  if (currentEffect === ORIGINAL_EFFECT) {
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

const onEffectsChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
};

const resetEditor = () => {
  resetPreview();
  setScale(MAX_SCALE);
  originalEffectInput.checked = true;
  setEffect(ORIGINAL_EFFECT);
};

const enableEditor = () => {
  setScale(MAX_SCALE);
  setEffect(ORIGINAL_EFFECT);

  const effect = EFFECTS.chrome;

  noUiSlider.create(slider, {
    range: {
      min: effect.min,
      max: effect.max
    },
    start: effect.max,
    step: effect.step,
    connect: 'lower'
  });

  smallerButton.addEventListener('click', onSmallerButtonClick);
  biggerButton.addEventListener('click', onBiggerButtonClick);
  effects.addEventListener('change', onEffectsChange);
  slider.noUiSlider.on('update', onSliderUpdate);
};

const disableEditor = () => {
  smallerButton.removeEventListener('click', onSmallerButtonClick);
  biggerButton.removeEventListener('click', onBiggerButtonClick);
  effects.removeEventListener('change', onEffectsChange);
  slider.noUiSlider.destroy();
  resetEditor();
};

export {enableEditor, disableEditor, setPreview};
