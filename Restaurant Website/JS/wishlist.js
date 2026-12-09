document.addEventListener('DOMContentLoaded', function() {
    // Load wishlist count from localStorage
    let wishlistCount = localStorage.getItem('wishlistCount') || 0;
    updateWishlistCount(wishlistCount);

    // Add click event listener to wishlist icon
    const wishlistIcon = document.querySelector('.wishlist-icon');
    if (wishlistIcon) {
        wishlistIcon.addEventListener('click', function() {
            // Increment wishlist count
            wishlistCount++;
            // Save to localStorage
            localStorage.setItem('wishlistCount', wishlistCount);
            // Update display
            updateWishlistCount(wishlistCount);
        });
    }
});

function updateWishlistCount(count) {
    const wishlistCountElement = document.querySelector('.wishlist-count');
    if (wishlistCountElement) {
        wishlistCountElement.textContent = count;
    }
}