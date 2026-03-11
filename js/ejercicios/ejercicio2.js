/*Escribir un programa que solicite una nota (número) de 0  a 10. Luego mostrar la calificación en un alert según los siguientes rangos de nota:

0-2: Muy deficiente
3-4: Insuficiente
5-6: Suficiente
7: Bien
8-9: Notable
10: Sobresaliente

Si ingreso un número que no esté dentro del rango de 0 a 10 mostrar un mensaje de “número erróneo”. Si el número ingresado no es válido mostrar el mensaje “Introduce un número válido”.
*/
let nota=0;
const pantalla=document.getElementById('pantalla');
do {
  nota = parseInt(prompt("Ingrese una nota de 0 a 10"));

  if(nota<0 || nota>10 || isNaN(nota) || nota===null)
  {
    alert('valor erroneo vuelve a ingresar un nuevo numero del 0 al 10');
    
  }

} while (nota < 0 || nota > 10 || isNaN(nota));
switch (nota) {
    case 0:
    case 1:
    case 2:
        pantalla.innerHTML=`Tu nota es ${nota} por lo tanto es muy deficiente`;
        
        break;
    case 3:
    case 4:
       pantalla.innerHTML=`Tu nota es ${nota} por lo tanto es  insuficiente`;
       break;
    case 5:
    case 6:
         pantalla.innerHTML=`Tu nota es ${nota} por lo tanto es  suficiente`;
         break;
    case 7:
        pantalla.innerHTML=`Tu nota es ${nota} por lo tanto esta  Bien`;
         break;
    case 8:
    case 9:
        pantalla.innerHTML=`Tu nota es ${nota} por lo tanto es  notable`;
         break;
    case 10:
        pantalla.innerHTML=`Tu nota es ${nota} por lo tanto es  sobresaliente`;
         break;

    



    default:

        break;
}