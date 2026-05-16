// Base de datos de vehículos
const vehiculos = [
    { id: 1, nombre: "Ford Explorer 4x4", precio: 35990000, img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf" },
    { id: 2, nombre: "Jeep Wrangler Rubicon", precio: 42500000, img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d" },
    { id: 3, nombre: "Ferrari 488 Italia", precio: 210000000, img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888" },
    { id: 4, nombre: "Porsche 911 Turbo", precio: 125000000, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70" }
];

let carrito = [];

// Función para mostrar secciones
function mostrarSeccion(id) {
    document.querySelectorAll('.productos').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

// Renderizar catálogo de forma segura
function renderizarCatalogo() {
    const grid = document.getElementById("grid-vehiculos");
    grid.innerHTML = ""; // Limpieza inicial

    vehiculos.forEach(auto => {
        const div = document.createElement("div");
        div.className = "producto-item";

        // Usamos createElement y textContent por seguridad
        const img = document.createElement("img");
        img.src = auto.img;
        
        const h3 = document.createElement("h3");
        h3.textContent = auto.nombre;

        const pPrecio = document.createElement("p");
        pPrecio.className = "precio";
        pPrecio.textContent = `$${auto.precio.toLocaleString('es-CL')}`;

        const btn = document.createElement("button");
        btn.className = "btn-comprar";
        btn.textContent = "Comprar ahora";
        btn.onclick = () => realizarCompra(auto.id);

        div.append(img, h3, pPrecio, btn);
        grid.appendChild(div);
    });
}

// Lógica de Compra
function realizarCompra(idAuto) {
    const autoEncontrado = vehiculos.find(a => a.id === idAuto);
    carrito.push(autoEncontrado);
    actualizarInterfaz();
    alert(`¡Felicidades! Ha iniciado la compra de su ${autoEncontrado.nombre}`);
}

// Cancelar Compra
function cancelarCompra(index) {
    carrito.splice(index, 1);
    actualizarInterfaz();
}

// Actualizar tabla y contador
function actualizarInterfaz() {
    document.getElementById("contador-compras").textContent = carrito.length;
    const lista = document.getElementById("lista-pedidos");
    lista.innerHTML = "";

    let total = 0;

    carrito.forEach((auto, index) => {
        const tr = document.createElement("tr");
        
        tr.innerHTML = `
            <td>${auto.nombre}</td>
            <td>$${auto.precio.toLocaleString('es-CL')}</td>
            <td><span style="color: #2ed573">● Procesando</span></td>
            <td><button class="btn-cancelar" onclick="cancelarCompra(${index})">Cancelar</button></td>
        `;
        lista.appendChild(tr);
        total += auto.precio;
    });

    document.getElementById("total-compra").textContent = total > 0 ? `Total Inversión: $${total.toLocaleString('es-CL')}` : "";
}

// Inicializar
document.addEventListener("DOMContentLoaded", () => {
    renderizarCatalogo();
});