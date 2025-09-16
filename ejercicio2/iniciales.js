// Generar iniciales de un nombre completo
//Crea una función que reciba un string con el nombre completo de una persona
// y retorne sus iniciales en mayúsculas.
//Ejemplo: "sebastián andrés avidan" → "S.A.A"


// Función que recibe un nombre completo y devuelve las iniciales en mayúsculas
export function obtenerIniciales(nombre) {
  // Divide el nombre en palabras, toma la primera letra de cada palabra, la une y la pasa a mayúsculas
  return nombre
    .split(' ')
    .map(p => p[0])
    .join('')
    .toUpperCase();
}