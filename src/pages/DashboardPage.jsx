import React from 'react';
import { BalanceSummary } from '../features/Summary/BalanceSummary';
import { TransactionList } from '../features/Transactions/TransactionList';
import { Button } from '../shared/Button';
import { useNavigate } from 'react-router-dom';


export const DashboardPage = ({ transactions, isLoading, error }) => {
  const navigate = useNavigate();
  
  // Conditional Element #5: 
  if (isLoading && transactions.length === 0) {
    return (
      <div className="status-message loading">
        <h2>Loading Budget Data...</h2>
        <p>Fetching your transactions from Airtable. Please wait.</p>
      </div>
    );
  }

  // Conditional Element #6: Display error 
  if (error) {
    return (
      <div className="status-message error">
        <h2>Connection Error</h2>
        <p>Could not connect to the data source: {error}</p>
        <p>Please check your API configuration (Base ID / Token).</p>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      
      <h1>Your Financial Overview</h1>
      
      {/* 
      */}
      {transactions.length === 0 && !isLoading ? (
        <div className="initial-prompt">
          <p>It looks like you haven't recorded any transactions yet.</p>
          {/* Internal Navigation using Button (which wraps Link) */}
          <Button 
            onClick={() => navigate('/add')} 
            variant="primary"
          >
            Start Tracking: Add First Transaction
          </Button>
        </div>
      ) : (
        <>
          {/* Feature 1: Summary Calculation and Display */}
          <section className="summary-section">
            <BalanceSummary 
              transactions={transactions} 
              isLoading={isLoading} 
              error={error} 
            />
          </section>

          {/* Feature 2: Transaction History List */}
          <section className="history-section">
            <TransactionList 
              transactions={transactions} 
              isLoading={isLoading} 
              error={error} 
            />
          </section>
        </>
      )}
    </div>
  );
};
