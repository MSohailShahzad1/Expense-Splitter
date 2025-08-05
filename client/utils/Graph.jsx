import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const DebtChart = ({ transactions }) => {
    const data = {
        labels: transactions.map(t => `${t.from} → ${t.to}`),
        datasets: [
            {
                label: 'Amount Owed',
                data: transactions.map(t => t.amount),
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#6B7280'],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="max-w-md mx-auto p-4 bg-white rounded shadow">
            <h2 className="text-lg font-bold mb-4">Who Owes Whom</h2>
            <Pie data={data} />
        </div>
    );
};

export default DebtChart;
