import React, { useState } from "react";

function ColorPicker() {
  const [color, setColor] = useState("");

  return (
    <div>
      <button onClick={() => setColor("red")}>Đỏ</button>
      <button onClick={() => setColor("green")}>Xanh</button>
      <button onClick={() => setColor("yellow")}>Vàng</button>

      <div
        style={{
          width: "100px",
          height: "100px",
          border: "1px solid black",
          marginTop: "10px",
          background: color,
        }}
      ></div>
    </div>
  );
}

export default ColorPicker;
