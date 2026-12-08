const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
const fields = [...form.querySelectorAll("[required]")];

function validate(field) {
  field.setCustomValidity("");
  const label = field.labels[0].textContent.trim();
  const value = field.value.trim();
  let message = "";

  if (!value) {
    message = `Completa el campo «${label}».`;
  } else if (field.validity.typeMismatch) {
    message = "Escribe un correo válido, por ejemplo nombre@correo.com.";
  } else if (field.minLength > 0 && value.length < field.minLength) {
    message = `Escribe al menos ${field.minLength} caracteres.`;
  } else if (!field.validity.valid) {
    message = "Revisa el contenido de este campo.";
  }

  field.setCustomValidity(message);
  if (message) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
  document.getElementById(`${field.id}-error`).textContent = message;
  return !message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    status.textContent = "Revisa los campos marcados e inténtalo de nuevo.";
    invalid[0].focus();
    return;
  }

  status.textContent = "Consulta validada. Esta demostración no envía mensajes.";
});

form.addEventListener("input", (event) => {
  status.textContent = "";
  if (event.target.hasAttribute("aria-invalid")) validate(event.target);
});

form.noValidate = true;
document.querySelector("#submit-contact").disabled = false;
