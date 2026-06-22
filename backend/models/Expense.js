const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    Expense_name: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    Purpose: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Expense", expenseSchema);