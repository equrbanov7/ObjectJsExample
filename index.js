// name = "yusif"
// const person = {
//     name: 'Eli',
//     age: 30,
//     greet() {
//         console.log('Hello!',this.name);
//     },

//     // arrow function
//      greet1: () => {
//         console.log('Hello!',person.name);
//      }

// }
// person.greet();
// person.greet1();
// person.name = 'Veli';
// person.surname = 'Can';

// console.log(person.name);
// console.log(person['age']);
// console.log(person);


// function takeKeyAndValue(key) {
//     console.log(person.key);
//     console.log(person[key]);

// }

// takeKeyAndValue('name');


// Products Object

const products = {
    0: { name: "Laptop", price: 1000, quantity: 5, categories: ["electronics", "computers"] },
    1: { name: "Phone", price: 500, quantity: 10, categories: ["electronics", "mobile"] },
    2: { name: "Headphones", price: 100, quantity: 20, categories: ["electronics", "audio"] },

    getProductKeys() {
        return Object.keys(this).filter(key => !isNaN(key));
    },

    showAllProducts() {
        this.getProductKeys().forEach(key => {
            console.log(key, this[key]);
        });
    },

    showProductNames() {
        this.getProductKeys().forEach(key => {
            console.log(this[key].name);
        });
    },

    getTotalQuantity() {
        let total = 0;
        this.getProductKeys().forEach(key => {
            total += this[key].quantity;
        });
        return total;
    },

    getTotalStockValue() {
        let total = 0;
        this.getProductKeys().forEach(key => {
            total += this[key].price * this[key].quantity;
        });
        return total;
    },

    findByCategory(categoryName) {
        this.getProductKeys().forEach(key => {
            if (this[key].categories.includes(categoryName)) {
                console.log(this[key]);
            }
        });
    },

    addProduct(product) {
        const keys = this.getProductKeys();
        const newKey = keys.length ? Math.max(...keys.map(Number)) + 1 : 0;
        this[newKey] = product;
    },

    deleteProduct(id) {
        delete this[id];
    },

    updatePrice(id, newPrice) {
        if (this[id]) {
            this[id].price = newPrice;
        }
    },

    updateQuantity(id, newQuantity) {
        if (this[id]) {
            this[id].quantity = newQuantity;
        }
    },

    mostExpensiveProduct() {
        let mostExpensive = null;

        this.getProductKeys().forEach(key => {
            if (!mostExpensive || this[key].price > mostExpensive.price) {
                mostExpensive = this[key];
            }
        });

        return mostExpensive;
    },

    lowStockProducts(limit) {
        this.getProductKeys().forEach(key => {
            if (this[key].quantity < limit) {
                console.log(this[key]);
            }
        });
    }
};

products.showAllProducts();
products.showProductNames();
products.getTotalQuantity();
products.getTotalStockValue();
products.findByCategory("electronics");
products.addProduct({ name: "Tablet", price: 300, quantity: 15, categories: ["electronics", "mobile"] });
products.deleteProduct(1);
products.updatePrice(0, 1200);
products.updateQuantity(2, 25);
console.log(products.mostExpensiveProduct());
products.lowStockProducts(10);


// products = 100

// Loop

for (let key in products) {
    console.log(key, products[key]);
}