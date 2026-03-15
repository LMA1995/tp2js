//Realiza un script que cuente el número de vocales que tiene un texto.
const frase=prompt('Ingrese una frase');
let vocales='';
for(let i=0; i<frase.length; i++)
{
    switch(frase.charAt(i))
    {
        case 'a':
        case 'A':
        case 'e':
        case 'E':
        case 'i':
        case 'I':
        case 'o':
        case 'O':
        case 'u':
        case 'U':
            vocales += frase.charAt(i);
            break;
    }
}
document.writeln(`La frase: ${frase} tiene ${vocales.length} vocales las cuales son: ${vocales}`)