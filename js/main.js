/* js/main.js — Apoyo mínimo para alternar estado visual en los interruptores.
   Las animaciones siguen gestionándose íntegramente en css/animaciones.css. */

document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".save-toggle__input");

  toggles.forEach((input) => {
    const label = input.closest(".save-toggle");
    const textEl = label ? label.querySelector(".save-toggle__text") : null;

    const syncState = () => {
      if (label) {
        label.classList.toggle("is-saved", input.checked);
      }
      if (textEl) {
        textEl.textContent = input.checked ? "Proceso guardado" : "Guardar proceso";
      }
    };

    syncState();
    input.addEventListener("change", syncState);
  });
});