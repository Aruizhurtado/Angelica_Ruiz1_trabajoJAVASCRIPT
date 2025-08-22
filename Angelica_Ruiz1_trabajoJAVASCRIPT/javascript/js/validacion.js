//validacion del formulario

    var enviar = document.getElementById("enviar");
    const formulario = document.getElementById("formulario");

    enviar.addEventListener("click", (evento) => {
        evento.preventDefault();

        valido = validar();
        if (valido== true) {
            Swal.fire({
            title: "Enviado con exito!",
            icon: "success",
            draggable: true
    });
            formulario.reset();
            }
            
    })

    function validar(){
        let nombre = document.getElementById("nombre").value;
        let apellido = document.getElementById("apellido").value;
        let telefono = document.getElementById("telefono").value;
        let email = document.getElementById("email").value;
        let politicas = document.getElementById("politicas");

        let mensaje = "";
        let correcto = true;

//validacion nombre
    if(nombre == null || nombre == ""){
        mensaje = "El campo nombre no puede estar vacio.\n\n";
        correcto = false;
    }else{
        let name_re = /^[a-zA-Z\s]{3,15}$/;
        if(!name_re.test(nombre)){
            mensaje = "El nombre debe tener entre 3 y 15 caracteres y no puede contener numeros ni simbolos.\n\n";
            correcto = false;
        }
    }
//validcion apellido
    if(apellido == null || apellido == ""){
        mensaje += "El campo apellido no puede estar vacio.\n\n";
        correcto = false;
    }else{
        let apellido_re = /^[a-zA-Z\s]{3,40}$/;
        if(!apellido_re.test(apellido)){
            mensaje += "El apellido debe tener entre 3 y 15 caracteres y no puede contener numeros ni simbolos.\n\n";
            correcto = false;
        }
    }    
        
        
//validacion telefono
    if(telefono == null || telefono == ""){
        mensaje += "El campo telefono no puede estar vacio.\n\n";
        correcto = false;
    }else{
        let telefono_re = /^[0-9]{9}$/;
        if(!telefono_re.test(telefono)){
            mensaje += "El telefono debe tener 10 numeros.\n\n";
            correcto = false;
        }
    }

//validacion email
    if(email == null || email == ""){
        mensaje += "El campo email no puede estar vacio.\n\n";
        correcto = false;
    }else{
        let email_re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(!email_re.test(email)){
            mensaje += "El email no es valido.\n\n";
            correcto = false;
        }
    }

    //validacion de producto y plazo
    let producto = document.getElementById("producto").value;
    let plazo = document.getElementById("plazo").value;

    if(producto == null || producto == ""){
        mensaje += "Debes seleccionar un producto.\n\n";
        correcto = false;
    }

    if(plazo == null || plazo == ""){
        mensaje += "Debes seleccionar un plazo.\n\n";
        correcto = false;
    }

    if(!politicas.checked){
        mensaje += "Debes aceptar las politicas de privacidad.\n\n";
        correcto = false;
    }


    if(correcto == true){
        return true;
    }else{
        Swal.fire({
        icon: "error",
        title: "Oops...",
        text: mensaje,

});
        return false
    }
    }    


// Calcular presupuesto

function calcularPresupuesto() {
    const seleccion = document.getElementById("producto").value;
    const plazo = parseInt(document.getElementById("plazo").value);
    const campoPresupuesto = document.getElementById("presupuestoFinal");

    if(!seleccion) {
        campoPresupuesto.value = "";
        return;
    }

    //extrer precio del producto seleccionado
    const precioTexto = seleccion.split(" - ")[1];
    const precioBase = parseFloat(precioTexto.replace(".", "").replace("€", "").trim());

    // Sumar extras seleccionados
    const extras = document.querySelectorAll('.extra:checked');
    let totalExtras = 0;
    extras.forEach(extra => {
        totalExtras += parseFloat(extra.value);
    });

    // si hay plazo aplicar descuento
    let precioFinal = precioBase;
    if (plazo){
        const descuento = 0.05 * parseInt(plazo);
        precioFinal = precioBase * (1 - descuento);
    }
        precioFinal += totalExtras; // Añadir extras al precio final

        campoPresupuesto.value = precioFinal.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
}

// evento para calcular presupuesto al cambiar el producto o plazo
document.getElementById("producto").addEventListener("change", calcularPresupuesto);
document.getElementById("plazo").addEventListener("input", calcularPresupuesto);
document.querySelectorAll('.extra').forEach(checkbox => {
checkbox.addEventListener('change', calcularPresupuesto);
});

