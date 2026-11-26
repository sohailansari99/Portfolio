import { Component } from 'react';
import type { ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  sectionName: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error(`[ErrorBoundary: ${this.props.sectionName}]`, error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="py-12 px-8 bg-red-900/20 border border-red-500/40">
          <div className="max-w-4xl mx-auto">
            <p className="mono text-red-400 text-xs uppercase tracking-widest mb-2">⚠ Render Error</p>
            <p className="text-ink font-medium mb-1">{this.props.sectionName}</p>
            <p className="text-muted mono text-xs break-all">{this.state.error?.message}</p>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
