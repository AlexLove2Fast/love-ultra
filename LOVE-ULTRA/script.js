const nombreInput = document.getElementById("nombre");
const correoInput = document.getElementById("correo");

const contador = document.getElementById("contador");

const nombreTarjeta = document.getElementById("nombreTarjeta");
const imagenTarjeta = document.getElementById("imagenTarjeta");


const colores = document.querySelectorAll(".color");

const botonEnviar = document.getElementById("botonEnviar");


/* =========================
   COLOR INICIAL
========================= */

let colorSeleccionado = "amarillo";


document.querySelector(
    '[data-color="amarillo"]'
).classList.add("seleccionado");


/* =========================
   CAMBIAR NOMBRE
========================= */

nombreInput.addEventListener("input", function () {

    let nombre = nombreInput.value;

    contador.textContent = nombre.length;

    if (nombre.trim() === "") {

        nombreTarjeta.textContent = "TU NOMBRE";

    } else {

        nombreTarjeta.textContent = nombre.toUpperCase();

    }

    ajustarTamanoNombre();

});


/* =========================
   CAMBIAR CORREO
========================= */



/* =========================
   CAMBIAR COLOR
========================= */

colores.forEach(function (boton) {

    boton.addEventListener("click", function () {

        colorSeleccionado =
            boton.dataset.color;

        colores.forEach(function (otroBoton) {

            otroBoton.classList.remove(
                "seleccionado"
            );

        });

        boton.classList.add("seleccionado");


        imagenTarjeta.src =
            "assets/cartas/" +
            colorSeleccionado +
            ".png";


        ajustarTamanoNombre();

    });

});


/* =========================
   AJUSTAR TAMAÑO DEL NOMBRE
========================= */

function ajustarTamanoNombre() {

    const longitud = nombreInput.value.length;

    let escala = 1;

    // Hasta 9 caracteres: tamaño normal
    if (longitud < 10) {

        escala = 1;

    } else {

        // Desde 10 caracteres empieza a reducirse
        escala = 1 - ((longitud - 9) * 0.075);

        // Tamaño mínimo para 13 caracteres
        escala = Math.max(escala, 0.68);
    }

    nombreTarjeta.style.transform =
        `scale(${escala})`;
}


/* =========================
   BOTÓN DE ENVÍO
========================= */

botonEnviar.addEventListener("click", function () {

    const nombre =
        nombreInput.value.trim();

    const correo =
        correoInput.value.trim();


    if (nombre === "") {

        alert("Escribe tu nombre.");

        nombreInput.focus();

        return;
    }


    if (correo === "") {

        alert(
            "Escribe el correo de la persona."
        );

        correoInput.focus();

        return;
    }


    if (nombre.length > 13) {

        alert(
            "El nombre no puede tener más de 13 caracteres."
        );

        return;
    }


    alert(
        "La tarjeta está lista para enviarse. ❤️"
    );

});