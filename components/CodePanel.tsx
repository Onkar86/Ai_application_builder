import React, { useState } from 'react';
import { ClipboardIcon, CheckIcon, DownloadIcon } from './icons';

interface CodePanelProps {
    code: string;
    isLoading: boolean;
}

export const CodePanel: React.FC<CodePanelProps> = ({ code, isLoading }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!code) return;
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        if (!code) return;
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'component.tsx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    
    return (
        <div className="bg-gray-800/50 rounded-lg border border-gray-700 flex flex-col overflow-hidden relative h-full">
            <div className="flex justify-between items-center p-3 bg-gray-700/50 border-b border-gray-700">
                <h3 className="font-semibold text-gray-300">Generated Code</h3>
                {code && (
                    <div className="flex gap-2">
                        <button onClick={handleCopy} className="p-1.5 rounded-md hover:bg-gray-600 transition-colors text-gray-400 hover:text-white">
                            {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5" />}
                        </button>
                         <button onClick={handleDownload} className="p-1.5 rounded-md hover:bg-gray-600 transition-colors text-gray-400 hover:text-white">
                            <DownloadIcon className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>
            <div className="p-4 overflow-auto flex-1 bg-gray-900/40">
                {isLoading ? (
                    <CodeSkeleton />
                ) : code ? (
                    <pre className="text-sm whitespace-pre-wrap"><code className="language-tsx">{code}</code></pre>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                        Code will be generated here...
                    </div>
                )}
            </div>
        </div>
    );
};

const CodeSkeleton: React.FC = () => (
    <div className="animate-pulse space-y-3">
        <div className="h-4 bg-gray-700 rounded w-1/4"></div>
        <div className="h-4 bg-gray-700 rounded w-2/3"></div>
        <div className="h-4 bg-gray-700 rounded w-1/2"></div>
        <div className="h-4 bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-700 rounded w-1/3"></div>
        <div className="h-4 bg-gray-700 rounded w-full"></div>
        <div className="h-4 bg-gray-700 rounded w-5/6"></div>
         <div className="h-4 bg-gray-700 rounded w-1/4"></div>
        <div className="h-4 bg-gray-700 rounded w-2/3"></div>
        <div className="h-4 bg-gray-700 rounded w-1/2"></div>
    </div>
);