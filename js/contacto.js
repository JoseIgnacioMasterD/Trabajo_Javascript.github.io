document.addEventListener('DOMContentLoaded', function() {
    // Coordenadas de tu oficina en Toledo (C/ Río Guadarrama, 77)
    const oficina = [39.8628, -4.0273];
    
    // Inicializar el mapa centrado en tu oficina
    const mapa = L.map('mapa').setView(oficina, 14);
    
    // Capa de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapa);
    
    // Marcador de tu oficina
    L.marker(oficina)
        .addTo(mapa)
        .bindPopup('<strong>S.E.S. Energía Sostenible</strong><br>C/ Río Guadarrama, 77<br>45007 Toledo')
        .openPopup();
    
    // Ocultar el formulario manual (no se necesita con geolocalización automática)
    const formularioRuta = document.querySelector('.ruta-formulario');
    if (formularioRuta) {
        formularioRuta.style.display = 'none';
    }
    
    // Función para calcular ruta desde tu oficina hasta la posición del usuario
    function calcularRuta(posicionUsuario) {
        // Limpiar rutas anteriores
        if (window.controlRuta) {
            mapa.removeControl(window.controlRuta);
        }
        
        // Crear control de routing con origen (tu oficina) y destino (usuario)
        window.controlRuta = L.Routing.control({
            waypoints: [
                L.latLng(oficina[0], oficina[1]),          // Tu oficina
                L.latLng(posicionUsuario.coords.latitude, posicionUsuario.coords.longitude)  // Usuario
            ],
            routeWhileDragging: true,
            showAlternatives: false,
            language: 'es',
            lineOptions: {
                styles: [
                    { color: '#007bff', opacity: 0.8, weight: 6 }
                ]
            }
        }).addTo(mapa);
        
        // Centrar el mapa en la ruta
        mapa.fitBounds(window.controlRuta.getWaypoints().map(wp => wp.latLng));
    }
    
    // Función de error de geolocalización
    function errorGeolocalizacion(error) {
        console.error('Error de geolocalización:', error);
        
        let mensaje = '';
        switch(error.code) {
            case error.PERMISSION_DENIED:
                mensaje = 'Permiso denegado. Por favor, permite el acceso a tu ubicación para ver la ruta.';
                break;
            case error.POSITION_UNAVAILABLE:
                mensaje = 'Ubicación no disponible. Intenta nuevamente.';
                break;
            case error.TIMEOUT:
                mensaje = 'Tiempo de espera agotado. Intenta nuevamente.';
                break;
            default:
                mensaje = 'Error al obtener tu ubicación.';
        }
        
        alert(mensaje);
    }
    
    // Solicitar geolocalización al cargar la página
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(calcularRuta, errorGeolocalizacion, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        });
    } else {
        alert('Tu navegador no soporta geolocalización.');
    }
});