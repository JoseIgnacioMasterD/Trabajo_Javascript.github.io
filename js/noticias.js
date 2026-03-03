/**
Carga y actualización automática de noticias desde JSON externo
 * 
 * Este script muestra noticias en index.html cargándolas desde un archivo JSON
 * externo mediante AJAX (fetch). Las noticias se actualizan automáticamente
 * cada 30 segundos (simulando "tiempo real").
 */

// Función para cargar noticias desde JSON externo
async function cargarNoticias() {
    const contenedor = document.getElementById('contenedor-noticias');
    if (!contenedor) return;

    try {
        // Petición AJAX al archivo JSON externo
        const response = await fetch('data/noticias.json');
        
        // Verificar que la respuesta sea correcta
        if (!response.ok) {
            throw new Error('Error al cargar el archivo de noticias');
        }
        
        // Parsear JSON
        const noticias = await response.json();
        
        // Limpiar contenedor
        contenedor.innerHTML = '';
        
        // Mostrar cada noticia
        noticias.forEach(noticia => {
            const div = document.createElement('div');
            div.className = 'noticia';
            div.innerHTML = `
                <h3>${noticia.titulo}</h3>
                <p><em>${noticia.fecha}</em></p>
                <p>${noticia.texto}</p>
            `;
            contenedor.appendChild(div);
        });
        
        // Actualizar timestamp
        actualizarTimestamp();
        
    } catch (error) {
        console.error('Error cargando noticias:', error);
        contenedor.innerHTML = `
            <p style="color: #ff6b6b;">⚠️ Error al cargar las noticias. Inténtalo más tarde.</p>
        `;
    }
}

// Función para actualizar la marca de tiempo
function actualizarTimestamp() {
    const seccionNoticias = document.getElementById('noticias-seccion');
    if (!seccionNoticias) return;
    
    let timestamp = document.getElementById('ultima-actualizacion');
    if (!timestamp) {
        timestamp = document.createElement('p');
        timestamp.id = 'ultima-actualizacion';
        timestamp.style.fontSize = '0.9em';
        timestamp.style.marginTop = '10px';
        timestamp.style.color = '#aaa';
        seccionNoticias.appendChild(timestamp);
    }
    
    const ahora = new Date();
    const hora = ahora.getHours().toString().padStart(2, '0');
    const minuto = ahora.getMinutes().toString().padStart(2, '0');
    const segundo = ahora.getSeconds().toString().padStart(2, '0');
    timestamp.textContent = `Última actualización: ${hora}:${minuto}:${segundo}`;
}

// Función para iniciar la actualización automática
function iniciarActualizacionAutomatica() {
    // Cargar noticias al iniciar
    cargarNoticias();
    
    // Actualizar cada 30 segundos (30.000 ms)
    setInterval(() => {
        cargarNoticias();
    }, 30000);
}

// Iniciar cuando la página esté lista
document.addEventListener('DOMContentLoaded', function() {
    iniciarActualizacionAutomatica();
});