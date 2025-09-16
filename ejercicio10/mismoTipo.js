// Crea una función que reciba un array y 
// retorne true si todos los elementos son del mismo tipo (number, string, etc.), 
// o false si hay mezclas.

export function mismoTipo(array) {
  // 1. Si el array está vacío retornamos false (o true si prefieres)
  if (array.length === 0) return false;

  // 2. Tomamos el tipo del primer elemento
  const tipo = typeof array[0];

  // 3. Comprobamos que todos los elementos sean del mismo tipo
  for (const elemento of array) {
    if (typeof elemento !== tipo) {
      return false; // Si uno es diferente, retornamos false
    }
  }

  // 4. Si todos son iguales retornamos true
  return true;
}