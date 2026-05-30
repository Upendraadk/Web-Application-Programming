import { useState } from "react";

function Q5() {
  // State to track counter
  const [count, setCount] = useState(0);

  // Handlers
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter App</h2>

      {/* Display Counter */}
      <h3 style={{ fontSize: "40px", margin: "20px 0" }}>{count}</h3>

      {/* Buttons */}
      <button onClick={increment} style={{ padding: "10px 20px", margin: "0 10px" }}>
        Increment
      </button>
      <button onClick={decrement} style={{ padding: "10px 20px", margin: "0 10px" }}>
        Decrement
      </button>
      <button onClick={reset} style={{ padding: "10px 20px", margin: "0 10px" }}>
        Reset
      </button>
    </div>
  );
}

export default Q5;