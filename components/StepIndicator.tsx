
import React from 'react';

interface StepIndicatorProps {
    steps: string[];
    currentStep: number;
    isLoading: boolean;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ steps, currentStep, isLoading }) => {
    return (
        <div className="p-3 bg-gray-700/50 border border-gray-600 rounded-lg h-full">
            <h4 className="font-semibold text-gray-400 text-sm mb-2 text-center">Build Progress</h4>
            <div className="flex justify-between items-center gap-2">
                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    const isActive = stepNumber <= currentStep;
                    const isCurrent = stepNumber === currentStep && isLoading;

                    return (
                        <div key={step} className="flex flex-col items-center flex-1 text-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${isActive ? 'border-cyan-500 bg-cyan-500/20' : 'border-gray-500'}`}>
                                {isCurrent ? (
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-cyan-300"></div>
                                ) : (
                                    <span className={`font-bold ${isActive ? 'text-cyan-300' : 'text-gray-500'}`}>{stepNumber}</span>
                                )}
                            </div>
                            <p className={`text-xs mt-2 transition-colors duration-300 ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>{step}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
