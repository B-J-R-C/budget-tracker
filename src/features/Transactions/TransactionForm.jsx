import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';
import { InputGroup } from '../../shared/InputGroup';

const initialFormState = {
  description: '',
  amount: '', 
  category: 'Food',
  date: new Date().toISOString().substring(0, 10), // YYYY-MM-DD format
};

// Define categories
const CATEGORIES = ['Food', 'Housing', 'Income', 'Fun', 'Savings', 'Utilities', 'Other'];


export const TransactionForm = ({ addTransaction }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (validationError) setValidationError('');
    
    
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const validate = () => {
    let isValid = true;
    const amountValue = parseFloat(formData.amount);

    
    if (isNaN(amountValue) || amountValue === 0) {
      setValidationError('Amount must be a non-zero number.');
      isValid = false;
    } 
    
    else if (!formData.description.trim()) {
      setValidationError('Description is required.');
      isValid = false;
    }
    
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    
    const success = await addTransaction(formData); 
    
    setIsSubmitting(false);

    if (success) {
      
      setFormData(initialFormState);
      alert('Transaction added successfully!');
      navigate('/'); 
    } else {
      
      alert('Failed to save transaction. Please check console for details.');
    }
  };

  return (
    <Card title="Add New Transaction" className="form-card">
      <form onSubmit={handleSubmit}>
        
        {/* InputGroup for Description */}
        <InputGroup
          label="Description"
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="e.g., Dinner at ABC, Monthly Salary"
          required
        />

        {/* InputGroup for Amount  */}
        <InputGroup
          label="Amount (+ for Income, - for Expense)"
          id="amount"
          name="amount"
          type="number"
          value={formData.amount}
          onChange={handleChange}
          error={validationError} 
          step="0.01"
          required
        />

        {/* InputGroup for Category (Select) */}
        <InputGroup
          label="Category"
          id="category"
          name="category"
          type="select"
          value={formData.category}
          onChange={handleChange}
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </InputGroup>

        {/* InputGroup for Date */}
        <InputGroup
          label="Date"
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        
        <div className="form-actions">
          <Button 
            type="submit" 
            variant="primary" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Submit Transaction'}
          </Button>
          
          <Button 
            type="button" 
            variant="secondary" 
            onClick={() => navigate('/')}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
};