// ================================================
// servicios.js — Scripts de la página de servicios
// Proyecto: Certificaciones Enfermería Online
// Descripción: Manipulación del DOM, lista de
// servicios, año dinámico y efectos en tabla.
// ================================================


// ------------------------------------------------
// 1. AÑO DINÁMICO EN EL FOOTER
// ------------------------------------------------

const anioActual = document.getElementById("anioActual");
anioActual.textContent = new Date().getFullYear();


// ------------------------------------------------
// 2. LISTA DE SERVICIOS — color y textContent
// ------------------------------------------------

// Seleccionar todos los elementos con clase list-group-item
const items = document.querySelectorAll(".list-group-item");

// Recorrer cada elemento con un ciclo for
for (let i = 0; i < items.length; i++) {

  // Cambiar el color del texto con style.color
  items[i].style.color = "#0d6efd";

  // Agregar texto adicional con textContent
  items[i].textContent += " ✔ Incluido en tu matrícula";
}


// ------------------------------------------------
// 3. RESALTAR FILAS DE LA TABLA AL PASAR CURSOR
// ------------------------------------------------

// Seleccionar todas las filas del cuerpo de la tabla
const filas = document.querySelectorAll("tbody tr");

// Recorrer cada fila con un ciclo for
for (let i = 0; i < filas.length; i++) {

  // Evento mouseenter — resaltar fila
  filas[i].addEventListener("mouseenter", function () {
    this.style.backgroundColor = "#e8f0fe";
    this.style.cursor          = "pointer";
  });

  // Evento mouseleave — quitar resaltado
  filas[i].addEventListener("mouseleave", function () {
    this.style.backgroundColor = "";
  });
}


// ------------------------------------------------
// 4. CONTADOR DE CURSOS DISPONIBLES
// ------------------------------------------------

// Seleccionar todos los badges de "Disponible"
const disponibles = document.querySelectorAll(".badge.bg-success");

// Variable para contar
let totalDisponibles = 0;

// Contar solo los que dicen "Disponible"
for (let i = 0; i < disponibles.length; i++) {
  if (disponibles[i].textContent.trim() === "Disponible") {
    totalDisponibles++;
  }
}

// Mostrar en consola el resultado
console.log("Cursos disponibles: " + totalDisponibles);


// ------------------------------------------------
// 5. MENSAJE EN CONSOLA
// ------------------------------------------------

console.log("✅ Certificaciones Enfermería Online — Página de servicios cargada correctamente.");