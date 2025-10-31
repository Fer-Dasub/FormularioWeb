const numeroDocumentoInput = document.getElementById('numeroDocumento');

numeroDocumentoInput.addEventListener('input', function (e) {
    // 1. Eliminar cualquier caracter que no sea un dígito
    let value = e.target.value.replace(/\D/g, '');

    // 2. Formatear el número con puntos de mil
    // Usamos una expresión regular para insertar un punto cada 3 dígitos desde el final
    value = value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    // 3. Actualizar el valor del campo
    e.target.value = value;
});

const emailInput = document.getElementById('email');

emailInput.addEventListener('input', function (e) {
    const value = e.target.value;

    // Si el valor NO incluye un "@" y el campo no está vacío
    if (!value.includes('@') && value.length > 0) {
        emailInput.classList.add('is-invalid'); // Añade la clase para el borde y texto rojo
    } else {
        emailInput.classList.remove('is-invalid'); // Quita la clase si ya es válido o está vacío
    }
});

const terminosCheckbox = document.getElementById('terminos');
const submitBtn = document.getElementById('submitBtn');

terminosCheckbox.addEventListener('change', function() {
    // Habilita el botón si el checkbox está marcado, de lo contrario lo deshabilita.
    // La propiedad `disabled` es `true` cuando el botón está deshabilitado.
    submitBtn.disabled = !this.checked;
});

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(event) {
    // 1. Prevenimos el comportamiento por defecto del formulario (que es recargar la página)
    event.preventDefault();

    // 2. Mostramos la alerta de éxito
    alert('¡Formulario enviado con éxito!');

    // 3. (Opcional, pero recomendado) Reseteamos el formulario y deshabilitamos el botón de nuevo
    contactForm.reset();
    submitBtn.disabled = true;
});