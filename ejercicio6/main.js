// Importamos la función contarPalabras
import { contarPalabras } from './contarPalabras.js';

// Definimos la función main
function main() {
  // Cadena de ejemplo
  const texto = "Hola hola hola mundo mundo mundo";

  // Llamamos a la función contarPalabras
  const resultado = contarPalabras(texto);

  // Mostramos el resultado
  console.log(resultado);
  
}

// Llamamos a main al final
main();