import { Component } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled UI error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-ivory-100 px-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-maroon-800/10">
            <AlertTriangle className="h-8 w-8 text-maroon-800" />
          </div>
          <h1 className="mt-6 font-display text-2xl font-bold text-charcoal-900">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm text-charcoal-500">
            We hit an unexpected error. Please refresh the page, or contact us on
            WhatsApp if the problem continues.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-maroon-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-700"
          >
            <RotateCcw size={16} /> Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
