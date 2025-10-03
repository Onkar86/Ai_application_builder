
import React from 'react';
import type { HistoryItem } from '../types';

interface HistoryPanelProps {
    history: HistoryItem[];
    onSelect: (item: HistoryItem) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect }) => {
    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-300 border-b border-gray-700 pb-2">Generation History</h3>
            {history.length === 0 ? (
                <p className="text-sm text-gray-500">Your past generations will appear here.</p>
            ) : (
                <ul className="space-y-2">
                    {history.map((item) => (
                        <li key={item.id}>
                            <button
                                onClick={() => onSelect(item)}
                                className="w-full text-left p-3 rounded-lg bg-gray-700/40 hover:bg-gray-700/80 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            >
                                <p className="text-sm font-medium text-cyan-400 truncate">{item.prompt}</p>
                                <p className="text-xs text-gray-400 mt-1">Generated on {new Date(item.id).toLocaleString()}</p>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
