import React, { useState } from 'react';

function UserInfo() {
  const [name, setName] = useState("Alice"); // state for name
  const [age, setAge] = useState(25);       // state for age

  const updateInfo = () => {
    setName("Bob"); 
    setAge(30);     
  };

  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <button onClick={updateInfo}>Update Info</button>
    </div>
  );
}

export default UserInfo;
