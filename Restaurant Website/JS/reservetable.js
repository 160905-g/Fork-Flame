document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reservationForm');
    const modal = document.getElementById('confirmationModal');
    const modalContent = document.querySelector('.modal-content');
    const bookingIdSpan = document.getElementById('bookingId');
    const reservedDateSpan = document.getElementById('reservedDate');
    const saveButton = document.getElementById('saveButton');
    const closeModalButton = document.getElementById('closeModal');

    // Create and add the "Back to Home" button
    const backToHomeButton = document.createElement('button');
    backToHomeButton.id = 'backToHome';
    backToHomeButton.textContent = 'Back to Home';
    backToHomeButton.style.display = 'none';
    document.body.appendChild(backToHomeButton);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const bookingId = generateBookingId();
        const reservedDate = formatReservedDate();
        
        bookingIdSpan.textContent = bookingId;
        reservedDateSpan.textContent = reservedDate;
        showModal();
    });

    closeModalButton.addEventListener('click', () => {
        hideModal();
        clearForm();
        showBackToHomeButton();
    });

    backToHomeButton.addEventListener('click', () => {
        window.location.href = '../HTML/restaurant.html'; // Updated path
    });

    saveButton.addEventListener('click', () => {
        // Hide the save and close buttons before capturing
        saveButton.style.display = 'none';
        closeModalButton.style.display = 'none';

        // Clone the modal content to manipulate it without affecting the original
        const clonedContent = modalContent.cloneNode(true);
        document.body.appendChild(clonedContent);

        // Set styles for the cloned content
        clonedContent.style.position = 'absolute';
        clonedContent.style.left = '-9999px';
        clonedContent.style.top = '-9999px';
        clonedContent.style.width = '500px';
        clonedContent.style.height = 'auto';
        clonedContent.style.transform = 'none';

        html2canvas(clonedContent, {
            scale: 2, // Increase scale for better quality
            backgroundColor: null, // Preserve transparency
            width: 500,
            height: clonedContent.offsetHeight,
            scrollY: -window.scrollY
        }).then(canvas => {
            // Remove the cloned content
            document.body.removeChild(clonedContent);

            // Show the buttons again
            saveButton.style.display = 'inline-block';
            closeModalButton.style.display = 'inline-block';

            const link = document.createElement('a');
            link.download = 'reservation_confirmation.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    });

    function showModal() {
        modal.style.display = 'flex';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    }

    function hideModal() {
        modal.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
    }

    function clearForm() {
        form.reset();
    }

    function showBackToHomeButton() {
        backToHomeButton.style.display = 'block';
        backToHomeButton.style.position = 'fixed';
        backToHomeButton.style.bottom = '20px';
        backToHomeButton.style.left = '50%';
        backToHomeButton.style.width='200px';
        backToHomeButton.style.transform = 'translateX(-50%)';
        backToHomeButton.style.padding = '10px 20px';
        backToHomeButton.style.backgroundColor = 'var(--primary-color)';
        backToHomeButton.style.color = '#fff';
        backToHomeButton.style.border = 'none';
        backToHomeButton.style.borderRadius = '4px';
        backToHomeButton.style.cursor = 'pointer';
        backToHomeButton.style.fontSize = '16px';
        backToHomeButton.style.fontWeight = 'bold';
    }

    function generateBookingId() {
        return Math.random().toString(36).substr(2, 16).toUpperCase();
    }

    function formatReservedDate() {
        const dateInput = document.getElementById('date');
        const timeInput = document.getElementById('time');
        const date = new Date(`${dateInput.value}T${timeInput.value}`);
        return date.toLocaleString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric'
        });
    }
});
