"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Todo {
    id: number;
    title: string;
    is_completed: boolean;
}

interface TodoContextType {
    todos: Todo[];
    newTodo: string;
    filter: 'all' | 'completed' | 'active';
    editingId: number | null;
    editingTitle: string;
    setNewTodo: (value: string) => void;
    setFilter: (filter: 'all' | 'completed' | 'active') => void;
    addTodo: (e: React.FormEvent) => Promise<void>;
    addTodoFromAI: (title: string) => Promise<void>;
    deleteTodo: (id: number) => Promise<void>;
    updateTodo: (id: number, title: string) => Promise<void>;
    toggleComplete: (id: number, is_completed: boolean) => Promise<void>;
    clearCompleted: () => Promise<void>;
    startEditing: (todo: Todo) => void;
    cancelEditing: () => void;
    saveEditing: () => Promise<void>;
    setEditingTitle: (title: string) => void;
    handleKeyPress: (e: React.KeyboardEvent) => void;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const useTodoContext = () => {
    const context = useContext(TodoContext);
    if (context === undefined) {
        throw new Error('useTodoContext must be used within a TodoProvider');
    }
    return context;
};

interface TodoProviderProps {
    children: ReactNode;
}

export const TodoProvider: React.FC<TodoProviderProps> = ({ children }) => {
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
                setTodos(prevTodos => [newTodoItem, ...prevTodos]);
                setNewTodo("");
            }
        } catch (error) {
            console.error('Error adding todo:', error);
        }
    };

    const addTodoFromAI = async (title: string) => {
        try {
            const response = await fetch('/api/todos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title }),
            });

            if (response.ok) {
                const newTodoItem = await response.json();
                setTodos(prevTodos => [newTodoItem, ...prevTodos]);
            }
        } catch (error) {
            console.error('Error adding todo:', error);
            throw error;
        }
    };

    const deleteTodo = async (id: number) => {
        try {
            const response = await fetch(`/api/todos/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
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
                setTodos(prevTodos => prevTodos.map(todo => todo.id === id ? { ...todo, title } : todo));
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
                setTodos(prevTodos => prevTodos.map(todo => todo.id === id ? { ...todo, is_completed } : todo));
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
                setTodos(prevTodos => prevTodos.filter(todo => !todo.is_completed));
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

    const value: TodoContextType = {
        todos,
        newTodo,
        filter,
        editingId,
        editingTitle,
        setNewTodo,
        setFilter,
        addTodo,
        addTodoFromAI,
        deleteTodo,
        updateTodo,
        toggleComplete,
        clearCompleted,
        startEditing,
        cancelEditing,
        saveEditing,
        setEditingTitle,
        handleKeyPress,
    };

    return (
        <TodoContext.Provider value={value}>
            {children}
        </TodoContext.Provider>
    );
};
