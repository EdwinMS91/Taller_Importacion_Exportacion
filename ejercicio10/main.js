import { mismoTipo } from './mismoTipo.js';

function main() {
  // Arrays de ejemplo
  const arr1 = [1, 2, 3, 4];          // todos number
  const arr2 = ["a", "b", "c"];        // todos string
  const arr3 = [1, "b", true];         // mezcla

  // Llamamos la función importada
  console.log(mismoTipo(arr1)); // true
  console.log(mismoTipo(arr2)); // true
  console.log(mismoTipo(arr3)); // false
}

main();