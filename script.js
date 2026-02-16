// Typed Text
document.addEventListener('DOMContentLoaded', () => {
    const typed = new Typed('.typing-text', {
        strings: ['Frontend Developer', 'Web Developer', 'Youtuber'],
        typeSpeed: 70,
        backSpeed: 70,
        backDelay: 1000,
        loop: true,
    });
});






    document.addEventListener("DOMContentLoaded", function () {
        const aboutSection = document.querySelector(".about");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("fade-in");
                    }
                });
            },
            { threshold: 0.5 }
        );
        observer.observe(aboutSection);
    });

    // Form Validation
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = this.querySelectorAll('input, textarea');
            let isValid = true;
            let firstInvalidField = null;
            
            // Remove previous error messages
            document.querySelectorAll('.error-message').forEach(msg => msg.remove());
            inputs.forEach(input => input.classList.remove('input-error'));
            
            // Validate each field
            inputs.forEach(input => {
                if (input.value.trim() === '') {
                    isValid = false;
                    input.classList.add('input-error');
                    
                    const errorMsg = document.createElement('small');
                    errorMsg.className = 'error-message';
                    errorMsg.style.color = '#ff499e';
                    errorMsg.style.display = 'block';
                    errorMsg.style.marginTop = '5px';
                    errorMsg.textContent = `${input.placeholder || 'This field'} is required`;
                    
                    input.parentElement.appendChild(errorMsg);
                    
                    if (!firstInvalidField) {
                        firstInvalidField = input;
                    }
                }
            });
            
            if (isValid) {
                alert('Thank you! Your message has been sent successfully.');
                this.reset();
            } else if (firstInvalidField) {
                firstInvalidField.focus();
            }
        });
    }





