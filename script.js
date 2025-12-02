console.log('Welcome to Netflix Clone!');

// Email validation function
function validateEmail() {
    const emailInput = document.getElementById("email");
    const emailValue = emailInput.value.trim();

    // Email regex pattern for validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
        emailInput.style.borderColor = "#e87c03";
        emailInput.placeholder = "Email is required";
        emailInput.value = "";

        // Reset border after 2 seconds
        setTimeout(() => {
            emailInput.style.borderColor = "rgba(128, 128, 128, 0.7)";
            emailInput.placeholder = "Email address";
        }, 2000);
    } else if (!emailPattern.test(emailValue)) {
        emailInput.style.borderColor = "#e87c03";
        emailInput.placeholder = "Please enter a valid email";
        emailInput.value = "";

        // Reset border after 2 seconds
        setTimeout(() => {
            emailInput.style.borderColor = "rgba(128, 128, 128, 0.7)";
            emailInput.placeholder = "Email address";
        }, 2000);
    } else {
        // Valid email - redirect to Netflix signup
        window.location.href = `https://www.netflix.com/signup/registration?locale=en-PK`;
    }
}

// Allow Enter key to submit email
document.addEventListener('DOMContentLoaded', function () {
    const emailInput = document.getElementById("email");
    if (emailInput) {
        emailInput.addEventListener('keypress', function (event) {
            if (event.key === 'Enter') {
                validateEmail();
            }
        });
    }
});

// FAQ toggle function
function toggleAnswer(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('.svg img');

    // Check if the selected answer is currently visible
    if (answer.style.display === 'block') {
        // Hide the answer and reset icon
        answer.style.display = 'none';
        icon.classList.remove('rotate');
    } else {
        // Close all other answers first
        const allAnswers = document.querySelectorAll('.answer');
        const allIcons = document.querySelectorAll('.svg img');

        allAnswers.forEach(ans => ans.style.display = 'none');
        allIcons.forEach(icn => icn.classList.remove('rotate'));

        // Show the selected answer and rotate icon
        answer.style.display = 'block';
        icon.classList.add('rotate');
    }
}

// Smooth scroll for album sections
const albumContainers = document.querySelectorAll('.albums');
albumContainers.forEach(container => {
    let isDown = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
        isDown = true;
        container.style.cursor = 'grabbing';
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    });

    container.addEventListener('mouseleave', () => {
        isDown = false;
        container.style.cursor = 'pointer';
    });

    container.addEventListener('mouseup', () => {
        isDown = false;
        container.style.cursor = 'pointer';
    });

    container.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    });
});