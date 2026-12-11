import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-ink flex items-center justify-center p-6">
          <div className="glass rounded-2xl p-8 max-w-md text-center">
            <p className="font-mono text-neon text-sm mb-3">// unexpected system fault</p>
            <h1 className="font-display text-2xl font-bold mb-3">Something went wrong</h1>
            <p className="text-mist text-sm mb-6">
              The page hit an error while rendering. A quick reload usually fixes it.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl animated-gradient text-ink font-semibold"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
