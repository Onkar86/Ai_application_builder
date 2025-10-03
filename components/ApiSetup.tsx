import React, { useState } from 'react';
import type { ApiConfig } from '../types';
import { LogoIcon } from './icons';

interface ApiSetupProps {
    onSave: (config: ApiConfig) => void;
}

export const ApiSetup: React.FC<ApiSetupProps> = ({ onSave }) => {
    const [url, setUrl] = useState('http://localhost:1234/v1/chat/completions');
    const [key, setKey] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) {
            setError('API URL is required.');
            return;
        }
        try {
            new URL(url); // Validate URL format
        } catch (e) {
            setError('Please enter a valid URL.');
            return;
        }
        setError('');
        onSave({ url, key });
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-gray-200 p-4">
            <div className="w-full max-w-md mx-auto p-8 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-2xl backdrop-blur-lg">
                <div className="flex flex-col items-center mb-6">
                    <LogoIcon className="w-12 h-12 text-cyan-400 mb-3" />
                    <h1 className="text-2xl font-bold">Welcome to AI App Builder</h1>
                    <p className="text-gray-400 mt-1">Connect to your AI model to begin.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="apiUrl" className="block text-sm font-medium text-gray-300 mb-2">
                            Model API URL
                        </label>
                        <input
                            id="apiUrl"
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="e.g., http://localhost:1234/v1/chat/completions"
                            className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 outline-none transition"
                        />
                         <p className="text-xs text-gray-500 mt-2">The OpenAI-compatible endpoint from Ollama, LM Studio, etc.</p>
                    </div>
                    <div>
                        <label htmlFor="apiKey" className="block text-sm font-medium text-gray-300 mb-2">
                            API Key <span className="text-gray-500">(Optional)</span>
                        </label>
                        <input
                            id="apiKey"
                            type="password"
                            value={key}
                            onChange={(e) => setKey(e.target.value)}
                            placeholder="Enter API key if required"
                            className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 outline-none transition"
                        />
                    </div>
                    
                    {error && (
                         <p className="text-sm text-red-400">{error}</p>
                    )}

                    <div className="pt-2">
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center px-4 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-colors shadow-lg focus:outline-none focus:ring-4 focus:ring-cyan-500/50"
                        >
                            Save and Continue
                        </button>
                    </div>
                     <div className="text-xs text-gray-500 text-left pt-4 p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                        <p className="font-bold text-gray-400 mb-1">Connection Help:</p>
                        <p>If you see a connection error, ensure your local server (LM Studio, Ollama) has <strong className="text-amber-400">CORS enabled</strong>. This allows the web app to access the server.</p>
                        <p className="mt-1">Look for a setting like "Enable CORS" in your server's configuration panel and turn it on.</p>
                    </div>
                </form>
            </div>
        </div>
    );
};