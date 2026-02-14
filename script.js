document.addEventListener('DOMContentLoaded', () => {
    const semilla = document.getElementById('semilla');
    const contenido = document.getElementById('contenido');
    const imagenDiv = document.getElementById('imagenRevelada');
    
    // CAMBIA ESTO por el nombre de tu foto real
    const fotoURL = "foto.png"; 

    semilla.addEventListener('click', () => {
        if (!semilla.classList.contains('open')) {
            // Abrir semilla
            semilla.classList.add('open');

            // Cargar imagen
            const img = document.createElement('img');
            img.src = fotoURL;
            imagenDiv.appendChild(img);

            // Mostrar todo el contenido (foto y texto)
            setTimeout(() => {
                contenido.classList.add('show');
                // Desactivamos la semilla para que no estorbe al ratón
                semilla.style.pointerEvents = "none";
            }, 300);
        }
    });
});