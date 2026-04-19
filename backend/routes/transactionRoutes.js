const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const transactionController = require('../controllers/transactionController');
const authMiddleware = require('../middleware/auth');

// All routes are protected
router.use(authMiddleware);

// Get dashboard summary
router.get('/dashboard', transactionController.getDashboard);

// Get analytics
router.get('/analytics', transactionController.getAnalytics);

// Get all transactions
router.get('/', transactionController.getTransactions);

// Get single transaction
router.get('/:id', transactionController.getTransaction);

// Create transaction
router.post(
  '/',
  [
    body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense'),
    body('amount').isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
    body('category').notEmpty().withMessage('Category is required'),
    body('date').optional().isISO8601().withMessage('Valid date is required')
  ],
  transactionController.createTransaction
);

// Update transaction
router.put(
  '/:id',
  [
    body('type').optional().isIn(['income', 'expense']).withMessage('Type must be income or expense'),
    body('amount').optional().isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
    body('category').optional().notEmpty().withMessage('Category is required'),
    body('date').optional().isISO8601().withMessage('Valid date is required')
  ],
  transactionController.updateTransaction
);

// Delete transaction
router.delete('/:id', transactionController.deleteTransaction);

// Export transactions
router.get('/export/csv', transactionController.exportTransactions);

// Search transactions
router.get('/search', transactionController.searchTransactions);

module.exports = router;
