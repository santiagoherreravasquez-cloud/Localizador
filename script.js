/* script.js */
// Copia esto en script.jsunction updateInfo() {
const now = new Date();
document.getElementById("time").textContent = `Hora: ${now.toLocaleTimeString()}`;
document.getElementById("date").textContent = `Fecha: ${now.toLocaleDateString()}`;

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        document.getElementById("location").textContent = `Ubicación: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    });
} else {
    document.getElementById("location").textContent = "Ubicación no soportada";
}

setInterval(updateInfo, 1000);
updateInfo();
