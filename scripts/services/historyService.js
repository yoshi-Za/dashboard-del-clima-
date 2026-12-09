
const HISTORY_KEY = "weatherHistory";

// Obtener el historial guardado
export function getHistory() {

    const history = localStorage.getItem(HISTORY_KEY);

    return history ? JSON.parse(history) : [];
}


// Guardar una ciudad en el historial
export function saveHistory(city) {

    let history = getHistory();

    // Evitar ciudades repetidas
    history = history.filter(item => item.id !== city.id);

    // Agregar la ciudad más reciente al inicio
    history.unshift(city);

    // Conservar solamente las últimas 5 ciudades
    history = history.slice(0, 5);

    // Guardar en LocalStorage
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}


// Eliminar todo el historial
export function clearHistory() {

    localStorage.removeItem(HISTORY_KEY);
}