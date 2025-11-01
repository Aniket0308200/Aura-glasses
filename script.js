document.addEventListener("DOMContentLoaded", function () {
    const fadeInElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of the item must be visible to trigger
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing after it's visible
            }
        });
    }, observerOptions);

    fadeInElements.forEach(el => {
        observer.observe(el);
    });
    const waitlistForm = document.getElementById('waitlist-form');
    const formStatus = document.getElementById('form-status');

    async function handleWaitlistSubmit(event) {
        event.preventDefault();
        const data = new FormData(event.target);
        const submitButton = waitlistForm.querySelector('button');
        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        try {
            const response = await fetch(event.target.action, {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                formStatus.textContent = "Thank you! We'll notify you first.";
                formStatus.style.color = "green";
                waitlistForm.reset();
            } else {
                formStatus.textContent = "Oops! Something went wrong.";
                formStatus.style.color = "red";
            }
        } catch (error) {
            formStatus.textContent = "Oops! Something went wrong.";
            formStatus.style.color = "red";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "NOTIFY ME";
        }
    }

    if (waitlistForm) {
        waitlistForm.addEventListener("submit", handleWaitlistSubmit);
    }
});