interface ApiTask {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

type LoadState =
    | { status: "idle" }
    | { status: "loading" }
    | { status: "success"; data: ApiTask[] }
    | { status: "error"; message: string };

const loadButton = document.querySelector<HTMLButtonElement>("#load-button");
const statusOutput = document.querySelector<HTMLParagraphElement>("#status");
const taskList = document.querySelector<HTMLUListElement>("#task-list");

if (!loadButton || !statusOutput || !taskList) {
    throw new Error("Не найдены обязательные элементы страницы");
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const isApiTask = (value: unknown): value is ApiTask => {
    if (!isRecord(value)) {
        return false;
    }
    return (
        Number.isInteger(value.userId) &&
        Number.isInteger(value.id) &&
        typeof value.title === "string" &&
        typeof value.completed === "boolean"
    );
};

const parseApiTasks = (value: unknown): ApiTask[] => {
    if (!Array.isArray(value)) {
        throw new Error("Ожидался массив задач");
    }
    const result: ApiTask[] = [];
    for (const item of value) {
        if (!isApiTask(item)) {
            throw new Error("Получена задача неверного формата");
        }
        result.push(item);
    }
    return result;
};

const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }
    return "Произошла неизвестная ошибка";
};

const loadTasks = async (): Promise<ApiTask[]> => {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10");
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    const raw: unknown = await response.json();
    return parseApiTasks(raw);
};

const render = (state: LoadState): void => {
    switch (state.status) {
        case "idle":
            statusOutput.textContent = "Нажмите «Загрузить», чтобы получить задачи.";
            taskList.replaceChildren();
            loadButton.disabled = false;
            break;
        case "loading":
            statusOutput.textContent = "Загрузка...";
            taskList.replaceChildren();
            loadButton.disabled = true;
            break;
        case "success": {
            statusOutput.textContent =
                state.data.length === 0
                    ? "Список пуст."
                    : `Загружено задач: ${state.data.length}`;
            const items = state.data.map(task => {
                const item = document.createElement("li");
                item.textContent = task.completed ? `✓ ${task.title}` : task.title;
                return item;
            });
            taskList.replaceChildren(...items);
            loadButton.disabled = false;
            break;
        }
        case "error":
            statusOutput.textContent = `Ошибка: ${state.message}`;
            taskList.replaceChildren();
            loadButton.disabled = false;
            break;
    }
};

const startLoading = async (): Promise<void> => {
    render({ status: "loading" });
    try {
        const data = await loadTasks();
        render({ status: "success", data });
    } catch (error) {
        render({ status: "error", message: getErrorMessage(error) });
    }
};

loadButton.addEventListener("click", () => {
    void startLoading();
});

render({ status: "idle" });