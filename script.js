// ===== FUNCIONES COMPARTIDAS POR AMBAS PÁGINAS =====

// Formatear tiempo (MM:SS)
function formatearTiempo(segundos) {
    if (isNaN(segundos)) return "0:00";
    const mins = Math.floor(segundos / 60);
    const secs = Math.floor(segundos % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Mostrar overlay de mensaje
function mostrarOverlay(titulo, texto) {
    const overlayMensaje = document.getElementById('overlay-mensaje');
    const tituloOverlay = document.getElementById('titulo-overlay');
    const textoOverlay = document.getElementById('texto-overlay');
    
    if (overlayMensaje && tituloOverlay && textoOverlay) {
        tituloOverlay.textContent = titulo;
        textoOverlay.textContent = texto;
        overlayMensaje.classList.add('mostrar');
        
        // Cerrar automáticamente después de 10 segundos
        setTimeout(() => {
            if (overlayMensaje.classList.contains('mostrar')) {
                overlayMensaje.classList.remove('mostrar');
            }
        }, 10000);
    }
}

// Configurar cerrar overlay
function configurarCerrarOverlay() {
    const btnCerrarOverlay = document.getElementById('btn-cerrar-overlay');
    const overlayMensaje = document.getElementById('overlay-mensaje');
    
    if (btnCerrarOverlay) {
        btnCerrarOverlay.addEventListener('click', function() {
            if (overlayMensaje) {
                overlayMensaje.classList.remove('mostrar');
            }
        });
    }
    
    // Cerrar al hacer clic fuera
    if (overlayMensaje) {
        overlayMensaje.addEventListener('click', function(e) {
            if (e.target === overlayMensaje) {
                overlayMensaje.classList.remove('mostrar');
            }
        });
    }
}

// Mensajes secretos compartidos
const mensajesSecretosCompartidos = [
    {
        titulo: "Un secreto para ti 💝",
        mensaje: "Paula, cada vez que pienso en ti, mi corazón se llena de alegría."
    },
    {
        titulo: "Mi pensamiento favorito ✨",
        mensaje: "No importa donde estemos, no importa la situacion, nos vemos como si fuera la primera ves."
    },
    {
        titulo: "Un detalle pequeño pero grande 💕",
        mensaje: "Guardo cada mensaje, cada foto, cada momento contigo como un tesoro."
    }
];

// Función para obtener mensaje aleatorio
function obtenerMensajeAleatorio() {
    const indiceAleatorio = Math.floor(Math.random() * mensajesSecretosCompartidos.length);
    return mensajesSecretosCompartidos[indiceAleatorio];
}

// Verificar en qué página estamos (útil para debugging)
function verificarPagina() {
    const esPaginaEntrada = document.body.classList.contains('pagina-entrada');
    const esPaginaContenido = document.body.classList.contains('pagina-contenido');
    
    console.log(`Página detectada: ${esPaginaEntrada ? 'Entrada' : esPaginaContenido ? 'Contenido' : 'Desconocida'}`);
    
    return { esPaginaEntrada, esPaginaContenido };
}

// Inicializar funciones compartidas cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Configurar cerrar overlay (si existe)
    configurarCerrarOverlay();
    
    // Mostrar mensaje de consola
    console.log('%c💖 Página para Paula 💖', 'color: #e91e63; font-size: 16px; font-weight: bold;');
    console.log('%cHecho con mucho amor por Daniel', 'color: #9c27b0; font-size: 12px;');
    
    // Verificar página (para debugging)
    verificarPagina();
});