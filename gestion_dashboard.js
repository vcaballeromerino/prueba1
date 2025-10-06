// SIMULACIÓN DE LA BASE DE DATOS Y EL TIEMPO REAL
const NUM_MESAS = 30;
let mesas = [];
let mesaSeleccionada = null;

// Inicializa las 30 mesas con datos de prueba
function inicializarMesas() {
    for (let i = 1; i <= NUM_MESAS; i++) {
        const estadoInicial = (i % 5 === 0) ? 'pidiendo' : (i % 7 === 0) ? 'pendiente_pago' : 'libre';
        
        mesas.push({
            id: i,
            nombre: `Mesa ${i}`,
            estado: estadoInicial, // libre, pidiendo, pendiente_pago, pagado
            pagado: estadoInicial === 'pagado' || i % 10 === 0, // Simulación de algunas pagadas
            pedido: (estadoInicial !== 'libre') ? [
                { nombre: 'Lomo Saltado', cant: 1, precio: 12.50 }, 
                { nombre: 'Inca Kola', cant: 2, precio: 3.00 }
            ] : [],
            total: (estadoInicial !== 'libre') ? 18.50 : 0.00
        });
    }
}

// Renderiza los 30 cuadros de mesas en el grid
function renderizarMesas() {
    const container = document.getElementById('mesa-grid-container');
    container.innerHTML = '';
    mesas.forEach(mesa => {
        const div = document.createElement('div');
        // El estado 'pagado' sobrescribe el color si el pedido ya fue pagado
        const estadoVisual = mesa.pagado ? 'pagado' : mesa.estado;
        
        div.className = `mesa-card ${estadoVisual}`;
        div.onclick = () => abrirModal(mesa.id);
        
        div.innerHTML = `
            <h3>Mesa ${mesa.id}</h3>
            <p>${estadoVisual.toUpperCase().replace('_', ' ')}</p>
            ${mesa.total > 0 ? `<small>Total: S/${mesa.total.toFixed(2)}</small>` : ''}
        `;
        container.appendChild(div);
    });
}

// Abre el modal para ver detalles al hacer clic en un cuadro de mesa
function abrirModal(id) {
    mesaSeleccionada = mesas.find(m => m.id === id);
    if (!mesaSeleccionada) return;

    // Actualizar estado de pago en el modal
    const estadoPagoSpan = document.getElementById('modal-pago-estado');
    const btnFacturar = document.getElementById('btn-facturar');

    if (mesaSeleccionada.pagado) {
        estadoPagoSpan.textContent = 'PAGADO (Online)';
        estadoPagoSpan.classList.add('pagado-color');
        btnFacturar.disabled = false;
    } else {
        estadoPagoSpan.textContent = 'PENDIENTE';
        estadoPagoSpan.classList.remove('pagado-color');
        btnFacturar.disabled = true;
    }

    document.getElementById('modal-titulo').textContent = `Mesa ${mesaSeleccionada.id}`;
    document.getElementById('modal-estado').textContent = mesaSeleccionada.estado.toUpperCase().replace('_', ' ');
    document.getElementById('modal-total').textContent = mesaSeleccionada.total.toFixed(2);

    const lista = document.getElementById('modal-pedido-lista');
    lista.innerHTML = '';
    
    if (mesaSeleccionada.pedido.length > 0) {
        mesaSeleccionada.pedido.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.cant}x ${item.nombre} (S/${(item.cant * item.precio).toFixed(2)})`;
            lista.appendChild(li);
        });
    } else {
        lista.innerHTML = '<li>Sin pedidos activos.</li>';
    }

    document.getElementById('detalle-modal').style.display = 'block';
}

function cerrarModal() {
    document.getElementById('detalle-modal').style.display = 'none';
    mesaSeleccionada = null;
}

function imprimirYFacturar() {
    if (mesaSeleccionada && mesaSeleccionada.pagado) {
        // =================================================================
        // *** SIMULACIÓN DE FACTURACIÓN Y PDF ***
        // 1. Backend llama a la API de Facturación Electrónica (SUNAT/DIAN).
        // 2. Se genera el PDF.
        // 3. window.open('enlace_al_pdf', '_blank'); para ver/imprimir.
        // =================================================================
        alert(`SIMULACIÓN: Factura Electrónica generada e impresa en PDF para Mesa ${mesaSeleccionada.id}.`);
        
        // Simulación: Liberar la mesa después de facturar
        mesaSeleccionada.estado = 'libre';
        mesaSeleccionada.pedido = [];
        mesaSeleccionada.total = 0;
        mesaSeleccionada.pagado = false;
        
        cerrarModal();
        renderizarMesas();
    } else {
        alert("El pago aún no se ha completado. No se puede facturar.");
    }
}

// Inicialización
inicializarMesas();
renderizarMesas();