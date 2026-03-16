app.controller('ProductDetailController', ['$scope', '$routeParams', 'productService', 'cartService', '$location', function($scope, $routeParams, productService, cartService, $location) {
    var productId = $routeParams.id;
    $scope.product = null;
    $scope.loading = true;
    $scope.error = null;

    productService.getProductById(productId).then(
        function(data) {
            $scope.product = data;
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

    $scope.goBack = function() {
        $location.path('/');
    };
}]);
