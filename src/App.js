import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';
import CounterHook from './CounterHook';
import './App.css';

/**
 * App — Root Component
 *
 * This is the top-level component rendered by ReactDOM.createRoot().
 * It composes all child components and serves as the entry point for
 * the component tree.
 *
 * Component tree:
 *   App
 *   ├── Greeting        (functional component — Part 2)
 *   ├── Counter         (class component — Part 2)
 *   └── CounterHook     (functional component with useState — Part 3)
 */
function App() {
  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-inner">
          <span className="header-tag">React Assignment</span>
          <h1 className="app-title">
            My<span className="accent">React</span>App
          </h1>
          <p className="app-subtitle">
            JSX · Components · State Management · Hooks
          </p>
        </div>
        <div className="header-decoration" aria-hidden="true">
          {['JSX', 'Props', 'State', 'Hooks', 'Components'].map((tag) => (
            <span key={tag} className="floating-tag">{tag}</span>
          ))}
        </div>
      </header>

      <main className="app-main">

        {/* ── Section 1: Greeting (Functional Component) ── */}
        <section className="section">
          <div className="section-label">
            <span className="section-number">01</span>
            <span>Functional Component</span>
          </div>
          {/* Greeting with default prop */}
          <Greeting />
          {/* Greeting with a custom name prop passed from App */}
          <Greeting name="React Student" />
        </section>

        {/* ── Section 2: Counter (Class Component) ── */}
        <section className="section">
          <div className="section-label">
            <span className="section-number">02</span>
            <span>Class Component + State</span>
          </div>
          <Counter />
        </section>

        {/* ── Section 3: CounterHook (Functional + useState) ── */}
        <section className="section">
          <div className="section-label">
            <span className="section-number">03</span>
            <span>useState Hook</span>
          </div>
          <CounterHook />
        </section>

      </main>

      <footer className="app-footer">
        <p>Built with React 18 · MyReactApp Assignment</p>
      </footer>
    </div>
  );
}

export default App;