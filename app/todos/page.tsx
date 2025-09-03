"use client";

import { TodoProvider } from "../contexts/TodoContext";
import FilterButtons from "../components/todos/FilterButtons";
import TodoForm from "../components/todos/TodoForm";
import TodoList from "../components/todos/TodoList";

export default function Todos() {
    return (
        <TodoProvider>
            <div className="max-w-2xl mx-auto p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Todo List</h1>

                <FilterButtons />

                <TodoForm />

                <TodoList />
            </div>
        </TodoProvider>
    );
}