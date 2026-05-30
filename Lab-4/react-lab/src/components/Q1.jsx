import { useState } from "react";

function Q1() {
  
  const [isOn, setIsOn] = useState(false);

  
  const toggleBulb = () => {
    setIsOn(!isOn);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Bulb Toggle</h2>

      
      <img
        src={
          isOn
            ? "https://www.w3schools.com/js/pic_bulbon.gif"
            : "https://www.w3schools.com/js/pic_bulboff.gif"
        }
        alt="Light Bulb"
        style={{ width: "150px" }}
      />

      
      <h3 style={{ color: isOn ? "green" : "red" }}>
        Bulb is {isOn ? "ON" : "OFF"}
      </h3>

     
      <button
        onClick={toggleBulb}
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
      >
        {isOn ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
}

export default Q1;