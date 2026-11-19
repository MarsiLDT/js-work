interface Product {
    id: number;
    name: string;
    price: number;
    available: boolean;
    category?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

function isProduct(value: unknown): value is Product {
    if (!isRecord(value)) return false;

    return (
        typeof value.id === "number" &&
        Number.isInteger(value.id) &&
        value.id > 0 &&
        typeof value.name === "string" &&
        value.name.trim().length > 0 &&
        typeof value.price === "number" &&
        Number.isFinite(value.price) &&
        value.price >= 0 &&
        typeof value.available === "boolean" &&
        (!("category" in value) || typeof value.category === "string")
    );
}

function isProductArray(value: unknown): value is Product[] {
    if (!Array.isArray(value)) return false;

    const entries: unknown[] = value;
    return entries.every(isProduct);
}

function readJson(text: string): unknown {
    try {
        const parsed: unknown = JSON.parse(text);
        return parsed;
    } catch (error: unknown) {
        if (error instanceof Error) {
            throw new Error(`Не удалось прочитать JSON: ${error.message}`);
        }
        throw new Error("Неизвестная ошибка при разборе JSON");
    }
}

function loadProducts(): Product[] {
    try {
        const stored = localStorage.getItem("catalog-products");
        if (stored === null) return [];

        const parsed: unknown = readJson(stored);
        if (isProductArray(parsed)) return parsed;
    } catch (error: unknown) {
        console.warn("Не удалось прочитать сохранённый каталог", error);
    }

    return [];
}

function saveProducts(products: Product[]): boolean {
    try {
        const json = JSON.stringify(products);
        localStorage.setItem("catalog-products", json);
        return true;
    } catch (error: unknown) {
        console.error("Не удалось сохранить каталог", error);
        return false;
    }
}

let products: Product[] = [];

const jsonInput = document.querySelector<HTMLTextAreaElement>("#jsonInput");
const productList = document.querySelector<HTMLUListElement>("#productList");
const message = document.querySelector<HTMLDivElement>("#message");

function showMessage(
    text: string,
    kind: "success" | "error" | "info" = "info"
): void {
    if (!message) return;
    message.textContent = text;
    message.className = kind;
}

function renderProducts(items: Product[]): void {
    if (!productList) return;

    productList.textContent = "";

    for (const product of items) {
        const li = document.createElement("li");
        const category = product.category
            ? `, категория: ${product.category}`
            : "";

        li.textContent =
            `${product.name} — ${product.price} ₽ — ` +
            `${product.available ? "в наличии" : "нет в наличии"}${category}`;

        productList.appendChild(li);
    }
}

function importFromTextarea(): void {
    if (!jsonInput) return;

    const text = jsonInput.value.trim();

    if (text === "") {
        showMessage("Введите JSON для импорта", "error");
        return;
    }

    try {
        const parsed: unknown = readJson(text);

        if (!isProductArray(parsed)) {
            showMessage("Данные не соответствуют модели Product", "error");
            return;
        }

        products = parsed;
        renderProducts(products);
        showMessage(`Импортировано товаров: ${products.length}`, "success");
    } catch (error: unknown) {
        const textError =
            error instanceof Error ? error.message : "Неизвестная ошибка";
        showMessage(textError, "error");
    }
}

document.querySelector<HTMLButtonElement>("#importBtn")
    ?.addEventListener("click", importFromTextarea);

document.querySelector<HTMLButtonElement>("#saveBtn")
    ?.addEventListener("click", () => {
        if (saveProducts(products)) {
            showMessage("Каталог сохранён в localStorage", "success");
        } else {
            showMessage("Не удалось сохранить каталог", "error");
        }
    });

document.querySelector<HTMLButtonElement>("#loadBtn")
    ?.addEventListener("click", () => {
        products = loadProducts();
        renderProducts(products);
        showMessage(`Загружено товаров: ${products.length}`, "success");
    });

document.querySelector<HTMLButtonElement>("#clearBtn")
    ?.addEventListener("click", () => {
        products = [];
        renderProducts(products);
        showMessage("Список очищен", "info");
    });

const sampleProducts: Product[] = [
    {
        id: 1,
        name: "Клавиатура",
        price: 3500,
        available: true,
        category: "Периферия"
    },
    {
        id: 2,
        name: "Мышь",
        price: 1200,
        available: false
    },
    {
        id: 3,
        name: "Монитор",
        price: 22000,
        available: true,
        category: "Дисплеи"
    }
];

document.querySelector<HTMLButtonElement>("#sampleBtn")
    ?.addEventListener("click", () => {
        if (!jsonInput) return;
        jsonInput.value = JSON.stringify(sampleProducts, null, 2);
        showMessage("Пример JSON вставлен в поле", "info");
    });

products = loadProducts();
renderProducts(products);

if (products.length > 0) {
    showMessage(`Загружено товаров из localStorage: ${products.length}`, "info");
} else {
    showMessage("Каталог пуст. Вставьте JSON и нажмите «Импортировать».", "info");
}