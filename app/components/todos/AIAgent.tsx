"use client";

import { useState } from 'react';
import { useTodoContext } from '../../contexts/TodoContext';

export default function AIAgent() {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { addTodoFromAI } = useTodoContext();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('/api/ai/todos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt: prompt.trim() }),
            });

            if (!response.ok) {
                throw new Error('Failed to generate todos');
            }

            const data = await response.json();

            // Add each todo individually using the addTodoFromAI function
            for (const todoTitle of data.todos) {
                await addTodoFromAI(todoTitle);
            }

            setPrompt('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
            <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white text-sm font-bold">AI</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">AI Todo Agent</h3>
            </div>

            <p className="text-gray-600 mb-4 text-sm">
                Describe what you need to do and I'll break it down into actionable todos for you!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., 'Plan a birthday party for my daughter' or 'Organize my home office'"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows={3}
                        disabled={isLoading}
                    />
                </div>

                {error && (
                    <div className="text-red-600 text-sm bg-red-50 p-2 rounded">
                        {error}
                    </div>
                )}

                <div className="flex justify-between items-center">
                    <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                        className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center"
                    >
                        {isLoading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Generating...
                            </>
                        ) : (
                            'Generate Todos'
                        )}
                    </button>
                </div>
            </form>

            <div className="mt-4 text-xs text-gray-500">
                <p className="font-medium mb-1">Examples:</p>
                <ul className="space-y-1 text-gray-400">
                    <li>• "Plan a weekend trip to the mountains"</li>
                    <li>• "Prepare for a job interview next week"</li>
                    <li>• "Organize my digital photos and videos"</li>
                </ul>
            </div>
        </div>
    );
}
