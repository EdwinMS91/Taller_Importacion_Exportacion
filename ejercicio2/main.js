// Importamos la función obtenerIniciales desde iniciales.js
import { obtenerIniciales } from './iniciales.js';

// Definimos la función main
function main() {
  // String con el nombre completo de ejemplo
  const nombreCompleto = 'Juan Carlos Pérez';

  // Obtenemos las iniciales usando la función
  const iniciales = obtenerIniciales(nombreCompleto);

  // Mostramos el resultado en consola
  console.log("Las iniciales son: " + iniciales );
}

// Llamamos a main al final
main();