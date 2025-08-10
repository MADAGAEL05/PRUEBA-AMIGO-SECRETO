// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

//Declaracion de variables
const inputAmigo = document.getElementById("amigo");
const listaAmigos = [];
const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");

//Funcion para agregar nombres para el sorteo
function agregarAmigo(){
    const nombreAmigo = inputAmigo.value.trim();
    // listaAmigos.push(inputAmigo.value);
    //ulListaAmigos.innerHTML += `<li> ${inputAmigo.value}</li>`;

    //Mensaje de alerta para campo vacio
    if (nombreAmigo === ""){
        Swal.fire({
            icon: `Alerta`,
            title: `Registro vacio`,
            text: `Ingrese un nombre valido`,
        });
        return;
    }


    //Validar si hay nombres duplicados 
    if(listaAmigos.some(n => n.toLowerCase() === nombreAmigo.toLowerCase())){
        Swal.fire({
            icon: `Error`,
            title: `Nombre duplicado`,
            text: `"${nombreAmigo}" ya esta en la lista`,
        });
        return;
    }

    listaAmigos.push(nombreAmigo);
    ulListaAmigos.innerHTML += `<li>${nombreAmigo}</li>`;
    


    //Limpiar el cuadro de ingreso de nombre
    inputAmigo.value = "";
    inputAmigo.focus();


}

//Funcion para realizar el sorteo aleatorio 
function sortearAmigo(){
    const random = Math.floor(Math.random() * listaAmigos.length);
    const amigoSecreto = listaAmigos[random];
    ulResultado.innerHTML = `<li> El amigo secreto es: ${amigoSecreto} </li>`;
}