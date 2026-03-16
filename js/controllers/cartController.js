app.controller('CartController', ['$scope', 'cartService', '$location', function($scope, cartService, $location) {
    $scope.cartItems = cartService.getItems();
    
    $scope.getTotalPrice = function() {
        return cartService.getTotalPrice();
    };

    $scope.removeItem = function(productId) {
        cartService.removeFromCart(productId);
        $scope.cartItems = cartService.getItems(); // Refresh reference
    };

    $scope.increaseQty = function(item) {
        cartService.updateQuantity(item.product.id, item.quantity + 1);
        $scope.cartItems = cartService.getItems();
    };

    $scope.decreaseQty = function(item) {
        if(item.quantity > 1) {
            cartService.updateQuantity(item.product.id, item.quantity - 1);
            $scope.cartItems = cartService.getItems();
        } else {
            // Optional: prompt to remove?
            $scope.removeItem(item.product.id);
        }
    };
    
    $scope.checkout = function() {
        if($scope.cartItems.length > 0) {
            alert("Checkout Successful! Total: ₹" + $scope.getTotalPrice() + "\nThank you for choosing Premium Mobile Shop!");
            cartService.clearCart();
            $scope.cartItems = [];
            $location.path('/');
        } else {
            alert("Cart is empty.");
        }
    };

    $scope.continueShopping = function() {
        $location.path('/');
    };
}]);
