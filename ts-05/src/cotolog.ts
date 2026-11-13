interface Product {
    id: number;
    title: string;
    price: number;
}

type CatalogState =
    | { status: "idle" }
    | { status: "loading"; startedAt: number }
    | { status: "success"; products: Product[]; loadedAt: number }
    | { status: "error"; message: string; retryable: boolean };

function assertNever(value: never): never {
    throw new Error(`Необработанный вариант состояния: ${JSON.stringify(value)}`);
}

function getStateMessage(state: CatalogState): string {
    switch (state.status) {
        case "idle":
            return "Каталог не загружен: ожидание запуска.";

        case "loading":
            return `Идёт загрузка каталога (начата в ${new Date(
                state.startedAt
            ).toLocaleTimeString("ru-RU")}).`;

        case "success": {
            const count = state.products.length;
            const total = state.products.reduce((sum, p) => sum + p.price, 0);
            return (
                `Каталог загружен: товаров — ${count}, ` +
                `общая стоимость — ${total.toFixed(2)} ₽ ` +
                `(загружено в ${new Date(state.loadedAt).toLocaleTimeString("ru-RU")}).`
            );
        }

        case "error":
            return (
                `Ошибка загрузки: ${state.message}. ` +
                (state.retryable
                    ? "Повторная попытка возможна."
                    : "Повторная попытка невозможна.")
            );

        default:
            return assertNever(state);
    }
}

const idleState: CatalogState = { status: "idle" };

const loadingState: CatalogState = {
    status: "loading",
    startedAt: Date.now(),
};

const successState: CatalogState = {
    status: "success",
    products: [
        { id: 1, title: "Клавиатура", price: 4500 },
        { id: 2, title: "Мышь", price: 2500 },
        { id: 3, title: "Монитор", price: 27000 },
    ],
    loadedAt: Date.now(),
};

const errorState: CatalogState = {
    status: "error",
    message: "Сервер недоступен",
    retryable: true,
};

const states: CatalogState[] = [
    idleState,
    loadingState,
    successState,
    errorState,
];

console.log("=== Состояния каталога ===");
for (const state of states) {
    console.log(getStateMessage(state));
}

function describeValue(value: string | number): string {
    if (typeof value === "string") {
        return `Строка длиной ${value.length}: "${value.trim().toUpperCase()}"`;
    }
    return `Число: ${value.toFixed(2)}`;
}

console.log("\n=== typeof ===");
console.log(describeValue("  catalog  "));
console.log(describeValue(42.5));

interface Book {
    title: string;
    pages: number;
}

interface VideoCourse {
    title: string;
    durationMinutes: number;
}

type LearningMaterial = Book | VideoCourse;

function describeMaterial(item: LearningMaterial): string {
    if ("pages" in item) {
        return `${item.title}: книга, ${item.pages} страниц`;
    }
    return `${item.title}: видеокурс, ${item.durationMinutes} минут`;
}

console.log("\n=== in ===");
console.log(describeMaterial({ title: "TypeScript в действии", pages: 320 }));
console.log(
    describeMaterial({ title: "Продвинутый TypeScript", durationMinutes: 95 })
);