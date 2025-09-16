//Crear un resumen de gastos
//Crea una función que reciba un objeto con varios gastos de una persona 
//(ej: { comida: 12000, transporte: 8000, entretenimiento: 10000 }) y retorne un objeto que diga:
//	Gasto total
//	Categoría con mayor gasto
//Retorna: { total: 30000, mayor: "comida" }

export function analizarGastos(gastos) {
  // Suma todos los valores del objeto gastos
  const total = Object.values(gastos).reduce((a, b) => a + b, 0);

  // Encuentra la categoría con mayor gasto
  const mayor = Object.keys(gastos).reduce((m, k) =>
    gastos[k] > gastos[m] ? k : m
  );

  // Devuelve un objeto con el total y la categoría mayor
  return { total, mayor };
}