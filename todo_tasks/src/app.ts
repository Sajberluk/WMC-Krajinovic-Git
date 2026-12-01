import { fetchTodoItems, fetchTodoTasks } from "./todo-api.js";
import { TodoItem } from "./todo-item.js";
import { TodoTask } from "./todo-task.js";

const MAX_DISPLAYED_ITEMS = 10;
const SEPARATOR = "-".repeat(70);

/**
 * Prints a single TodoItem and all of its associated TodoTasks to stdout.
 * @param item - Parent TodoItem summary.
 * @param tasks - Child TodoTasks retrieved from the detail endpoint.
 */
function printTodoItemWithTasks(item: TodoItem, tasks: TodoTask[]): void {
    console.log(`Item ${item.guid}: ${item.title}`);
    console.log(`Desc: ${item.description}`);
    console.log(`categoryName: ${item.categoryName}, isCompleted: ${item.isCompleted}, dueDate: ${item.dueDate}`);
    console.log("Tasks:");

    for (const task of tasks) {
        console.log(`Task ${task.guid}: ${task.title}, dueDate: ${task.dueDate}, isCompleted: ${task.isCompleted}`);
    }

    console.log("");
    console.log(SEPARATOR);
    console.log("");
}

/**
 * Loads the first 10 TodoItems and fetches their TodoTasks sequentially from TodoBackend.
 */
async function main(): Promise<void> {
    const items = await fetchTodoItems();
    const firstTenItems = items.slice(0, MAX_DISPLAYED_ITEMS);

    for (const item of firstTenItems) {
        const tasks = await fetchTodoTasks(item.guid);
        printTodoItemWithTasks(item, tasks);
    }
}

await main();
