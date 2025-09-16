//Convertir segundos a formato HH:MM:SS
//Crea una función que reciba una cantidad de segundos y
// retorne una cadena con el tiempo formateado como "hh:mm:ss".
//Ejemplo: 3661 → "01:01:01"

export function formatearTiempo(segundosTotales) {
  // 1. Calculamos horas enteras
  const horas = Math.floor(segundosTotales / 3600);

  // 2. Calculamos los minutos restantes
  const minutos = Math.floor((segundosTotales % 3600) / 60);

  // 3. Calculamos los segundos restantes
  const segundos = segundosTotales % 60;

  // 4. Formateamos con dos dígitos (agregar 0 si es menor a 10)
  const hh = String(horas).padStart(2, '0');
  const mm = String(minutos).padStart(2, '0');
  const ss = String(segundos).padStart(2, '0');

  // 5. Retornamos la cadena final "hh:mm:ss"
  return `${hh}:${mm}:${ss}`;
}

