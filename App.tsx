import React, { useState, useCallback } from 'react';
import { PromptForm } from './components/PromptForm';
import { CodePanel } from './components/CodePanel';
import { PreviewPanel } from './components/PreviewPanel';
import { HistoryPanel } from './components/HistoryPanel';
import { StepIndicator } from './components/StepIndicator';
import { generateApp } from './services/geminiService';
import type { HistoryItem } from './types';
import { LogoIcon } from './components/icons';
import { ErrorBoundary } from './components/ErrorBoundary';

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [generatedCode, setGeneratedCode] = useState<string>('');
    const [imageUrl, setImageUrl] = useState<string>('');
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [error, setError] = useState<string>('');
    const [currentStep, setCurrentStep] = useState<number>(0);

    const buildSteps = [
        "Processing Prompt",
        "Generating Code",
        "Creating UI Preview",
        "Finalizing"
    ];

    const handleSubmit = useCallback(async (userPrompt: string) => {
        if (!userPrompt || isLoading) return;

        setIsLoading(true);
        setError('');
        setGeneratedCode('');
        setImageUrl('');
        setCurrentStep(1);

        try {
            setCurrentStep(2);
            const { code, imageUrl } = await generateApp(userPrompt);

            setCurrentStep(3);
            setGeneratedCode(code);
            setImageUrl(imageUrl);
            
            setCurrentStep(4);
            const newHistoryItem: HistoryItem = {
                id: Date.now(),
                prompt: userPrompt,
                code,
                imageUrl,
            };
            setHistory(prev => [newHistoryItem, ...prev]);
            
        } catch (err) {
            console.error(err);
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred. Please check the console.');
            }
            setCurrentStep(0);
        } finally {
            setIsLoading(false);
        }
    }, [isLoading]);

    const handleSelectHistory = (item: HistoryItem) => {
        setPrompt(item.prompt);
        setGeneratedCode(item.code);
        setImageUrl(item.imageUrl);
        setError('');
        setCurrentStep(4);
    };

    return (
        <div className="flex flex-col h-screen bg-gray-900 text-gray-200 font-sans">
            <header className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm">
                <div className="flex items-center">
                    <LogoIcon className="w-8 h-8 mr-3 text-cyan-400" />
                    <h1 className="text-xl font-bold tracking-wider">AI Application Builder</h1>
                </div>
            </header>
            
            <div className="flex flex-1 overflow-hidden">
                <aside className="w-1/4 max-w-sm p-4 bg-gray-800/30 border-r border-gray-700 overflow-y-auto">
                    <HistoryPanel history={history} onSelect={handleSelectHistory} />
                </aside>

                <main className="flex-1 flex flex-col p-4 md:p-6 gap-4 overflow-hidden">
                    <div className="flex flex-col lg:flex-row gap-4 flex-shrink-0">
                         <div className="flex-1">
                            <PromptForm
                                prompt={prompt}
                                setPrompt={setPrompt}
                                onSubmit={handleSubmit}
                                isLoading={isLoading}
                            />
                        </div>
                        <div className="lg:w-1/3">
                            <StepIndicator steps={buildSteps} currentStep={currentStep} isLoading={isLoading} />
                        </div>
                    </div>
                    
                    {error && (
                        <div className="p-4 bg-red-900/50 text-red-300 border border-red-700 rounded-md whitespace-pre-wrap">
                            <strong>Error:</strong> {error}
                        </div>
                    )}
                    
                    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-hidden">
                       <ErrorBoundary>
                         <CodePanel code={generatedCode} isLoading={isLoading && !generatedCode} />
                       </ErrorBoundary>
                       <ErrorBoundary>
                         <PreviewPanel imageUrl={imageUrl} isLoading={isLoading && !imageUrl} />
                       </ErrorBoundary>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;