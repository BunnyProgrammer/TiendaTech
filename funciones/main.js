"use strict";

const productos = [
    { id: 1, nombre: "Teclado",  precio: 45000, categoria: "Periféricos", imagen: "imagenes/keyboard.jpg" },
    { id: 2, nombre: "Mouse Inalámbrico", precio: 18000, categoria: "Periféricos", imagen: "imagenes/mouse.jpg" },
    { id: 3, nombre: "Monitor",       precio: 120000, categoria: "Pantallas", imagen: "imagenes/monitor.jpg"   },
    { id: 4, nombre: "Auriculares",   precio: 25000, categoria: "Audio", imagen: "imagenes/auriculares.jpg"        },
    { id: 5, nombre: "Webcam",         precio: 32000, categoria: "Video", imagen: "imagenes/webcam.jpg"        },
    { id: 6, nombre: "Hub USB",         precio: 15000, categoria: "Accesorios", imagen: "imagenes/Hub tipo c.jpg"   },
];

let carrito = [];

function sanitizarTexto(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
}

function renderizarProductos() {
    const grid = document.getElementById("productGrid");

    const tarjetas = productos.map(producto => `
        <div class="col-md-4">
            <div class="card product-card h-100 shadow-sm">
                <img src="${producto.imagen}" class="card-img-top" alt="${sanitizarTexto(producto.nombre)}" style="height: 350px; object-fit:cover;">
                <div class="card-body">
                    <span class="badge bg-secondary mb-2">${sanitizarTexto(producto.categoria)}</span>
                    <h5 class="card-title">${sanitizarTexto(producto.nombre)}</h5>
                    <p class="card-text fw-bold text-success">$${producto.precio.toLocaleString("es-CL")}</p>
                </div>
                <div class="card-footer bg-white border-0">
                    <button class="btn btn-primary btn-sm w-100"
                            onclick="agregarAlCarrito(${producto.id})">
                        Agregar al carrito
                    </button>
                </div>
            </div>
        </div>
    `);

    grid.innerHTML = tarjetas.join("");
}

function agregarAlCarrito(idProducto) {
    const producto = productos.find(p => p.id === idProducto);
    if (!producto) return;

    const itemExistente = carrito.find(item => item.producto.id === idProducto);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ producto, cantidad: 1 });
    }

    actualizarContadorCarrito();
    mostrarNotificacion(`"${producto.nombre}" agregado al carrito ✓`);
}

function eliminarDelCarrito(idProducto) {
    carrito = carrito.filter(item => item.producto.id !== idProducto);
    actualizarContadorCarrito();
    renderizarCarrito();
}

function actualizarContadorCarrito() {
    const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    document.getElementById("cart-count").textContent = total;
}

function calcularTotal() {
    return carrito.reduce((acc, item) => acc + (item.producto.precio * item.cantidad), 0);
}

function renderizarCarrito() {
    const cartBody  = document.getElementById("cartBody");
    const cartTotal = document.getElementById("cartTotal");

    if (carrito.length === 0) {
        cartBody.innerHTML = "<p class='text-muted'>El carrito está vacío.</p>";
        cartTotal.textContent = "0";
        return;
    }

    const filas = carrito.map(item => `
        <div class="cart-item d-flex justify-content-between align-items-center">
            <div>
                <strong>${sanitizarTexto(item.producto.nombre)}</strong>
                <small class="text-muted d-block">x${item.cantidad} — $${(item.producto.precio * item.cantidad).toLocaleString("es-CL")}</small>
            </div>
            <button class="btn btn-outline-danger btn-sm"
                    onclick="eliminarDelCarrito(${item.producto.id})">✕</button>
        </div>
    `);

    cartBody.innerHTML = filas.join("");
    cartTotal.textContent = calcularTotal().toLocaleString("es-CL");
}

function checkout() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    carrito = [];
    actualizarContadorCarrito();
    renderizarCarrito();
    alert("Compra realizada.");
}

function mostrarNotificacion(mensaje) {
    let notif = document.getElementById("notificacion");
    if (!notif) {
        notif = document.createElement("div");
        notif.id = "notificacion";
        notif.className = "alert alert-success position-fixed bottom-0 end-0 m-3";
        notif.style.zIndex = "9999";
        document.body.appendChild(notif);
    }
    notif.textContent = mensaje;
    notif.classList.remove("d-none");
    setTimeout(() => notif.classList.add("d-none"), 2000);
}

function validarNombre(nombre) {
    if (nombre.trim().length < 2) return "El nombre debe tener al menos 2 caracteres.";
    return null;
}

function validarEmail(email) {
    if (email.trim() === "") return "Ingresar correo es obligatorio.";
    return null;
}

function mostrarError(inputId, errorId, mensaje) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (mensaje) {
        input.classList.add("is-invalid");
        error.textContent = mensaje;
    } else {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
        error.textContent = "";
    }
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("inputNombre").value;
    const email  = document.getElementById("inputEmail").value;

    const errorNombre = validarNombre(nombre);
    const errorEmail  = validarEmail(email);

    mostrarError("inputNombre", "errorNombre", errorNombre);
    mostrarError("inputEmail",  "errorEmail",  errorEmail);

    if (errorNombre || errorEmail) return; 
    try {
        const success = document.getElementById("formSuccess");
        success.innerHTML = `¡Gracias, <strong>${sanitizarTexto(nombre)}</strong>! Te suscribiste.`;
        success.classList.remove("d-none");
        this.reset();
        ["inputNombre", "inputEmail"].forEach(id => {
            document.getElementById(id).classList.remove("is-valid");
        });
        setTimeout(() => success.classList.add("d-none"), 3000);
    } catch (error) {
        console.error("Error al procesar el formulario:", error);
    }
});

document.getElementById("contactForm").addEventListener("keydown", function(e) {
    if (e.key === "Enter") this.dispatchEvent(new Event("submit"));
});

document.getElementById("cartModal").addEventListener("show.bs.modal", renderizarCarrito);

renderizarProductos();