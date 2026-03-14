/*7- Haz un script que escriba una pirámide inversa de los números del 1 al número que indique el usuario (no mayor de 50)  de la siguiente forma : (suponiendo que indica 30).

303030303030303030303030303030303030303030303030303030303030
2929292929292929292929292929292929292929292929292929292929
28282828282828282828282828282828282828282828282828282828
…..
333
22
1

*/ 
let continuar;

do {
    let filas=parseInt(prompt('Ingrese un numero de filas entre 1 y 50'));
    if(isNaN(filas)||filas<1 || filas>50)
    {
        alert('ingresaste un valor incorrecto')
    }
    else
    {
        for(let i=filas; i>=1;i--)
        {
            for(let rep=1; rep<=i; rep ++)
            {
                 document.writeln(i)
            }
            document.writeln('<br>');
            
        }
        
    }
     continuar=confirm('¿Desea ingresar otro valor?.');
    
} while (continuar);