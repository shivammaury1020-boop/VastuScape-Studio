import React from 'react';
import { buildWhatsAppUrl } from '../../utils/validation';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F2EC] text-[#20201E] flex items-center justify-center px-6 py-24">
          <div className="max-w-lg w-full border border-[#20201E]/15 bg-[#FCFBF8] p-10 text-center">
            <p className="text-xs tracking-[0.22em] text-[#858078] mb-4">VASTUSCAPE STUDIO</p>
            <h1 className="font-serif text-3xl text-[#151515] mb-4">
              Something interrupted this view.
            </h1>
            <p className="text-sm text-[#57544E] leading-relaxed mb-8">
              Please refresh the page to return to the studio portfolio, or connect with our team
              directly on WhatsApp.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors whitespace-nowrap cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-[#20201E]/25 text-[#20201E] text-sm tracking-wide hover:border-[#A58A66] hover:text-[#A58A66] transition-colors whitespace-nowrap"
              >
                WhatsApp Studio
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
