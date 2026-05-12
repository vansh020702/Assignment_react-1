import React from 'react';

/**
 * Greeting — Functional Component (Part 2, Task 3)
 *
 * A functional component that accepts a `name` prop and displays
 * a personalised greeting message. Functional components are plain
 * JavaScript functions that return JSX. They are the recommended
 * way to write React components in modern React (16.8+).
 *
 * JSX note: the returned markup looks like HTML but it is JSX —
 * it compiles to React.createElement() calls. For example:
 *   <h2 className="greeting-title">Hello, {name}!</h2>
 * becomes:
 *   React.createElement('h2', { className: 'greeting-title' }, `Hello, ${name}!`)
 */
function Greeting({ name = 'Developer' }) {
  const timeOfDay = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="component-card greeting-card">
      {/* Component label badge */}
      <span className="component-badge">Functional Component</span>

      {/* JSX expression: {timeOfDay()} calls the function and embeds the result */}
      <h2 className="greeting-title">
        {timeOfDay()}, <span className="highlight">{name}</span>!
      </h2>

      <p className="greeting-body">
        Welcome to <strong>MyReactApp</strong>. This component demonstrates
        JSX syntax, props, and the structure of a functional component.
      </p>

      {/* Conditional rendering using a ternary expression inside JSX */}
      <p className="greeting-note">
        {name === 'Developer'
          ? '💡 Tip: Pass a name prop to personalise this greeting.'
          : `🎉 Nice to meet you, ${name}!`}
      </p>
    </div>
  );
}

export default Greeting;