app.controller('LoginController', ['$scope', 'authService', '$location', function($scope, authService, $location) {
    // If already logged in, redirect to home
    if(authService.isAuthenticated()) {
        $location.path('/');
        return;
    }

    $scope.credentials = {
        username: '',
        password: ''
    };
    $scope.loading = false;
    $scope.error = null;

    $scope.login = function() {
        $scope.loading = true;
        $scope.error = null;

        authService.login($scope.credentials.username, $scope.credentials.password).then(
            function(user) {
                $scope.loading = false;
                // Redirect to home or wherever they tried to go before
                $location.path('/'); 
            },
            function(err) {
                $scope.loading = false;
                $scope.error = err;
            }
        );
    };
}]);
