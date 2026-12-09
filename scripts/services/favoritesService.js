const FAVORITES_KEY = "weatherFavorites";
const MAX_FAVORITES = 3;

// Obtener las ciudades favoritas
export function getFavorites() {
    
    const favorites = localStorage.getItem(FAVORITES_KEY);

    return favorites ? JSON.parse(favorites) : [];
}

// Agregar una ciudad a favoritos
export function addFavorite(city) {

    let favorites = getFavorites();

    // Comprobar si ya existe
    const exists = favorites.some(
        item => item.id === city.id
    );

    if (exists) {
        return false;
    }

    // Comprobar el límite de favoritos
    if (favorites.length >= MAX_FAVORITES) {
        return false;
    }

    favorites.push(city);

    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
    );

    return true;
}

// Eliminar una ciudad de favoritos
export function removeFavorite(cityId) {

    let favorites = getFavorites();

    favorites = favorites.filter(
        item => item.id !== cityId
    );

    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
    );
}