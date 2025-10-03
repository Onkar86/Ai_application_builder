import React from 'react';
import { ImageIcon } from './icons';

interface PreviewPanelProps {
    imageUrl: string;
    isLoading: boolean;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ imageUrl, isLoading }) => {
    return (
        <div className="bg-gray-800/50 rounded-lg border border-gray-700 flex flex-col overflow-hidden relative h-full">
            <div className="p-3 bg-gray-700/50 border-b border-gray-700">
                <h3 className="font-semibold text-gray-300">UI Preview</h3>
            </div>
            <div className="p-4 flex-1 bg-gray-900/40 flex items-center justify-center">
                {isLoading ? (
                    <PreviewSkeleton />
                ) : imageUrl ? (
                    <img src={imageUrl} alt="Generated UI preview" className="max-w-full max-h-full object-contain rounded-md shadow-lg" />
                ) : (
                    <div className="flex flex-col items-center justify-center text-gray-500">
                        <ImageIcon className="w-16 h-16 mb-4" />
                        <p>UI preview will appear here</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const PreviewSkeleton: React.FC = () => (
    <div className="w-full h-full animate-pulse bg-gray-700 rounded-md"></div>
);
