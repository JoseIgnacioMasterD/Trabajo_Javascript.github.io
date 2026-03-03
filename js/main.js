/**
 * Gestión del tema claro/oscuro
 * 
 * Este script permite al usuario cambiar entre modo claro y modo oscuro.
 * La elección se guarda en el navegador (localStorage) para que persista
 * entre visitas.
 */

document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    const botonTema = document.getElementById('toggle-theme');
    
    if (!botonTema) return;

    // Comprobar tema guardado
    const temaGuardado = localStorage.getItem('tema');
    
    // Aplicar tema oscuro si está guardado
    if (temaGuardado === 'dark') {
        body.classList.add('dark-mode');
        botonTema.textContent = '☀️ Modo Claro';
    } else {
        body.classList.remove('dark-mode');
        botonTema.textContent = '🌙 Modo Oscuro';
    }

    // Toggle al hacer clic
    botonTema.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('tema', 'dark');
            botonTema.textContent = '☀️ Modo Claro';
        } else {
            localStorage.setItem('tema', 'light');
            botonTema.textContent = '🌙 Modo Oscuro';
        }
    });
});