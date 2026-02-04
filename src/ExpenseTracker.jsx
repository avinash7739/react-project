import React, { useState } from "react";
import Expense from "./Expense";

function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (!title || !amount) return;

    setExpenses([
      ...expenses,
      { id: Date.now(), title, amount }
    ]);
//console.log("Expenses List:", expenses);
    console.log("Added expense:", { title, amount });

    setTitle("");
    setAmount("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addExpense}>Add Expense</button>

      {expenses.map((exp) => (
        <Expense key={exp.id} title={exp.title} amount={exp.amount} />
      ))}
    </div>
  );
}

export default ExpenseTracker;
