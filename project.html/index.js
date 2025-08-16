// Define an empty cart
let cart = [];

// Function to add an item to the cart
function addToCart(item) {
    cart.push(item); // Add item to cart array
    alert(`${item} has been added to your cart!`); // Display a confirmation message
    console.log(cart); // Display the current cart contents in the console
}

function updateCartCount() {
    const cartIcon = document.querySelector('.cart-count');
    cartIcon.textContent = cartItems.length;}

    function updateCartMenu() {
        const cartMenu = document.querySelector('.cart-menu');
        cartMenu.innerHTML = ''; // Clear the previous list
    
        if (cartItems.length === 0) {
            cartMenu.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cartItems.forEach((item, index) => {
                const listItem = document.createElement('div');
                listItem.className = 'cart-item';
                listItem.innerHTML = `
                    <span>${item}</span>
                    <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
                `;
                cartMenu.appendChild(listItem);
            });
        }
    }

    function removeFromCart(index) {
        cartItems.splice(index, 1);
        updateCartCount();
        updateCartMenu();
    }

    