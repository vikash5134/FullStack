import { useState, useEffect } from 'react';
import { Plus, Download, TrendingUp, TrendingDown, AlertCircle, Calendar, DollarSign, Target, Repeat } from 'lucide-react';
import Navbar from '../components/Navbar';
import DashboardStats from '../components/DashboardStats';
import Charts from '../components/Charts';
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';
import BudgetManager from '../components/BudgetManager';
import RecurringTransactions from '../components/RecurringTransactions';
import SpendingInsights from '../components/SpendingInsights';
import QuickActions from '../components/QuickActions';
import {
  getDashboard,
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getAnalytics,
  exportTransactions
} from '../services/api';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    balance: 0,
    totalIncome: 0,
    totalExpense: 0,
    recentTransactions: []
  });
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState({ categoryData: [], monthlyData: [], trends: [], topCategories: [] });
  const [showForm, setShowForm] = useState(false);
  const [showBudgets, setShowBudgets] = useState(false);
  const [showRecurring, setShowRecurring] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({ type: '', category: '', month: '' });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [filters]);

  const fetchData = async () => {
    try {
      const [dashRes, analyticsRes] = await Promise.all([
        getDashboard(),
        getAnalytics({ year: new Date().getFullYear() })
      ]);
      setDashboardData(dashRes.data);
      setAnalytics(analyticsRes.data);
      await fetchTransactions();
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async () => {
    try {
      const params = {};
      if (filters.type) params.type = filters.type;
      if (filters.category) params.category = filters.category;
      if (filters.month) {
        const [year, month] = filters.month.split('-');
        params.startDate = new Date(year, month - 1, 1).toISOString();
        params.endDate = new Date(year, month, 0).toISOString();
      }
      const { data } = await getTransactions(params);
      setTransactions(data.transactions);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const handleAddTransaction = async (formData) => {
    try {
      await createTransaction(formData);
      setShowForm(false);
      fetchData();
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  };

  const handleUpdateTransaction = async (formData) => {
    try {
      await updateTransaction(editingTransaction._id, formData);
      setShowForm(false);
      setEditingTransaction(null);
      fetchData();
    } catch (error) {
      console.error('Error updating transaction:', error);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await deleteTransaction(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting transaction:', error);
      }
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTransaction(null);
  };

  const handleExport = async () => {
    try {
      const response = await exportTransactions(filters);
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transactions-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
    } catch (error) {
      console.error('Error exporting:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Financial Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Track, analyze, and manage your finances</p>
          </div>
          
          <div className="flex gap-2">
            <button onClick={handleExport} className="btn-secondary flex items-center gap-2">
              <Download size={18} />
              Export
            </button>
            <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
              <Plus size={20} />
              Add Transaction
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'transactions', label: 'Transactions', icon: DollarSign },
            { id: 'budgets', label: 'Budgets', icon: Target },
            { id: 'recurring', label: 'Recurring', icon: Repeat },
            { id: 'insights', label: 'Insights', icon: AlertCircle }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <>
            <DashboardStats
              balance={dashboardData.balance}
              totalIncome={dashboardData.totalIncome}
              totalExpense={dashboardData.totalExpense}
            />
            
            <QuickActions onAddTransaction={() => setShowForm(true)} />
            
            <Charts
              categoryData={analytics.categoryData}
              monthlyData={analytics.monthlyData}
            />
            
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
              <div className="space-y-2">
                {dashboardData.recentTransactions.slice(0, 5).map((transaction) => (
                  <div
                    key={transaction._id}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${
                        transaction.type === 'income' 
                          ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400' 
                          : 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                      }`}>
                        {transaction.type === 'income' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.category}</p>
                        <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`font-bold ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'transactions' && (
          <TransactionList
            transactions={transactions}
            onEdit={handleEdit}
            onDelete={handleDeleteTransaction}
            filters={filters}
            onFilterChange={setFilters}
          />
        )}

        {activeTab === 'budgets' && (
          <BudgetManager onUpdate={fetchData} />
        )}

        {activeTab === 'recurring' && (
          <RecurringTransactions onUpdate={fetchData} />
        )}

        {activeTab === 'insights' && (
          <SpendingInsights analytics={analytics} />
        )}

        {/* Modals */}
        {showForm && (
          <TransactionForm
            transaction={editingTransaction}
            onSubmit={editingTransaction ? handleUpdateTransaction : handleAddTransaction}
            onClose={handleCloseForm}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
