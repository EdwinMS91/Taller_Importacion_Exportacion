// Generar reporte de calificaciones
// Crea una función que reciba un array de objetos tipo:
// [
//  { nombre: "Ana", nota: 3.5 },
//  { nombre: "Luis", nota: 4.8 },
//  { nombre: "Pedro", nota: 2.9 }]
//Y retorne:
//•	Promedio del grupo
//•	Lista de nombres aprobados (nota ≥ 3.0)
// Retorna: { promedio: 3.7, aprobados: ["Ana", "Luis"] }

// Función que recibe un array de objetos con nombre y nota
// y devuelve el promedio y lista de aprobados
export function analizarNotas(arr) {
 // Promedio del grupo con dos decimales
  const promedio = parseFloat(
    (arr.reduce((s, x) => s + x.nota, 0) / arr.length).toFixed(2)
  );

  // Lista de aprobados: filtramos por nota >= 3 y extraemos solo los nombres
  const aprobados = arr.filter(x => x.nota >= 3).map(x => x.nombre);

  // Devolvemos un objeto con promedio y aprobados
  return { promedio, aprobados };
}