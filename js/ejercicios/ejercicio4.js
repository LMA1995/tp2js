/*Realiza un script que pida números hasta que se pulse “cancelar”. Si no es un número deberá indicarse con un «alert» y seguir pidiendo números. Al salir con “cancelar” deberá indicarse la suma total de los números introducidos.*/
let num;
let suma = 0;
let continuar;
const pantalla = document.getElementById("pantalla");
do {
  num = parseInt(prompt("Ingrese un numero"));
  if (isNaN(num)) {
    alert("Ingresaste un valor erroneo");
  } else {
   
    suma = suma + num;
    continuar = confirm("¿Desea seguir ingresando valores?.");
  }
} while (continuar);
pantalla.innerHTML = `El resultado de la suma de los numeros ingresados es ${suma}`;
