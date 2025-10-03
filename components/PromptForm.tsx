
import React from 'react';
import { GenerateIcon } from './icons';

interface PromptFormProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    onSubmit: (prompt: string) => void;
    isLoading: boolean;
}

export const PromptForm: React.FC<PromptFormProps> = ({ prompt, setPrompt, onSubmit, isLoading }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(prompt);
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 h-full">
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'Create a login form with username, password, and a submit button.'"
                className="flex-grow p-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all resize-none"
                disabled={isLoading}
            />
            <button
                type="submit"
                className="flex items-center justify-center px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors shadow-md disabled:shadow-none"
                disabled={isLoading}
            >
                {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                    <>
                        <GenerateIcon className="w-5 h-5 mr-2" />
                        <span>Generate</span>
                    </>
                )}
            </button>
        </form>
    );
};
