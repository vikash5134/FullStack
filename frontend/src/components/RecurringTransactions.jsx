import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Play, Pause } from 'lucide-react';
import { getRecurringTransactions, createRecurringTransaction, updateRecurringTransaction, deleteRecurringTransaction } from '../services/api';
import { formatCurrency, categories } from '../utils/helpers';

const RecurringTransactions = ({ onUpdate }) => {
  const [recurring, setRecurring] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    frequency: 'monthly',
    startDate: new Date().toISOString().split('T')[0],
    isActive: true
  });

  useEffect(() => {
    fetchRecurring();
  }, []);

  const fetchRecurring = async () => {
    try {
      const { data } = await getRecurringTransactions();
      setRecurring(data);
    } catch (error) {
      console.error('Error fetching recurring:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateRecurringTransaction(editing._id, formData);
      } else {
        await createRecurringTransaction(formData);
      }
      setShowForm(false);
      setEditing(null);
      resetForm();
      fetchRecurring();
      onUpdate();
    } catch (error) {
      console.error('Error saving recurring:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'expense',
      amount: '',
      category: '',
      description: '',
      frequency: 'monthly',
      startDate: new Date().toISOString().split('T')[0],
      isActive: true
    });
  };

  const handleEdit = (rec) => {
    setEditing(rec);
    setFormData({
      type: rec.type,
      amount: rec.amount,
      category: rec.category,
      description: rec.description,
      frequency: rec.frequency,
      startDate: new Date(rec.startDate).toISOString().split('T')[0],
      isActive: rec.isActive
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this recurring transaction?')) {
      try {
        await deleteRecurringTransaction(id);
        fetchRecurring();
        onUpdate();
      } catch (error) {
        console.error('Error deleting recurring:', error);
      }
    }
  };

  const toggleActive = async (rec) => {
    try {
      await updateRecurringTransaction(rec._id, { isActive: !rec.isActive });
      fetchRecurring();
    } catch (error) {
      console.error('Error toggling recurring:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Recurring Transactions</h2>
          <p className="text-gray-600 dark:text-gray-400">Automate your regular income and expenses</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Add Recurring
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recurring.map((rec) => (
          <div key={rec._id} className="card">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 text-xs rounded ${
                  rec.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {rec.type}
                </span>
                <span className={`px-2 py-1 text-xs rounded ${
                  rec.isActive ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {rec.isActive ? 'Active' : 'Paused'}
                </span>
              </div>
              <div className="flex gap-1">
                <button onClick={() => toggleActive(rec)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                  {rec.isActive ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button onClick={() => handleEdit(rec)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => handleDelete(rec._id)} className="p-1 hover:bg-red-100 text-red-600 rounded">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <h3 className="font-bold text-lg mb-1">{rec.category}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{rec.description}</p>
            
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold">{formatCurrency(rec.amount)}</p>
                <p className="text-xs text-gray-500 capitalize">{rec.frequency}</p>
              </div>
              <div className="text-right text-sm">
                <p className="text-gray-600 dark:text-gray-400">Starts</p>
                <p className="font-medium">{new Date(rec.startDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">{editing ? 'Edit' : 'Add'} Recurring Transaction</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Amount</label>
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

              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Select category</option>
                  {categories[formData.type].map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field"
                  placeholder="e.g., Netflix subscription"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Frequency</label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex-1">
                  {editing ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditing(null);
                    resetForm();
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

export default RecurringTransactions;
