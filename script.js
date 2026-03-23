document.addEventListener('DOMContentLoaded', () => {

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuButton && navMenu) {
        mobileMenuButton.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuButton.classList.toggle('active');
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuButton.classList.remove('active');
            });
        });
    }

    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('fade-in-on-load');
    }

    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');

    if (animateOnScrollElements.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animateOnScrollElements.forEach(element => {
            observer.observe(element);
        });
    }

    const tourCategoryButtons = document.querySelectorAll('.tour-category-button');
    const tourCardsContainer = document.querySelector('.tour-cards-container');

    if (tourCategoryButtons.length > 0 && tourCardsContainer) {
        tourCategoryButtons.forEach(button => {
            button.addEventListener('click', () => {
                tourCategoryButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const category = button.dataset.category;

                tourCardsContainer.querySelectorAll('.tour-card').forEach(card => {
                    if (category === 'all' || card.dataset.category === category) {
                        card.style.display = 'block';
                        card.classList.add('fade-in');
                        setTimeout(() => card.classList.remove('fade-in'), 500);
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });

        const allButton = document.querySelector('.tour-category-button[data-category="all"]');
        if (allButton) {
            allButton.click();
        }
    }

    const bookingForm = document.getElementById('booking-form');

    if (bookingForm) {
        bookingForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const submitButton = bookingForm.querySelector('button[type="submit"]');
            const formMessage = document.getElementById('form-message');
            const formData = new FormData(bookingForm);

            let isValid = true;
            let errorMessage = '';

            const name = formData.get('name');
            const email = formData.get('email');
            const desiredReality = formData.get('desiredReality');
            const message = formData.get('message');

            if (!name || name.trim() === '') {
                isValid = false;
                errorMessage += 'Name is required.<br>';
            }
            if (!email || email.trim() === '') {
                isValid = false;
                errorMessage += 'Email is required.<br>';
            } else if (!/\S+@\S+\.\S+/.test(email)) {
                isValid = false;
                errorMessage += 'Please enter a valid email address.<br>';
            }
            if (!desiredReality || desiredReality.trim() === '') {
                isValid = false;
                errorMessage += 'Desired Reality is required.<br>';
            }
            if (!message || message.trim() === '') {
                isValid = false;
                errorMessage += 'Message is required.<br>';
            }

            if (!isValid) {
                formMessage.innerHTML = `<span style="color: red;">${errorMessage}</span>`;
                formMessage.style.display = 'block';
                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
            formMessage.style.display = 'none';

            try {
                // Simulate network delay for an async operation
                await new Promise(resolve => setTimeout(resolve, 1500));

                formMessage.innerHTML = '<span style="color: green;">Thank you for your inquiry! We will contact you soon to begin your interdimensional journey.</span>';
                formMessage.style.display = 'block';
                bookingForm.reset();

            } catch (error) {
                console.error('Submission error:', error);
                formMessage.innerHTML = '<span style="color: red;">There was an error sending your message. Please try again later.</span>';
                formMessage.style.display = 'block';
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = 'Submit Inquiry';
            }
        });
    }

});