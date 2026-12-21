import { getForecast, getWeather } from "./api.js";
import {
  renderChart,
  renderForecast,
  renderHourly,
  setBackground,
  setTemperatureTone,
  showError,
  showLoader,
} from "./ui.js";
import { getSavedCity, initSearch } from "./search.js";

async function loadForecast(city) {
  showError("");
  showLoader(true);
  try {
    const [current, forecast] = await Promise.all([
      getWeather(city),
      getForecast(city),
    ]);
    setBackground(current.weather[0].main);
    setTemperatureTone(current.main.temp);
    renderChart(forecast.list);
    renderHourly(forecast.list);
    renderForecast(forecast.list);
  } catch (err) {
    showError(err.message);
  } finally {
    showLoader(false);
  }
}

initSearch(loadForecast);
loadForecast(getSavedCity());