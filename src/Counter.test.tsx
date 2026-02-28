import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Counter from './Counter';

/**
 * Test Suite: Counter Component
 * 
 * These tests verify that the Counter component works correctly according to specifications:
 * - Displays current count value
 * - Increment button increases count by 1
 * - Decrement button decreases count by 1
 * - Decrement button is disabled when count is 0
 * - Counter does not go below 0
 */

describe('Counter Component', () => {
  test('renders counter component with initial value of 0', () => {
    render(<Counter />);
    
    const counterValue = screen.getByTestId('counter-value');
    expect(counterValue).toBeInTheDocument();
    expect(counterValue).toHaveTextContent('0');
  });

  test('renders increment and decrement buttons', () => {
    render(<Counter />);
    
    const incrementButton = screen.getByTestId('increment-button');
    const decrementButton = screen.getByTestId('decrement-button');
    
    expect(incrementButton).toBeInTheDocument();
    expect(decrementButton).toBeInTheDocument();
    expect(incrementButton).toHaveTextContent('+');
    expect(decrementButton).toHaveTextContent('-');
  });

  test('increments counter when increment button is clicked', () => {
    render(<Counter />);
    
    const counterValue = screen.getByTestId('counter-value');
    const incrementButton = screen.getByTestId('increment-button');
    
    expect(counterValue).toHaveTextContent('0');
    
    fireEvent.click(incrementButton);
    expect(counterValue).toHaveTextContent('1');
    
    fireEvent.click(incrementButton);
    expect(counterValue).toHaveTextContent('2');
  });

  test('decrements counter when decrement button is clicked', () => {
    render(<Counter initialValue={5} />);
    
    const counterValue = screen.getByTestId('counter-value');
    const decrementButton = screen.getByTestId('decrement-button');
    
    expect(counterValue).toHaveTextContent('5');
    
    fireEvent.click(decrementButton);
    expect(counterValue).toHaveTextContent('4');
    
    fireEvent.click(decrementButton);
    expect(counterValue).toHaveTextContent('3');
  });

  test('does not go below 0 when decrement button is clicked at 0', () => {
    render(<Counter initialValue={0} />);
    
    const counterValue = screen.getByTestId('counter-value');
    const decrementButton = screen.getByTestId('decrement-button');
    
    expect(counterValue).toHaveTextContent('0');
    
    fireEvent.click(decrementButton);
    expect(counterValue).toHaveTextContent('0');
    
    fireEvent.click(decrementButton);
    expect(counterValue).toHaveTextContent('0');
  });

  test('disables decrement button when count is 0', () => {
    render(<Counter initialValue={0} />);
    
    const decrementButton = screen.getByTestId('decrement-button');
    
    expect(decrementButton).toBeDisabled();
  });

  test('enables decrement button when count is greater than 0', () => {
    render(<Counter initialValue={5} />);
    
    const decrementButton = screen.getByTestId('decrement-button');
    
    expect(decrementButton).not.toBeDisabled();
  });

  test('disables decrement button after decrementing to 0', () => {
    render(<Counter initialValue={1} />);
    
    const counterValue = screen.getByTestId('counter-value');
    const decrementButton = screen.getByTestId('decrement-button');
    
    expect(decrementButton).not.toBeDisabled();
    
    fireEvent.click(decrementButton);
    
    expect(counterValue).toHaveTextContent('0');
    expect(decrementButton).toBeDisabled();
  });

  test('increment button is always enabled', () => {
    render(<Counter initialValue={0} />);
    
    const incrementButton = screen.getByTestId('increment-button');
    
    expect(incrementButton).not.toBeDisabled();
    
    fireEvent.click(incrementButton);
    expect(incrementButton).not.toBeDisabled();
  });

  test('handles multiple increments and decrements correctly', () => {
    render(<Counter initialValue={0} />);
    
    const counterValue = screen.getByTestId('counter-value');
    const incrementButton = screen.getByTestId('increment-button');
    const decrementButton = screen.getByTestId('decrement-button');
    
    // Increment 5 times
    for (let i = 0; i < 5; i++) {
      fireEvent.click(incrementButton);
    }
    expect(counterValue).toHaveTextContent('5');
    
    // Decrement 3 times
    for (let i = 0; i < 3; i++) {
      fireEvent.click(decrementButton);
    }
    expect(counterValue).toHaveTextContent('2');
    
    // Increment 8 times
    for (let i = 0; i < 8; i++) {
      fireEvent.click(incrementButton);
    }
    expect(counterValue).toHaveTextContent('10');
  });

  test('displays minimum reached message when count is 0', () => {
    render(<Counter initialValue={0} />);
    
    const minMessage = screen.getByTestId('min-reached-message');
    
    expect(minMessage).toBeInTheDocument();
    expect(minMessage).toHaveTextContent('Minimum value (0) reached');
  });

  test('displays minimum reached message after decrementing to 0', () => {
    render(<Counter initialValue={1} />);
    
    const decrementButton = screen.getByTestId('decrement-button');
    
    let minMessage = screen.queryByTestId('min-reached-message');
    expect(minMessage).not.toBeInTheDocument();
    
    fireEvent.click(decrementButton);
    
    minMessage = screen.getByTestId('min-reached-message');
    expect(minMessage).toBeInTheDocument();
  });

  test('component has proper accessibility attributes', () => {
    render(<Counter />);
    
    const incrementButton = screen.getByTestId('increment-button');
    const decrementButton = screen.getByTestId('decrement-button');
    const counterValue = screen.getByTestId('counter-value');
    
    expect(incrementButton).toHaveAttribute('aria-label');
    expect(decrementButton).toHaveAttribute('aria-label');
    expect(counterValue).toHaveAttribute('aria-live', 'polite');
  });

  test('accepts custom initial value', () => {
    render(<Counter initialValue={42} />);
    
    const counterValue = screen.getByTestId('counter-value');
    
    expect(counterValue).toHaveTextContent('42');
  });
});
