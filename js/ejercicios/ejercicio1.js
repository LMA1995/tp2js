/*
1- Escribir un programa que solicite la edad y si es mayor de 18 años mostrar un mensaje que ya puede conducir, si la edad ingresada no es un número válido indicarlo en un mensaje.
*/
const edad=parseInt(prompt('Ingrese su edad por favor'));
const pantalla=document.getElementById('pantalla');
if(edad<1 || isNaN(edad) || edad>90)
{
    pantalla.innerHTML=`Ingresaste un valor incorrecto`;
}
else if(edad>=18)
{
    pantalla.innerHTML=`Eres mayor de edad puedes conducir`
}
else
{
    pantalla.innerHTML='Eres menor no puedes conducir'
}