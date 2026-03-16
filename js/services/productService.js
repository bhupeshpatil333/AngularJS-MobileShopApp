app.factory('productService', ['$q', '$timeout', function($q, $timeout) {
    // Mock Data
    var products = [
        {
            id: 1,
            name: "iPhone 15 Pro Max",
            brand: "Apple",
            price: 159900,
            image: "img/iphone15.jpg",
            description: "Forged in titanium and featuring the groundbreaking A17 Pro chip.",
            specs: ["6.7-inch OLED", "256GB Storage", "A17 Pro", "48MP Main Camera"]
        },
        {
            id: 2,
            name: "Samsung Galaxy S24 Ultra",
            brand: "Samsung",
            price: 129999,
            image: "img/samsung_s24.png",
            description: "Galaxy AI is here. Welcome to the era of mobile AI.",
            specs: ["6.8-inch Dynamic AMOLED", "512GB Storage", "Snapdragon 8 Gen 3", "200MP Main Camera"]
        },
        {
            id: 3,
            name: "Google Pixel 8 Pro",
            brand: "Google",
            price: 106999,
            image: "img/pixel_8_pro.png",
            description: "The pro phone engineered by Google. It's super fast, powerful, and secure.",
            specs: ["6.7-inch OLED", "128GB Storage", "Tensor G3", "50MP Main Camera"]
        },
        {
            id: 4,
            name: "OnePlus 12",
            brand: "OnePlus",
            price: 64999,
            image: "img/oneplus_12.png",
            description: "Smooth Beyond Belief. Experience the pinnacle of performance.",
            specs: ["6.82-inch AMOLED", "256GB Storage", "Snapdragon 8 Gen 3", "50MP Main Camera"]
        },
        {
            id: 5,
            name: "iPhone 14 Plus",
            brand: "Apple",
            price: 79900,
            image: "img/iphone_14_plus.png",
            description: "Think big with a larger 6.7-inch display and all-day battery life.",
            specs: ["6.7-inch OLED", "128GB Storage", "A15 Bionic", "12MP Main Camera"]
        },
        {
            id: 6,
            name: "Sony Xperia 1 V",
            brand: "Sony",
            price: 139999,
            image: "img/sony_xperia.png",
            description: "Pro camera by Sony, in a smartphone. Next-gen sensor for incredible low-light shots.",
            specs: ["6.5-inch 4K OLED", "256GB Storage", "Snapdragon 8 Gen 2", "52MP Main Camera"]
        }
    ];

    return {
        getProducts: function() {
            var deferred = $q.defer();
            // Simulate network delay
            $timeout(function() {
                deferred.resolve(products);
            }, 500);
            return deferred.promise;
        },
        getProductById: function(id) {
            var deferred = $q.defer();
            $timeout(function() {
                var found = products.find(p => p.id === parseInt(id));
                if(found) {
                    deferred.resolve(found);
                } else {
                    deferred.reject("Product not found");
                }
            }, 300);
            return deferred.promise;
        }
    };
}]);
