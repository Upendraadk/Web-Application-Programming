import { useState } from "react";

function Q2() {
  
  const [showPassword, setShowPassword] = useState(false);

  
  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Password Toggle</h2>

     
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter password"
        style={{ padding: "10px", fontSize: "16px", width: "200px" }}
      />

      
      <button
        onClick={togglePassword}
        style={{ marginLeft: "10px", padding: "10px 20px", cursor: "pointer" }}
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default Q2;