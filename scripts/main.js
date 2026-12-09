import {
    searchCity,
    getWeather
} from "./api/weatherApi.js";

import {
    renderWeather
} from "./ui/weatherUI.js";

import {
    renderFavorites
} from "./ui/favoritesUI.js";

import {
    getHistory,
    saveHistory
} from "./services/historyService.js";

import {
    addFavorite
} from "./services/favoritesService.js";

// ======================================
// 1. OBTENER ELEMENTOS DEL HTML
// ======================================

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");

const cityResults = document.getElementById("city-results");
const cityResultsList = document.getElementById("city-results-list");

const historyList = document.getElementById("history-list");

const addFavoriteButton = document.getElementById("add-favorite-button");
const favoriteMessage = document.getElementById("favorite-message");

const temperatureUnit = document.getElementById("temperature-unit");

// ======================================
// 2. VARIABLES GENERALES
// ======================================

let selectedCity = null;

// ======================================
// 3. MOSTRAR MENSAJES
// ======================================

function showError(message) {

    errorMessage.textContent = message;
    errorMessage.hidden = false;

}

function hideError() {

    errorMessage.textContent = "";
    errorMessage.hidden = true;

}

function showLoading(active) {

    loadingMessage.hidden = !active;
    searchButton.disabled = active;

    searchButton.textContent = active
        ? "Buscando..."
        : "Buscar clima";

}


// ======================================
// 4. CONSULTAR EL CLIMA DE UNA CIUDAD
// ======================================

async function loadCityWeather(city) {

    hideError();

    try {

        showLoading(true);

        const weather = await getWeather(
            city.latitude,
            city.longitude
        );

        // Guardar la ciudad seleccionada
        selectedCity = city;

        // Mostrar el clima
        renderWeather(city, weather);

        // Guardar en el historial
        saveHistory(city);

        // Actualizar las listas
        renderHistory();
        renderFavorites(loadCityWeather);

        // Ocultar resultados de búsqueda
        cityResults.hidden = true;

        // Ocultar mensaje de favoritos
        favoriteMessage.hidden = true;

    } catch (error) {

        showError(
            "No fue posible consultar el clima. Inténtalo nuevamente."
        );

        console.error("Error al consultar el clima:", error);

    } finally {

        showLoading(false);

    }

}

// ======================================
// 5. BUSCAR UNA CIUDAD
// ======================================

searchForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const cityName = cityInput.value.trim();

    hideError();

    cityResults.hidden = true;

    if (cityName === "") {

        showError("Por favor, escribe el nombre de una ciudad.");

        return;
    }

    try {

        showLoading(true);

        const cities = await searchCity(cityName);

        if (cities.length === 0) {

            showError("No encontramos esa ciudad. Intenta con otro nombre.");

            return;
        }

        // Si solamente hay una coincidencia,
        // consultamos directamente su clima.
        if (cities.length === 1) {

            await loadCityWeather(cities[0]);

            return;
        }

        // Si hay varias coincidencias,
        // mostramos las opciones disponibles.
        showCityResults(cities);

    } catch (error) {

        showError("Ocurrió un problema al buscar la ciudad.");

        console.error("Error en la búsqueda:", error);

    } finally {

        showLoading(false);

    }

});


// ======================================
// 6. MOSTRAR RESULTADOS DE CIUDADES
// ======================================

function showCityResults(cities) {

    cityResultsList.innerHTML = "";

    cities.forEach(city => {

        const button = document.createElement("button");

        button.type = "button";

        button.classList.add("city-result-button");

        button.textContent =
            `${city.name}, ${city.admin1 || ""}, ${city.country}`;

        button.addEventListener("click", () => {

            loadCityWeather(city);

        });

        cityResultsList.appendChild(button);

    });

    cityResults.hidden = false;

}


// ======================================
// 7. MOSTRAR HISTORIAL
// ======================================

function renderHistory() {

    const history = getHistory();

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.textContent =
            "Todavía no has consultado ninguna ciudad.";

        return;
    }

    history.forEach(city => {

        const button = document.createElement("button");

        button.type = "button";

        button.classList.add("history-item");

        button.textContent =
            `${city.name}, ${city.country}`;

        button.addEventListener("click", () => {

            loadCityWeather(city);

        });

        historyList.appendChild(button);

    });

}


// ======================================
// 8. AGREGAR CIUDADES A FAVORITOS
// ======================================

addFavoriteButton.addEventListener("click", () => {

    if (!selectedCity) {

        favoriteMessage.textContent =
            "Primero debes consultar una ciudad.";

        favoriteMessage.hidden = false;

        return;
    }

    const saved = addFavorite(selectedCity);

    if (saved) {

        favoriteMessage.textContent =
            "¡Ciudad agregada a favoritos!";

        renderFavorites(loadCityWeather);

    } else {

        favoriteMessage.textContent =
            "La ciudad ya está guardada o alcanzaste el límite de 3 favoritos.";

    }

    favoriteMessage.hidden = false;

});


// ======================================
// 9. INICIALIZAR LA APLICACIÓN
// ======================================

function initializeApp() {

    renderHistory();

    renderFavorites(loadCityWeather);

}

initializeApp();
