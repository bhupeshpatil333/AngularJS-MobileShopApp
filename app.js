var app = angular.module('mobileShopApp', ['ngRoute']);

app.config(['$routeProvider', function($routeProvider) {
    $routeProvider
    .when('/', {
        templateUrl: 'views/productList.html?v=' + Date.now(),
        controller: 'ProductController'
    })
    .when('/product/:id', {
        templateUrl: 'views/productDetail.html?v=' + Date.now(),
        controller: 'ProductDetailController'
    })
    .when('/cart', {
        templateUrl: 'views/cart.html?v=' + Date.now(),
        controller: 'CartController',
        requireAuth: true // Custom property to guard this route
    })
    .when('/login', {
        templateUrl: 'views/login.html?v=' + Date.now(),
        controller: 'LoginController'
    })
    .otherwise({
        redirectTo: '/'
    });
}]);

// Global app routing intercepter ensuring only authenticated users can visit protected routes
app.run(['$rootScope', '$location', 'authService', function($rootScope, $location, authService) {
    $rootScope.$on('$routeChangeStart', function(event, nextRoute, currentRoute) {
        // Check if route requires auth
        if (nextRoute && nextRoute.$$route && nextRoute.$$route.requireAuth) {
            if (!authService.isAuthenticated()) {
                // If not authenticated, prevent navigation and go to login
                event.preventDefault();
                $location.path('/login');
            }
        }
    });
}]);

// Navbar controller to keep track of total cart count dynamically and login state
app.controller('NavbarController', ['$scope', 'cartService', 'authService', '$location', function($scope, cartService, authService, $location) {
    var self = this;
    
    self.cartCount = cartService.getTotalItems();
    
    self.isAuthenticated = function() {
        return authService.isAuthenticated();
    };

    self.logout = function() {
        authService.logout();
        $location.path('/login');
    };
    
    // Watch for cart updates
    $scope.$watch(function() {
        return cartService.getTotalItems();
    }, function(newVal) {
        self.cartCount = newVal;
    });
}]);
