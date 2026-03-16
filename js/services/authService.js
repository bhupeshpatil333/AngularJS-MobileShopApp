app.factory('authService', ['$q', '$timeout', function($q, $timeout) {
    var loggedInUser = JSON.parse(localStorage.getItem('mobileShopUser'));

    return {
        login: function(username, password) {
            var deferred = $q.defer();
            
            $timeout(function() {
                // Mock Authentication logic
                if (username === 'admin' && password === 'password') {
                    var user = { username: username, role: 'admin' };
                    loggedInUser = user;
                    localStorage.setItem('mobileShopUser', JSON.stringify(user));
                    deferred.resolve(user);
                } else {
                    deferred.reject('Invalid username or password (Hint: admin/password)');
                }
            }, 500);

            return deferred.promise;
        },
        logout: function() {
            loggedInUser = null;
            localStorage.removeItem('mobileShopUser');
        },
        isAuthenticated: function() {
            return !!loggedInUser;
        },
        getUser: function() {
            return loggedInUser;
        }
    };
}]);
