// TextInput.jsx
import React, { useState } from 'react';

function TextInput() {
  const [text, setText] = useState(""); // state for input field

  const handleChange = (e) => {
    setText(e.target.value); // update state on input change
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Type something..." 
        value={text} 
        onChange={handleChange} 
      />
      <p>You typed: {text}</p>
    </div>
  );
}

export default TextInput;
