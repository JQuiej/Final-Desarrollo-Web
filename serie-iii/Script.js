"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var Inventario = /** @class */ (function () {
    function Inventario() {
        this.productos = [];
    }
    Inventario.prototype.agregarProducto = function (nuevoProducto) {
        var existe = this.productos.find(function (p) { return p.id === nuevoProducto.id; });
        if (existe) {
            console.log("\n[ERROR] Ya existe un art\u00EDculo con el C\u00D3DIGO ".concat(nuevoProducto.id, "."));
        }
        else {
            this.productos.push(nuevoProducto);
            console.log("\n[OK] Art\u00EDculo \"".concat(nuevoProducto.nombre, "\" registrado correctamente."));
        }
    };
    Inventario.prototype.eliminarProducto = function (id) {
        var longitudInicial = this.productos.length;
        this.productos = this.productos.filter(function (p) { return p.id !== id; });
        if (this.productos.length < longitudInicial) {
            console.log("\n[OK] Art\u00EDculo con C\u00D3DIGO ".concat(id, " eliminado del sistema."));
        }
        else {
            console.log("\n[ERROR] No se encontr\u00F3 ning\u00FAn art\u00EDculo con el C\u00D3DIGO ".concat(id, "."));
        }
    };
    Inventario.prototype.actualizarCantidad = function (id, nuevaCantidad) {
        var producto = this.productos.find(function (p) { return p.id === id; });
        if (producto) {
            producto.cantidad = nuevaCantidad;
            console.log("\n[OK] El stock de \"".concat(producto.nombre, "\" (C\u00D3D: ").concat(id, ") ahora es de ").concat(nuevaCantidad, " unidades."));
        }
        else {
            console.log("\n[ERROR] No se encontr\u00F3 el C\u00D3DIGO ".concat(id, " para actualizar."));
        }
    };
    Inventario.prototype.mostrarInventario = function () {
        console.log("\n========================================");
        console.log("          INVENTARIO GENERAL");
        console.log("========================================");
        if (this.productos.length === 0) {
            console.log(" (El inventario está vacío actualmente)");
            console.log("========================================");
            return;
        }
        // Cabecera de la tabla simple
        console.log("COD. | ARTÍCULO        | PRECIO   | STOCK | CATEGORIA");
        console.log("-------------------------------------------------------");
        this.productos.forEach(function (p) {
            // Formateo básico con padEnd para alinear columnas
            var cod = p.id.toString().padEnd(4);
            var nom = p.nombre.padEnd(15);
            var pre = ("Q" + p.precio.toFixed(2)).padEnd(8);
            var stock = p.cantidad.toString().padEnd(5);
            var cat = p.categoria || '---';
            console.log("".concat(cod, " | ").concat(nom, " | ").concat(pre, " | ").concat(stock, " | ").concat(cat));
        });
        console.log("-------------------------------------------------");
    };
    return Inventario;
}());
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var inventario = new Inventario();
function mostrarMenu() {
    console.log("\n-- Menu ---");
    console.log("[1] Registrar nuevo artículo");
    console.log("[2] Dar de baja artículo");
    console.log("[3] Ajustar stock (cantidad)");
    console.log("[4] Consultar inventario");
    console.log("[5] Salir del sistema");
    rl.question("Indica la operación a realizar: ", function (opcion) {
        switch (opcion) {
            case '1':
                iniciarAgregarProducto();
                break;
            case '2':
                iniciarEliminarProducto();
                break;
            case '3':
                iniciarActualizarCantidad();
                break;
            case '4':
                inventario.mostrarInventario();
                mostrarMenu();
                break;
            case '5':
                console.log("\nCerrando sesión...");
                rl.close();
                break;
            default:
                console.log("\nOpción desconocida. Intente de nuevo.");
                mostrarMenu();
                break;
        }
    });
}
function iniciarAgregarProducto() {
    console.log("\n--- NUEVO REGISTRO ---");
    rl.question("Ingrese CÓDIGO único: ", function (idStr) {
        rl.question("Nombre del ARTÍCULO: ", function (nombre) {
            rl.question("PRECIO unitario (Q): ", function (precioStr) {
                rl.question("Cantidad inicial (STOCK): ", function (cantidadStr) {
                    rl.question("CATEGORÍA (Opcional): ", function (categoria) {
                        var id = parseInt(idStr);
                        var precio = parseFloat(precioStr);
                        var cantidad = parseInt(cantidadStr);
                        if (isNaN(id) || isNaN(precio) || isNaN(cantidad)) {
                            console.log("\n Código, Precio y Stock deben ser valores numéricos.");
                        }
                        else {
                            var nuevoProducto = {
                                id: id,
                                nombre: nombre,
                                precio: precio,
                                cantidad: cantidad,
                                categoria: categoria.trim() || undefined
                            };
                            inventario.agregarProducto(nuevoProducto);
                        }
                        mostrarMenu();
                    });
                });
            });
        });
    });
}
function iniciarEliminarProducto() {
    console.log("\n--- BAJA DE ARTÍCULO ---");
    rl.question("Ingrese el CÓDIGO del artículo a eliminar: ", function (idStr) {
        var id = parseInt(idStr);
        if (isNaN(id)) {
            console.log("\n[ERROR] El código debe ser numérico.");
        }
        else {
            inventario.eliminarProducto(id);
        }
        mostrarMenu();
    });
}
function iniciarActualizarCantidad() {
    console.log("\n--- AJUSTE DE STOCK ---");
    rl.question("Ingrese el CÓDIGO del artículo: ", function (idStr) {
        rl.question("Ingrese el NUEVO STOCK total: ", function (cantidadStr) {
            var id = parseInt(idStr);
            var cantidad = parseInt(cantidadStr);
            if (isNaN(id) || isNaN(cantidad)) {
                console.log("\n[ERROR] Código y Stock deben ser valores numéricos.");
            }
            else {
                inventario.actualizarCantidad(id, cantidad);
            }
            mostrarMenu();
        });
    });
}
mostrarMenu();
