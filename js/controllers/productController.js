app.controller('ProductController', ['$scope', 'productService', 'cartService', function($scope, productService, cartService) {
    $scope.products = [];
    $scope.loading = true;
    $scope.error = null;
    
    // For filtering
    $scope.searchQuery = '';
    
    // Fetch products on load
    productService.getProducts().then(
        function(data) {
            $scope.products = data;
            $scope.loading = false;
        },
        function(err) {
            $scope.error = err;
            $scope.loading = false;
        }
    );

    $scope.addToCart = function(product) {
        cartService.addToCart(product);
    };
}]);
