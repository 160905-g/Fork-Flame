document.addEventListener('DOMContentLoaded', () => {
    const cardContainer = document.querySelector('.card-container');
    const cards = document.querySelectorAll('.card');
    const prevButton = document.getElementById('prevButton');
    const nextButton = document.getElementById('nextButton');
    let currentIndex = 0;

    function showCard(index) {
        cards.forEach((card, i) => {
            if (i === index) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
        currentIndex = index;
        updateButtonVisibility();
    }

    function updateButtonVisibility() {
        prevButton.style.visibility = currentIndex === 0 ? 'hidden' : 'visible';
        nextButton.style.visibility = currentIndex === cards.length - 1 ? 'hidden' : 'visible';
    }

    prevButton.addEventListener('click', () => {
        if (currentIndex > 0) {
            showCard(currentIndex - 1);
        }
    });

    nextButton.addEventListener('click', () => {
        if (currentIndex < cards.length - 1) {
            showCard(currentIndex + 1);
        }
    });

    // Initialize the first card
    showCard(0);

    // Optional: Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            showCard(currentIndex - 1);
        } else if (e.key === 'ArrowRight' && currentIndex < cards.length - 1) {
            showCard(currentIndex + 1);
        }
    });

    // Function to create the booking form
    function createBookingForm() {
        const form = document.createElement('div');
        form.className = 'booking-form hidden';
        form.innerHTML = `
            <form>
                <input type="text" name="name" placeholder="Name" required>
                <input type="tel" name="phone" placeholder="Phone" required>
                <div class="date-time-container">
                    <input type="date" name="date" required>
                    <input type="time" name="time" required>
                </div>
                <input type="number" name="guests" placeholder="Number of Guests" required>
                <select name="occasion" required>
                    <option value="">Select Occasion</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="business">Business</option>
                    <option value="other">Other</option>
                </select>
                <button type="submit" class="submit-booking">Book Now!</button>
                <button type="button" class="cancel-booking">Cancel</button>
            </form>
        `;
        return form;
    }

    // Add booking form to each card
    const cardContents = document.querySelectorAll('.card-content');
    cardContents.forEach(cardContent => {
        const bookingForm = createBookingForm();
        cardContent.appendChild(bookingForm);
    });

    // Handle "Book Now" button clicks
    const bookNowButtons = document.querySelectorAll('.book-now');
    bookNowButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const cardContent = e.target.closest('.card-content');
            const bookingForm = cardContent.querySelector('.booking-form');
            
            cardContent.classList.add('form-visible');
            bookingForm.classList.remove('hidden');
            bookingForm.classList.add('visible');
        });
    });

    // Handle "Cancel" button clicks
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('cancel-booking')) {
            const cardContent = e.target.closest('.card-content');
            const bookingForm = cardContent.querySelector('.booking-form');
            
            cardContent.classList.remove('form-visible');
            bookingForm.classList.remove('visible');
            bookingForm.classList.add('hidden');
        }
    });

    // Optional: Close form when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.card-content') && !e.target.classList.contains('book-now')) {
            const visibleForms = document.querySelectorAll('.booking-form.visible');
            visibleForms.forEach(form => {
                form.classList.remove('visible');
                form.classList.add('hidden');
                form.closest('.card-content').classList.remove('form-visible');
            });
        }
    });

    // Add this function to generate a random booking ID
    function generateBookingId() {
        return Math.random().toString(36).substr(2, 9).toUpperCase();
    }

    // Add this function to format the date and time
    function formatDateTime(date, time) {
        const dateObj = new Date(`${date}T${time}`);
        return dateObj.toLocaleString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric'
        });
    }

    // Modify the event listener for form submission
    document.addEventListener('submit', (e) => {
        if (e.target.closest('.booking-form')) {
            e.preventDefault();
            const form = e.target;
            const bookingId = generateBookingId();
            const reservedDate = formatDateTime(form.date.value, form.time.value);

            // Update the confirmation modal
            document.getElementById('bookingId').textContent = bookingId;
            document.getElementById('reservedDate').textContent = reservedDate;

            // Show the confirmation modal
            document.getElementById('confirmationModal').classList.remove('hidden');

            // Hide the booking form
            const cardContent = form.closest('.card-content');
            const bookingForm = cardContent.querySelector('.booking-form');
            cardContent.classList.remove('form-visible');
            bookingForm.classList.remove('visible');
            bookingForm.classList.add('hidden');
        }
    });

    // Modify the event listener for the 'saveScreenshot' button
    document.getElementById('saveScreenshot').addEventListener('click', () => {
        const modalContent = document.querySelector('.modal-content');
        const callbackMessage = modalContent.querySelector('p[style="font-style: italic;"]');
        const modalButtons = modalContent.querySelector('.modal-buttons');

        // Hide the callback message and buttons
        callbackMessage.style.display = 'none';
        modalButtons.style.display = 'none';

        html2canvas(modalContent).then(canvas => {
            // Convert the canvas to a data URL
            const imgData = canvas.toDataURL('image/png');
            
            // Create a temporary link element
            const link = document.createElement('a');
            link.download = 'reservation_confirmation.png';
            link.href = imgData;
            
            // Append the link to the body (required for Firefox)
            document.body.appendChild(link);
            
            // Trigger the download
            link.click();
            
            // Remove the link from the body
            document.body.removeChild(link);

            // Show the callback message and buttons again
            callbackMessage.style.display = 'block';
            modalButtons.style.display = 'flex';
        }).catch(error => {
            console.error('Error generating screenshot:', error);
            alert('Failed to generate screenshot. Please try again.');

            // Show the callback message and buttons again in case of error
            callbackMessage.style.display = 'block';
            modalButtons.style.display = 'flex';
        });
    });

    document.getElementById('closeModal').addEventListener('click', () => {
        document.getElementById('confirmationModal').classList.add('hidden');
    });
});
