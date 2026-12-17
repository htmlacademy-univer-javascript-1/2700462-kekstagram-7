const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (path, method, body = null) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    body
  });

  if (!response.ok) {
    throw new Error('Ошибка запроса к серверу');
  }

  return response;
};

const getData = async () => {
  const response = await request('/data', 'GET');
  return response.json();
};

const sendData = (body) => request('', 'POST', body);

export {getData, sendData};
