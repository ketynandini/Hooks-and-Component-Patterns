import React from "react";
import useFetch from "./hooks/useFetch";
import withLoading from "./hocs/withLoading";
import TodoList from "./TodoList";
import MouseTracker from "./renderprops/MouseTracker";
import "./App.css";

// ✅ Wrap TodoList with withLoading HOC
const EnhancedTodoList = withLoading(TodoList);

function App() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/todos"
  );

  // Error state
  if (error) {
    return (
      <div className="error-container">
        <p className="error-text">❌ Error: {error.message}</p>
        <button onClick={() => window.location.reload()} className="retry-btn">
          🔄 Retry
        </button>
      </div>
    );
  }

  return (
    <div className="App">
      {/* Header */}
      <header className="app-header">
        <h1>⚛️ React Hooks & Patterns Lab</h1>
        <p>Custom Hooks • HOC • Render Props</p>
      </header>

      <div className="app-content">
        {/* ========================
            SECTION 1: Custom Hook
            useFetch + withLoading HOC
            ======================== */}
        <section className="section">
          <div className="section-header">
            <h2>📌 Step 1-4: Custom Hook + HOC</h2>
            <div className="badges">
              <span className="badge badge-hook">useFetch Hook</span>
              <span className="badge badge-hoc">withLoading HOC</span>
            </div>
          </div>
          <p className="section-desc">
            <code>useFetch</code> fetches data from API.
            <code>withLoading</code> HOC shows loader while fetching.
          </p>

          <div className="card">
            <h3>📝 Todo List</h3>
            {/* ✅ EnhancedTodoList = TodoList + withLoading HOC */}
            <EnhancedTodoList isLoading={loading} todos={data} />
          </div>
        </section>

        {/* ========================
            SECTION 2: Render Props
            MouseTracker component
            ======================== */}
        <section className="section">
          <div className="section-header">
            <h2>📌 Step 5-6: Render Props</h2>
            <div className="badges">
              <span className="badge badge-render">Render Props</span>
            </div>
          </div>
          <p className="section-desc">
            <code>MouseTracker</code> uses render prop pattern to share mouse
            position data with any UI you define.
          </p>

          <div className="card">
            <h3>🖱️ Mouse Tracker</h3>
            <p className="tracker-hint">
              Move your mouse around to see coordinates update!
            </p>

            {/* ✅ Render Props — custom UI via render prop */}
            <MouseTracker
              render={(mousePosition) => (
                <div className="mouse-display">
                  <div className="mouse-coords">
                    <div className="coord-item">
                      <span className="coord-label">X Position</span>
                      <span className="coord-value">{mousePosition.x}px</span>
                    </div>
                    <div className="coord-item">
                      <span className="coord-label">Y Position</span>
                      <span className="coord-value">{mousePosition.y}px</span>
                    </div>
                  </div>

                  {/* Visual dot that follows mouse position */}
                  <div className="mouse-visual">
                    <div
                      className="mouse-dot"
                      style={{
                        left: `${(mousePosition.x / window.innerWidth) * 100}%`,
                        top: `${(mousePosition.y / window.innerHeight) * 100}%`,
                      }}
                    />
                    <p className="mouse-raw">
                      Raw: ({mousePosition.x}, {mousePosition.y})
                    </p>
                  </div>
                </div>
              )}
            />
          </div>
        </section>
      </div>

      {/* Spinner CSS — injected via style tag */}
      <style>{`
        @keyframes spin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;
