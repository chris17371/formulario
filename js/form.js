function manejarEnvio(event) {
    event.preventDefault();

    let nombre = document.getElementById('nombre').value.trim();
    let apellido = document.getElementById('apellido').value.trim();
    let direccion = document.getElementById('direccion').value.trim();
    let edad = document.getElementById('edad').value.trim();
    let email = document.getElementById('email').value.trim();
    let telefono = document.getElementById('telefono').value.trim();

    let errorNombre = document.getElementById('errorNombre');
    let errorApellido = document.getElementById('errorApellido');
    let errorDireccion = document.getElementById('errorDireccion');
    let errorEdad = document.getElementById('errorEdad');
    let errorEmail = document.getElementById('errorEmail');
    let errorTelefono = document.getElementById('errorTelefono');
    let mensajeExito = document.getElementById('mensajeExito');

    errorNombre.style.display = 'none';
    errorApellido.style.display = 'none';
    errorDireccion.style.display = 'none';
    errorEdad.style.display = 'none';
    errorEmail.style.display = 'none';
    errorTelefono.style.display = 'none';
    mensajeExito.style.display = 'none';

    let hayError = false;

    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const soloNumeros = /^[0-9]{1,3}$/;
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const formatoTelefono = /^[0-9]{10,15}$/;

    if (nombre === '' || !soloLetras.test(nombre)) {
        errorNombre.textContent = 'El nombre es obligatorio y debe contener solo letras';
        errorNombre.style.display = 'block';
        hayError = true;
    }

    if (apellido === '' || !soloLetras.test(apellido)) {
        errorApellido.textContent = 'El apellido es obligatorio y debe contener solo letras';
        errorApellido.style.display = 'block';
        hayError = true;
    }

    if (direccion === '') {
        errorDireccion.textContent = 'La dirección es obligatoria';
        errorDireccion.style.display = 'block';
        hayError = true;
    }

    if (edad === '' || !soloNumeros.test(edad)) {
        errorEdad.textContent = 'La edad es obligatoria y debe ser un número válido';
        errorEdad.style.display = 'block';
        hayError = true;
    }

    if (email === '' || !formatoEmail.test(email)) {
        errorEmail.textContent = 'El email es obligatorio y debe tener formato válido';
        errorEmail.style.display = 'block';
        hayError = true;
    }

    if (telefono === '' || !formatoTelefono.test(telefono)) {
        errorTelefono.textContent = 'El teléfono es obligatorio y debe tener entre 10 y 15 dígitos';
        errorTelefono.style.display = 'block';
        hayError = true;
    }

    if (!hayError) {
        console.log('Formulario enviado exitosamente');
        console.log('Nombre:', nombre);
        console.log('Email:', email);
        console.log('Teléfono:', telefono);

        mensajeExito.style.display = 'block';
        document.getElementById('miFormulario').reset();

        setTimeout(() => {
            mensajeExito.style.display = 'none';
        }, 3000);
    }
}