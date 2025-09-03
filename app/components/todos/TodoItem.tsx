"use client";

import { useTodoContext } from "../../contexts/TodoContext";

interface Todo {
    id: number;
    title: string;
    is_completed: boolean;
}

interface TodoItemProps {
    todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
    const {
        editingId,
        editingTitle,
        toggleComplete,
        deleteTodo,
        startEditing,
        setEditingTitle,
        saveEditing,
        cancelEditing,
        handleKeyPress
    } = useTodoContext();

    return (
        <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <input
                type="checkbox"
                checked={todo.is_completed}
                onChange={(e) => toggleComplete(todo.id, e.target.checked)}
                className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            {editingId === todo.id ? (
                <input
                    type="text"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    onKeyDown={handleKeyPress}
                    onBlur={saveEditing}
                    className="flex-1 px-3 py-1 border border-gray-300 rounded cursor-pointer"
                    autoFocus
                />
            ) : (
                <>
                    <span
                        className={`flex-1 cursor-pointer hover:text-blue-600 transition-colors ${todo.is_completed
                            ? 'text-gray-500 line-through'
                            : 'text-gray-800'
                            }`}
                        onDoubleClick={() => startEditing(todo)}
                    >
                        {todo.title}
                    </span>
                    <button
                        onClick={() => deleteTodo(todo.id)}
                        className="px-3 py-1 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                    >
                        Delete
                    </button>
                </>
            )}
        </div>
    );
}
