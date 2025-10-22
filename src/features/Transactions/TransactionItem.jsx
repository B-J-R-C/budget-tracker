import React from 'react';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa'; 


export const TransactionItem = ({ transaction }) => {
  const isIncome = transaction.Amount > 0;
  const amountClass = isIncome ? 'text-success' : 'text-danger';
  const icon = isIncome ? <FaArrowUp /> : <FaArrowDown />;

  const formatCurrency = (amount) => `$${Math.abs(amount).toFixed(2)}`;
  const formattedDate = new Date(transaction.Date).toLocaleDateString();

  return (
    <li className={`transaction-item ${isIncome ? 'income' : 'expense'}`}>
      <div className="transaction-icon">
        {/* Conditional Element #3: Icon based on type */}
        <span className={amountClass}>{icon}</span>
      </div>
      <div className="transaction-details">
        <div className="transaction-description">{transaction.Description}</div>
        <div className="transaction-category">{transaction.Category}</div>
      </div>
      <div className="transaction-date">{formattedDate}</div>
      <div className={`transaction-amount ${amountClass}`}>
        {/* Conditional Element #4: Amount display (already styled by amountClass) */}
        {formatCurrency(transaction.Amount)}
      </div>
    </li>
  );
};