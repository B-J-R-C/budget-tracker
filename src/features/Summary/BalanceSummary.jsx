import React, { useState, useEffect } from 'react';
import { Card } from '../../shared/Card';

// Define shape 
const initialSummary = {
  balance: 0,
  income: 0,
  expenses: 0,
  categoryBreakdown: {},
};


export const BalanceSummary = ({ transactions, isLoading, error }) => {
  const [summary, setSummary] = useState(initialSummary);

  // --- useEffect #2 ---
  useEffect(() => {
    // no transactions, reset or do nothing
    if (!transactions || transactions.length === 0) {
      setSummary(initialSummary);
      return;
    }

    let totalBalance = 0;
    let totalIncome = 0;
    let totalExpenses = 0;
    const categoryMap = {};

    transactions.forEach(t => {

      const amount = t.Amount; 
      const category = t.Category || 'Uncategorized';

      // main totals
      totalBalance += amount;
      if (amount > 0) {
        totalIncome += amount;
      } else {

        totalExpenses += Math.abs(amount); 
      }

      // Calculate category breakdown
      const expenseAmount = amount < 0 ? Math.abs(amount) : 0;
      categoryMap[category] = (categoryMap[category] || 0) + expenseAmount;
    });

    
    setSummary({
      balance: totalBalance,
      income: totalIncome,
      expenses: totalExpenses,
      categoryBreakdown: categoryMap,
    });
    
    
    return () => {

    };

  }, [transactions]);

  const formatCurrency = (amount) => `$${Math.abs(amount).toFixed(2)}`;

  //  Conditional Rendering 
  if (isLoading) {
    return <p>Loading financial summary...</p>;
  }
  
  if (error) {
    return <p className="error">Error loading summary: {error}</p>;
  }

  return (
    <div className="summary-grid">
      
      {}
      <Card title="Current Balance">
        {}
        <h2 className={summary.balance >= 0 ? 'text-success' : 'text-danger'}>
          {formatCurrency(summary.balance)}
        </h2>
      </Card>

      {}
      <Card title="Total Income">
        <p className="text-success">{formatCurrency(summary.income)}</p>
      </Card>

      {/* CARD 3: Expenses */}
      <Card title="Total Expenses">
        <p className="text-danger">({formatCurrency(summary.expenses)})</p>
      </Card>

      {/* CARD 4: Category Breakdown */}
      <Card title="Spending Breakdown">
        {
          // Conditional Element
          summary.expenses === 0 ? (
            <p className="text-info">No expenses recorded yet.</p>
          ) : (
            <ul className="category-list">
              {Object.entries(summary.categoryBreakdown)
                .sort(([, a], [, b]) => b - a) 
                .map(([category, amount]) => (
                  <li key={category}> {/* Unique key based on category */}
                    <strong>{category}:</strong> {formatCurrency(amount)}
                  </li>
                ))}
            </ul>
          )
        }
      </Card>
    </div>
  );
};