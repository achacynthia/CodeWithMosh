import React from 'react'

interface Expense {
    id: number;
    description: string;
    amount: number;
    category: string;
}
interface Props {
    expenses: Expense[];
    onDelete?: (id: number) => void;  // Optional delete handler
}
const ExpenseList = ({ expenses, onDelete }: Props) => {

    if(expenses.length === 0) return <p>No expenses to display.</p>;
  return (
    <table className="table table-bordered">
        <thead>
            <tr>
                <th>Description</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {expenses.map(expense => (
                <tr key={expense.id}>
                    <td>{expense.description}</td>
                    <td>{expense.amount}</td>
                    <td>{expense.category}</td>
                    <td>
                        <button 
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => onDelete && onDelete(expense.id)}  // Call onDelete if provided
                        >Delete</button>
                    </td>
                </tr>
            ))}
        </tbody>
        <tfoot>
            <tr>
                <td>Total</td>
                <td>${expenses.reduce((total, expense) => total + expense.amount, 0).toFixed(2)}</td> 
            </tr>
        </tfoot>
    </table>  
    
  )
}

export default ExpenseList