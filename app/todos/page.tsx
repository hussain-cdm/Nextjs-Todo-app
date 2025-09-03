"use client";

import { useState, useEffect } from "react";

interface Todo {
    id: number;
    title: string;
    is_completed: boolean;
}

export default function Todos() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodo, setNewTodo] = useState("");
    const [filter, setFilter] = useState<'all' | 'completed' | 'active'>('all');

    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingTitle, setEditingTitle] = useState("");

    // Fetch todos on component mount
    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            const response = await fetch('/api/todos');
            if (response.ok) {
                const data = await response.json();
                setTodos(data);
            }
        } catch (error) {
            console.error('Error fetching todos:', error);
        }
    };

    const addTodo = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTodo.trim()) return;

        try {
            const response = await fetch('/api/todos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title: newTodo }),
            });

            if (response.ok) {
                const newTodoItem = await response.json();
                setTodos([newTodoItem, ...todos]);
                setNewTodo("");
            }
        } catch (error) {
            console.error('Error adding todo:', error);
        }
    };

    const deleteTodo = async (id: number) => {
        try {
            const response = await fetch(`/api/todos/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setTodos(todos.filter(todo => todo.id !== id));
            }
        } catch (error) {
            console.error('Error deleting todo:', error);
        }
    };

    const updateTodo = async (id: number, title: string) => {
        try {
            const response = await fetch(`/api/todos/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title }),
            });

            if (response.ok) {
                setTodos(todos.map(todo => todo.id === id ? { ...todo, title } : todo));
            }
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    };

    const toggleComplete = async (id: number, is_completed: boolean) => {
        try {
            const response = await fetch(`/api/todos/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ is_completed }),
            });

            if (response.ok) {
                setTodos(todos.map(todo => todo.id === id ? { ...todo, is_completed } : todo));
            }
        } catch (error) {
            console.error('Error toggling todo completion:', error);
        }
    };

    const clearCompleted = async () => {
        try {
            const response = await fetch('/api/todos', {
                method: 'DELETE',
            });

            if (response.ok) {
                // Remove all completed todos from the state
                setTodos(todos.filter(todo => !todo.is_completed));
            }
        } catch (error) {
            console.error('Error clearing completed todos:', error);
        }
    };

    const startEditing = (todo: Todo) => {
        setEditingId(todo.id);
        setEditingTitle(todo.title);
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditingTitle("");
    };

    const saveEditing = async () => {
        if (!editingTitle.trim() || editingId === null) return;

        await updateTodo(editingId, editingTitle.trim());
        setEditingId(null);
        setEditingTitle("");
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            saveEditing();
        } else if (e.key === 'Escape') {
            cancelEditing();
        }
    };

    const getFilteredTodos = () => {
        switch (filter) {
            case 'completed':
                return todos.filter(todo => todo.is_completed);
            case 'active':
                return todos.filter(todo => !todo.is_completed);
            case 'all':
            default:
                return todos;
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Todo List</h1>

            {/* Filter Buttons and Clear Completed Button */}
            <div className="mb-6 flex justify-between items-center">
                <div className="flex gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-3 py-1 rounded transition-colors ${filter === 'all'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('active')}
                        className={`px-3 py-1 rounded transition-colors ${filter === 'active'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        Active
                    </button>
                    <button
                        onClick={() => setFilter('completed')}
                        className={`px-3 py-1 rounded transition-colors ${filter === 'completed'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        Completed
                    </button>
                </div>

                <button
                    onClick={clearCompleted}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                    Clear Completed
                </button>
            </div>



            {/* Input form */}
            <form onSubmit={addTodo} className="mb-8">
                <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="Add a new todo..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
                />
            </form>

            {/* Todo list */}
            <div className="space-y-2">
                {getFilteredTodos().length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                        {filter === 'all' ? 'No todos yet. Add one above!' :
                            filter === 'active' ? 'No active todos!' :
                                'No completed todos!'}
                    </p>
                ) : (
                    getFilteredTodos().map((todo) => (
                        <div
                            key={todo.id}
                            className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                        >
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
                    ))
                )}
            </div>
        </div>
    );
}