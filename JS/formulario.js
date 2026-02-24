// Validación de datos personales//

const nombre = document.getElementById("nombre");
const apellido = document.getElementById("surname");
const telefono = document.getElementById("telefono");
const email = document.getElementById("correo");

nombre.addEventListener("click", () => {
    let name_re = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,15}$/;
    if (!name_re.exec(nombre.value)) {
        alert("Escriba un máximo de 15 letras");
    } else {
        alert("campo correcto");
    }
})

apellido.addEventListener("click", () => {
    let surname_re = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,40}$/;
    if (!surname_re.exec(apellido.value)) {
        alert("Escribir un maximo de 40 letras");
    } else {
        alert("campo correcto");
    }
})

telefono.addEventListener("click", () => {
    let telefono_re = /^[0-9]{9}$/;
    if (!telefono_re.exec(telefono.value)) {
        alert("Escriba un telefóno de 9 cifras");
    } else {
        alert("campo correcto");
    }
})

email.addEventListener("click", () => {
    let email_re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    if (!email_re.test(email.value)) {
        alert("Introduzca su correo electrónico correctamente");

    } else {
        alert("campo correcto");
    }
})

//Validación presupuesto//
//(el descuento es aplicado al final de los productos seleccionados a partir de 7 días de reserva)//

const producto = document.getElementById("producto");
const plazo = document.getElementById("plazo");
const extras = document.querySelectorAll(".extra");
const total = document.getElementById("total");
const casilla = document.getElementById("casilla");
const formulario = document.querySelector(".formulario");

producto.addEventListener("change", calcularPresupuesto);
plazo.addEventListener("input", calcularPresupuesto);
extras.forEach(extra => extra.addEventListener("change", calcularPresupuesto));

function calcularPresupuesto() {
    let totalProducto = 0;
    let totalExtras = 0;
    let descuento = 0;

    // Producto//
    if (producto.value === "") {
        alert("Seleccione un producto")
        return;
    }
    //Plazo//
    const dias = parseInt(plazo.value);
    if (isNaN(dias)) {
        alert("Seleccione la duracíon de la estancia");
        return;
    }
    const [, precioDia] = producto.value.split(":");
    totalProducto = parseFloat(precioDia) * dias;

    //Extras//
    extras.forEach(extra => {
        if (extra.checked) {
            const [, precioExtra] = extra.value.split(":");
            totalExtras += parseFloat(precioExtra) * dias;
        }
    });
    //Descuento//
    if (dias >= 30) descuento = 0.10;
    else if (dias >= 15) descuento = 0.07;
    else if (dias >= 7) descuento = 0.05;


    let totalSinDescuento = totalProducto + totalExtras;
    let totalFinal = totalSinDescuento * (1 - descuento);

    total.textContent = `Presupuesto final: ${totalFinal.toFixed(2)} €`;
}

//Envio formulario//

formulario.addEventListener("submit", function (event) {
    if (!casilla.checked) {
        event.preventDefault();
        alert("No se puede enviar el formulario porque debe cumplimentar todos los campos y marcar la casilla de política de privacidad siendo obligatorios.");
    }    
});


