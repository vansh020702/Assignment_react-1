import React, { useState } from 'react';

/**
 * CounterHook — Functional Component with useState Hook (Part 3, Task 6)
 *
 * This is a direct conversion of the Counter class component into a
 * functional component using the useState hook introduced in React 16.8.
 *
 * Comparison with the class version:
 *  Class:      this.state = { count: 0 }          → const [count, setCount] = useState(0)
 *  Class:      this.setState({ count: n })         → setCount(n)
 *  Class:      this.handleIncrement = () => {}     → const handleIncrement = () => {}
 *  Class:      render() { return <JSX> }           → return <JSX>   (no render method needed)
 *
 * useState returns a tuple [currentValue, setterFunction].
 * Calling the setter with a new value triggers a re-render.
 */
function CounterHook() {
  // Declare a state variable `count` initialised to 0
  // `setCount` is the function we call to update it
  const [count, setCount] = useState(0);

  // Each handler calls setCount — React schedules a re-render
  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => Math.max(0, prev - 1));
  const handleReset = () => setCount(0);

  // Derived value — no extra state needed
  const isHighScore = count >= 10;

  return (
    <div className="component-card counter-hook-card">
      <span className="component-badge hook-badge">Functional + useState Hook</span>

      <h2 className="counter-title">Hook Counter</h2>

      <div className={`count-display ${isHighScore ? 'high-score' : ''}`}>
        <span className="count-number">{count}</span>
        <span className="count-label">clicks</span>
        {isHighScore && <span className="high-score-badge">🏆 High Score!</span>}
      </div>

      <div className="counter-buttons">
        <button
          className="btn btn-decrement"
          onClick={handleDecrement}
          disabled={count === 0}
        >
          −
        </button>

        <button className="btn btn-reset" onClick={handleReset}>
          Reset
        </button>

        <button className="btn btn-increment" onClick={handleIncrement}>
          +
        </button>
      </div>

      {/* Hook explanation panel */}
      <div className="hook-explainer">
        <code className="code-snippet">
          const [count, setCount] = useState(<span className="code-value">{count}</span>);
        </code>
        <p className="hook-note">
          The value above updates live as you click — showing useState in action.
        </p>
      </div>
    </div>
  );
}

export default CounterHook;