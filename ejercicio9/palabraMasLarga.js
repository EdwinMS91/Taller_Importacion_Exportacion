// Crea una función que reciba una oración y
//  retorne la palabra más larga que contenga.
// Ejemplo: "Estoy aprendiendo JavaScript básico" → "aprendiendo"

export function palabraMasLarga(oracion) {
  // 1. Convertimos la oración en un array de palabras
  const palabras = oracion.split(/\s+/);

  // 2. Inicializamos variable para guardar la palabra más larga
  let masLarga = "";

  // 3. Recorremos cada palabra
  for (const palabra of palabras) {
    // Si la palabra actual es más larga que masLarga, la reemplazamos
    if (palabra.length > masLarga.length) {
      masLarga = palabra;
    }
  }

  // 4. Retornamos la palabra más larga
  return masLarga;
}