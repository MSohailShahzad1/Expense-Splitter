import React from 'react';
import { useState } from 'react';
function ExpenseForm() {

    const [name, setname] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !amount || !date) {
            alert('Please fill in all fields');
            return;
        }
        fetch(`${import.meta.env.VITE_API_KEY}/expenses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, amount, date }),
        })
            .then((response) => response.json())
            .then((data) => {
                console.log('Success:', data);
                alert('Expense added successfully');
            })
            .catch((error) => {
                console.error('Error:', error);
                alert('Failed to add expense');
            });

        setname('');
        setAmount('');
        setDate('');
    }

    return (
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-8 mt-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Add New Expense</h2>
            <form className="space-y-5" type="submit">
                <div>
                    <label className="block text-gray-700 mb-2 font-medium" htmlFor="name">
                        name
                    </label>
                    <input
                        type="text"
                        id='name'
                        value={name}
                        onChange={(e) => setname(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Expense name"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 mb-2 font-medium" htmlFor="amount">
                        Amount
                    </label>
                    <input
                        type="number"
                        id='amount'
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="0.00"
                        min="0"
                        step="1"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 mb-2 font-medium" htmlFor="date">
                        Date
                    </label>
                    <input
                        type="date"
                        id='date'
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>
                <button
                    type="submit"
                    onClick={handleSubmit}
                    className="w-full bg-blue-500  hover:bg-blue-600 text-white 
                    font-semibold py-2 rounded-lg  transition duration-200 ease-in-out"
                >
                    Add Expense
                </button>
            </form>
        </div>
    );
}
export default ExpenseForm;