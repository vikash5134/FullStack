import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, AlertTriangle } from 'lucide-react';
import { getBudgets, createBudget, updateBudget, deleteBudget } from '../services/api';
import { formatCurrency, categories } from '../utils/helpers';

const BudgetManager = ({ onUpdate }) => {
  const [budgets, setBudgets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    category: '',
    amount: '',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    alertThreshold: 80
  });

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      const { data } = await getBudgets({ 
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear()
      });
      setBudgets(data);
    } catch (error) {
      console.error('Error fetching budgets:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateBudget(editing._id, formData);
      } else {
        await createBudget(formData);
      }
      setShowForm(false);
      setEditing(null);
      setFormData({ category: '', amount: '', month: new Date().getMonth() + 1, year: new Date().getFullYear(), alertThreshold: 80 });
      fetchBudgets();
      onUpdate();
    } catch (error) {
      console.error('Error saving budget:', error);
    }
  };

  const handleEdit = (budget) => {
    setEditing(budget);
    setFormData({
      category: budget.category,
      amount: budget.amount,
      month: budget.month,
      year: budget.year,
      alertThreshold: budget.alertThreshold
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this budget?')) {
      try {
        await deleteBudget(id);
        fetchBudgets();
        onUpdate();
      } catch (error) {
        console.error('Error deleting budget:', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Budget Management</h2>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Add Budget
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {budgets.map((budget) => (
          <div key={budget._id} className="card">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg">{budget.category}</h3>
                <p className="text-sm text-gray-500">
                  {new Date(budget.year, budget.month - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleEdit(budget)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => handleDelete(budget._id)} className="p-1 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 rounded">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Spent</span>
                <span className="font-medium">{formatCurrency(budget.spent)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Budget</span>
                <span className="font-medium">{formatCurrency(budget.amount)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold">
                <span>Remaining</span>
                <span className={budget.remaining < 0 ? 'text-red-600' : 'text-green-600'}>
                  {formatCurrency(budget.remaining)}
                </span>
              </div>

              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span>{budget.percentage.toFixed(0)}% used</span>
                  {budget.percentage >= budget.alertThreshold && (
                    <span className="text-orange-600 flex items-center gap-1">
                      <AlertTriangle size={12} />
                      Alert
                    </span>
                  )}
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      budget.percentage >= 100 ? 'bg-red-600' :
                      budget.percentage >= budget.alertThreshold ? 'bg-orange-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">{editing ? 'Edit' : 'Add'} Budget</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Select category</option>
                  {categories.expense.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Budget Amount</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="input-field"
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Month</label>
                  <select
                    value={formData.month}
                    onChange={(e) => setFormData({ ...formData, month: parseInt(e.target.value) })}
                    className="input-field"
                    required
                  >
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {new Date(2000, i).toLocaleDateString('en-US', { month: 'long' })}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Year</label>
                  <input
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Alert Threshold (%)</label>
                <input
                  type="number"
                  value={formData.alertThreshold}
                  onChange={(e) => setFormData({ ...formData, alertThreshold: parseInt(e.target.value) })}
                  className="input-field"
                  min="0"
                  max="100"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex-1">
                  {editing ? 'Update' : 'Create'} Budget
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditing(null);
                    setFormData({ category: '', amount: '', month: new Date().getMonth() + 1, year: new Date().getFullYear(), alertThreshold: 80 });
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetManager;
