const elements = {
    form: document.getElementById("searchForm"),
    input: document.getElementById("cityInput"),
    content: document.getElementById("weatherContent"),
    welcome: document.getElementById("welcome"),
    loading: document.getElementById("loading"),
    error: document.getElementById("errorMessage"),
    themeButton: document.getElementById("themeButton"),
    searchButton: document.getElementById("searchButton"),
    cityName: document.getElementById("cityName"),
    date: document.getElementById("date"),
    icon: document.getElementById("weatherIcon"),
    temperature: document.getElementById("temperature"),
    description: document.getElementById("weatherDescription"),
    humidity: document.getElementById("humidity"),
    windSpeed: document.getElementById("windSpeed"),
    feelsLike: document.getElementById("feelsLike"),
    forecast: document.getElementById("forecast"),
};

const GEO_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

const weatherCodes = {
    0: ["Céu limpo", "☀️"],
    1: ["Principalmente limpo", "🌤️"],
    2: ["Parcialmente nublado", "⛅"],
    3: ["Nublado", "☁️"],
    45: ["Neblina", "🌫️"],
    48: ["Neblina com geada", "🌫️"],
    51: ["Garoa leve", "🌦️"],
    53: ["Garoa moderada", "🌦️"],
    55: ["Garoa intensa", "🌧️"],
    61: ["Chuva leve", "🌧️"],
    63: ["Chuva moderada", "🌧️"],
    65: ["Chuva forte", "🌧️"],
    71: ["Neve leve", "🌨️"],
    73: ["Neve moderada", "🌨️"],
    75: ["Neve forte", "❄️"],
    80: ["Pancadas de chuva", "🌦️"],
    81: ["Pancadas moderadas", "🌧️"],
    82: ["Pancadas fortes", "⛈️"],
    95: ["Trovoada", "⛈️"],
    96: ["Trovoada com granizo", "⛈️"],
    99: ["Trovoada forte com granizo", "⛈️"],
};

function getWeatherInfo(code) {
    const [description, icon] = weatherCodes[code] ?? ["Condição desconhecida", "🌡️"];
    return { description, icon };
}

function formatDate(dateString) {
    return new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
    }).format(new Date(dateString));
}

function formatDay(dateString) {
    return new Intl.DateTimeFormat("pt-BR", {
        weekday: "short",
        day: "2-digit",
    }).format(new Date(`${dateString}T12:00:00`));
}

function setLoading(isLoading) {
    elements.loading.classList.toggle("hidden", !isLoading);
    elements.loading.setAttribute("aria-busy", String(isLoading));
    elements.searchButton.disabled = isLoading;
    elements.input.disabled = isLoading;
}

function showError(message) {
    elements.error.textContent = message;
}

function clearError() {
    showError("");
}

function loadTheme() {
    const savedTheme = localStorage.getItem("climanow-theme");
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme === "dark" || (savedTheme === null && prefersDark);

    document.body.classList.toggle("dark", isDark);
    updateThemeButton(isDark);
}

function updateThemeButton(isDark) {
    elements.themeButton.textContent = isDark ? "☀️" : "🌙";
    elements.themeButton.setAttribute(
        "aria-label",
        isDark ? "Ativar tema claro" : "Ativar tema escuro"
    );
}

function toggleTheme() {
    const isDark = !document.body.classList.contains("dark");
    document.body.classList.toggle("dark", isDark);
    localStorage.setItem("climanow-theme", isDark ? "dark" : "light");
    updateThemeButton(isDark);
}

async function fetchJson(url, errorMessage) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(errorMessage);
    }

    return response.json();
}

async function searchCity(city) {
    setLoading(true);
    clearError();
    elements.content.classList.add("hidden");
    elements.welcome.classList.add("hidden");

    try {
        const params = new URLSearchParams({
            name: city,
            count: "1",
            language: "pt",
            format: "json",
        });

        const data = await fetchJson(
            `${GEO_API}?${params}`,
            "Não foi possível buscar a cidade."
        );

        if (!data.results?.length) {
            throw new Error("Cidade não encontrada. Confira o nome e tente novamente.");
        }

        await getWeather(data.results[0]);
    } catch (error) {
        showError(
            error instanceof Error
                ? error.message
                : "Ocorreu um erro inesperado. Tente novamente."
        );
        elements.welcome.classList.remove("hidden");
    } finally {
        setLoading(false);
    }
}

async function getWeather(location) {
    const params = new URLSearchParams({
        latitude: location.latitude,
        longitude: location.longitude,
        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "weather_code",
            "wind_speed_10m",
        ].join(","),
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "auto",
        forecast_days: "5",
    });

    const data = await fetchJson(
        `${WEATHER_API}?${params}`,
        "Não foi possível obter os dados do clima."
    );

    displayWeather(location, data);
}

function displayWeather(location, data) {
    const { current, daily } = data;
    const weatherInfo = getWeatherInfo(current.weather_code);
    const region = location.admin1 ? `, ${location.admin1}` : "";
    const country = location.country_code ? `, ${location.country_code}` : "";

    elements.cityName.textContent = `${location.name}${region}${country}`;
    elements.date.textContent = formatDate(current.time);
    elements.temperature.textContent = Math.round(current.temperature_2m);
    elements.humidity.textContent = `${Math.round(current.relative_humidity_2m)}%`;
    elements.windSpeed.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    elements.feelsLike.textContent = `${Math.round(current.apparent_temperature)}°C`;
    elements.icon.textContent = weatherInfo.icon;
    elements.description.textContent = weatherInfo.description;

    displayForecast(daily);

    elements.welcome.classList.add("hidden");
    elements.content.classList.remove("hidden");
}

function displayForecast(daily) {
    elements.forecast.replaceChildren();

    daily.time.forEach((date, index) => {
        const info = getWeatherInfo(daily.weather_code[index]);
        const card = document.createElement("article");
        card.className = "forecast-card";

        card.innerHTML = `
            <div class="forecast-day">${formatDay(date)}</div>
            <div class="forecast-icon" aria-hidden="true">${info.icon}</div>
            <div class="forecast-temperature">${Math.round(daily.temperature_2m_max[index])}°C</div>
            <div class="forecast-min">Mínima: ${Math.round(daily.temperature_2m_min[index])}°C</div>
        `;

        elements.forecast.appendChild(card);
    });
}

elements.form.addEventListener("submit", (event) => {
    event.preventDefault();

    const city = elements.input.value.trim();

    if (city.length < 2) {
        showError("Digite pelo menos 2 caracteres para pesquisar.");
        elements.input.focus();
        return;
    }

    searchCity(city);
});

elements.themeButton.addEventListener("click", toggleTheme);

loadTheme();
