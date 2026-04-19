const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

// Get all budgets
exports.getBudgets = async (req, res) => {
  try {
    const { year, month } = req.query;
    const query = { userId: req.user._id };
    
    if (year) query.year = parseInt(year);
    if (month) query.month = parseInt(month);

    const budgets = await Budget.find(query).sort({ category: 1 });
    
    // Calculate spending for each budget
    const budgetsWithSpending = await Promise.all(
      budgets.map(async (budget) => {
        const startDate = new Date(budget.year, budget.month - 1, 1);
        const endDate = new Date(budget.year, budget.month, 0);
        
        const spending = await Transaction.aggregate([
          {
            $match: {
              userId: req.user._id,
              type: 'expense',
              category: budget.category,
              date: { $gte: startDate, $lte: endDate }
            }
          },
          { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        return {
          ...budget.toObject(),
          spent: spending[0]?.total || 0,
          remaining: budget.amount - (spending[0]?.total || 0),
          percentage: ((spending[0]?.total || 0) / budget.amount) * 100
        };
      })
    );

    res.json(budgetsWithSpending);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create budget
exports.createBudget = async (req, res) => {
  try {
    const budget = await Budget.create({ ...req.body, userId: req.user._id });
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update budget
exports.updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    if (!budget) return res.status(404).json({ message: 'Budget not found' });
    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete budget
exports.deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    if (!budget) return res.status(404).json({ message: 'Budget not found' });
    res.json({ message: 'Budget deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
