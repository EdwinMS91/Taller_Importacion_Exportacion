// Importamos la función analizarNotas
import { analizarNotas } from './notas.js';

// Definimos la función main
function main() {
  // Array de ejemplo con nombre y nota
  const estudiantes = [
    { nombre: "Ana", nota: 3.5 },
    { nombre: "Luis", nota: 4.8 },
    { nombre: "Pedro", nota: 2.9 }
  ];

  // Llamamos a la función para obtener el promedio y aprobados
  const resultado = analizarNotas(estudiantes);

  // Mostramos el resultado
  console.log(resultado);
  // Salida esperada: { promedio: 3.733333..., aprobados: [ 'Ana', 'Luis' ] }
}

// Llamamos a main al final
main();