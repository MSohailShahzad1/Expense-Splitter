import React from 'react';

function ExpenseList() {
    const [expenses, setExpenses] = React.useState([]);
    const [selectedExpense, setSelectedExpense] = React.useState(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const [formData, setFormData] = React.useState({ name: '', amount: '' });

    React.useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = () => {
        fetch(`${import.meta.env.VITE_API_KEY}/expenses`)
            .then((res) => res.json())
            .then((data) => setExpenses(data))
            .catch((err) => console.error('Fetch error:', err));
    };

    const handleDelete = async (id) => {
        const confirmed = confirm("Are you sure?");
        if (!confirmed) return;

        const res = await fetch(`${import.meta.env.VITE_API_KEY}/expenses/${id}`, { method: 'DELETE' });
        if (res.ok) fetchExpenses();
    };

    const openUpdateModal = (expense) => {
        setSelectedExpense(expense);
        setFormData({ name: expense.name, amount: expense.amount });
        setIsModalOpen(true);
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdateSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch(`${import.meta.env.VITE_API_KEY}/expenses/${selectedExpense._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: formData.name,
                amount: parseFloat(formData.amount)
            })
        });

        if (res.ok) {
            fetchExpenses();
            setIsModalOpen(false);
            setSelectedExpense(null);
        } else {
            alert("Failed to update.");
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-8 mt-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">All Expenses</h2>
            <ul className="space-y-4">
                {expenses.map(expense => (
                    <li key={expense._id} className="p-4 border rounded-lg">
                        <h3 className="text-lg font-semibold text-gray-800">{expense.name}</h3>
                        <p className="text-gray-600">Amount: ${expense.amount.toFixed(2)}</p>
                        <p className="text-gray-500">Date: {new Date(expense.date).toLocaleDateString()}</p>

                        <div className="mt-4 flex gap-4">
                            <button
                                onClick={() => openUpdateModal(expense)}
                                className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded"
                            >
                                Update
                            </button>
                            <button
                                onClick={() => handleDelete(expense._id)}
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
                            >
                                Remove
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-white-30 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-6 relative">
                        <button
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
                            onClick={() => setIsModalOpen(false)}
                        >
                            &times;
                        </button>
                        <h2 className="text-lg font-bold mb-4">Update Expense</h2>
                        <form onSubmit={handleUpdateSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleFormChange}
                                    className="w-full mt-1 p-2 border rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Amount</label>
                                <input
                                    type="number"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleFormChange}
                                    className="w-full mt-1 p-2 border rounded"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
                            >
                                Update
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ExpenseList;
