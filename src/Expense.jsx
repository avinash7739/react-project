import React from "react";

function Expense({ title, amount }) {
  return (
    <div style={{ border: "1px solid gray", margin: "5px", padding: "10px" }}>
      <h3>{title}</h3>
      <p>₹ {amount}</p>
    </div>
  );
}

export default Expense;
