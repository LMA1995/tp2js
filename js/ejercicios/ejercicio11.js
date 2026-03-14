/*Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor. *
 */
const nombre1 = prompt("Ingrese el nombre de la primer persona");
const edad1 = parseInt(prompt("Ingrese la edad de la primer persona"));
const nombre2 = prompt("Ingrese el nombre de la segunda persona");
const edad2 = parseInt(prompt("Ingrese la edad de la segunda persona"));
const nombre3 = prompt("Ingrese el nombre de la tercer persona");
const edad3 = parseInt(prompt("Ingrese la edad de la tercera persona"));
let mayor = Math.max(edad1, edad2, edad3);

switch (mayor) {
  case edad1:
    document.writeln(`El mayor es ${nombre1} con : ${edad1} años`);

    break;
  case edad2:
    document.writeln(`El mayor es ${nombre2} con : ${edad2} años`);

    break;
  case edad3:
    document.writeln(`El mayor es ${nombre3} con : ${edad3} años`);

    break;

  default:
    break;
}
