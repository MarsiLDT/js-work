interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    quantity: number;
    featured: boolean;
}

const form = document.querySelector<HTMLFormElement>("#product-form");
const nameInput = document.querySelector<HTMLInputElement>("#name");
const categorySelect = document.querySelector<HTMLSelectElement>("#category");
const priceInput = document.querySelector<HTMLInputElement>("#price");
const quantityInput = document.querySelector<HTMLInputElement>("#quantity");
const featuredInput = document.querySelector<HTMLInputElement>("#featured");
const productList = document.querySelector<HTMLUListElement>("#product-list");
const totalOutput = document.querySelector<HTMLOutputElement>("#total");

if (
    !form ||
    !nameInput ||
    !categorySelect ||
    !priceInput ||
    !quantityInput ||
    !featuredInput ||
    !productList ||
    !totalOutput
) {
    throw new Error("Не найдены обязательные элементы страницы");
}

const products: Product[] = [];
let nextId = 1;

const formatPrice = (value: number): string => `${value.toFixed(2)} ₽`;

const calculateTotal = (): number =>
    products.reduce((sum, product) => sum + product.price * product.quantity, 0);

const renderTotal = (): void => {
    totalOutput.textContent = formatPrice(calculateTotal());
};

const createProductItem = (product: Product): HTMLLIElement => {
    const item = document.createElement("li");
    item.dataset.productId = String(product.id);

    const title = document.createElement("strong");
    title.textContent = product.name;

    const info = document.createElement("span");
    info.textContent = ` — ${product.category}, ${formatPrice(product.price)} × ${product.quantity}, итого ${formatPrice(product.price * product.quantity)}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Удалить";
    removeButton.addEventListener("click", () => {
        removeProduct(product.id);
    });

    item.append(title, info, removeButton);
    return item;
};

const renderProducts = (): void => {
    const items = products.map(createProductItem);
    productList.replaceChildren(...items);
    renderTotal();
};

const removeProduct = (id: number): void => {
    const index = products.findIndex(product => product.id === id);
    if (index === -1) {
        return;
    }
    products.splice(index, 1);
    renderProducts();
};

const readForm = (): Product | null => {
    const name = nameInput.value.trim();
    const category = categorySelect.value;
    const price = priceInput.valueAsNumber;
    const quantity = quantityInput.valueAsNumber;
    const featured = featuredInput.checked;

    if (name.length === 0) {
        nameInput.focus();
        return null;
    }

    if (category === "") {
        categorySelect.focus();
        return null;
    }

    if (!Number.isFinite(price) || price <= 0) {
        priceInput.focus();
        return null;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        quantityInput.focus();
        return null;
    }

    return {
        id: nextId++,
        name,
        category,
        price,
        quantity,
        featured,
    };
};

form.addEventListener("submit", event => {
    event.preventDefault();

    const product = readForm();
    if (product === null) {
        return;
    }

    products.push(product);
    renderProducts();
    form.reset();
});

renderProducts();