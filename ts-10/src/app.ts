interface Product {
    id: number;
    name: string;
    price: number;
    category: Category;
    description?: string;
}

type Category = "electronics" | "accessories";

const categoryLabels: Record<Category, string> = {
    electronics: "Электроника",
    accessories: "Аксессуары",
};

interface Page<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

type ProductCard = Pick<Product, "id" | "name" | "price">;
type ProductCreate = Omit<Product, "id">;
type ProductPatch = Partial<Pick<Product, "name" | "price" | "description">>;
type ProductIndex = Record<string, Product>;

const first = <T>(items: T[]): T | undefined => items[0];

const getProperty = <T, K extends keyof T>(object: T, key: K): T[K] => object[key];

const formatPrice = (value: number): string => `${value.toFixed(2)} ₽`;

const toCard = (product: Product): ProductCard => ({
    id: product.id,
    name: product.name,
    price: product.price,
});

const mergeProduct = (product: Product, patch: ProductPatch): Product => ({
    ...product,
    ...patch,
});

const paginate = <T>(items: T[], page: number, pageSize: number): Page<T> => {
    const start = (page - 1) * pageSize;
    const slice = items.slice(start, start + pageSize);
    return { items: slice, total: items.length, page, pageSize };
};

const productStore: ProductIndex = {
    "KB-01": { id: 1, name: "Keyboard", price: 3500, category: "electronics" },
    "MS-02": { id: 2, name: "Mouse", price: 1200, category: "accessories" },
};

const codeInput = document.querySelector<HTMLInputElement>("#product-code");
const findButton = document.querySelector<HTMLButtonElement>("#find-button");
const statusOutput = document.querySelector<HTMLParagraphElement>("#status");
const productList = document.querySelector<HTMLUListElement>("#product-list");
const pageInfo = document.querySelector<HTMLParagraphElement>("#page-info");

const createForm = document.querySelector<HTMLFormElement>("#create-form");
const newNameInput = document.querySelector<HTMLInputElement>("#new-name");
const newCategorySelect = document.querySelector<HTMLSelectElement>("#new-category");
const newPriceInput = document.querySelector<HTMLInputElement>("#new-price");

const patchForm = document.querySelector<HTMLFormElement>("#patch-form");
const patchCodeInput = document.querySelector<HTMLInputElement>("#patch-code");
const patchPriceInput = document.querySelector<HTMLInputElement>("#patch-price");

if (
    !codeInput ||
    !findButton ||
    !statusOutput ||
    !productList ||
    !pageInfo ||
    !createForm ||
    !newNameInput ||
    !newCategorySelect ||
    !newPriceInput ||
    !patchForm ||
    !patchCodeInput ||
    !patchPriceInput
) {
    throw new Error("Не найдены обязательные элементы страницы");
}

const renderList = (): void => {
    const entries = Object.entries(productStore);
    const products = entries.map(([, product]) => product);
    const page: Page<ProductCard> = paginate(products.map(toCard), 1, 10);

    const items = page.items.map((card, index) => {
        const code = entries[index]?.[0] ?? "";
        const item = document.createElement("li");
        item.textContent = `${code}: ${card.name} — ${formatPrice(card.price)}`;
        return item;
    });

    productList.replaceChildren(...items);
    pageInfo.textContent = `Показано ${page.items.length} из ${page.total} (страница ${page.page}, по ${page.pageSize})`;
};

const findProduct = (code: string): Product | undefined => {
    if (code in productStore) {
        return getProperty(productStore, code);
    }
    return undefined;
};

findButton.addEventListener("click", () => {
    const code = codeInput.value.trim();
    if (code === "") {
        statusOutput.textContent = "Введите код товара.";
        return;
    }
    const product = findProduct(code);
    if (product === undefined) {
        statusOutput.textContent = `Товар ${code} не найден.`;
        return;
    }
    const card = first([toCard(product)]);
    if (card === undefined) {
        statusOutput.textContent = "Не удалось получить карточку товара.";
        return;
    }
    statusOutput.textContent = `${code}: ${card.name} — ${formatPrice(card.price)} · ${categoryLabels[product.category]}`;
});

createForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = newNameInput.value.trim();
    const price = newPriceInput.valueAsNumber;
    const category = newCategorySelect.value as Category;

    if (name.length === 0) {
        statusOutput.textContent = "Название не должно быть пустым.";
        newNameInput.focus();
        return;
    }
    if (!Number.isFinite(price) || price <= 0) {
        statusOutput.textContent = "Цена должна быть положительным числом.";
        newPriceInput.focus();
        return;
    }

    const payload: ProductCreate = { name, price, category };
    const existing = Object.keys(productStore);
    const nextId = existing.length + 1;
    const code = `NEW-${nextId}`;

    productStore[code] = { id: nextId, ...payload };
    renderList();
    statusOutput.textContent = `Создан товар ${code} (${categoryLabels[category]}).`;
    createForm.reset();
});

patchForm.addEventListener("submit", event => {
    event.preventDefault();

    const code = patchCodeInput.value.trim();
    if (code === "") {
        statusOutput.textContent = "Введите код товара.";
        patchCodeInput.focus();
        return;
    }

    const current = findProduct(code);
    if (current === undefined) {
        statusOutput.textContent = `Товар ${code} не найден.`;
        return;
    }

    const patch: ProductPatch = {};
    const rawPrice = patchPriceInput.value;
    if (rawPrice !== "") {
        const price = patchPriceInput.valueAsNumber;
        if (!Number.isFinite(price) || price <= 0) {
            statusOutput.textContent = "Цена должна быть положительным числом.";
            patchPriceInput.focus();
            return;
        }
        patch.price = price;
    }

    if (Object.keys(patch).length === 0) {
        statusOutput.textContent = "Нет данных для изменения.";
        return;
    }

    productStore[code] = mergeProduct(current, patch);
    renderList();
    statusOutput.textContent = `Товар ${code} обновлён.`;
    patchForm.reset();
});

renderList();