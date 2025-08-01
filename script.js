document.addEventListener('DOMContentLoaded', function () {

    // --- Featured Project Slider ---
    const projectSlider = document.querySelector('.project-slider');
    if (projectSlider) {
        const slides = Array.from(projectSlider.children);
        const nextBtn = document.querySelector('.next-btn');
        const prevBtn = document.querySelector('.prev-btn');
        let currentIndex = 0;

        function updateSlider() {
            projectSlider.style.transform = `translateX(-${currentIndex * 100}%)`;
        }

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlider();
        });
    }


    // --- Testimonial Slider ---
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
        const testimonials = document.querySelectorAll('.testimonial-card');
        const nextBtnTestimonial = document.querySelector('.next-btn-testimonial');
        const prevBtnTestimonial = document.querySelector('.prev-btn-testimonial');
        let currentTestimonialIndex = 0;

        function showTestimonial(index) {
            testimonials.forEach((card, i) => {
                card.classList.remove('active');
                if (i === index) {
                    card.classList.add('active');
                }
            });
        }

        nextBtnTestimonial.addEventListener('click', () => {
            currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
            showTestimonial(currentTestimonialIndex);
        });

        prevBtnTestimonial.addEventListener('click', () => {
            currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonials.length) % testimonials.length;
            showTestimonial(currentTestimonialIndex);
        });

        // Show the first testimonial initially
        showTestimonial(0);
    }

});