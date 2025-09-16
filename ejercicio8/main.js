import { esCapicua } from './esCapicua.js';

function main() {
  // Probamos con dos números
  const num1 = 1221; // capicúa
  const num2 = 1234; // no capicúa
  const num3= 1551; // capicúa

  // Llamamos la función importada
  const resultado1 = esCapicua(num1);
  const resultado2 = esCapicua(num2);
  const resultado3 = esCapicua(num3);

  // Mostramos el resultado
  console.log(num1 + " es capicúa? " + resultado1); // true
  console.log(num2 + " es capicúa? " + resultado2); // false
  console.log(num3 + " es capicúa? " + resultado3); // true
}

main();