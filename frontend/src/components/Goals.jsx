import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Target, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { getGoals, createGoal, updateGoal, deleteGoal, contributeToGoal } from '../services/api';
import { formatCurrency } from '../utils/helpers';

const Goals = ({ onUpdate }) => {
  const [goals, setGoals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showContribute, setShowContribute] = useState(null);
  const [editing, setEditing] = useState(null);
  const [contributeAmount, setContributeAmount] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    targetAmount: '',
    deadline: '',
    category: 'Savings',
    priority: 'medium',
    description: ''
  });

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const { data } = await getGoals();
      setGoals(data);
    } catch (error) {
      console.error('Error fetching goals:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateGoal(editing._id, formData);
      } else {
        await createGoal(formData);
      }
      setShowForm(false);
      setEditing(null);
      resetForm();
      fetchGoals();
      onUpdate();
    } catch (error) {
      console.error('Error saving goal:', error);
    }
  };

  const handleContribute = async (goalId) => {
    try {
      await contributeToGoal(goalId, { amount: parseFloat(contributeAmount) });
      setShowContribute(null);
      setContributeAmount('');
      fetchGoals();
      onUpdate();
    } catch (error) {
      console.error('Error contributing:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this goal?')) {
      try {
        await deleteGoal(id);
        fetchGoals();
        onUpdate();
      } catch (error) {
        console.error('Error deleting goal:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      targetAmount: '',
      deadline: '',
      category: 'Savings',
      priority: 'medium',
      description: ''
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      case 'low': return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold gradient-text">Financial Goals</h2>
          <p className="text-gray-600 dark:text-gray-400">Track and achieve your financial objectives</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal, index) => (
          <div
            key={goal._id}
            className="card-glass animate-slide-in hover:scale-105 transition-transform"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                  <Target className="text-white" size={20} />
                </div>
                <span className={`badge ${getPriorityColor(goal.priority)}`}>
                  {goal.priority}
                </span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setEditing(goal);
                    setFormData({
                      title: goal.title,
                      targetAmount: goal.targetAmount,
                      deadline: new Date(goal.deadline).toISOString().split('T')[0],
                      category: goal.category,
                      priority: goal.priority,
                      description: goal.description
                    });
                    setShowForm(true);
                  }}
                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  onClick={() => handleDelete(goal._id)}
                  className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 rounded-lg transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <h3 className="font-bold text-lg mb-2">{goal.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{goal.description}</p>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Progress</span>
                <span className="font-bold">{goal.progress.toFixed(1)}%</span>
              </div>

              <div className="relative">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`progress-bar ${
                      goal.progress >= 100 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                      goal.progress >= 75 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                      goal.progress >= 50 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                      'bg-gradient-to-r from-red-500 to-pink-500'
                    }`}
                    style={{ width: `${Math.min(goal.progress, 100)}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="text-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400">Current</p>
                  <p className="font-bold text-sm">{formatCurrency(goal.currentAmount)}</p>
                </div>
                <div className="text-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400">Target</p>
                  <p className="font-bold text-sm">{formatCurrency(goal.targetAmount)}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                  <Calendar size={12} />
                  {goal.daysLeft > 0 ? `${goal.daysLeft} days left` : 'Overdue'}
                </div>
                <button
                  onClick={() => setShowContribute(goal._id)}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  + Contribute
                </button>
              </div>
            </div>

            {goal.status === 'completed' && (
              <div className="absolute top-4 right-4">
                <span className="badge badge-success">Completed!</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Contribute Modal */}
      {showContribute && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="card-glass max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Contribute to Goal</h3>
            <div className="space-y-4">
              <input
                type="number"
                value={contributeAmount}
                onChange={(e) => setContributeAmount(e.target.value)}
                className="input-field"
                placeholder="Enter amount"
                step="0.01"
                min="0"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleContribute(showContribute)}
                  className="btn-primary flex-1"
                >
                  Contribute
                </button>
                <button
                  onClick={() => {
                    setShowContribute(null);
                    setContributeAmount('');
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Goal Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto">
          <div className="card-glass max-w-md w-full my-8">
            <h3 className="text-xl font-bold mb-4">{editing ? 'Edit' : 'Create'} Goal</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Goal Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  placeholder="e.g., Emergency Fund"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Target Amount</label>
                <input
                  type="number"
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                  className="input-field"
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input-field"
                  >
                    <option value="Savings">Savings</option>
                    <option value="Investment">Investment</option>
                    <option value="Purchase">Purchase</option>
                    <option value="Debt">Debt</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="input-field"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Deadline</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field"
                  rows="3"
                  placeholder="Optional description"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1">
                  {editing ? 'Update' : 'Create'} Goal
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

export default Goals;
