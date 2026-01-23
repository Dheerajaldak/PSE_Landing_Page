document.addEventListener('DOMContentLoaded', () => {
    /* Feature Slider Logic */
    const track = document.querySelector('.slider-track');
    const nextBtn = document.querySelector('.nav-circle.next');
    const prevBtn = document.querySelector('.nav-circle.prev');

    if (track && nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            track.style.transform = "translateX(-270px)"; 
            // Note: For production, implement a real index-based slide
        });
        prevBtn.addEventListener('click', () => {
            track.style.transform = "translateX(0)";
        });
    }
});