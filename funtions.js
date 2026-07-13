document.addEventListener("DOMContentLoaded", function () {
    
    // ---Mensaje de bienvenida según la hora ---
    const mensajeBienvenida = document.getElementById("mensaje-bienvenida");
    const horaActual = new Date().getHours();
    let saludo = "¡Hola! Bienvenidos a mi Portafolio";

    if (horaActual >= 6 && horaActual < 12) {
        saludo = "¡Buenos días! Bienvenidos a mi espacio profesional.";
    } else if (horaActual >= 12 && horaActual < 20) {
        saludo = "¡Buenas tardes! Gracias por visitar mi portafolio.";
    } else {
        saludo = "¡Buenas noches! Te doy la bienvenida a mi sitio web.";
    }
    
    if (mensajeBienvenida) {
        mensajeBienvenida.textContent = saludo;
    }

    // ---Mostrar fecha y hora actual en tiempo real ---
// --- FUNCIÓN 2: Mostrar fecha y hora actual en el Footer (Estilo Terminal) ---
    function actualizarReloj() {
        const contenedorFecha = document.getElementById("fecha-hora");
        if (contenedorFecha) {
            const opciones = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
            const ahora = new Date();
            const fechaTexto = ahora.toLocaleDateString('es-ES', opciones);
            const horaTexto = ahora.toLocaleTimeString('es-ES');
            
            // Texto formateado estilo indicador de sistema de consola
            contenedorFecha.innerHTML = `<i class="bi bi-terminal-dash"></i> SYS_TIME: ${fechaTexto} - ${horaTexto}`;
        }
    }
    // Ejecutar inmediatamente y actualizar cada segundo
    actualizarReloj();
    setInterval(actualizarReloj, 1000);

    // ---Validación del Formulario de Contacto ---
    const formulario = document.getElementById("formContacto");
    const alerta = document.getElementById("alertaContacto");

    if (formulario) {
        formulario.addEventListener("submit", function (event) {
            
            event.preventDefault();
            event.stopPropagation();

            
            if (formulario.checkValidity()) {
             
                alerta.classList.remove("d-none");
                formulario.reset(); 
                formulario.classList.remove("was-validated"); 
                
               
                setTimeout(() => {
                    alerta.classList.add("d-none");
                }, 4000);
            } else {
               
                formulario.classList.add("was-validated");
                alerta.classList.add("d-none");
            }
        });
    }
    // --- Cambiar entre Tema Claro y Oscuro ---
    const btnTema = document.getElementById("btn-tema");
    const iconoTema = document.getElementById("icono-tema");
    const htmlElemento = document.documentElement; 

    if (btnTema && iconoTema) {
        btnTema.addEventListener("click", function () {
            
            if (htmlElemento.getAttribute("data-bs-theme") === "dark") {
                
                htmlElemento.removeAttribute("data-bs-theme");
                
            
                iconoTema.className = "bi bi-moon-fill";
                btnTema.className = "btn btn-dark position-fixed bottom-0 end-0 m-4 rounded-circle shadow";
            } else {
             
                htmlElemento.setAttribute("data-bs-theme", "dark");
                
               
                iconoTema.className = "bi bi-sun-fill text-dark";
                btnTema.className = "btn btn-light position-fixed bottom-0 end-0 m-4 rounded-circle shadow";
            }
        });
    }
});