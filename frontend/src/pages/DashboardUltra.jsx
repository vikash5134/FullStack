import { useState, useEffect } from 'react';
import { Plus, Download, TrendingUp, DollarSign, Target, Repeat, BarChart3, Sparkles, Filter } from 'lucide-react';
import NavbarPro from '../components/NavbarPro';
import DashboardStatsPro from '../components/DashboardStatsPro';
import Charts from '../components/Charts';
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';
import BudgetManager from '../components/BudgetManager';
import RecurringTransactions from '../components/RecurringTransactions';
import SpendingInsights from '../components/SpendingInsights';
import Goals from '../components/Goals';
import {
  getDashboard,
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getAnalytics,
  exportTransactions
} from '../services/api';

const DashboardUltra = () => {
  const [dashboardData, setDashboardData] = useState({
    balance: 0,
    totalIncome: 0,
    totalExpense: 0,
    recentTransactions: []
  });
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState({ categoryData: [], monthlyData: [], trends: [], topCategories: [] });
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({ type: '', category: '', month: '' });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (activeTab === 'transactions') {
      fetchTransactions();
    }
  }, [filters, activeTab]);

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

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    { id: 'transactions', label: 'Transactions', icon: DollarSign },
    { id: 'budgets', label: 'Budgets', icon: Target },
    { id: 'goals', label: 'Goals', icon: TrendingUp },
    { id: 'recurring', label: 'Recurring', icon: Repeat },
    { id: 'insights', label: 'Analytics', icon: BarChart3 }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl font-semibold">Loading your financial data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <NavbarPro />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Financial Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your finances with intelligence and ease</p>
          </div>
          
          <div className="flex gap-3">
            <button onClick={handleExport} className="btn-secondary flex items-center gap-2">
              <Download size={18} />
              Export
            </button>
            <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2 shadow-glow">
              <Plus size={20} />
              Add Transaction
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-button ${
                activeTab === tab.id ? 'tab-button-active' : 'tab-button-inactive'
              } animate-slide-in`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <tab.icon size={18} className="inline mr-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <DashboardStatsPro
                balance={dashboardData.balance}
                totalIncome={dashboardData.totalIncome}
                totalExpense={dashboardData.totalExpense}
              />
              
              <Charts
                categoryData={analytics.categoryData}
                monthlyData={analytics.monthlyData}
              />
              
              <div className="card-glass">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Recent Activity</h2>
                  <button
                    onClick={() => setActiveTab('transactions')}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                  >
                    View All →
                  </button>
                </div>
                <div className="space-y-3">
                  {dashboardData.recentTransactions.slice(0, 5).map((transaction, index) => (
                    <div
                      key={transaction._id}
                      className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-700/50 rounded-xl hover:bg-white dark:hover:bg-gray-700 transition-all animate-slide-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${
                          transaction.type === 'income' 
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                            : 'bg-gradient-to-r from-red-500 to-pink-500'
                        }`}>
                          {transaction.type === 'income' ? 
                            <TrendingUp size={20} className="text-white" /> : 
                            <TrendingUp size={20} className="text-white rotate-180" />
                          }
                        </div>
                        <div>
                          <p className="font-semibold text-lg">{transaction.category}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {new Date(transaction.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`font-bold text-xl ${
                          transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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

          {activeTab === 'goals' && (
            <Goals onUpdate={fetchData} />
          )}

          {activeTab === 'recurring' && (
            <RecurringTransactions onUpdate={fetchData} />
          )}

          {activeTab === 'insights' && (
            <SpendingInsights analytics={analytics} />
          )}
        </div>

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

export default DashboardUltra;
