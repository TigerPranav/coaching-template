import type { PropsWithChildren, ReactNode } from "react";
import { Component } from "react";

type ErrorBoundaryProps = PropsWithChildren<{
  fallback?: ReactNode;
}>;

type ErrorBoundaryState = {
  error: Error | null;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: unknown) {
    // Keep console logging for debugging in dev.
    console.error("App crashed:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-slate-950 p-6 text-slate-100">
          <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-6">
            <h1 className="text-xl font-extrabold">Render error</h1>
            <p className="mt-2 text-sm text-slate-300">
              Your app crashed while rendering. The message below is the root cause.
            </p>
            <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-black/40 p-4 text-xs text-slate-200">
              {this.state.error.message}
            </pre>
            {this.props.fallback}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

