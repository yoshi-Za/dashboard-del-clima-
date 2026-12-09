// Obtener los elementos del HTML
const weatherSection = document.getElementById("weather-section");

const cityName = document.getElementById("weather-city");
const cityRegion = document.getElementById("weather-region");

const weatherIcon = document.getElementById("weather-icon");
const temperature = document.getElementById("weather-temperature");
const description = document.getElementById("weather-description");

const wind = document.getElementById("weather-wind");
const time = document.getElementById("weather-time");

// Traducir los códigos del clima de Open-Meteo
function getWeatherDescription(code) {

    const weatherCodes = {
        0: ["Despejado"],
        1: ["Mayormente despejado"],
        2: ["Parcialmente nublado"],
        3: ["Nublado"],
        45: ["Niebla"],
        48: ["Niebla con escarcha"],
        51: ["Llovizna ligera"],
        53: ["Llovizna moderada"],
        55: ["Llovizna intensa"],
        61: ["Lluvia ligera"],
        63: ["Lluvia moderada"],
        65: ["Lluvia intensa"],
        71: ["Nieve ligera"],
        73: ["Nieve moderada"],
        75: ["Nieve intensa"],
        80: ["Chubascos ligeros"],
        81: ["Chubascos moderados"],
        82: ["Chubascos intensos"],
        95: ["Tormenta eléctrica"],
        96: ["Tormenta con granizo"],
        99: ["Tormenta intensa con granizo",]
    };

    return weatherCodes[code] || ["Clima desconocido"];
}

// Mostrar el clima en pantalla
export function renderWeather(city, weather) {

    const current = weather.current;

    const [weatherText, icon] =
        getWeatherDescription(current.weather_code);

    cityName.textContent = city.name;

    cityRegion.textContent =
        `${city.admin1 || ""} ${city.country || ""}`;

    weatherIcon.textContent = icon;

    temperature.textContent =
        `${Math.round(current.temperature_2m)} °C`;

    description.textContent = weatherText;

    wind.textContent =
        `Viento: ${current.wind_speed_10m} km/h`;

    time.textContent =
        `Última actualización: ${current.time.replace("T", " ")}`;

    weatherSection.hidden = false;
}