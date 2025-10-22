import React from 'react';
import { TransactionForm } from '../features/Transactions/TransactionForm';


export const AddTransactionPage = ({ addTransaction }) => {
  return (
    <div className="add-transaction-page-layout">
      {/* 
      */}
      <TransactionForm 
        addTransaction={addTransaction} 
      />
    </div>
  );
};
