function calculateSplits(expenses) {
    const totals = {};
    let totalAmount = 0;

    // Step 1: Calculate total spent by each person
    expenses.forEach(({ name, amount }) => {
        totals[name] = (totals[name] || 0) + amount;
        totalAmount += amount;
    });

    const people = Object.keys(totals);
    const share = totalAmount / people.length;

    // Step 2: Calculate each person's balance (positive = creditor, negative = debtor)
    const balances = people.map(name => ({
        name,
        balance: parseFloat((totals[name] - share).toFixed(2))
    }));

    const debtors = balances.filter(p => p.balance < 0);
    const creditors = balances.filter(p => p.balance > 0);

    const transactions = [];

    // Step 3: Match debtors to creditors
    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
        const debtor = debtors[i];
        const creditor = creditors[j];

        const amount = Math.min(-debtor.balance, creditor.balance);
        if (amount > 0) {
            transactions.push({
                from: debtor.name,
                to: creditor.name,
                amount: parseFloat(amount.toFixed(2))
            });

            debtor.balance += amount;
            creditor.balance -= amount;
        }

        if (Math.abs(debtor.balance) < 0.01) i++;
        if (Math.abs(creditor.balance) < 0.01) j++;
    }

    return transactions;
}
module.exports = calculateSplits;