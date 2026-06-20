// Saari images aur lightbox elements ko select karna
const galleryItems = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

let currentIndex = 0;

// 1. Lightbox Open karne ka function
galleryItems.forEach((img, index) => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex'; // Modal ko show karna
        lightboxImg.src = img.src;      // Clicked image ki src modal me daalna
        currentIndex = index;           // Current active image index set karna
    });
});

// 2. Lightbox Close karne ka function
function closeLightbox() {
    lightbox.style.display = 'none';
}

// 3. Next / Previous image par switch karne ka function
function changeImage(direction) {
    currentIndex += direction;

    // loop mechanism loop control: agar end me pahonch jaye toh starting me aa jaye
    if (currentIndex >= galleryItems.length) {
        currentIndex = 0;
    }
    // agar peeche jate hue starting se pehle chala jaye toh last image par aa jaye
    if (currentIndex < 0) {
        currentIndex = galleryItems.length - 1;
    }

    lightboxImg.src = galleryItems[currentIndex].src;
}

// 4. Keyboard controls (Escape se close, Arrow keys se next/prev)
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') changeImage(1);
        if (e.key === 'ArrowLeft') changeImage(-1);
    }
});

// Lightbox ke background par click karne se modal close ho jaye
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});