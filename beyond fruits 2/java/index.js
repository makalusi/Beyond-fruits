lucide.createIcons();

// Image Carousel with Rotation
(function() {
    const images = [
        '../images/bb2.png',
        '../images/bb3.png',
        '../images/bb4.png',
        '../images/bb5.png',
        '../images/bb6.png',
        '../images/bb7.png',
        '../images/bb8.png'
    ];
    
    const carouselContainer = document.getElementById('imageCarousel');
    let currentIndex = 0;
    
    // Create and insert all images
    images.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Organic fruit image ${index + 1}`;
        img.className = `carousel-image rotate-image ${index === 0 ? 'active' : ''}`;
        carouselContainer.appendChild(img);
    });
    
    // Function to switch to next image
    function nextImage() {
        const allImages = carouselContainer.querySelectorAll('.carousel-image');
        
        // Remove active class from current image
        allImages[currentIndex].classList.remove('active');
        
        // Move to next image
        currentIndex = (currentIndex + 1) % images.length;
        
        // Add active class to new image
        allImages[currentIndex].classList.add('active');
    }
    
    // Auto-rotate images every 3 seconds
    setInterval(nextImage, 3000);
})();

