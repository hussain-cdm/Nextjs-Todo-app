"use client";

import TodoItem from './TodoItem';
import { useTodoContext } from "../../contexts/TodoContext";

export default function TodoList() {
    const { todos, filter } = useTodoContext();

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

    const filteredTodos = getFilteredTodos();

    return (
        <div className="space-y-2">
            {filteredTodos.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                    {filter === 'all' ? 'No todos yet. Add one above!' :
                        filter === 'active' ? 'No active todos!' :
                            'No completed todos!'}
                </p>
            ) : (
                filteredTodos.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                    />
                ))
            )}
        </div>
    );
}
