// Parent.jsx
import React, { useState } from 'react';
import Child from './Child'; // import Child component

function Parent() {
  const [count, setCount] = useState(0); // state

  return (
    <div>
      <Child message="Hello from parent!" /> {/* prop */}
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Parent;
