import React from 'react'

const BalanceCard = ({income,expense,balance}) => {




  return (
    <> 
    {/* Header */}
    <section className=' text-white   rounded-lg shadow-md mb-4 mt-7 flex gap-10 justify-center items-center'> 
  <div className=' rounded-lg shadow-md p-4 mb-4 px-10 py-6 border-2 '>
      <h3 className='  text-gray-800 '>Net Balance</h3>
   <p className='text-2xl font-semibold text-gray-600'>Balance: {balance}</p>
  </div>
   <div className=' rounded-lg shadow-md bg-green-100 px-10 py-6 p-4 mb-4 '>
      <h3 className=' text-center  text-green-600 '>Total Income</h3>
   <p className='text-2xl font-semibold text-center text-green-900'>Income: {income}</p>
  </div>
   <div className=' rounded-lg shadow-md p-4 py-6 px-10 bg-pink-200 mb-4 border-2'>
      <h3 className='   text-pink-600'>Total Expenses</h3>
   <p className='  text-2xl font-semibold text-center text-pink-900'>Expenses: {expense}</p>
  </div>
 </section>
 

    </>
  )
}

export default BalanceCard