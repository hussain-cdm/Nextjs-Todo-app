"use client";

import { useTodoContext } from "../../contexts/TodoContext";

export default function FilterButtons() {
    const { filter, setFilter, clearCompleted } = useTodoContext();

    return (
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
    );
}
