//ejercicio 1
var Alumno = /** @class */ (function () {
    function Alumno(nombre, edad, curso) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }
    // Ejercicio 2
    // Método para crear un nuevo alumno
    Alumno.crear = function (nombre, edad, curso) {
        return new Alumno(nombre, edad, curso);
    };
    // Método para obtener el alumno
    Alumno.prototype.obtenerDetalles = function () {
        return "Alumno: ".concat(this.nombre, ", Edad: ").concat(this.edad, ", Curso: ").concat(this.curso);
    };
    return Alumno;
}());
// Ejercicio 3
//creación de la lista
var listaAlumnos = [];
// 10 registros
var nombresBase = ["Carlos", "Ana", "Zoe", "Beatriz", "Daniel", "Elena", "Felipe", "Gabriela", "Hugo", "Irene"];
for (var i = 0; i < 10; i++) {
    // Usamos el método estático 'crear'
    var nuevoAlumno = Alumno.crear(nombresBase[i], 20 + i, "Desarrollo Web");
    listaAlumnos.push(nuevoAlumno);
}
console.log("lista inicial");
// lista 
listaAlumnos.forEach(function (a) { return console.log(a.obtenerDetalles()); });
// Ejercicio 4
// Ordenar por nombre
listaAlumnos.sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
console.log("lista ordenada por nombre");
listaAlumnos.forEach(function (a) { return console.log(a.obtenerDetalles()); });
// Ejercicio 5
var primerEliminado = listaAlumnos.shift();
var ultimoEliminado = listaAlumnos.pop();
console.log("Registros Eliminados");
console.log("Primero eliminado:", primerEliminado === null || primerEliminado === void 0 ? void 0 : primerEliminado.obtenerDetalles());
console.log("Último eliminado:", ultimoEliminado === null || ultimoEliminado === void 0 ? void 0 : ultimoEliminado.obtenerDetalles());
console.log("Lista Final");
listaAlumnos.forEach(function (a) { return console.log(a.obtenerDetalles()); });
