const expenseModel = require('../models/expenseModel');
const calculateSplits = require('../utils/expenseCalculator');

const getExpenses = async (req, res) => {
    try {
        const expenses = await expenseModel.find();
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching expenses', error });
    }
};

const createExpense = async (req, res) => {
    try {
        const { name, amount } = req.body;
        const newExpense = new expenseModel({ name, amount });
        await newExpense.save();
        res.status(201).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: 'Error creating expense', error });
    }
};

const updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, amount } = req.body;
        const updateExpense = await expenseModel.findById(id);
        if (!updateExpense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        updateExpense.name = name;
        updateExpense.amount = amount;
        await updateExpense.save();
        res.status(200).json(updateExpense);
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating expense', error });
    }
}

const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedExpense = await expenseModel.findByIdAndDelete(id);
        if (!deletedExpense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.status(200).json({ message: 'Expense deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting expense', error });
    }
}

const getOwes = async (req, res) => {
    try {
        const expenses = await expenseModel.find();
        const owes = calculateSplits(expenses);
        res.status(200).json(owes);
    } catch (error) {
        res.status(500).json({ message: 'Error calculating owes', error });
    }
};

module.exports = {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
    getOwes
}