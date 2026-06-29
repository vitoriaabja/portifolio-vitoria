const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

event.preventDefault();

let nome =
document.getElementById("nome").value.trim();

let email =
document.getElementById("email").value.trim();

let mensagem =
document.getElementById("mensagem").value.trim();

let resultado =
document.getElementById("resultado");

if(nome === "" || email === "" || mensagem === ""){

resultado.innerHTML =
"Preencha todos os campos.";

resultado.style.color = "red";

return;

}

let regex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!regex.test(email)){

resultado.innerHTML =
"E-mail inválido.";

resultado.style.color = "red";

return;

}

resultado.innerHTML =
"Mensagem enviada com sucesso!";

resultado.style.color = "green";

formulario.reset();

});