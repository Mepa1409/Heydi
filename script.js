const envelope = document.getElementById('envelope');

// Creamos el objeto de audio directamente en JavaScript
const musica = new Audio('music/musica.mp3'); 
musica.loop = true; // Para que se repita
musica.volume = 1;  // Volumen al máximo

envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');

    if (envelope.classList.contains('open')) {
        // Intentar reproducir la música al abrir
        musica.play().catch(error => {
            console.log("El navegador bloqueó el audio. Haz clic de nuevo.");
        });
    } else {
        // Pausar y reiniciar si se cierra el sobre
        musica.pause();
        musica.currentTime = 0;
    }
});