const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }

},
    {
        timestamps: true,
    }
);

const expense = mongoose.model('Expense', expenseSchema);

module.exports = expense;