// Crea una función que reciba un número y
//  retorne true si es capicúa (se lee igual al revés), o false si no lo es.

export function esCapicua(numero) {
  // 1. Convertimos el número a string
  const str = String(numero);

  // 2. Invertimos la cadena
  const invertida = str.split('').reverse().join('');

  // 3. Comparamos la cadena original con la invertida
  return str === invertida;
}