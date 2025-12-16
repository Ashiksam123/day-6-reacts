// ResettableCounter.jsx
import React, { useState } from 'react';

function ResettableCounter() {
  const [count, setCount] = useState(0); // state for counter

  const increment = () => {
    setCount(count + 1); // increase count
  };

  const reset = () => {
    setCount(0); // reset count to 0
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default ResettableCounter;
