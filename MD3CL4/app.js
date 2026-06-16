alert("Para el conjunto de los enteros, adivina el número del 1 al 10. Tienes 3 oportunidades.");
numAzar = (Math.floor(Math.random() * 10)) + 1;
let lista = [];

for (let i = 0; i < 3; i++) {
  let verificador = 0;
  while (verificador == 0) {
    contador = i+1;
    num = parseInt(prompt("Intento número " + contador + ":"));
    if (num > 10) {
      alert("El número es mayor que 10");
    } else if (num <= 0) {
      alert("El número es menor o igual que 0");
    } else {
      verificador = 1;
  }
}

function revisarLista(lista, número) {
  if (lista.length === 0) {
    lista.push(número);
    return true;
  }
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === número) {
      alert("Ya has elegido este número.");
      return false;
    } else if (i === (lista.length - 1) && lista[i] !== número) {
      lista.push(número);
      return true;
    }
  }
}

if (num === numAzar && revisarLista(lista,num)===true) {
  alert("¡Has acertado!");
  document.write("¡GANASTE!");
  i = 3;
  verificador = 1;
} else if (num !== numAzar && revisarLista(lista,num)===true) {
  alert("No has acertado.");
  if (i === 2) {
    document.write("Se acabaron los intentos.");
    document.write("</br> El número era " + numAzar);
    verificador = 1;}
  else{verificador=1;}
}
}