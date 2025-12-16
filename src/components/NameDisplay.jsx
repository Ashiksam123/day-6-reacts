// NameDisplay.jsx
import React, { useState } from 'react';

function NameDisplay() {
  const [name, setName] = useState(""); // state for input field

  const handleChange = (e) => {
    setName(e.target.value); // update state as user types
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />
      <p>Your name: {name}</p>
    </div>
  );
}

export default NameDisplay;
