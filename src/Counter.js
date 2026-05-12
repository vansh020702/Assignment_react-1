import React, { Component } from 'react';

/**
 * Counter — Class Component (Part 2, Task 4)
 *
 * A class-based component that tracks how many times a button
 * has been clicked. Class components use `this.state` and
 * `this.setState()` for state management.
 *
 * Key concepts demonstrated:
 *  - Class component structure (extends Component)
 *  - Constructor with super(props) to initialise state
 *  - this.setState() to trigger a re-render with new state
 *  - Event handler bound via arrow function
 *  - render() method returning JSX
 */
class Counter extends Component {
  constructor(props) {
    super(props);

    // Initial state: count starts at 0
    this.state = {
      count: 0,
    };
  }

  // Arrow function automatically binds `this` to the class instance
  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  handleDecrement = () => {
    this.setState((prevState) => ({
      count: Math.max(0, prevState.count - 1), // never go below 0
    }));
  };

  handleReset = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { count } = this.state;

    return (
      <div className="component-card counter-card">
        <span className="component-badge class-badge">Class Component</span>

        <h2 className="counter-title">Click Counter</h2>

        {/* Display current count — updates whenever state changes */}
        <div className="count-display">
          <span className="count-number">{count}</span>
          <span className="count-label">clicks</span>
        </div>

        <div className="counter-buttons">
          <button
            className="btn btn-decrement"
            onClick={this.handleDecrement}
            disabled={count === 0}
          >
            −
          </button>

          <button className="btn btn-reset" onClick={this.handleReset}>
            Reset
          </button>

          <button className="btn btn-increment" onClick={this.handleIncrement}>
            +
          </button>
        </div>

        <p className="counter-note">
          {count === 0 && 'Click + to start counting.'}
          {count > 0 && count < 10 && `Keep going! You've clicked ${count} time${count > 1 ? 's' : ''}.`}
          {count >= 10 && `🔥 ${count} clicks — you're on a roll!`}
        </p>
      </div>
    );
  }
}

export default Counter;