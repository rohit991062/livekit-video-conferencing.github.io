import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import Loader from "./components/Loader";

const App = lazy(() => import("./App"));

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="min-h-screen flex items-center justify-center p-6 bg-red-50 text-red-900"
        >
          <div className="max-w-sm text-center border border-red-200 rounded-lg p-6 shadow">
            <h1 className="text-2xl font-bold mb-2">Something went wrong.</h1>
            <p className="mb-4">
              Please refresh the page or try again later. If the problem
              persists, contact support.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="inline-block bg-[#1f3554] text-white px-5 py-2 rounded hover:brightness-105"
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

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <Suspense fallback={<Loader />}>
          <App />
        </Suspense>
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
