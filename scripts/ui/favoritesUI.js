import {
    getFavorites,
    removeFavorite
} from "../services/favoritesService.js";

// Obtener el contenedor de favoritos
const favoritesContainer = document.getElementById(
    "favorites-list"
);

// Mostrar las ciudades favoritas
export function renderFavorites(onSelectCity) {

    const favorites = getFavorites();

    favoritesContainer.innerHTML = "";

    // Comprobar si no existen favoritos
    if (favorites.length === 0) {

        favoritesContainer.textContent =
            "Todavía no tienes ciudades favoritas.";

        return;
    }

    // Crear un elemento por cada ciudad
    favorites.forEach(city => {

        const favoriteItem = document.createElement("div");

        favoriteItem.classList.add("favorite-item");

        const cityName = document.createElement("span");

        cityName.textContent = `${city.name}, ${city.country}`;

        // Botón para consultar el clima
        const selectButton = document.createElement("button");

        selectButton.textContent = "Consultar";

        selectButton.addEventListener("click", () => {
            onSelectCity(city);
        });

        // Botón para eliminar de favoritos
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Eliminar";

        deleteButton.addEventListener("click", () => {

            removeFavorite(city.id);

            renderFavorites(onSelectCity);

        });

        favoriteItem.appendChild(cityName);
        favoriteItem.appendChild(selectButton);
        favoriteItem.appendChild(deleteButton);

        favoritesContainer.appendChild(favoriteItem);

    });
}
