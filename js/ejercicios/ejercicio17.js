/*Realiza un script que muestre la posición de la primera vocal de un texto introducido por teclado.
 */
const frase = prompt("Ingrese una frase");

for (let i = 0; i < frase.length; i++) {
  let letra = frase.charAt(i);

  switch (letra) {
    case "a":
    case "A":
    case "e":
    case "E":
    case "i":
    case "I":
    case "o":
    case "O":
    case "u":
    case "U":
      document.write(`La vocal '${letra}' está en la posición ${i}`);
      i = frase.length; // fuerza salida del for
      break;
  }
}
