/* ============================================= */
/* PARTE 1: ANIMACIÓN DE CANVAS (Partículas)     */
/* ============================================= */
const canvas = document.getElementById('particle-canvas');
// Asegurarnos de que el canvas existe antes de intentar usarlo
if (canvas) {
    const ctx = canvas.getContext('2d');

    let particles = [];
    const particleCount = 100; // Número de partículas
    const connectDistance = 100; // Distancia para conectar partículas
    
    // Usamos el color de tu marca (verde acento) con transparencia
    const particleColor = 'rgba(66, 197, 138, 0.5)'; 
    const lineColor = `rgba(66, 197, 138, 0.3)`;

    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // Clase para una partícula
    class Particle {
        constructor(x, y, radius, velocity) {
            this.x = x;
            this.y = y;
            this.radius = radius;
            this.velocity = velocity;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = particleColor;
            ctx.fill();
            ctx.closePath();
        }

        update() {
            // Mover partícula
            this.x += this.velocity.x;
            this.y += this.velocity.y;

            // Rebote en los bordes
            if (this.x < 0 || this.x > canvas.width) this.velocity.x *= -1;
            if (this.y < 0 || this.y > canvas.height) this.velocity.y *= -1;
        }
    }

    // Inicializar partículas
    function initParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            const radius = Math.random() * 2 + 1; // Radio entre 1 y 3
            const x = Math.random() * (canvas.width - radius * 2) + radius;
            const y = Math.random() * (canvas.height - radius * 2) + radius;
            const velocity = {
                x: (Math.random() - 0.5) * 0.5, // Movimiento lento
                y: (Math.random() - 0.5) * 0.5
            };
            particles.push(new Particle(x, y, radius, velocity));
        }
    }

    // Conectar partículas
    function connectParticles() {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectDistance) {
                    const opacity = 1 - (distance / connectDistance);
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.strokeStyle = `rgba(66, 197, 138, ${opacity * 0.3})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    ctx.closePath();
                }
            }
        }
    }

    // Bucle de animación
    var animationFrameId; // Lo declaramos aquí para poder cancelarlo después
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        animationFrameId = requestAnimationFrame(animate);
    }

    // Ajustar al cambiar tamaño de ventana
    window.addEventListener('resize', () => {
        setCanvasSize();
        initParticles();
    });

    // Iniciar animación
    setCanvasSize();
    initParticles();
    animate();

} // Fin del 'if (canvas)'


/* ============================================= */
/* PARTE 2: LÓGICA DE CARGA (6 Segundos + real) */
/* ============================================= */

(function() {
    const loadingBar = document.querySelector('.loading-bar');
    const loadingPercentage = document.querySelector('.loading-percentage');

    // 1. Banderas de estado
    let pageLoadDone = false;     // ¿La página REAL terminó de cargar?
    let simulationDone = false; // ¿La simulación de 6 seg. terminó?

    // 2. Simulación de carga (6 segundos)
    const simulationDuration = 2000; // 2 segundos
    let progress = 0;
    const intervalTime = 50; // Actualizar cada 50ms
    const increment = (intervalTime / simulationDuration) * 100;

    const simulationInterval = setInterval(() => {
        progress += increment;

        if (progress >= 100) {
            progress = 100;
            clearInterval(simulationInterval);
            simulationDone = true; // Marca la simulación como completa
            tryFinishLoading(); // Intenta terminar
        }

        // Actualiza la UI (solo si los elementos existen)
        if (loadingBar && loadingPercentage) {
            loadingBar.style.width = `${progress}%`;
            loadingPercentage.textContent = `${Math.floor(progress)}%`;
        }

    }, intervalTime);


    // 3. Evento de carga real de la página
    window.onload = () => {
        pageLoadDone = true; // Marca la carga real como completa
        tryFinishLoading(); // Intenta terminar
    };


    // 4. Función "Guardia" para terminar
    function tryFinishLoading() {
        if (pageLoadDone && simulationDone) {
            
            // Espera un momento corto (300ms) para que el usuario vea el "100%"
            setTimeout(() => {
                // Añade la clase que activa las transiciones CSS
                document.body.classList.add('page-loaded');
                
                // Detiene la animación del canvas para ahorrar recursos
                // (animationFrameId fue declarado en la Parte 1)
                if (typeof animationFrameId !== 'undefined') {
                    cancelAnimationFrame(animationFrameId);
                }
            }, 300);
        }
    }
})();