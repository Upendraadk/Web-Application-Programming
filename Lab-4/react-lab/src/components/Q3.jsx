import { useState } from "react";

// Child Component
function ItemList({ items, addItem, deleteItem }) {
  const [newItem, setNewItem] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h3>Child Component: Manage List</h3>

      <input
        type="text"
        placeholder="Enter item"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        style={{ padding: "5px", fontSize: "14px", width: "150px" }}
      />
      <button
        onClick={() => {
          addItem(newItem);
          setNewItem("");
        }}
        style={{ marginLeft: "10px", padding: "5px 10px" }}
      >
        Add
      </button>

      {/* Display List */}
      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {items.map((item, index) => (
          <li key={index} style={{ margin: "10px 0" }}>
            {item}{" "}
            <button
              onClick={() => deleteItem(index)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Parent Component
function Q3() {
  const [items, setItems] = useState([]);

  // Add item
  const addItem = (item) => {
    if (item.trim() !== "") {
      setItems([...items, item]);
    }
  };

  // Delete item
  const deleteItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Parent Component: List Management</h2>
      <ItemList items={items} addItem={addItem} deleteItem={deleteItem} />
    </div>
  );
}

export default Q3;