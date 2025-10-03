import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  // FIX: Refactored to use class property syntax for state and an arrow function for the handler.
  // This is a more modern and robust approach that avoids potential issues with `this` context,
  // resolving the errors where `this.props` and `this.setState` were not found.
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full bg-red-900/20 border border-red-700 rounded-lg p-4 text-red-300">
          <h2 className="text-xl font-bold mb-2">Something went wrong.</h2>
          <p className="text-sm mb-4">There was an error rendering this component.</p>
          {this.state.error && (
              <pre className="text-xs bg-gray-900 p-2 rounded-md w-full text-left mb-4 overflow-auto">
                  <code>{this.state.error.message}</code>
              </pre>
          )}
          <button
            onClick={this.handleReset}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
