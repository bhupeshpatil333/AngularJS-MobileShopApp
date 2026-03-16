app.factory('cartService', ['$rootScope', function($rootScope) {
    // Try restoring from localStorage, otherwise empty cart
    var cartItems = JSON.parse(localStorage.getItem('mobileShopCart')) || [];

    var saveCart = function() {
        localStorage.setItem('mobileShopCart', JSON.stringify(cartItems));
        // Broadcast the cart update so Navbar can catch it
        // Or in AngularJS you can also just use $watch, which Navbar is doing
        // But broadcast is also a common pattern.
    };

    return {
        getItems: function() {
            return cartItems;
        },
        addToCart: function(product) {
            var existingItem = cartItems.find(item => item.product.id === product.id);
            if(existingItem) {
                existingItem.quantity += 1;
            } else {
                cartItems.push({
                    product: product,
                    quantity: 1
                });
            }
            saveCart();
            alert(product.name + " added to cart!");
        },
        removeFromCart: function(productId) {
            cartItems = cartItems.filter(item => item.product.id !== productId);
            saveCart();
        },
        updateQuantity: function(productId, qty) {
            qty = parseInt(qty);
            if(qty <= 0) {
                this.removeFromCart(productId);
                return;
            }
            var item = cartItems.find(i => i.product.id === productId);
            if(item) {
                item.quantity = qty;
                saveCart();
            }
        },
        getTotalPrice: function() {
            return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
        },
        getTotalItems: function() {
            return cartItems.reduce((total, item) => total + item.quantity, 0);
        },
        clearCart: function() {
            cartItems = [];
            saveCart();
        }
    };
}]);
