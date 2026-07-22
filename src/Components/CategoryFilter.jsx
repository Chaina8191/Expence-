import React from "react";
import TransactionList from "./TransactionList";

function CategoryFilter({ category, onCategoryChange }) {
  return (
    <>
      <div className="main-category flex flex-col justify-center items-center rounded-lg inset-shadow-2xs shadow-xl/20 p-5 m-10 w-[600px] h-[500px]">
        <div className="category flex justify-evenly   items-center gap-58 -mt-100">
          <h3 className="text-center font-bold">History</h3>
          <span className="text-center font-bold">
            Filter category
            <select
              value={category}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="border-1 rounded-md border-gray-400"
            >
              <option value="All">All Categories</option>
              <option value="Salary">Salary</option>
              <option value="Food">Food</option>
              <option value="Rent">Rent</option>
              <option value="Utilities">Utilities</option>
              <option value="Entertainment">Entertainment</option>
            </select>
          </span>
        </div>
        <TransactionList />
      </div>
    </>
  );
}

export default CategoryFilter;
