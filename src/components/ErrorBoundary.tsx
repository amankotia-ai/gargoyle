import React from 'react';

type ErrorBoundaryState = {
  hasError: boolean;
  error?: Error;
};

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // In a real app, report to monitoring here
    // console.error('App crashed', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
          <div className="max-w-xl text-center">
            <h1 className="text-3xl font-semibold mb-4">Something went wrong</h1>
            <p className="text-neutral-400 mb-6">The page failed to load. Please refresh, or try again later.</p>
            {this.state.error && (
              <pre className="text-xs text-neutral-500 whitespace-pre-wrap break-words bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-left">
                {this.state.error.message}
              </pre>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}



