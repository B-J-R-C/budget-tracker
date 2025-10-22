import React from 'react';
import { TransactionItem } from './TransactionItem';
import { Card } from '../../shared/Card';


export const TransactionList = ({ transactions, isLoading, error }) => {
  
  const hasTransactions = transactions && transactions.length > 0;

  // Conditional Rendering Check
  if (isLoading) {
    return <p>Fetching transaction history...</p>;
  }

  if (error) {
    return <p className="error">Error displaying history: {error}</p>;
  }

  return (
    <Card title="Transaction History">
      {/* Conditional Element #5: Show 'No Transactions' message */}
      {!hasTransactions ? (
        <p className="text-info">No transactions recorded yet. Add one!</p>
      ) : (
        <ul className="transaction-list-container">
          {transactions.map((t) => (
            <TransactionItem
              
              key={t.id} 
              transaction={t}
            />
          ))}
        </ul>
      )}
    </Card>
  );
};