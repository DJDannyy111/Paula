// ===== JAVASCRIPT ESPECÍFICO PARA CONTENIDO.HTML =====

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c🎵 Inicializando página de contenido...', 'color: #e91e63;');
    
    // 1. Inicializar Swiper Carrusel
    function inicializarCarrusel() {
        const swiperContainer = document.querySelector('.miSwiper');
        if (!swiperContainer) {
            console.log('⚠️ Swiper no encontrado, omitiendo carrusel');
            return null;
        }
        
        try {
            const swiper = new Swiper('.miSwiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                    },
                },
            });
            
            console.log('✅ Carrusel Swiper inicializado');
            return swiper;
        } catch (error) {
            console.error('❌ Error inicializando Swiper:', error);
            return null;
        }
    }
    
    // 2. Control del video
    function configurarVideo() {
        const video = document.getElementById('video-especial');
        const btnPlay = document.getElementById('btn-play-video');
        const btnPause = document.getElementById('btn-pause-video');
        const btnSound = document.getElementById('btn-sound-video');
        
        if (!video) {
            console.log('⚠️ Video no encontrado, omitiendo controles');
            return;
        }
        
        // Controles personalizados
        if (btnPlay && btnPause) {
            // Ocultar pausa inicialmente
            btnPause.style.display = 'none';
            
            btnPlay.addEventListener('click', () => {
                video.play().then(() => {
                    btnPlay.style.display = 'none';
                    btnPause.style.display = 'inline-flex';
                }).catch(error => {
                    console.log('Error reproduciendo video:', error);
                    mostrarOverlay("Video", "Haz clic en el video primero para activar la reproducción");
                });
            });
            
            btnPause.addEventListener('click', () => {
                video.pause();
                btnPause.style.display = 'none';
                btnPlay.style.display = 'inline-flex';
            });
        }
        
        if (btnSound) {
            btnSound.addEventListener('click', () => {
                video.muted = !video.muted;
                btnSound.innerHTML = video.muted ? 
                    '<i class="fas fa-volume-mute"></i>' : 
                    '<i class="fas fa-volume-up"></i>';
            });
        }
        
        // Efecto hover en el video
        video.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s';
        });
        
        video.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        console.log('✅ Video configurado');
    }
    
    // 3. Reproductor lateral de música
    function configurarReproductorLateral() {
        const btnMinimizar = document.getElementById('btn-minimizar-musica');
        const reproductorLateral = document.querySelector('.reproductor-lateral');
        const discoLateral = document.getElementById('disco-lateral');
        const btnPlayPauseLateral = document.getElementById('btn-play-pause-lateral');
        const iconoPlayLateral = document.getElementById('icono-play-lateral');
        const audioPlayer = document.getElementById('audio-player');
        const controlVolumenLateral = document.getElementById('control-volumen-lateral');
        const iconoVolumenLateral = document.getElementById('icono-volumen-lateral');
        const barraProgresoLateral = document.getElementById('barra-progreso-lateral');
        const progresoLateral = document.getElementById('progreso-lateral');
        const tiempoActualLateral = document.getElementById('tiempo-actual-lateral');
        const tiempoTotalLateral = document.getElementById('tiempo-total-lateral');
        
        let musicaReproduciendo = false;
        
        // Verificar elementos esenciales
        if (!audioPlayer) {
            console.log('⚠️ Reproductor de audio no encontrado');
            return;
        }
        
        // Minimizar/maximizar reproductor
        if (btnMinimizar && reproductorLateral) {
            btnMinimizar.addEventListener('click', function() {
                reproductorLateral.classList.toggle('minimizado');
                this.innerHTML = reproductorLateral.classList.contains('minimizado') ?
                    '<i class="fas fa-chevron-left"></i>' :
                    '<i class="fas fa-chevron-right"></i>';
            });
        }
        
        // Configurar eventos del reproductor
        if (btnPlayPauseLateral && iconoPlayLateral) {
            // Play/Pause
            btnPlayPauseLateral.addEventListener('click', function() {
                if (musicaReproduciendo) {
                    audioPlayer.pause();
                    iconoPlayLateral.className = 'fas fa-play';
                    if (discoLateral) discoLateral.classList.remove('girando');
                } else {
                    audioPlayer.play()
                        .then(() => {
                            musicaReproduciendo = true;
                            iconoPlayLateral.className = 'fas fa-pause';
                            if (discoLateral) discoLateral.classList.add('girando');
                        })
                        .catch(error => {
                            console.log('Error reproduciendo música:', error);
                            mostrarOverlay("Música", "Haz clic en cualquier parte de la página y luego en el botón de play");
                        });
                }
                musicaReproduciendo = !musicaReproduciendo;
            });
            
            // Anterior
            const btnAnteriorLateral = document.getElementById('btn-anterior-lateral');
            if (btnAnteriorLateral) {
                btnAnteriorLateral.addEventListener('click', function() {
                    audioPlayer.currentTime = 0;
                    if (!musicaReproduciendo) {
                        audioPlayer.play()
                            .then(() => {
                                musicaReproduciendo = true;
                                iconoPlayLateral.className = 'fas fa-pause';
                                if (discoLateral) discoLateral.classList.add('girando');
                            });
                    }
                });
            }
            
            // Siguiente
            const btnSiguienteLateral = document.getElementById('btn-siguiente-lateral');
            if (btnSiguienteLateral) {
                btnSiguienteLateral.addEventListener('click', function() {
                    audioPlayer.currentTime = 0;
                    if (!musicaReproduciendo) {
                        audioPlayer.play()
                            .then(() => {
                                musicaReproduciendo = true;
                                iconoPlayLateral.className = 'fas fa-pause';
                                if (discoLateral) discoLateral.classList.add('girando');
                            });
                    }
                });
            }
        }
        
        // Volumen
        if (controlVolumenLateral && iconoVolumenLateral) {
            // Configurar icono inicial
            if (controlVolumenLateral.value == 0) {
                iconoVolumenLateral.className = 'fas fa-volume-mute';
            } else if (controlVolumenLateral.value < 50) {
                iconoVolumenLateral.className = 'fas fa-volume-down';
            } else {
                iconoVolumenLateral.className = 'fas fa-volume-up';
            }
            
            // Evento de cambio de volumen
            controlVolumenLateral.addEventListener('input', function() {
                audioPlayer.volume = this.value / 100;
                
                // Cambiar icono según el volumen
                if (this.value == 0) {
                    iconoVolumenLateral.className = 'fas fa-volume-mute';
                } else if (this.value < 50) {
                    iconoVolumenLateral.className = 'fas fa-volume-down';
                } else {
                    iconoVolumenLateral.className = 'fas fa-volume-up';
                }
            });
            
            // Botón mute/unmute
            const btnVolumenLateral = document.getElementById('btn-volumen-lateral');
            if (btnVolumenLateral) {
                btnVolumenLateral.addEventListener('click', function() {
                    if (audioPlayer.volume > 0) {
                        audioPlayer.volume = 0;
                        controlVolumenLateral.value = 0;
                        iconoVolumenLateral.className = 'fas fa-volume-mute';
                    } else {
                        audioPlayer.volume = 0.7;
                        controlVolumenLateral.value = 70;
                        iconoVolumenLateral.className = 'fas fa-volume-up';
                    }
                });
            }
        }
        
        // Barra de progreso clickeable
        if (barraProgresoLateral) {
            barraProgresoLateral.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                audioPlayer.currentTime = pos * audioPlayer.duration;
            });
        }
        
        // Actualizar tiempo y barra de progreso
        audioPlayer.addEventListener('timeupdate', function() {
            const porcentaje = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            
            if (progresoLateral) {
                progresoLateral.style.width = porcentaje + '%';
            }
            
            if (tiempoActualLateral) {
                tiempoActualLateral.textContent = formatearTiempo(audioPlayer.currentTime);
            }
        });
        
        // Actualizar tiempo total cuando se cargan los metadatos
        audioPlayer.addEventListener('loadedmetadata', function() {
            if (tiempoTotalLateral) {
                tiempoTotalLateral.textContent = formatearTiempo(audioPlayer.duration);
            }
        });
        
        // Intentar reproducir automáticamente (con interacción previa)
        setTimeout(() => {
            if (!musicaReproduciendo) {
                // Solo intentar reproducir si el usuario ya interactuó
                audioPlayer.play().then(() => {
                    musicaReproduciendo = true;
                    if (iconoPlayLateral) iconoPlayLateral.className = 'fas fa-pause';
                    if (discoLateral) discoLateral.classList.add('girando');
                }).catch(() => {
                    // Esperar a que el usuario haga clic
                    console.log('Esperando interacción para reproducir música...');
                });
            }
        }, 1000);
        
        console.log('✅ Reproductor lateral configurado');
    }
    
    // 4. Configurar foto interactiva
    function configurarFoto() {
        const fotoPaula = document.getElementById('foto-paula');
        const btnCambiarEfecto = document.getElementById('btn-cambiar-efecto');
        const btnMensajeAleatorio = document.getElementById('btn-mensaje-aleatorio');
        const textoMensaje = document.querySelector('.texto-descripcion');
        
        if (!fotoPaula) {
            console.log('⚠️ Foto de Paula no encontrada');
            return;
        }
        
        // Efectos de la foto
        const efectosFoto = ['normal', 'sepia', 'brillo', 'contraste'];
        let efectoActual = 0;
        
        // Mensajes para la foto
        const mensajesFoto = [
            "Tu sonrisa ilumina hasta el día más gris",
            "Eres mi mayor inspiración",
            "Cada día a tu lado es un regalo",
            "Tu fuerza me asombra cada día",
            "Eres perfecta tal como eres",
            "Mi corazón late más fuerte cuando estás cerca"
        ];
        
        // Cambiar efecto de la foto
        if (btnCambiarEfecto) {
            btnCambiarEfecto.addEventListener('click', function() {
                efectoActual = (efectoActual + 1) % efectosFoto.length;
                
                switch(efectosFoto[efectoActual]) {
                    case 'sepia':
                        fotoPaula.style.filter = 'sepia(100%)';
                        break;
                    case 'brillo':
                        fotoPaula.style.filter = 'brightness(1.3) contrast(1.1)';
                        break;
                    case 'contraste':
                        fotoPaula.style.filter = 'contrast(150%)';
                        break;
                    default:
                        fotoPaula.style.filter = 'none';
                }
                
                // Efecto visual en el botón
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        }
        
        // Cambiar mensaje de la foto
        if (btnMensajeAleatorio && textoMensaje) {
            btnMensajeAleatorio.addEventListener('click', function() {
                const indiceAleatorio = Math.floor(Math.random() * mensajesFoto.length);
                
                // Efecto de desvanecimiento
                textoMensaje.style.opacity = '0';
                
                setTimeout(() => {
                    textoMensaje.textContent = `"${mensajesFoto[indiceAleatorio]}"`;
                    textoMensaje.style.opacity = '1';
                    textoMensaje.style.transition = 'opacity 0.5s';
                }, 300);
                
                // Efecto visual en el botón
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        }
        
        // Efecto hover en la foto
        fotoPaula.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(1deg)';
            this.style.transition = 'transform 0.5s';
        });
        
        fotoPaula.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
        
        console.log('✅ Foto interactiva configurada');
    }
    
    // 5. Configurar fecha actual
    function configurarFecha() {
        const fechaActual = document.getElementById('fecha-actual');
        if (!fechaActual) return;
        
        const ahora = new Date();
        const opciones = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        fechaActual.textContent = ahora.toLocaleDateString('es-ES', opciones);
        
        console.log('✅ Fecha configurada');
    }
    
    // 6. Configurar botón de mensaje secreto
    function configurarBotonSecreto() {
        const btnMensajeSecreto = document.getElementById('btn-mensaje-secreto');
        if (!btnMensajeSecreto) return;
        
        btnMensajeSecreto.addEventListener('click', function() {
            const mensaje = obtenerMensajeAleatorio();
            mostrarOverlay(mensaje.titulo, mensaje.mensaje);
        });
        
        console.log('✅ Botón secreto configurado');
    }
    
    // 7. Configurar botón compartir
    function configurarBotonCompartir() {
        const btnCompartir = document.getElementById('btn-compartir');
        if (!btnCompartir) return;
        
        btnCompartir.addEventListener('click', function() {
            const mensaje = "¡Mira la página especial que hizo Daniel para Paula! 💖";
            
            // Usar la Web Share API si está disponible
            if (navigator.share) {
                navigator.share({
                    title: 'Para Paula - Página Especial',
                    text: mensaje,
                    url: window.location.href
                }).catch(error => {
                    console.log('Error compartiendo:', error);
                    mostrarOverlay("Compartir", 
                        "Puedes compartir esta página con el enlace:\n" + 
                        window.location.href + 
                        "\n\n💖 ¡Que sepas lo especial que eres!");
                });
            } else {
                // Alternativa: copiar al portapapeles
                navigator.clipboard.writeText(window.location.href).then(() => {
                    mostrarOverlay("¡Enlace copiado! 📋", 
                        "El enlace de esta página especial ha sido copiado al portapapeles.\n\n" +
                        "Puedes compartirlo donde quieras y decirle a Paula lo especial que es.");
                }).catch(error => {
                    mostrarOverlay("Compartir", 
                        "Enlace para compartir:\n" + 
                        window.location.href +
                        "\n\nCópialo y compártelo con Paula 💕");
                });
            }
        });
        
        console.log('✅ Botón compartir configurado');
    }
    
    // 8. Efectos decorativos
    function agregarEfectosDecorativos() {
        // Agregar efecto de partículas en el fondo (opcional)
        const body = document.querySelector('body.pagina-contenido');
        if (!body) return;
        
        // Crear contenedor de partículas
        const particulasContainer = document.createElement('div');
        particulasContainer.className = 'particulas-fondo';
        particulasContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        `;
        
        // Agregar al body
        body.appendChild(particulasContainer);
        
        // Crear partículas
        for (let i = 0; i < 20; i++) {
            const particula = document.createElement('div');
            particula.style.cssText = `
                position: absolute;
                width: ${Math.random() * 10 + 2}px;
                height: ${Math.random() * 10 + 2}px;
                background: ${Math.random() > 0.5 ? '#e91e63' : '#9c27b0'};
                border-radius: 50%;
                opacity: ${Math.random() * 0.3 + 0.1};
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: flotarParticula ${Math.random() * 20 + 10}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            
            particulasContainer.appendChild(particula);
        }
        
        // Agregar animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes flotarParticula {
                0%, 100% {
                    transform: translateY(0) translateX(0);
                }
                25% {
                    transform: translateY(-20px) translateX(10px);
                }
                50% {
                    transform: translateY(-40px) translateX(-10px);
                }
                75% {
                    transform: translateY(-20px) translateX(10px);
                }
            }
        `;
        document.head.appendChild(style);
        
        console.log('✅ Efectos decorativos agregados');
    }
    
    // 9. Inicializar todo
    function inicializarContenido() {
        console.log('🚀 Inicializando página de contenido...');
        
        // Inicializar componentes
        inicializarCarrusel();
        configurarVideo();
        configurarReproductorLateral();
        configurarFoto();
        configurarFecha();
        configurarBotonSecreto();
        configurarBotonCompartir();
        agregarEfectosDecorativos();
        
        // Mensaje especial en consola
        console.log('%c🎵 Página Especial para Paula 🎵', 'color: #e91e63; font-size: 18px; font-weight: bold;');
        console.log('%cHecho con ❤️ por Daniel', 'color: #9c27b0; font-size: 14px;');
        console.log('%c💌 Mensaje secreto: Eres la persona más especial de mi vida. 💌', 
            'color: #f44336; font-size: 12px; font-style: italic;');
        
        console.log('✅ Página de contenido inicializada completamente');
    }
    
    // Inicializar
    inicializarContenido();
});