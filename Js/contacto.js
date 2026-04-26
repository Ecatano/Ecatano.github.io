// ================================================
// contacto.js — Scripts de la página de contacto
// Proyecto: Certificaciones Enfermería Online
// Descripción: Validación de formulario, modal,
// toast, año dinámico y manipulación del DOM.
// ================================================


// ------------------------------------------------
// 1. AÑO DINÁMICO EN EL FOOTER
// ------------------------------------------------

const anioActual = document.getElementById("anioActual");
anioActual.textContent = new Date().getFullYear();


// ------------------------------------------------
// 2. TOAST INFORMATIVO — se muestra al cargar
// ------------------------------------------------

// Esperar a que el DOM esté listo
window.addEventListener("load", function () {

  // Seleccionar el elemento toast por ID
  const toastElement = document.getElementById("toastInfo");

  // Crear instancia del Toast de Bootstrap
  const toast = new bootstrap.Toast(toastElement, {
    delay: 5000   // Se oculta después de 5 segundos
  });

  // Mostrar el toast automáticamente
  toast.show();
});


// ------------------------------------------------
// 3. FUNCIÓN VALIDAR — campo nombre
// ------------------------------------------------

function validar() {

  // Obtener el valor del campo nombre con getElementById
  const nombre = document.getElementById("nombre");

  // Variable para guardar el valor
  const valorNombre = nombre.value.trim();

  // Condicional if/else
  if (valorNombre === "") {
    // Campo vacío → mensaje de error
    alert("⚠️ Error: El campo nombre está vacío. Por favor ingresa tu nombre.");
    nombre.focus();
    return false;
  } else {
    // Tiene texto → mensaje de saludo con el nombre
    alert("✅ ¡Hola, " + valorNombre + "! Gracias por contactarnos. Te responderemos pronto.");
    return true;
  }
}


// ------------------------------------------------
// 4. VALIDACIÓN Y ENVÍO DEL FORMULARIO
// ------------------------------------------------

const formulario = document.getElementById("formularioContacto");

// Conectar la función al botón con addEventListener
formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  // Validar el nombre primero
  const nombreValido = validar();

  if (!nombreValido) return;

  // Validar todo el formulario con Bootstrap
  if (!formulario.checkValidity()) {
    formulario.classList.add("was-validated");
    return;
  }

  // Mostrar mensaje de confirmación
  const confirmacion = document.getElementById("mensajeConfirmacion");
  confirmacion.classList.remove("d-none");
  confirmacion.classList.add("show");

  // Limpiar el formulario
  formulario.reset();
  formulario.classList.remove("was-validated");

  // Hacer scroll al mensaje de confirmación
  confirmacion.scrollIntoView({ behavior: "smooth" });
});


// ------------------------------------------------
// 5. MODAL AGENDAR CITA — confirmar
// ------------------------------------------------

const btnConfirmar = document.getElementById("btnConfirmarCita");

btnConfirmar.addEventListener("click", function () {

  // Obtener los valores de fecha y hora
  const fecha = document.getElementById("fechaCita").value;
  const hora  = document.getElementById("horaCita").value;

  // Condicional para verificar que se llenaron los campos
  if (fecha === "" || hora === "") {
    alert("⚠️ Por favor selecciona una fecha y hora para tu cita.");
  } else {
    // Cerrar el modal
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("modalAgendarCita")
    );
    modal.hide();

    // Mostrar confirmación
    alert("✅ Cita agendada para el " + fecha + " a las " + hora + ". Te confirmaremos por correo.");
  }
});


// ------------------------------------------------
// 6. CAMBIAR COLOR DE LABELS AL ENFOCAR CAMPOS
// ------------------------------------------------

// Seleccionar todos los campos del formulario
const campos = document.querySelectorAll(".form-control, .form-select");

// Recorrer cada campo con un ciclo for
for (let i = 0; i < campos.length; i++) {

  // Al enfocar el campo → cambiar color del label
  campos[i].addEventListener("focus", function () {
    this.style.borderColor = "#0d6efd";
    this.style.boxShadow   = "0 0 0 0.2rem rgba(13,110,253,0.25)";
  });

  // Al perder el foco → restablecer
  campos[i].addEventListener("blur", function () {
    this.style.borderColor = "";
    this.style.boxShadow   = "";
  });
}


// ------------------------------------------------
// 7. MENSAJE EN CONSOLA
// ------------------------------------------------

console.log("✅ Certificaciones Enfermería Online — Página de contacto cargada correctamente.");