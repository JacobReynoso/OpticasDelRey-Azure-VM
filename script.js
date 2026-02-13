/**
 * script.js · Ópticas del Rey
 * Interactividad básica: mensajes dinámicos, cambio de contenido, manipulación del DOM.
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. BOTÓN "PROMOCIÓN DEL DÍA" (muestra mensaje dinámico)
    const promoBtn = document.getElementById('promoButton');
    if (promoBtn) {
        promoBtn.addEventListener('click', function() {
            alert('🎉 ¡OFERTA CONTADO! Descuento fijo de $500 MXN en cualquier lente. Válido en todas nuestras sucursales.');
        });
    }

    // 2. BOTÓN "VER DETALLE DE EXPERIENCIA" (cambia contenido visible)
    const toggleBtn = document.getElementById('toggleExperienciaBtn');
    const experienciaDetalle = document.getElementById('experienciaDetalle');
    if (toggleBtn && experienciaDetalle) {
        toggleBtn.addEventListener('click', function() {
            if (experienciaDetalle.style.display === 'none' || experienciaDetalle.style.display === '') {
                experienciaDetalle.style.display = 'block';
                toggleBtn.innerHTML = '<i class="bi bi-arrow-repeat"></i> Ocultar detalle';
            } else {
                experienciaDetalle.style.display = 'none';
                toggleBtn.innerHTML = '<i class="bi bi-arrow-repeat"></i> Ver detalle de experiencia';
            }
        });
    }

    // 3. BOTÓN "CAMBIAR A HORARIO EXTENDIDO" (simula promoción/horario)
    const horarioBtn = document.getElementById('cambiarHorarioBtn');
    const horarioTexto = document.getElementById('horarioTexto');
    let horarioNormal = true;
    if (horarioBtn && horarioTexto) {
        horarioBtn.addEventListener('click', function() {
            if (horarioNormal) {
                horarioTexto.innerHTML = 'Lun-Vie: 9:00 - 20:00, Sáb: 9:00 - 16:00 · Horario extendido';
                horarioBtn.innerHTML = '<i class="bi bi-clock"></i> Restaurar horario normal';
                horarioNormal = false;
            } else {
                horarioTexto.innerHTML = 'Lun-Vie: 9:00 - 18:00, Sáb: 9:00 - 14:00';
                horarioBtn.innerHTML = '<i class="bi bi-clock-history"></i> Cambiar a horario extendido';
                horarioNormal = true;
            }
        });
    }

    // 4. FORMULARIO DE PEDIDO (simula envío, muestra mensaje)
    const pedidoForm = document.getElementById('pedidoForm');
    const formRespuesta = document.getElementById('formRespuesta');

    if (pedidoForm && formRespuesta) {
        pedidoForm.addEventListener('submit', function(event) {
            event.preventDefault();  // Evita recargar la página

            // Validación rápida (los campos required ya actúan)
            const nombre = document.getElementById('nombre').value.trim();
            const direccion = document.getElementById('direccion').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const lente = document.getElementById('lente').value;

            if (!nombre || !direccion || !telefono || !lente) {
                formRespuesta.innerHTML = '<div class="alert alert-danger">❌ Por favor completa todos los campos obligatorios.</div>';
                return;
            }

            // Simular éxito en el pedido
            formRespuesta.innerHTML = `
                <div class="alert alert-success alert-dismissible fade show mt-2" role="alert">
                    <strong>✅ ¡Pedido recibido!</strong><br>
                    Gracias por confiar en Ópticas del Rey. 
                    Te contactaremos a la brevedad.<br>
                    <span class="fw-bold">Tiempo de entrega: 8 a 15 días hábiles.</span>
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;

            // Opcional: limpiar formulario
            // pedidoForm.reset();  // se puede descomentar si se desea limpiar
        });
    }

    // 5. INICIALIZACIÓN DE TOOLTIPS DE BOOTSTRAP (si se llegaran a usar)
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

});
