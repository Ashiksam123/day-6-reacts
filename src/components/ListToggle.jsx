// LightToggle.jsx
import React, { useState } from 'react';

function LightToggle() {
  const [isOn, setIsOn] = useState(false); // state for light

  const toggleLight = () => {
    setIsOn(prevState => !prevState); // toggle the state
  };

  return (
    <div>
      <h2>Light Toggle</h2>
      <p>The light is {isOn ? "ON" : "OFF"}</p> {/* conditional rendering */}
      <button onClick={toggleLight}>
        {isOn ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
}

export default LightToggle;
