import { palabraMasLarga } from './palabraMasLarga.js';

function main() {
  // Oración de ejemplo
  const oracion = "Estoy aprendiendo JavaScript básico constantemente";

  // Llamamos la función importada
  const resultado = palabraMasLarga(oracion);

  // Mostramos el resultado
  console.log("La palabra más larga es: " + resultado);
  // Debería mostrar: "constantemente"
}

main();