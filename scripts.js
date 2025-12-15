// scripts.js

let currentIndex = 0;
const images = [
    "imagenesu/Embarque0.png", // Cambia las rutas según tus imágenes
    "imagenesu/Embarque1.png",
    "imagenesu/Embarque2.png",
    "imagenesu/Embarque3.png",
    "imagenesu/Embarque4.png",
];


function openLightbox() {
    document.getElementById("lightbox").style.display = "block";
}

function closeLightbox(event) {
    if (event.target.className === "lightbox") {
        document.getElementById("lightbox").style.display = "none";
        document.body.style.overflow = "auto"; // Permitir el desplazamiento cuando el lightbox se cierra
    }
}

function currentSlide(index) {
    currentIndex = index - 1; // Ajusta el índice para empezar desde 0
    showSlide();
}

function plusSlides(n) {
    currentIndex += n;
    if (currentIndex < 0) {
        currentIndex = images.length - 1; // Vuelve al final
    }
    if (currentIndex >= images.length) {
        currentIndex = 0; // Vuelve al inicio
    }
    showSlide();
}

function showSlide() {
    document.getElementById("lightboxImage").src = images[currentIndex];
    document.body.style.overflow = "hidden"; // Desactiva el desplazamiento del fondo
}

// Inicializa la primera imagen en el lightbox al abrirlo
document.getElementById("lightboxImage").src = images[0];












