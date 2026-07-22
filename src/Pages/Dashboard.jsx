import React, { useEffect, useState } from "react";
import Title from "../Components/Title";
import BalanceCard from "../Components/BalanceCard";
import Transaction from "../Components/Transaction";
import CategoryFilter from "../Components/CategoryFilter";
import TransactionList from "../Components/TransactionList";

const Dashboard = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTx) => setTransactions([newTx, ...transactions]);
  const deleteTransaction = (id) =>
    setTransactions(transactions.filter((t) => t.id !== id));

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, c) => acc + Number(c.amount), 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, c) => acc + Number(c.amount), 0);

  const balance = income - expense;

  const filteredTransactions = transactions.filter((t) =>
    filterCategory === "All" ? true : t.category === filterCategory,
  );

  const clearAllData = () => {
    localStorage.removeItem("transactions");
    setTransactions([]);
  };

  return (
    <div className="flex  justify-center">
      <div className="w-[1000px] ">
        {/* header */}
        <Title />

        <BalanceCard income={income} expense={expense} balance={balance} />

        <div className="flex justify-center mt-4">
          <button
            onClick={clearAllData}
            className="bg-rose-500 text-white px-4 py-2 font-bold rounded-lg hover:bg-red-600"
          >
            Clear all Records
          </button>
        </div>

        <div className="flex">
          <Transaction onAdd={addTransaction} />
          
            <CategoryFilter
             category={filterCategory}
            onCategoryChange={setFilterCategory}
            />
           
         
        </div>
         
           <TransactionList
              transactions={filteredTransactions}
              onDelete={deleteTransaction}
            />

        <div className="m-10 text-center">
          <button
            type="button"
            onClick={clearAllData}
            className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            Clear All Transactions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
