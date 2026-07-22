import React, { useState } from "react";

const TransactionForm = ({ onAdd }) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Math.abs(Number(amount)),
      type,
      category,
      date: new Date().toLocaleDateString(),
    };
    onAdd(newTransaction);
    setText("");
    setAmount("");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-[600px] mt-10 border border-gray-200">
  <h2 className="text-3xl font-bold text-center mb-6">
    Add New Transaction
  </h2>

  <form onSubmit={handleSubmit} className="space-y-5">

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        DESCRIPTION
      </label>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g., Grocery, Rent, Salary"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        AMOUNT (₹)
      </label>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>

    <div className="grid grid-cols-2 gap-4">
      <button 
        onClickCapture={() => setTtype("expense")}
        type="button"
        onClick={() => setType("expense")}
        className={`py-3 rounded-xl font-semibold ${
          type === "expense"
            ? "bg-rose-500 text-white"
            : "bg-gray-100 text-gray-700"
        }`}
      >
        Expense
      </button>

      <button
         onClickCapture={() => setTtype("imcome")}
        type="button"
        onClick={() => setType("income")}
        className={`py-3 rounded-xl font-semibold ${
          type === "income"
            ? "bg-emerald-500 text-white"
            : "bg-gray-100 text-gray-700"
        }`}
      >
        Income
      </button>
    </div>

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        CATEGORY
      </label>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option>Food</option>
        <option>Salary</option>
        <option>Rent</option>
        <option>Entertainment</option>
        <option>Utilities</option>
        <option>Other</option>
      </select>
    </div>

    <button
      type="submit"
      className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition"
    >
      Add Transaction
    </button>

  </form>
</div>
  );
};

export default TransactionForm;

// -567898
// output 567898