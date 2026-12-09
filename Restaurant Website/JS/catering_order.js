document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('cateringForm');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Here you would typically send the form data to a server
        // For this example, we'll just show the success message

        // Show the success message
        successMessage.style.display = 'block';

        // Scroll to the top of the page
        window.scrollTo(0, 0);

        // Hide the success message after 5 seconds
        setTimeout(function() {
            successMessage.style.display = 'none';
        }, 5000);

        // Clear the form
        form.reset();
    });
});