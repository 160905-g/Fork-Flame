var navbar = document.querySelector(".navbar");
var company = document.querySelector(".company");

window.onscroll = function () {
    if (window.scrollY > 50) {
        company.style.fontSize = "25px";
        navbar.style.height = "80px";
        navbar.style.padding = "10px 20px";
    } else {
        company.style.fontSize = "30px";
        navbar.style.height = "100px";
        navbar.style.padding = "15px 20px";
    }
}
let currentCategory = 'ALL';
let currentDietType = 'ALL';
let currentTimeSort = 'ALL';

function applyRandomDiscounts() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const priceElement = card.querySelector('p:nth-of-type(1)');
        const originalPriceSpan = priceElement.querySelector('.original-price');
        const discountedPriceSpan = priceElement.querySelector('.discounted-price');

        if (originalPriceSpan && discountedPriceSpan) {
            const originalPrice = parseFloat(originalPriceSpan.textContent.replace('₹', ''));
            const discountPercent = Math.floor(Math.random() * 4 + 1) * 5; // 5%, 10%, 15%, or 20% discount
            const discountedPrice = Math.round(originalPrice * (100 - discountPercent) / 100);

            originalPriceSpan.style.textDecoration = 'line-through';
            originalPriceSpan.style.color = '#888';
            discountedPriceSpan.textContent = `₹${discountedPrice}`;
            discountedPriceSpan.style.color = '#FF6B35';
            discountedPriceSpan.style.fontWeight = 'bold';

            const discountLabel = document.createElement('div');
            discountLabel.className = 'discount-label';
            discountLabel.textContent = `${discountPercent}% OFF`;
            discountLabel.style.position = 'absolute';
            discountLabel.style.top = '5px';
            discountLabel.style.right = '10px';
            discountLabel.style.backgroundColor = '#FF9A00';
            discountLabel.style.color = '#333333';
            discountLabel.style.padding = '5px 10px';
            discountLabel.style.borderRadius = '4px';
            discountLabel.style.fontWeight = 'bold';
            discountLabel.style.fontSize = '14px';
            
            const imageContainer = card.querySelector('.image-container');
            if (imageContainer) {
                imageContainer.style.position = 'relative';
                // Remove existing discount label if any
                const existingLabel = imageContainer.querySelector('.discount-label');
                if (existingLabel) {
                    existingLabel.remove();
                }
                imageContainer.appendChild(discountLabel);
            }
        }
    });
}

function sortByTime() {
    currentTimeSort = document.getElementById('timeSort').value;
    applyFilters();
}

function filterMenu(category) {
    currentCategory = category;
    applyFilters();
}

function filterByDietType() {
    currentDietType = document.getElementById('dietType').value;
    applyFilters();
}

function applyFilters() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const dietType = card.querySelector('.badge').classList.contains('badge-secondary') ? 'VEG' : 'NON-VEG';
        const prepTime = parseInt(card.getAttribute('data-prep-time').split(' ')[0]);
        
        const categoryMatch = currentCategory === 'ALL' || cardCategory === currentCategory;
        const dietTypeMatch = currentDietType === 'ALL' || dietType === currentDietType;
        const timeSortMatch = currentTimeSort === 'ALL' || 
                             (currentTimeSort === 'QUICK' && prepTime <= 15) ||
                             (currentTimeSort === 'MEDIUM' && prepTime > 15 && prepTime <= 30) ||
                             (currentTimeSort === 'LONG' && prepTime > 30);

        if (categoryMatch && dietTypeMatch && timeSortMatch) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Apply random discounts when the page loads
window.addEventListener('load', applyRandomDiscounts);

// Initial filter application
applyFilters();

// Modal functionality
const modale = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalNutrients = document.getElementById('modal-nutrients');
const modalImage = document.getElementById('modal-image');
const closeModal = document.getElementsByClassName('close')[0];

// Open modal when a card is clicked
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        modalTitle.textContent = card.getAttribute('data-name');
        modalDescription.textContent = card.getAttribute('data-description');
        const nutrients = card.getAttribute('data-nutrients').split(', ').map(nutrient => `<p>${nutrient}</p>`).join('');
        modalNutrients.innerHTML = nutrients;
        modalImage.src = card.getAttribute('data-image');
        modale.style.display = 'block';
    });
});

// Close modal when close button is clicked
closeModal.addEventListener('click', () => {
    modale.style.display = 'none';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', event => {
    if (event.target === modal) {
        modale.style.display = 'none';
    }
});
// Function to open the modal and populate it with the card's data
function openModal(card) {
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalPrepTime = document.getElementById('modal-prep-time');
    const modalDescription = document.getElementById('modal-description');

    modalImage.src = card.dataset.image;
    modalTitle.textContent = card.dataset.name;
    modalPrepTime.textContent = card.dataset.prepTime;
    modalDescription.textContent = card.dataset.description;

    modal.style.display = 'block';
}

let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Update these variables at the beginning of your file
const wishlistSidebar = document.getElementById('wishlist-sidebar');
const openWishlistBtn = document.querySelector('.wishlist-container');
const closeWishlistBtn = document.getElementById('close-wishlist');
const wishlistItems = document.getElementById('wishlist-items');

// Update the openWishlistSidebar function
function openWishlistSidebar() {
    wishlistSidebar.classList.add('open');
    updateWishlistSidebar();
}

// Update the closeWishlistSidebar function
function closeWishlistSidebar() {
    wishlistSidebar.classList.remove('open');
}

// Add event listeners for opening and closing the wishlist sidebar
openWishlistBtn.addEventListener('click', openWishlistSidebar);
closeWishlistBtn.addEventListener('click', closeWishlistSidebar);

// Close wishlist sidebar when clicking outside of it
document.addEventListener('click', (event) => {
    if (!wishlistSidebar.contains(event.target) && !openWishlistBtn.contains(event.target)) {
        closeWishlistSidebar();
    }
});
// Function to update the wishlist sidebar
function updateWishlistSidebar() {
    wishlistItems.innerHTML = '';
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="empty-wishlist">Your wishlist is empty.</p>';
    } else {
        wishlist.forEach(item => {
            const wishlistItem = document.createElement('div');
            wishlistItem.classList.add('wishlist-item');
            wishlistItem.innerHTML = `
                <span class="wishlist-item-name" onclick="openModalFromWishlist('${item.id}')">${item.name}</span>
                <button class="remove-from-wishlist" onclick="removeFromWishlist('${item.name}', event)">Remove</button>
            `;
            wishlistItems.appendChild(wishlistItem);
        });
    }
}

// Function to open the modal with item details from wishlist
function openModalFromWishlist(itemId) {
    const item = wishlist.find(item => item.id === itemId);
    if (item) {
        openModal(item);
    }
}

// Function to update the wishlist count
function updateWishlistCount() {
    const wishlistCount = document.getElementById('wishlist-count');
    wishlistCount.textContent = wishlist.length;
}

// Function to remove an item from the wishlist
function removeFromWishlist(itemName, event) {
    event.stopPropagation(); // Stop the event from propagating to the document click listener
    const index = wishlist.findIndex(item => item.name === itemName);
    if (index !== -1) {
        wishlist.splice(index, 1);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistIcon(itemName, false);
        updateWishlistCount();
        updateWishlistSidebar();
    }
}

// Function to initialize the wishlist
function initializeWishlist() {
    updateWishlistCount();
    updateWishlistSidebar();
    
    // Initialize wishlist icons
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const itemName = card.querySelector('h4').textContent;
        const wishlistBtn = card.querySelector('.wishlist-btn');
        const isFavorite = wishlist.some(item => item.name === itemName);
        if (isFavorite) {
            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
            wishlistBtn.style.color = 'red';
        } else {
            wishlistBtn.innerHTML = '<i class="far fa-heart"></i>';
            wishlistBtn.style.color = 'black';
        }
    });
}

// Function to update wishlist icons
function updateWishlistIcon(itemName, isFavorite) {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        if (card.querySelector('h4').textContent === itemName) {
            const wishlistBtn = card.querySelector('.wishlist-btn');
            if (isFavorite) {
                wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
                wishlistBtn.style.color = 'red';
            } else {
                wishlistBtn.innerHTML = '<i class="far fa-heart"></i>';
                wishlistBtn.style.color = 'black';
            }
        }
    });
}

// Function to toggle wishlist
function toggleWishlist(button, event) {
    event.stopPropagation();
    const card = button.closest('.card');
    const itemName = card.querySelector('h4').textContent;
    const itemIndex = wishlist.findIndex(item => item.name === itemName);

    if (itemIndex === -1) {
        // Item is not in the wishlist, add it
        wishlist.push({
            id: card.dataset.id,
            name: card.dataset.name,
            description: card.dataset.description,
            image: card.dataset.image,
            nutrients: card.dataset.nutrients,
            prepTime: card.dataset.prepTime
        });
        button.innerHTML = '<i class="fas fa-heart"></i>';
        button.style.color = 'red';
    } else {
        // Item is already in the wishlist, remove it
        wishlist.splice(itemIndex, 1);
        button.innerHTML = '<i class="far fa-heart"></i>';
        button.style.color = 'black';
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    updateWishlistSidebar();
}

// Function to add item to wishlist
function addToWishlist(item) {
    const wishlistItems = document.getElementById('wishlist-items');
    const wishlistItem = document.createElement('div');
    wishlistItem.className = 'wishlist-item';
    wishlistItem.dataset.id = item.dataset.id;
    wishlistItem.innerText = item.dataset.name;
    wishlistItem.addEventListener('click', () => {
        openModalFromWishlist(item.dataset.id);
    });
    wishlistItems.appendChild(wishlistItem);
}

// Event listener for closing the modal
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'none';
});

// Event listener for closing the wishlist sidebar
document.getElementById('close-wishlist').addEventListener('click', () => {
    closeWishlistSidebar();
});

// Make sure to call initializeWishlist when the page loads
window.addEventListener('load', () => {
    applyRandomDiscounts();
    applyFilters();
    initializeWishlist();
});

// JavaScript to handle modal opening and closing

// Get the modal element
var modal = document.getElementById("modal");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// Function to open the modal
function openModal(imageSrc, title, prepTime, description) {
    document.getElementById("modal-image").src = imageSrc;
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-prep-time").innerText = prepTime;
    document.getElementById("modal-description").innerText = description;
    modal.style.display = "block";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Open modal when a card is clicked
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const imageSrc = card.getAttribute('data-image');
        const title = card.getAttribute('data-name');
        const prepTime = card.getAttribute('data-prep-time');
        const description = card.getAttribute('data-description');
        openModal(imageSrc, title, prepTime, description);
    });
});

// Function to open the modal with item details from wishlist
function openModalFromWishlist(itemId) {
    const item = wishlist.find(item => item.id === itemId);
    if (item) {
        openModal(item.image, item.name, item.prepTime, item.description);
    }
}

// Function to update the wishlist sidebar
function updateWishlistSidebar() {
    wishlistItems.innerHTML = '';
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="empty-wishlist">Your wishlist is empty.</p>';
    } else {
        wishlist.forEach(item => {
            const wishlistItem = document.createElement('div');
            wishlistItem.classList.add('wishlist-item');
            wishlistItem.innerHTML = `
                <span class="wishlist-item-name" onclick="openModalFromWishlist('${item.id}')">${item.name}</span>
                <button class="remove-from-wishlist" onclick="removeFromWishlist('${item.name}', event)">Remove</button>
            `;
            wishlistItems.appendChild(wishlistItem);
        });
    }
}

// Function to toggle wishlist
function toggleWishlist(button, event) {
    event.stopPropagation();
    const card = button.closest('.card');
    const itemName = card.querySelector('h4').textContent;
    const itemIndex = wishlist.findIndex(item => item.name === itemName);

    if (itemIndex === -1) {
        // Item is not in the wishlist, add it
        wishlist.push({
            id: card.dataset.id,
            name: card.dataset.name,
            description: card.dataset.description,
            image: card.dataset.image,
            prepTime: card.dataset.prepTime
        });
        button.innerHTML = '<i class="fas fa-heart"></i>';
        button.style.color = 'red';
    } else {
        // Item is already in the wishlist, remove it
        wishlist.splice(itemIndex, 1);
        button.innerHTML = '<i class="far fa-heart"></i>';
        button.style.color = 'black';
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    updateWishlistSidebar();
}

// Function to add item to wishlist
function addToWishlist(item) {
    const wishlistItems = document.getElementById('wishlist-items');
    const wishlistItem = document.createElement('div');
    wishlistItem.className = 'wishlist-item';
    wishlistItem.dataset.id = item.dataset.id;
    wishlistItem.innerText = item.dataset.name;
    wishlistItem.addEventListener('click', () => {
        openModalFromWishlist(item.dataset.id);
    });
    wishlistItems.appendChild(wishlistItem);
}

// Event listener for closing the modal
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'none';
});

// Event listener for closing the wishlist sidebar
document.getElementById('close-wishlist').addEventListener('click', () => {
    closeWishlistSidebar();
});

// Make sure to call initializeWishlist when the page loads
window.addEventListener('load', () => {
    applyRandomDiscounts();
    applyFilters();
    initializeWishlist();
});

// Handle "Order Now" button click
document.getElementById('order-now').addEventListener('click', () => {
    const quantity = document.getElementById('quantity').value;
    const title = document.getElementById('modal-title').innerText;
    alert(`You have ordered ${quantity} of ${title}`);
    modal.style.display = 'none';
});

// Handle quantity increment and decrement
document.getElementById('increment').addEventListener('click', () => {
    const quantityInput = document.getElementById('quantity');
    quantityInput.value = parseInt(quantityInput.value) + 1;
});

document.getElementById('decrement').addEventListener('click', () => {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput.value > 1) {
        quantityInput.value = parseInt(quantityInput.value) - 1;
    }
});
