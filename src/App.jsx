import React from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import { useAirtable } from './features/airtable/useAirtable';


import { DashboardPage } from './pages/DashboardPage';
import { AddTransactionPage } from './pages/AddTransactionPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Import Shared Components
import { Button } from './shared/Button';


function App() {
  // Access global state and actions from the custom hook
  const { transactions, isLoading, error, addTransaction } = useAirtable();

  return (
    <div className="app-container">
      
      {/* Global Navigation - Uses NavLink instances for required global navigation */}
      <nav className="global-nav">
        <Link to="/" className="app-title">
          💰 Budget Tracker
        </Link>
        <div className="nav-links">
          
          <NavLink to="/" className={({ isActive }) => 
              `nav-link ${isActive ? 'active-link' : ''}`
            }>
            Dashboard
          </NavLink>
          
          <NavLink to="/add" className={({ isActive }) => 
              `nav-link ${isActive ? 'active-link' : ''}`
            }>
            Add Transaction
          </NavLink>
        </div>
      </nav>

      <main className="main-content">
        {/*  */}
        <Routes>
          {/* Route 1: Dashboard (passes data to features) */}
          <Route 
            path="/" 
            element={
              <DashboardPage 
                transactions={transactions} 
                isLoading={isLoading}
                error={error}
              />
            } 
          />
          
          {/* Route 2: Add Transaction (passes action to form) */}
          <Route 
            path="/add" 
            element={
              <AddTransactionPage 
                addTransaction={addTransaction}
              />
            } 
          />
          
          {/*  */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

    </div>
  );
}


export default App;

