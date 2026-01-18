import React, { useState } from 'react';

const Expenses = () => {
  const [expenses, setExpenses] = useState([
    { id: 1, title: 'Nákup potravin', amount: 500 },
    { id: 2, title: 'Benzín', amount: 1500 },
  ]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const addExpense = (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    
    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle('');
    setAmount('');
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const totalSum = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="expenses-page">
      <h1>Výdaje</h1>
      
      <div className="expense-summary">
        <h2>Celkem: {totalSum} Kč</h2>
      </div>

      <form onSubmit={addExpense} className="expense-form">
        <input
          type="text"
          placeholder="Název položky"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Částka"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Přidat výdaj</button>
      </form>

      <ul className="expense-list">
        {expenses.map((expense) => (
          <li key={expense.id} className="expense-item">
            <span>{expense.title}: {expense.amount} Kč</span>
            <button onClick={() => removeExpense(expense.id)} className="delete-btn">Odebrat</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Expenses;
