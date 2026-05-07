var input_nombre = document.getElementById("nombre")
var input_experiencia = document.getElementById("exp")
var input_edad = document.getElementById("edad")
var input_mail = document.getElementById("mail")
var input_submit = document.getElementById("enviar")


input_submit.addEventListener("click", guardarDatos);

function guardarDatos(event) {
    event.preventDefault();

    var valor_nombre = input_nombre.value;
    var valor_experiencia = input_experiencia.value;
    var valor_edad = input_edad.value;
    var valor_mail = input_mail.value;

    console.log(valor_nombre);
    console.log(valor_experiencia);
    console.log(valor_edad);
    console.log(valor_mail);
}


