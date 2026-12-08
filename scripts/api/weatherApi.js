
import { API_CONFIG } from "../config.js";

// Buscar una ciudad por su nombre
export async function searchCity(city) {
    const url = `${API_CONFIG.GEOCODING_URL}?name=${encodeURIComponent(city)}&count=5&language=es&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("No se pudo buscar la ciudad");
    }

    const data = await response.json();

    return data.results || [];
}

// Consultar el clima de una ciudad
export async function getWeather(latitude, longitude) {
    const url = `${API_CONFIG.WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("No se pudo obtener el clima");
    }

    const data = await response.json();

    return data;
}
