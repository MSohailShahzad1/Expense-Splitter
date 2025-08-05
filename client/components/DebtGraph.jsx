import DebtChart from '../utils/Graph.jsx';
import React from 'react';

function DebtGraph() {
    const [transactions, settransactions] = React.useState([]);

    React.useEffect(() => {
        fetch(`${import.meta.env.VITE_API_KEY}/owes`)
            .then((response) => response.json())
            .then((data) => {
                settransactions(data);
            })
            .catch((error) => {
                console.error('Error fetching transactions:', error);
            });

    }, []);
    return (
        <div className="App">
            <DebtChart transactions={transactions} />
        </div>
    );
}

export default DebtGraph;