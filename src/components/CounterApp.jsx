// CounterApp.jsx
import React, { useState } from 'react';

function CounterApp() {
  const [count, setCount] = useState(0); // state for counter

  const increment = () => setCount(count + 1); // increase count
  const decrement = () => setCount(count - 1); // decrease count
  const reset = () => setCount(0);           // reset count

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default CounterApp;
