import { ICON_URL } from "./config.js";

const $ = (id) => document.getElementById(id);

export function showLoader(show) {
  $("loader").hidden = !show;
}

export function showError(message) {
  $("error").textContent = message;
  $("error").hidden = !message;
}

// Фон
export function setBackground(main) {
  const map = {
    Clear: "clear",
    Clouds: "clouds",
    Rain: "rain",
    Drizzle: "rain",
    Thunderstorm: "rain",
    Snow: "snow",
  };
  const key = map[main] || "clouds";
  document.body.className = `bg-${key}`;
  document.documentElement.dataset.weather = key;
}
export function setTemperatureTone(temp) {
  const t = Math.round(temp);
  const root = document.documentElement;
  if (t >= 25) root.dataset.temp = "hot";
  else if (t <= 5) root.dataset.temp = "cold";
  else delete root.dataset.temp;
}

export function renderWeather(data) {
  $("city").textContent = `${data.name}, ${data.sys.country}`;
  $("icon").src = `${ICON_URL}/${data.weather[0].icon}@2x.png`;
  $("temp").textContent = `${Math.round(data.main.temp)}°C`;
  $("feels").textContent = `Відчувається як ${Math.round(data.main.feels_like)}°C`;
  $("desc").textContent = data.weather[0].description;
  $("humidity").textContent = `${data.main.humidity}%`;
  $("wind").textContent = `${data.wind.speed} м/с`;
  $("pressure").textContent = `${data.main.pressure} гПа`;
  setBackground(data.weather[0].main);
  setTemperatureTone(data.main.temp);
}

function groupByDay(list) {
  const days = {};
  for (const item of list) {
    const date = item.dt_txt.split(" ")[0];
    (days[date] ??= []).push(item);
  }
  return days;
}

export function renderHourly(list) {
  $("hourly").innerHTML = list.slice(0, 8).map((item) => `
    <div class="card hour-card">
      <p>${item.dt_txt.slice(11, 16)}</p>
      <img src="${ICON_URL}/${item.weather[0].icon}@2x.png" alt="" />
      <p class="big">${Math.round(item.main.temp)}°C</p>
    </div>`).join("");
}

export function renderForecast(list) {
  const days = groupByDay(list);

  $("days").innerHTML = Object.entries(days).slice(0, 5).map(([date, items]) => {
    const min = Math.round(Math.min(...items.map((i) => i.main.temp_min)));
    const max = Math.round(Math.max(...items.map((i) => i.main.temp_max)));
    const humidity = Math.round(items.reduce((sum, i) => sum + i.main.humidity, 0) / items.length);
    const icon = items[Math.floor(items.length / 2)].weather[0].icon;

    return `
      <article class="card day-card">
        <h3>${date}</h3>
        <img src="${ICON_URL}/${icon}@2x.png" alt="" />
        <p>Мін: ${min}°C · Макс: ${max}°C</p>
        <p>Вологість: ${humidity}%</p>
      </article>`;
  }).join("");
}

let chartInstance = null;

export function renderChart(list) {
  const items = list.slice(0, 8);
  const labels = items.map((i) => i.dt_txt.slice(11, 16));
  const temps = items.map((i) => Math.round(i.main.temp));

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart($("tempChart"), {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Температура, °C",
        data: temps,
        tension: 0.4,
        fill: true,
        borderColor: "#fff",
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        pointRadius: 5,
        pointHoverRadius: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: { legend: { labels: { color: "#fff" } } },
      scales: {
        x: { ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.15)" } },
        y: { ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.15)" } },
      },
    },
  });
}