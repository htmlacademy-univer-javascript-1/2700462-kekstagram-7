const isEscapeKey = (evt) => evt.key === 'Escape';

const debounce = (callback, timeoutDelay) => {
  let timeoutId;

  return (...parameters) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...parameters), timeoutDelay);
  };
};

const getRandomItems = (items, count) => {
  const shuffledItems = [...items];

  const limit = Math.min(count, shuffledItems.length);

  for (let i = 0; i < limit; i += 1) {
    const j = i + Math.floor(Math.random() * (shuffledItems.length - i));

    [shuffledItems[i], shuffledItems[j]] =
      [shuffledItems[j], shuffledItems[i]];
  }

  return shuffledItems.slice(0, limit);
};

export {isEscapeKey, debounce, getRandomItems};
