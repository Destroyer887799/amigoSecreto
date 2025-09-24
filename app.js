let listaDeAmigos = [];

function agregarAmigo() {
  let input = document.getElementById('amigo');
  //Obtiene el nombre que el usuario escribió
  let nombre = input.value.trim();

  //Capitaliza el nombre
  nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase(); 
  if (nombre === "") {
    alert("Por favor, añade un nombre válido.");
    return;

//comprobar si el nombre ya está en la lista

  } if (!listaDeAmigos.includes(nombre)) { 
    listaDeAmigos.push(nombre);
    mostrarLista();
    input.value = "";
  } else {
    alert(`${nombre} ya se encuentra en la lista`);
  }
}

function mostrarLista() {
  let listaHTML = document.getElementById("listaAmigos");
  //Limpiar la lista antes de mostrarla nuevamente
  listaHTML.innerHTML = ""; 

  //Iterar la lista
  for (let i = 0; i < listaDeAmigos.length; i++) { 
    let elementoLista = document.createElement("li");
    elementoLista.textContent = listaDeAmigos[i];
    listaHTML.appendChild(elementoLista);
  }
}

function sortearAmigo() {

  //Verifica si la lista está vacía
  if (!listaDeAmigos || listaDeAmigos.length === 0) { 
    alert('No hay amigos para sortear.');
    return;
  }
  const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
  const amigoSeleccionado = listaDeAmigos[indiceAleatorio];
  mostrarResultado(amigoSeleccionado);

  //Limpia la lista visual después del sorteo
  document.getElementById("listaAmigos").innerHTML = ""; 
  listaDeAmigos.splice(indiceAleatorio, 1); //Elimina el amigo seleccionado de la lista
  console.log(listaDeAmigos);
}

function mostrarResultado(amigoSeleccionado) {
  let resultadoElemento = document.getElementById('resultado');

  //comprobar si el elemento existe antes de actualizar su contenido
  if (resultadoElemento) { 
    resultadoElemento.innerHTML = `El amigo secreto es: <strong>${amigoSeleccionado}</strong> 🎉`;
  }
}

//reiniciar y volver a jugar el juego
function reiniciarJuego() { 
  listaDeAmigos = [];
  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").innerHTML = "";
}