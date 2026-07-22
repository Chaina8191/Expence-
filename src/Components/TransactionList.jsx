import React from 'react';

const TransactionList = ({ transactions, onDelete }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="m-10 p-5 rounded-lg inset-shadow-2xs shadow-xl/20 bg-gray-100 text-center text-gray-500">
        No transactions found.
      </div>
    );
  }

  return (
    <div className="m-10 p-5 rounded-lg inset-shadow-2xs shadow-xl/20 bg-gray-100">
      <h2 className="text-xl font-bold mb-4">Transaction History</h2>
      <ul className="space-y-4">
        {transactions.map((transaction) => (
          <li
            key={transaction.id}
            className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-semibold text-gray-800">{transaction.text}</p>
              <p className="text-sm text-gray-500">{transaction.category} • {transaction.date}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                Rs. {transaction.amount}
              </span>
              <button
                type="button"
                onClick={() => onDelete(transaction.id)}
                className="rounded-md bg-red-500 px-3 py-1 text-sm font-semibold text-white hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;