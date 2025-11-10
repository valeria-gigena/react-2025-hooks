import * as z from "zod";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TaskState {
    todos: Todo[];
    length: number;
    completed: number;
    pending: number;
}
export type TaskAction =
    | { type: 'add'; payload: { text: string } }
    | { type: 'toggle'; payload: { id: number } }
    | { type: 'delete'; payload: { id: number } };

const TodoSchema = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean(),
});

const TaskStateSchema = z.object({
    todos: z.array(TodoSchema),
    length: z.number(),
    completed: z.number(),
    pending: z.number(),
});

export const getsTaskInitialState = (): TaskState => {
    const localStorageTasks = localStorage.getItem('tasks');
    if (!localStorageTasks) {
        return {
            todos: [],
            length: 0,
            completed: 0,
            pending: 0,
        }
    }

    const parsed = JSON.parse(localStorageTasks);
    const result = TaskStateSchema.safeParse(parsed);
    if (!result.success) {
        return {
            todos: [],
            length: 0,
            completed: 0,
            pending: 0,
        }
    }
    return parsed as TaskState;


};

export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case 'add':
            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload.text,
                completed: false,
            };
            return {
                ...state,
                todos: [...state.todos, newTodo],
                length: state.length + 1,
                pending: state.pending + 1,
            };
        case 'toggle':
            const updatedTodos = state.todos.map((todo) =>
                todo.id === action.payload.id ? { ...todo, completed: !todo.completed } : todo
            );
            const completedCount = updatedTodos.filter((todo) => todo.completed).length;
            return {
                ...state,
                todos: updatedTodos,
                completed: completedCount,
                pending: state.length - completedCount,
            };
        case 'delete':
            const currentTodos = state.todos.filter((todo) => todo.id !== action.payload.id);
            return {
                ...state,
                todos: currentTodos,
                length: currentTodos.length,
                completed: currentTodos.filter((todo) => todo.completed).length,
                pending: currentTodos.filter((todo) => !todo.completed).length,
            };
        default:
            return state;
    }
};