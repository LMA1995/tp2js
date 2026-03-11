/* Realiza un script que pida cadenas de texto  hasta que se pulse “cancelar”. Al salir con “cancelar” deben mostrarse todas las cadenas concatenadas con un guión */
let palabra='';
let fraseFinal='';
let continuar;
let pantalla= document.getElementById('pantalla')
do
{
    palabra=prompt('Ingrese una palabra o frase');
    if (palabra !== null) {
    fraseFinal += palabra + '-';
    continuar = confirm('¿Quieres seguir agregando palabras?');
  } else {
    continuar = false;
  }

}while(continuar)
pantalla.innerHTML=`El texto final ingresado es ${fraseFinal}`

