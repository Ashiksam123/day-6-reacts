// ItemList.jsx
import React, { useState } from 'react';

function ItemList() {
  const [items, setItems] = useState(["Apple", "Banana", "Orange"]); // initial list

  const removeLastItem = () => {
    setItems(prevItems => prevItems.slice(0, -1)); // remove last item
  };

  return (
    <div>
      <h3>Items:</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <button onClick={removeLastItem} disabled={items.length === 0}>
        Remove Last Item
      </button>
    </div>
  );
}

export default ItemList;
