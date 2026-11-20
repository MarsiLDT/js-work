interface Product {
    readonly id: number;
    name: string;
    price: number;
    stock: number;
    category?: string;
}

interface ProductCatalogContract {
    getAll(): Product[];
    getById(id: number): Product | undefined;
    add(product: Product): boolean;
    updatePrice(id: number, price: number): boolean;
    remove(id: number): boolean;
}

class ProductCatalog implements ProductCatalogContract {
    private products: Product[];

    constructor(initialProducts: Product[] = []) {
        this.products = initialProducts.map((product) => ({ ...product }));
    }

    static isValidPrice(price: number): boolean {
        return Number.isFinite(price) && price >= 0;
    }

    getAll(): Product[] {
        return this.products.map((product) => ({ ...product }));
    }

    getById(id: number): Product | undefined {
        const found = this.products.find((product) => product.id === id);
        return found ? { ...found } : undefined;
    }

    add(product: Product): boolean {
        if (this.products.some((p) => p.id === product.id)) {
            return false;
        }
        if (!ProductCatalog.isValidPrice(product.price)) {
            return false;
        }
        this.products.push({ ...product });
        return true;
    }

    updatePrice(id: number, price: number): boolean {
        if (!ProductCatalog.isValidPrice(price)) {
            return false;
        }
        const target = this.products.find((product) => product.id === id);
        if (!target) {
            return false;
        }
        target.price = price;
        return true;
    }

    remove(id: number): boolean {
        const index = this.products.findIndex((product) => product.id === id);
        if (index === -1) {
            return false;
        }
        this.products.splice(index, 1);
        return true;
    }
}

const initialProducts: Product[] = [
    { id: 1, name: "Keyboard", price: 4500, stock: 10, category: "Input" },
    { id: 2, name: "Mouse", price: 1200, stock: 25 },
    { id: 3, name: "Monitor", price: 15000, stock: 5, category: "Display" },
];

const catalog = new ProductCatalog(initialProducts);

console.log(catalog.add({ id: 4, name: "Hub", price: 800, stock: 12 })); // true
console.log(catalog.getById(4)?.name);                                     // Hub

console.log(catalog.add({ id: 1, name: "Другой", price: 999, stock: 1 })); // false
console.log(catalog.getById(1)?.name);                                     // Keyboard

console.log(catalog.getById(999));                                         // undefined

console.log(catalog.updatePrice(2, -100));                                 // false
console.log(catalog.updatePrice(2, NaN));                                  // false
console.log(catalog.updatePrice(2, Infinity));                             // false
console.log(catalog.getById(2)?.price);                                    // 1200

console.log(catalog.updatePrice(999, 100));                                // false

console.log(catalog.remove(3));                                            // true
console.log(catalog.getById(3));                                           // undefined
console.log(catalog.remove(3));                                            // false

const snapshot = catalog.getAll();
snapshot[0].price = 0;
snapshot.push({ id: 100, name: "Hack", price: 1, stock: 1 });
console.log(catalog.getAll().length);                                      // 3
console.log(catalog.getById(1)?.price);                                    // 4500

initialProducts[0].price = 1;
console.log(catalog.getById(1)?.price);                                    // 4500

console.log(ProductCatalog.isValidPrice(1500));                            // true
console.log(ProductCatalog.isValidPrice(-1));                              // false
console.log(ProductCatalog.isValidPrice(NaN));                             // false