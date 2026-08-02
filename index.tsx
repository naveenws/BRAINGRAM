
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './src/context/AuthContext';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: Error | null }> {
  state = { hasError: false, error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App crashed:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#060814] px-6 text-center text-white">
          <div className="max-w-md rounded-[32px] border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8da0ff]">BrainGram</p>
            <h1 className="mt-3 text-2xl font-black">Something went wrong</h1>
            <p className="mt-3 text-sm text-[#B3B7D0]">The app hit an unexpected error. Please refresh the page to try again.</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-2xl bg-gradient-to-r from-[#5B6CFF] to-[#7C4DFF] px-4 py-3 font-semibold text-white"
            >
              Reload app
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
