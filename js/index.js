import { getWeather } from "./api.js";
import { renderWeather, showError, showLoader } from "./ui.js";
import { getSavedCity, initSearch } from "./search.js";

async function loadWeather(city) {
  showError("");
  showLoader(true);
  try {
    const data = await getWeather(city);
    renderWeather(data);
    document.getElementById("weatherCard").hidden = false;
  } catch (err) {
    showError(err.message);
  } finally {
    showLoader(false);
  }
}

initSearch(loadWeather);
loadWeather(getSavedCity());