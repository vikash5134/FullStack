const RecurringTransaction = require('../models/RecurringTransaction');
const Transaction = require('../models/Transaction');

// Get all recurring transactions
exports.getRecurringTransactions = async (req, res) => {
  try {
    const recurring = await RecurringTransaction.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(recurring);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create recurring transaction
exports.createRecurringTransaction = async (req, res) => {
  try {
    const recurring = await RecurringTransaction.create({ ...req.body, userId: req.user._id });
    res.status(201).json(recurring);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update recurring transaction
exports.updateRecurringTransaction = async (req, res) => {
  try {
    const recurring = await RecurringTransaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    if (!recurring) return res.status(404).json({ message: 'Recurring transaction not found' });
    res.json(recurring);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete recurring transaction
exports.deleteRecurringTransaction = async (req, res) => {
  try {
    const recurring = await RecurringTransaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    if (!recurring) return res.status(404).json({ message: 'Recurring transaction not found' });
    res.json({ message: 'Recurring transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Process recurring transactions (called by cron or manually)
exports.processRecurringTransactions = async (req, res) => {
  try {
    const now = new Date();
    const recurring = await RecurringTransaction.find({
      userId: req.user._id,
      isActive: true,
      startDate: { $lte: now },
      $or: [{ endDate: { $gte: now } }, { endDate: null }]
    });

    let processed = 0;
    for (const rec of recurring) {
      const shouldProcess = checkIfShouldProcess(rec, now);
      if (shouldProcess) {
        await Transaction.create({
          userId: rec.userId,
          type: rec.type,
          amount: rec.amount,
          category: rec.category,
          description: `${rec.description} (Recurring)`,
          date: now
        });
        rec.lastProcessed = now;
        await rec.save();
        processed++;
      }
    }

    res.json({ message: `Processed ${processed} recurring transactions` });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

function checkIfShouldProcess(recurring, now) {
  if (!recurring.lastProcessed) return true;
  
  const daysSince = (now - recurring.lastProcessed) / (1000 * 60 * 60 * 24);
  
  switch (recurring.frequency) {
    case 'daily': return daysSince >= 1;
    case 'weekly': return daysSince >= 7;
    case 'monthly': return daysSince >= 30;
    case 'yearly': return daysSince >= 365;
    default: return false;
  }
}
