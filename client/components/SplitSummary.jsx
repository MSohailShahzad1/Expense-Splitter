import React from 'react';

function SplitSummary() {

    const [expenses, setExpenses] = React.useState([]);

    React.useEffect(() => {
        fetch(`${import.meta.env.VITE_API_KEY}/owes`)
            .then((response) => response.json())
            .then((data) => {
                setExpenses(data);
            })
            .catch((error) => {
                console.error('Error fetching expenses:', error);
            });

    }, []);

    return (
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-8 mt-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Expense Split Summary</h2>
            <p className="text-gray-600">Here you can view the summary of your expenses and how they are split among participants.</p>
            <ul className="space-y-4 mt-6">
                {expenses.map((expense, index) => (
                    <li key={index} className="p-4 border rounded-lg">
                        <p className="text-gray-600">From: ${expense.from}</p>
                        <p className="text-gray-500">To: {expense.to}</p>
                        <p className="text-gray-500">Amount: {expense.amount}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default SplitSummary;