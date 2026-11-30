const nombreInput = document.getElementById("nombre");
const correoInput = document.getElementById("correo");

const contador = document.getElementById("contador");

const nombreTarjeta = document.getElementById("nombreTarjeta");
const imagenTarjeta = document.getElementById("imagenTarjeta");

const colores = document.querySelectorAll(".color");

const botonEnviar = document.getElementById("botonEnviar");


/* =========================
   CONEXION CON APPS SCRIPT
========================= */

const URL_SCRIPT =
    "https://script.google.com/macros/s/AKfycbyFDm8LhZ9MxW6glXjoZ9jvY2RuBhGDQWQs0KDsKHl8d5moybi6Ci_ZCL1xYgLDydip/exec";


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
   CAMBIAR COLOR
========================= */

colores.forEach(function (boton) {

    boton.addEventListener("click", function () {

        colorSeleccionado = boton.dataset.color;

        colores.forEach(function (otroBoton) {

            otroBoton.classList.remove("seleccionado");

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

    if (longitud < 10) {

        escala = 1;

    } else {

        escala = 1 - ((longitud - 9) * 0.075);

        escala = Math.max(escala, 0.68);

    }

    nombreTarjeta.style.transform =
        `scale(${escala})`;

}


/* =========================
   GENERAR TARJETA PERSONALIZADA
========================= */

function generarTarjetaPersonalizada() {

    return new Promise(function (resolve, reject) {

        const imagen = new Image();

        imagen.src = imagenTarjeta.src;

        imagen.onload = function () {

            try {

                const canvas = document.createElement("canvas");

                canvas.width = imagen.naturalWidth;
                canvas.height = imagen.naturalHeight;

                const contexto = canvas.getContext("2d");

                /* Dibujar tarjeta original */

                contexto.drawImage(
                    imagen,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );


                /* Obtener nombre */

                let nombre = nombreInput.value.trim();

                nombre = nombre.toUpperCase();


                /* Obtener tamaño de la tarjeta en pantalla */

                const tarjeta =
                    document.querySelector(".tarjeta");

                const anchoVisible =
                    tarjeta.getBoundingClientRect().width;


                /* Convertir medidas de pantalla a imagen */

                const factor =
                    canvas.width / anchoVisible;


                /* Posición del nombre */

                const posicionX =
                    canvas.width * 0.1942;

                const posicionY =
                    canvas.height * 0.344;


                /* Ancho del contenedor del nombre */

                const anchoNombre =
                    canvas.width * 0.69;


                /* Tamaño de letra original del CSS */

                let tamanoFuente =
                    anchoVisible * 0.108;

                tamanoFuente = Math.max(
                    tamanoFuente,
                    20
                );

                tamanoFuente = Math.min(
                    tamanoFuente,
                    54
                );


                /* Convertir tamaño a resolución de imagen */

                tamanoFuente *= factor;


                /* Ajuste de nombre */

                const longitud =
                    nombreInput.value.length;

                let escala = 1;

                if (longitud >= 10) {

                    escala =
                        1 - ((longitud - 9) * 0.075);

                    escala = Math.max(
                        escala,
                        0.68
                    );

                }


                /* Dibujar nombre */

                contexto.save();

                contexto.translate(
                    posicionX,
                    posicionY
                );

                contexto.scale(
                    escala,
                    escala
                );

                contexto.font =
                    "700 " +
                    tamanoFuente +
                    "px Arial, Helvetica, sans-serif";

                contexto.fillStyle = "#000000";

                contexto.textAlign = "left";

                contexto.textBaseline = "top";

                contexto.fillText(
                    nombre,
                    0,
                    0
                );

                contexto.restore();


                /* Convertir a JPG */

                const imagenFinal =
                    canvas.toDataURL(
                        "image/jpeg",
                        0.85
                    );


                resolve(imagenFinal);


            } catch (error) {

                reject(error);

            }

        };


        imagen.onerror = function () {

            reject(
                new Error(
                    "No se pudo cargar la tarjeta."
                )
            );

        };

    });

}


/* =========================
   BOTÓN DE ENVÍO
========================= */

botonEnviar.addEventListener("click", async function () {

    const nombre =
        nombreInput.value.trim();

    const correo =
        correoInput.value.trim();


    /* =========================
       VALIDAR NOMBRE
    ========================= */

    if (nombre === "") {

        alert("Escribe tu nombre.");

        nombreInput.focus();

        return;

    }


    if (nombre.length > 13) {

        alert(
            "El nombre no puede tener más de 13 caracteres."
        );

        nombreInput.focus();

        return;

    }


    /* =========================
       VALIDAR CORREO
    ========================= */

    if (correo === "") {

        alert(
            "Escribe el correo de la persona."
        );

        correoInput.focus();

        return;

    }


    if (!correoInput.checkValidity()) {

        alert(
            "Escribe un correo electrónico válido."
        );

        correoInput.focus();

        return;

    }


    /* =========================
       BLOQUEAR BOTÓN
    ========================= */

    botonEnviar.disabled = true;

    botonEnviar.textContent =
        "GENERANDO TU CARTA...";


    try {

        /* =========================
           GENERAR IMAGEN
        ========================= */

        const imagenPersonalizada =
            await generarTarjetaPersonalizada();


        /* =========================
           PREPARAR DATOS
        ========================= */

        const datos = {

            nombre: nombre,

            correo: correo,

            color: colorSeleccionado,

            imagen:
                imagenTarjeta.src,

            imagenPersonalizada:
                imagenPersonalizada

        };


        /* =========================
           ENVIAR A GOOGLE
        ========================= */

        botonEnviar.textContent =
            "ENVIANDO MENSAJE...";


        const respuesta = await fetch(
            URL_SCRIPT,
            {

                method: "POST",

                redirect: "follow",

                headers: {

                    "Content-Type":
                        "text/plain;charset=utf-8"

                },

                body: JSON.stringify(datos)

            }
        );


        const resultado =
            await respuesta.json();


        /* =========================
           RESPUESTA
        ========================= */

        if (resultado.correcto) {

            alert(
                "¡Tu carta LOVE ULTRA fue enviada correctamente! ❤️\n\n" +
                "Envíos restantes hoy: " +
                resultado.enviosRestantes
            );

        } else if (resultado.limite) {

            alert(
                "Ya se alcanzó el límite diario de cartas. ❤️"
            );

        } else {

            alert(
                "No se pudo enviar la carta. " +
                "Intenta nuevamente más tarde."
            );

        }


    } catch (error) {

        console.error(error);

        alert(
            "No pudimos confirmar el envío del correo.\n\n" +
            "Si intentaste enviarlo, revisa primero tu bandeja " +
            "de entrada antes de volver a intentarlo, para evitar " +
            "enviar la misma carta dos veces."
        );


    } finally {

        botonEnviar.disabled = false;

        botonEnviar.textContent =
            "ENVIAR MENSAJE <3";

    }

});
