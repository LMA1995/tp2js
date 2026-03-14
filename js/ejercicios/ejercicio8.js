/*Crea script para generar pirámide siguiente con los números del 1 al número que indique el usuario (no mayor de 50) 

1
12
123
1234
12345
123456
……
*/
let continuar;

do {
    let filas=parseInt(prompt('Ingrese un numero de filas entre 1 y 50'));
    if(isNaN(filas)||filas<1 || filas>50)
    {
        alert('ingresaste un valor incorrecto');
    }
    else
    {
        for(let i=1; i<=filas;i++)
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