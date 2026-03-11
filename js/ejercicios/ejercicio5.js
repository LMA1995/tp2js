/*Realizar una página con un script que calcule el valor de la letra de un número de DNI (Documento nacional de identidad).

El algoritmo para calcular la letra del dni es el siguiente :

El número debe ser entre 0 y 99999999
Debemos calcular el resto de la división entera entre el número y el número 23.
Según el resultado, de 0 a 22, le corresponderá una letra de las siguientes:  (T, R, W, A, G, M, Y, F, P, D, X, B, N, J, Z, S, Q, V, H, L, C, K, E) 
Si lo introducido no es un número deberá indicarse con un alert y volver a preguntar.
*/
let dni;
let resto;
let continuar;
const pantalla = document.getElementById("pantalla");
do {
  dni = parseInt(prompt("Ingrese un DNI entre 0 y 99999999 "));
  if (isNaN(dni) || dni < 0 || dni > 99999999) {
    alert("Ingresaste un valor erroneo, intenta nuevamente");
  } else {
    resto = dni % 23;
    switch (resto) {
      case 0:
        alert(`El resto es ${resto} corresponde la letra: T `);
        break;
      case 1:
        alert(`El resto es ${resto} corresponde la letra: R`);
        break;
      case 2:
        alert(`El resto es ${resto} corresponde la letra: W `);
        break;
      case 3:
        alert(`El resto es ${resto} corresponde la letra: A`);
        break;
      case 4:
        alert(`El resto es ${resto} corresponde la letra: G `);
        break;
      case 5:
        alert(`El resto es ${resto} corresponde la letra: M`);
        break;
      case 6:
        alert(`El resto es ${resto} corresponde la letra: Y `);
        break;
      case 7:
        alert(`El resto es ${resto} corresponde la letra: F`);
        break;
      case 8:
        alert(`El resto es ${resto} corresponde la letra: P `);
        break;
      case 9:
        alert(`El resto es ${resto} corresponde la letra: D `);
        break;
      case 10:
        alert(`El resto es ${resto} corresponde la letra: X `);
        break;
      case 11:
        alert(`El resto es ${resto} corresponde la letra: B`);
        break;
      case 12:
        alert(`El resto es ${resto} corresponde la letra: N `);
        break;
      case 13:
        alert(`El resto es ${resto} corresponde la letra: J`);
        break;
      case 14:
        alert(`El resto es ${resto} corresponde la letra: Z `);
        break;
      case 15:
        alert(`El resto es ${resto} corresponde la letra: S`);
        break;
      case 16:
        alert(`El resto es ${resto} corresponde la letra: Q `);
        break;
      case 17:
        alert(`El resto es ${resto} corresponde la letra: V`);
        break;
      case 18:
        alert(`El resto es ${resto} corresponde la letra: H`);
        break;
      case 19:
        alert(`El resto es ${resto} corresponde la letra: L`);
        break;
      case 20:
        alert(`El resto es ${resto} corresponde la letra: C`);
        break;
      case 21:
        alert(`El resto es ${resto} corresponde la letra: K`);
        break;
      case 22:
        alert(`El resto es ${resto} corresponde la letra: E `);
        break;

      default:
        break;
    }
    continuar = confirm("¿Desea ingresar otro DNI?");
  }
} while (continuar);
