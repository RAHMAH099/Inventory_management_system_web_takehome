// Product Class

class Product {

    // constructor to create product objects
    constructor(id, name, quantity) {
        this.id = id;
        this.name = name;
        this.quantity = quantity;
    }
}



// Inventory Class

class Inventory {


// Developing methods to handle the data manipulation
    // array to store products
    constructor() {
        this.products = [];
    }

    // add product to inventory
    addProduct(product) {
        this.products.push(product);
        console.log("Product added successfully");
    }

    // update product quantity by id
    updateQuantity(id, quantity) {

        for (let product of this.products) {

            if (product.id === id) {
                product.quantity = quantity;
                console.log("Quantity updated");
                return;
            }
        }

        console.log("Product not found");
    }

    // search product by name
    searchProduct(name) {

        for (let product of this.products) {

            if (product.name.toLowerCase() === name.toLowerCase()) {

                console.log("Product found:");
                console.log("ID:", product.id);
                console.log("Name:", product.name);
                console.log("Quantity:", product.quantity);
                return;
            }
        }

        console.log("Product not found");
    }

    // display all products
    displayAll() {

        console.log("ALL PRODUCTS");

        for (let product of this.products) {

            console.log("ID:", product.id);
            console.log("Name:", product.name);
            console.log("Quantity:", product.quantity);
        }
    }

    // show products with quantity 0
    showOutOfStock() {

        console.log("OUT OF STOCK PRODUCTS");

        let found = false;

        for (let product of this.products) {

            if (product.quantity === 0) {

                console.log("ID:", product.id);
                console.log("Name:", product.name);
                console.log("Quantity:", product.quantity);

                found = true;
            }
        }

        if (!found) {
            console.log("No product is out of stock");
        }
    }
}



// TESTING THE SYSTEM

// create inventory object
let inventory = new Inventory();

// add products
inventory.addProduct(new Product(1, "Sugar", 10));
inventory.addProduct(new Product(2, "Rice", 5));
inventory.addProduct(new Product(3, "Soap", 0));
inventory.addProduct(new Product(4, "Milk", 8));

// display all products
inventory.displayAll();

// update quantity
inventory.updateQuantity(2, 20);

// search product
inventory.searchProduct("Rice");

// show out of stock products
inventory.showOutOfStock();