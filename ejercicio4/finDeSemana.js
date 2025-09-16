// Determinar si una fecha es fin de semana
//Crea una función que reciba una fecha en formato "YYYY-MM-DD"
// y retorne true si cae en sábado o domingo, o false en otro caso.
//Pista: Usa new Date() y getDay()

// Función que recibe una fecha "YYYY-MM-DD" y devuelve true si es sábado o domingo
export function esFinDeSemana(fecha) {
  // Creamos un objeto Date con la fecha recibida
  const d = new Date(fecha);

  // getDay() devuelve 0 para domingo, 6 para sábado
  const dia = d.getDay();

  // Retornamos true si es sábado (6) o domingo (0)
  return dia === 0 || dia === 6;
}