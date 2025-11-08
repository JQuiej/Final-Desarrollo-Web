import * as readline from 'readline';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
  categoria?: string;
}

class Inventario {
  private productos: Producto[] = [];

  public agregarProducto(nuevoProducto: Producto): void {
    const existe = this.productos.find(p => p.id === nuevoProducto.id);
    if (existe) {
      console.log(`\n[ERROR] Ya existe un artículo con el CÓDIGO ${nuevoProducto.id}.`);
    } else {
      this.productos.push(nuevoProducto);
      console.log(`\n[OK] Artículo "${nuevoProducto.nombre}" registrado correctamente.`);
    }
  }

  public eliminarProducto(id: number): void {
    const longitudInicial = this.productos.length;
    this.productos = this.productos.filter(p => p.id !== id);

    if (this.productos.length < longitudInicial) {
      console.log(`\n[OK] Artículo con CÓDIGO ${id} eliminado del sistema.`);
    } else {
      console.log(`\n[ERROR] No se encontró ningún artículo con el CÓDIGO ${id}.`);
    }
  }

  public actualizarCantidad(id: number, nuevaCantidad: number): void {
    const producto = this.productos.find(p => p.id === id);

    if (producto) {
      producto.cantidad = nuevaCantidad;
      console.log(`\n[OK] El stock de "${producto.nombre}" (CÓD: ${id}) ahora es de ${nuevaCantidad} unidades.`);
    } else {
      console.log(`\n[ERROR] No se encontró el CÓDIGO ${id} para actualizar.`);
    }
  }

  public mostrarInventario(): void {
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

    this.productos.forEach(p => {
      // Formateo básico con padEnd para alinear columnas
      const cod = p.id.toString().padEnd(4);
      const nom = p.nombre.padEnd(15);
      const pre = ("Q" + p.precio.toFixed(2)).padEnd(8);
      const stock = p.cantidad.toString().padEnd(5);
      const cat = p.categoria || '---';
      
      console.log(`${cod} | ${nom} | ${pre} | ${stock} | ${cat}`);
    });
    console.log("-------------------------------------------------");
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const inventario = new Inventario();

function mostrarMenu() {
  console.log("\n-- Menu ---");
  console.log("[1] Registrar nuevo artículo");
  console.log("[2] Dar de baja artículo");
  console.log("[3] Ajustar stock (cantidad)");
  console.log("[4] Consultar inventario");
  console.log("[5] Salir del sistema");

  rl.question("Indica la operación a realizar: ", (opcion) => {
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
  rl.question("Ingrese CÓDIGO único: ", (idStr) => {
    rl.question("Nombre del ARTÍCULO: ", (nombre) => {
      rl.question("PRECIO unitario (Q): ", (precioStr) => {
        rl.question("Cantidad inicial (STOCK): ", (cantidadStr) => {
          rl.question("CATEGORÍA (Opcional): ", (categoria) => {
            
            const id = parseInt(idStr);
            const precio = parseFloat(precioStr);
            const cantidad = parseInt(cantidadStr);

            if (isNaN(id) || isNaN(precio) || isNaN(cantidad)) {
              console.log("\n Código, Precio y Stock deben ser valores numéricos.");
            } else {
              const nuevoProducto: Producto = {
                id,
                nombre,
                precio,
                cantidad,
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
  rl.question("Ingrese el CÓDIGO del artículo a eliminar: ", (idStr) => {
    const id = parseInt(idStr);
    if (isNaN(id)) {
      console.log("\n[ERROR] El código debe ser numérico.");
    } else {
      inventario.eliminarProducto(id);
    }
    mostrarMenu();
  });
}

function iniciarActualizarCantidad() {
  console.log("\n--- AJUSTE DE STOCK ---");
  rl.question("Ingrese el CÓDIGO del artículo: ", (idStr) => {
    rl.question("Ingrese el NUEVO STOCK total: ", (cantidadStr) => {
      
      const id = parseInt(idStr);
      const cantidad = parseInt(cantidadStr);

      if (isNaN(id) || isNaN(cantidad)) {
        console.log("\n[ERROR] Código y Stock deben ser valores numéricos.");
      } else {
        inventario.actualizarCantidad(id, cantidad);
      }
      mostrarMenu();
    });
  });
}

mostrarMenu();