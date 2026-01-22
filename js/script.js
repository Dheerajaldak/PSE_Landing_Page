document.addEventListener('DOMContentLoaded', () => {
    /* Basic slider for Must Visit Section */
    const track = document.querySelector('.slider-track');
    const nextBtn = document.querySelector('.nav-circle.next');
    const prevBtn = document.querySelector('.nav-circle.prev');

    if (track && nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: 300, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -300, behavior: 'smooth' });
        });
    }
});