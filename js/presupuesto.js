/**
    Validación y cálculo de presupuesto
 * 
 * Este script valida los datos del formulario y calcula el presupuesto
 * en tiempo real según las opciones seleccionadas.
 */

document.addEventListener('DOMContentLoaded', function() {
 
    // SERVICIOS DISPONIBLES (PRODUCTO)
 
    const servicios = [
        { id: 'solar', nombre: 'Paneles solares fotovoltaicos', precio: 3500 },
        { id: 'bomba', nombre: 'Bomba de calor aerotérmica', precio: 4200 },
        { id: 'ventilacion', nombre: 'Ventilación con recuperación', precio: 2800 },
        { id: 'aislamiento', nombre: 'Mejora de aislamiento térmico', precio: 1800 }
    ];

   
    // ELEMENTOS DEL DOM
    
    const listaServicios = document.getElementById('lista-servicios');
    const subtotalValor = document.getElementById('subtotal-valor');
    const descuentoValor = document.getElementById('descuento-valor');
    const extrasValor = document.getElementById('extras-valor');
    const totalValor = document.getElementById('total-valor');
    const botonEnviar = document.getElementById('boton-enviar');
    const botonReset = document.getElementById('boton-reset');
    const formulario = document.getElementById('formulario-presupuesto');
    const mensajeExito = document.getElementById('mensaje-exito');
    const formularioContenedor = document.getElementById('formulario-contenedor');

    // Campos de validación
    const campoNombre = document.getElementById('nombre');
    const campoApellidos = document.getElementById('apellidos');
    const campoTelefono = document.getElementById('telefono');
    const campoEmail = document.getElementById('email');
    const campoPlazo = document.getElementById('plazo');
    const campoPolitica = document.getElementById('politica');

    // Checkboxes de extras
    const extraMantenimiento = document.getElementById('extra-mantenimiento');
    const extraGarantia = document.getElementById('extra-garantia');
    const extraMonitoring = document.getElementById('extra-monitoring');

    // Estado del formulario
    let serviciosSeleccionados = [];

 
    // RENDERIZAR SERVICIOS
 
    servicios.forEach(serv => {
        const div = document.createElement('div');
        div.className = 'servicio-item';
        div.innerHTML = `
            <span>${serv.nombre}</span>
            <strong>${serv.precio} €</strong>
        `;
        div.addEventListener('click', function() {
            const index = serviciosSeleccionados.indexOf(serv);
            if (index === -1) {
                serviciosSeleccionados.push(serv);
                this.classList.add('selected');
            } else {
                serviciosSeleccionados.splice(index, 1);
                this.classList.remove('selected');
            }
            calcularPresupuesto();
            validarFormulario();
        });
        listaServicios.appendChild(div);
    });
        // CALCULAR PRESUPUESTO

        function calcularPresupuesto() {
        // 1. Subtotal (productos seleccionados)
        const subtotal = serviciosSeleccionados.reduce((sum, serv) => sum + serv.precio, 0);

        // 2. Descuento según plazo
        const plazo = parseInt(campoPlazo.value) || 0;
        let porcentajeDescuento = 0;
        if (plazo >= 18) {
            porcentajeDescuento = 10; // 10% descuento
        } else if (plazo >= 12) {
            porcentajeDescuento = 5; // 5% descuento
        }
        const descuento = subtotal * (porcentajeDescuento / 100);

        // 3. Extras
        let extras = 0;
        if (extraMantenimiento.checked) extras += 150;
        if (extraGarantia.checked) extras += 200;
        if (extraMonitoring.checked) extras += 100;

        // 4. Total final
        const total = subtotal - descuento + extras;

        // 5. Actualizar vista
        subtotalValor.textContent = `${subtotal} €`;
        descuentoValor.textContent = `-${descuento} € (${porcentajeDescuento}%)`;
        extrasValor.textContent = `+${extras} €`;
        totalValor.textContent = `${total} €`;
    }
    // VALIDACIONES

    // Validar nombre: solo letras, máx 15 chars
    function validarNombre() {
        const valor = campoNombre.value.trim();
        const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        const valido = regex.test(valor) && valor.length <= 15;
        document.getElementById('error-nombre').style.display = valido ? 'none' : 'block';
        return valido;
    }

    // Validar apellidos: solo letras, máx 40 chars
    function validarApellidos() {
        const valor = campoApellidos.value.trim();
        const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        const valido = regex.test(valor) && valor.length <= 40;
        document.getElementById('error-apellidos').style.display = valido ? 'none' : 'block';
        return valido;
    }

    // Validar teléfono: solo números, máx 9 dígitos
    function validarTelefono() {
        const valor = campoTelefono.value.trim();
        const regex = /^[0-9]+$/;
        const valido = regex.test(valor) && valor.length <= 9 && valor.length > 0;
        document.getElementById('error-telefono').style.display = valido ? 'none' : 'block';
        return valido;
    }

    // Validar email
    function validarEmail() {
        const valor = campoEmail.value.trim();
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const valido = regex.test(valor);
        document.getElementById('error-email').style.display = valido ? 'none' : 'block';
        return valido;
    }

    // Validar plazo
    function validarPlazo() {
        const valor = parseInt(campoPlazo.value);
        const valido = valor >= 1 && valor <= 24;
        document.getElementById('error-plazo').style.display = valido ? 'none' : 'block';
        return valido;
    }

    // Validar política
    function validarPolitica() {
        const valido = campoPolitica.checked;
        document.getElementById('error-politica').style.display = valido ? 'none' : 'block';
        return valido;
    }

    // Validar todo el formulario
    function validarFormulario() {
        const nombreValido = validarNombre();
        const apellidosValido = validarApellidos();
        const telefonoValido = validarTelefono();
        const emailValido = validarEmail();
        const plazoValido = validarPlazo();
        const politicaValido = validarPolitica();
        const serviciosValidos = serviciosSeleccionados.length > 0;

        const todoValido = nombreValido && apellidosValido && telefonoValido && 
                          emailValido && plazoValido && politicaValido && serviciosValidos;

        botonEnviar.disabled = !todoValido;
        return todoValido;
    }
    // EVENT LISTENERS

    // Validación en tiempo real
    campoNombre.addEventListener('input', () => { validarNombre(); validarFormulario(); });
    campoApellidos.addEventListener('input', () => { validarApellidos(); validarFormulario(); });
    campoTelefono.addEventListener('input', () => { validarTelefono(); validarFormulario(); });
    campoEmail.addEventListener('input', () => { validarEmail(); validarFormulario(); });
    campoPlazo.addEventListener('input', () => { validarPlazo(); calcularPresupuesto(); validarFormulario(); });
    campoPolitica.addEventListener('change', () => { validarPolitica(); validarFormulario(); });

    // Extras actualizan presupuesto
    extraMantenimiento.addEventListener('change', calcularPresupuesto);
    extraGarantia.addEventListener('change', calcularPresupuesto);
    extraMonitoring.addEventListener('change', calcularPresupuesto);

    // ENVÍO DEL FORMULARIO

    formulario.addEventListener('submit', function(e) {
        e.preventDefault();

        if (validarFormulario()) {
            // Simular envío
            console.log('Presupuesto solicitado:', {
                servicios: serviciosSeleccionados,
                plazo: campoPlazo.value,
                extras: {
                    mantenimiento: extraMantenimiento.checked,
                    garantia: extraGarantia.checked,
                    monitoring: extraMonitoring.checked
                },
                datos: {
                    nombre: campoNombre.value,
                    apellidos: campoApellidos.value,
                    telefono: campoTelefono.value,
                    email: campoEmail.value,
                    mensaje: document.getElementById('mensaje').value
                }
            });

            formularioContenedor.style.display = 'none';
            mensajeExito.style.display = 'block';
        }
    });

    // RESETEAR FORMULARIO

    if (botonReset) {
        botonReset.addEventListener('click', function() {
            serviciosSeleccionados = [];
            document.querySelectorAll('.servicio-item').forEach(item => {
                item.classList.remove('selected');
            });
            calcularPresupuesto();
            validarFormulario();
        });
    }
    // INICIALIZAR

    calcularPresupuesto();
    validarFormulario();
});