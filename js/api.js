import { API_KEY, BASE_URL } from "./config.js";

async function request(endpoint, city) {
  const url = `${BASE_URL}/${endpoint}?q=${encodeURIComponent(city)}&units=metric&lang=ua&appid=${API_KEY}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) throw new Error("Місто не знайдено. Перевірте написання.");
      if (response.status === 401) throw new Error("Невірний API-ключ. Перевірте js/config.js.");
      throw new Error(`Помилка сервера (${response.status}).`);
    }

    return await response.json();
  } catch (err) {
    if (err instanceof TypeError) throw new Error("Немає інтернету або збій мережі.");
    throw err;
  }
}

export const getWeather = (city) => request("weather", city);
export const getForecast = (city) => request("forecast", city);