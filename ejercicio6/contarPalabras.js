// Crea una función que reciba una cadena de texto y retorne un objeto con el número de repeticiones de cada palabra.
//Ejemplo:
//"hola mundo hola js"
//→ { hola: 2, mundo: 1, js: 1 }

// Función que recibe un texto y devuelve un objeto con las repeticiones de cada palabra
export function contarPalabras(texto) {
  // Dividimos el texto en palabras (separando por espacios)
  const palabras = texto.split(' ');

  // Creamos un objeto vacío para contar
  const conteo = {};

  // Recorremos con for cada palabra
  for (let p of palabras) {
    // Convertimos a minúsculas para contar sin importar mayúsculas/minúsculas
    const palabra = p.toLowerCase();
    // Si no existe la palabra en el objeto, iniciamos en 0 y sumamos 1
    conteo[palabra] = (conteo[palabra] || 0) + 1;
  }

  // Retornamos el objeto con el conteo
  return conteo;
}