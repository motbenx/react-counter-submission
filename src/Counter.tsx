import React, { useState } from 'react';
import './Counter.css';

/**
 * Counter Component
 * 
 * A functional React component that displays a count value with increment and decrement buttons.
 * The counter starts at 0 and cannot go below 0 (decrement button is disabled when count is 0).
 * 
 * This component demonstrates React best practices:
 * - Functional component with hooks
 * - Proper state management with useState
 * - Controlled button behavior based on state
 * - Semantic HTML and accessibility attributes
 * - TypeScript-ready structure
 */
interface CounterProps {
  initialValue?: number;
}

export const Counter: React.FC<CounterProps> = ({ initialValue = 0 }) => {
  const [count, setCount] = useState<number>(initialValue);

  /**
   * Increment the counter by 1
   */
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  /**
   * Decrement the counter by 1, but not below 0
   */
  const handleDecrement = () => {
    setCount((prevCount) => Math.max(prevCount - 1, 0));
  };

  /**
   * Check if decrement should be disabled
   */
  const isDecrementDisabled = count === 0;

  return (
    <div className="counter-container" data-testid="counter-container">
      <h1 className="counter-title">Counter Application</h1>
      
      <div className="counter-display">
        <p className="counter-label">Current Count:</p>
        <div className="counter-value" data-testid="counter-value" aria-live="polite">
          {count}
        </div>
      </div>

      <div className="counter-controls">
        <button
          className="counter-button counter-decrement"
          onClick={handleDecrement}
          disabled={isDecrementDisabled}
          data-testid="decrement-button"
          aria-label="Decrement counter"
          title={isDecrementDisabled ? "Counter cannot go below 0" : "Decrement counter by 1"}
        >
          -
        </button>

        <button
          className="counter-button counter-increment"
          onClick={handleIncrement}
          data-testid="increment-button"
          aria-label="Increment counter"
          title="Increment counter by 1"
        >
          +
        </button>
      </div>

      <div className="counter-status">
        {isDecrementDisabled && (
          <p className="status-message" data-testid="min-reached-message">
            ℹ️ Minimum value (0) reached. Decrement button is disabled.
          </p>
        )}
      </div>
    </div>
  );
};

export default Counter;
