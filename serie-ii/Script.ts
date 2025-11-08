//ejercicio 1
class Alumno {
  nombre: string;
  edad: number;
  curso: string;

  constructor(nombre: string, edad: number, curso: string) {
    this.nombre = nombre;
    this.edad = edad;
    this.curso = curso;
  }

  // Ejercicio 2
  // Método para crear un nuevo alumno
  static crear(nombre: string, edad: number, curso: string): Alumno {
    return new Alumno(nombre, edad, curso);
  }

  // Método para obtener el alumno
  obtenerDetalles(): string {
    return `Alumno: ${this.nombre}, Edad: ${this.edad}, Curso: ${this.curso}`;
  }
}

// Ejercicio 3
//creación de la lista
let listaAlumnos: Alumno[] = [];

// 10 registros
const nombresBase = ["Carlos", "Ana", "Zoe", "Beatriz", "Daniel", "Elena", "Felipe", "Gabriela", "Hugo", "Irene"];
for (let i = 0; i < 10; i++) {
  // Usamos el método estático 'crear'
  const nuevoAlumno = Alumno.crear(nombresBase[i], 20 + i, "Desarrollo Web");
  listaAlumnos.push(nuevoAlumno);
}

console.log("lista inicial");
// lista 
listaAlumnos.forEach(a => console.log(a.obtenerDetalles()));

// Ejercicio 4
// Ordenar por nombre
listaAlumnos.sort((a, b) => a.nombre.localeCompare(b.nombre));

console.log("lista ordenada por nombre");
listaAlumnos.forEach(a => console.log(a.obtenerDetalles()));

// Ejercicio 5
const primerEliminado = listaAlumnos.shift();
const ultimoEliminado = listaAlumnos.pop();

console.log("Registros Eliminados");
console.log("Primero eliminado:", primerEliminado?.obtenerDetalles());
console.log("Último eliminado:", ultimoEliminado?.obtenerDetalles());

console.log("Lista Final");
listaAlumnos.forEach(a => console.log(a.obtenerDetalles()));