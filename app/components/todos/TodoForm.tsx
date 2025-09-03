"use client";

import { useTodoContext } from "../../contexts/TodoContext";

export default function TodoForm() {
    const { newTodo, setNewTodo, addTodo } = useTodoContext();

    return (
        <form onSubmit={addTodo} className="mb-8">
            <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Add a new todo..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
            />
        </form>
    );
}
