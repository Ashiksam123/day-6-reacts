// UserName.jsx
import React, { useState } from 'react';

function UserName() {
  const [name, setName] = useState("Alice"); // initial state

  const changeName = () => {
    setName("Bob"); // update state on button click
  };

  return (
    <div>
      <p>User Name: {name}</p>
      <button onClick={changeName}>Change Name</button>
    </div>
  );
}

export default UserName;
