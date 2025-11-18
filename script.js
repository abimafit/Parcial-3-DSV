// Precios de las categorías de boletos
        const PRECIOS = {
            vip: 50.00,
            butacas: 30.00,
            generales: 15.00
        };

        // Variables para almacenar los totales
        let totalVip = 0;
        let totalButacas = 0;
        let totalGenerales = 0;
        let totalVentas = 0;

        // Elementos del DOM
        const form = document.getElementById('venta-form');
        const nombreInput = document.getElementById('nombre');
        const vipInput = document.getElementById('vip');
        const butacasInput = document.getElementById('butacas');
        const generalesInput = document.getElementById('generales');

        // Elementos para mostrar los totales
        const totalVipElement = document.getElementById('total-vip');
        const totalButacasElement = document.getElementById('total-butacas');
        const totalGeneralesElement = document.getElementById('total-generales');
        const totalGeneralElement = document.getElementById('total-general');
        
        // Elementos de estadísticas
        const statVip = document.getElementById('stat-vip');
        const statButacas = document.getElementById('stat-butacas');
        const statGenerales = document.getElementById('stat-generales');

        // Notificación
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notification-text');

        // Inicializar la aplicación
        document.addEventListener('DOMContentLoaded', function() {
            // Agregar evento al formulario
            form.addEventListener('submit', procesarVenta);
            
            // Actualizar resumen inicial
            actualizarResumen();
            
            console.log('Sistema de venta de boletos inicializado correctamente');
        });

        /**
         * Procesa la venta de boletos cuando se envía el formulario
         * @param {Event} event - El evento de envío del formulario
         */
        function procesarVenta(event) {
            event.preventDefault();
            
            // Validar los datos del formulario
            if (!validarFormulario()) {
                return;
            }
            
            // Obtener los valores del formulario
            const nombre = nombreInput.value.trim();
            const vip = parseInt(vipInput.value) || 0;
            const butacas = parseInt(butacasInput.value) || 0;
            const generales = parseInt(generalesInput.value) || 0;
            
            // Calcular total de la venta actual
            const totalVenta = (vip * PRECIOS.vip) + (butacas * PRECIOS.butacas) + (generales * PRECIOS.generales);
            
            // Actualizar los totales acumulados
            totalVip += vip;
            totalButacas += butacas;
            totalGenerales += generales;
            totalVentas += totalVenta;
            
            // Actualizar la interfaz
            actualizarResumen();
            
            // Mostrar notificación de éxito
            mostrarNotificacion(`Venta procesada para <strong>${nombre}</strong>. Total: <strong>$${totalVenta.toFixed(2)}</strong>`);
            
            // Reiniciar el formulario
            form.reset();
        }

        /**
         * Valida los datos del formulario antes de procesar la venta
         * @returns {boolean} True si el formulario es válido, False en caso contrario
         */
        function validarFormulario() {
            const nombre = nombreInput.value.trim();
            const vip = parseInt(vipInput.value) || 0;
            const butacas = parseInt(butacasInput.value) || 0;
            const generales = parseInt(generalesInput.value) || 0;
            
            // Validar que se haya ingresado un nombre
            if (nombre === '') {
                mostrarNotificacion('Por favor, ingrese el nombre del cliente.', 'error');
                nombreInput.focus();
                return false;
            }
            
            // Validar que se haya ingresado al menos un boleto
            if (vip === 0 && butacas === 0 && generales === 0) {
                mostrarNotificacion('Por favor, seleccione al menos un boleto.', 'error');
                vipInput.focus();
                return false;
            }
            
            // Validar que las cantidades sean números válidos
            if (isNaN(vip) || isNaN(butacas) || isNaN(generales)) {
                mostrarNotificacion('Por favor, ingrese cantidades válidas para los boletos.', 'error');
                return false;
            }
            
            // Validar que las cantidades no sean negativas
            if (vip < 0 || butacas < 0 || generales < 0) {
                mostrarNotificacion('Las cantidades de boletos no pueden ser negativas.', 'error');
                return false;
            }
            
            return true;
        }

        /**
         * Actualiza la sección de resumen con los totales actuales
         */
        function actualizarResumen() {
            // Calcular total de boletos
            const totalBoletos = totalVip + totalButacas + totalGenerales;
            
            // Actualizar los elementos del DOM
            totalVipElement.textContent = `${totalVip} boletos - $${(totalVip * PRECIOS.vip).toFixed(2)}`;
            totalButacasElement.textContent = `${totalButacas} boletos - $${(totalButacas * PRECIOS.butacas).toFixed(2)}`;
            totalGeneralesElement.textContent = `${totalGenerales} boletos - $${(totalGenerales * PRECIOS.generales).toFixed(2)}`;
            totalGeneralElement.textContent = `${totalBoletos} boletos - $${totalVentas.toFixed(2)}`;
            
            // Actualizar estadísticas
            statVip.textContent = totalVip;
            statButacas.textContent = totalButacas;
            statGenerales.textContent = totalGenerales;
            
            // Añadir efecto visual al actualizar
            animarActualizacionResumen();
        }

        /**
         * Añade efectos de animación al actualizar el resumen
         */
        function animarActualizacionResumen() {
            const elementosResumen = [
                totalVipElement, 
                totalButacasElement, 
                totalGeneralesElement, 
                totalGeneralElement
            ];
            
            elementosResumen.forEach(elemento => {
                elemento.style.transform = 'scale(1.05)';
                elemento.style.transition = 'transform 0.3s ease';
                
                setTimeout(() => {
                    elemento.style.transform = 'scale(1)';
                }, 300);
            });
        }

        /**
         * Muestra una notificación
         * @param {string} mensaje - El mensaje a mostrar
         * @param {string} tipo - El tipo de notificación (éxito o error)
         */
        function mostrarNotificacion(mensaje, tipo = 'success') {
            // Cambiar el color según el tipo
            if (tipo === 'error') {
                notification.style.background = 'var(--secondary)';
                notification.innerHTML = `<i class="fas fa-exclamation-circle"></i> <span id="notification-text">${mensaje}</span>`;
            } else {
                notification.style.background = 'var(--success)';
                notification.innerHTML = `<i class="fas fa-check-circle"></i> <span id="notification-text">${mensaje}</span>`;
            }
            
            // Mostrar notificación
            notification.classList.add('show');
            
            // Ocultar después de 4 segundos
            setTimeout(() => {
                notification.classList.remove('show');
            }, 4000);
        }