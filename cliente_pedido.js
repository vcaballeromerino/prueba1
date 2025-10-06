let carrito = [];
let mesaSeleccionada = null;
const IMPUESTO = 0.18; // 18%

const listaCarrito = document.getElementById('lista-carrito');
const subtotalSpan = document.getElementById('subtotal-carrito');
const impuestosSpan = document.getElementById('impuestos-carrito');
const totalCarritoSpan = document.getElementById('total-carrito');
const btnEnviar = document.getElementById('btn-enviar');
const opcionesPagoDiv = document.getElementById('opciones-pago-div');
const btnFacturaCliente = document.getElementById('btn-factura-cliente');

// Generar opciones para las 30 mesas
(function generarOpcionesMesa() {
    const selector = document.getElementById('selector-mesa');
    for (let i = 1; i <= 30; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `Mesa ${i}`;
        selector.appendChild(option);
    }
})();

function seleccionarMesa() {
    mesaSeleccionada = document.getElementById('selector-mesa').value;
    actualizarBotonEnviar();
}

function actualizarBotonEnviar() {
    btnEnviar.disabled = carrito.length === 0 || !mesaSeleccionada;
}

function actualizarCalculos() {
    let subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    let impuestos = subtotal * IMPUESTO;
    let total = subtotal + impuestos;

    subtotalSpan.textContent = subtotal.toFixed(2);
    impuestosSpan.textContent = impuestos.toFixed(2);
    totalCarritoSpan.textContent = total.toFixed(2);

    listaCarrito.innerHTML = '';
    carrito.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.cantidad}x ${item.nombre} (S/${(item.precio * item.cantidad).toFixed(2)})`;
        listaCarrito.appendChild(li);
    });

    actualizarBotonEnviar();
}

function agregarAlCarrito(id, nombre, precio) {
    const itemExistente = carrito.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        carrito.push({ id, nombre, precio, cantidad: 1 });
    }

    opcionesPagoDiv.style.display = 'none'; // Ocultar pagos al modificar pedido
    btnFacturaCliente.style.display = 'none';
    actualizarCalculos();
}

function enviarPedido() {
    if (carrito.length > 0 && mesaSeleccionada) {
        // =================================================================
        // *** SIMULACIÓN DEL BACKEND (SERVER) ***
        // Aquí el JS enviaría la orden al servidor (usando fetch o Axios).
        // El servidor notificaría al Dashboard de Gestión en tiempo real.
        // =================================================================
        
        alert(`Pedido enviado para la Mesa ${mesaSeleccionada}. Total: S/${totalCarritoSpan.textContent}. ¡Listo para pagar!`);
        
        opcionesPagoDiv.style.display = 'block';
        btnEnviar.disabled = true; // Bloquear envío duplicado
    } else {
        alert("Por favor, selecciona una mesa y añade ítems al carrito.");
    }
}

function procesarPago(metodo) {
    const total = parseFloat(totalCarritoSpan.textContent);
    
    // =================================================================
    // *** SIMULACIÓN DE API DE PAGOS ***
    // 1. El servidor se comunica con Yape/Stripe/etc.
    // 2. Se espera la confirmación del pago.
    // =================================================================
    
    alert(`SIMULACIÓN: Procesando pago de S/${total.toFixed(2)} vía ${metodo}.`);
    
    // Simulación de pago exitoso (después de 2 segundos)
    setTimeout(() => {
        alert("Pago exitoso! El personal fue notificado. Puedes ver tu factura.");
        
        // SIMULACIÓN: Notificar al servidor que el pago está hecho
        // El servidor actualizaría la mesa en el Dashboard a "Pagado" (gestion_dashboard.js)
        
        opcionesPagoDiv.style.display = 'none';
        btnFacturaCliente.style.display = 'block';
    }, 2000); 
}

function simularFacturaCliente() {
    // =================================================================
    // *** SIMULACIÓN DE PDF ***
    // window.open('enlace_a_la_factura.pdf', '_blank');
    // =================================================================
    alert("SIMULACIÓN: Se abriría la boleta/factura en formato PDF en una nueva pestaña para su descarga/impresión.");
    
    // Limpiar después de la factura
    carrito = [];
    actualizarCalculos();
    btnFacturaCliente.style.display = 'none';
    document.getElementById('selector-mesa').value = '';
    seleccionarMesa();
}

// Inicialización
actualizarCalculos();