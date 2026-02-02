class ProductManager {
    constructor () {
        this.products = [];
    }

    addProduct(title, description, price, thumbnail, code, stock){
    const product = {
      id: this.nextId,
      title,
      description,
      price,
      thumbnail,
      code,
      stock
    };

     this.products.push(product);
    }

    getProducts() {
    return this.products;
  }

}

const manager = new ProductManager();

manager.addProduct(
  "Remera Negra",
  "Remera de algodón premium",
  25,
  "img/remera-negra.jpg",
  "REM001",
  100
);

console.log(manager.getProducts());
