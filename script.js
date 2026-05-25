document.getElementById("formulario").addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const edad = Number(document.getElementById("edad").value);
    const contacto = document.getElementById("contacto").value.trim();
    const mensaje = document.getElementById("mensaje");

    if (!nombre) {
        mensaje.textContent = "Debe ingresar su nombre.";
        mensaje.style.color = "red";
        return;
    }

    if (!Number.isInteger(edad) || edad <= 12) {
        mensaje.textContent = "La edad debe ser mayor a 12 años.";
        mensaje.style.color = "red";
        return;
    }

    if (!/^\d{10}$/.test(contacto)) {
        mensaje.textContent = "El número de contacto debe tener exactamente 10 dígitos.";
        mensaje.style.color = "red";
        return;
    }

    mensaje.textContent = "Inscripción realizada correctamente.";
    mensaje.style.color = "green";
    document.getElementById("formulario").reset();
});