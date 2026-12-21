import { showError } from "./ui.js";

const DEFAULT_CITY = "Київ";

export function getSavedCity() {
  return localStorage.getItem("city") || DEFAULT_CITY;
}

export function initSearch(onSearch) {
  const input = document.getElementById("cityInput");
  const button = document.getElementById("searchBtn");

  const go = () => {
    const city = input.value.trim();
    if (!city) {
      showError("Введіть назву міста.");
      return;
    }
    localStorage.setItem("city", city);
    onSearch(city);
  };

  button.addEventListener("click", go);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") go();
  });
}