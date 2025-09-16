// Encontrar el número faltante
//Crea una función que reciba un array de números consecutivos
// del 1 al N con un número faltante, y retorne cuál es el número que falta.
//Ejemplo: [1, 2, 4, 5] → retorna 3

export function numeroFaltante(arr) {
  // Suponemos que los números son del 1 al N,
  // entonces N = arr.length + 1 (porque falta uno)
  const n = arr.length + 1;

  // Recorremos desde 1 hasta N para ver cuál falta
  for (let i = 1; i <= n; i++) {
    // Si el número i no está en el array, lo devolvemos
    if (!arr.includes(i)) return i;
  }
}