// ================================================
// index.js — Scripts de la página principal
// Proyecto: Certificaciones Enfermería Online
// Descripción: Manipulación del DOM, cookies,
// año dinámico y efectos visuales.
// ================================================


// ------------------------------------------------
// 1. AÑO DINÁMICO EN EL FOOTER
// ------------------------------------------------

// Seleccionar el elemento por ID y asignar el año actual
const anioActual = document.getElementById("anioActual");
anioActual.textContent = new Date().getFullYear();


// ------------------------------------------------
// 2. DIRECCIÓN DEL FOOTER — color e innerText
// ------------------------------------------------

// Seleccionar el elemento <address> por su ID
const direccion = document.getElementById("direccion");

// Cambiar el color del texto
direccion.style.color = "#90caf9";

// Agregar texto adicional con innerText
direccion.innerText += " · Atención: Lunes a Viernes de 8am a 6pm";


// ------------------------------------------------
// 3. AVISO DE COOKIES
// ------------------------------------------------

// Seleccionar los elementos del aviso
const avisoCookies    = document.getElementById("avisoCookies");
const btnAceptar      = document.getElementById("btnAceptarCookies");
const btnRechazar     = document.getElementById("btnRechazarCookies");

// Función para ocultar el aviso con animación
function ocultarAviso() {
  avisoCookies.style.transition = "opacity 0.5s ease";
  avisoCookies.style.opacity    = "0";
  setTimeout(() => {
    avisoCookies.style.display = "none";
  }, 500);
}

// Evento: clic en Aceptar
btnAceptar.addEventListener("click", function () {
  ocultarAviso();
  console.log("Cookies aceptadas por el usuario.");
});

// Evento: clic en Rechazar
btnRechazar.addEventListener("click", function () {
  ocultarAviso();
  console.log("Cookies rechazadas por el usuario.");
});


// ------------------------------------------------
// 4. RESALTAR TARJETAS DE CURSOS AL PASAR EL CURSOR
// ------------------------------------------------

// Seleccionar todas las tarjetas de cursos por clase
const tarjetas = document.querySelectorAll(".card.rounded-4");

// Recorrer cada tarjeta con un ciclo for
for (let i = 0; i < tarjetas.length; i++) {

  // Evento mouseenter — al entrar el cursor
  tarjetas[i].addEventListener("mouseenter", function () {
    this.style.borderLeft = "4px solid #0d6efd";
  });

  // Evento mouseleave — al salir el cursor
  tarjetas[i].addEventListener("mouseleave", function () {
    this.style.borderLeft = "none";
  });
}


// ------------------------------------------------
// 5. MENSAJE DE BIENVENIDA EN CONSOLA
// ------------------------------------------------

console.log("✅ Certificaciones Enfermería Online — Página principal cargada correctamente.");