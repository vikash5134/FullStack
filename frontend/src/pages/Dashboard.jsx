import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import Navbar from '../components/Navbar';
import DashboardStats from '../components/DashboardStats';
import Charts from '../components/Charts';
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';
import {
  getDashboard,
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getAnalytics
} from '../services/api';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    balance: 0,
    totalIncome: 0,
    totalExpense: 0,
    recentTransactions: []
  });
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState({ categoryData: [], monthlyData: [] });
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({ type: '', category: '', month: '' });
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Transaction Button */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            Add Transaction
          </button>
        </div>

        {/* Stats */}
        <DashboardStats
          balance={dashboardData.balance}
          totalIncome={dashboardData.totalIncome}
          totalExpense={dashboardData.totalExpense}
        />

        {/* Charts */}
        <Charts
          categoryData={analytics.categoryData}
          monthlyData={analytics.monthlyData}
        />

        {/* Transactions */}
        <TransactionList
          transactions={transactions}
          onEdit={handleEdit}
          onDelete={handleDeleteTransaction}
          filters={filters}
          onFilterChange={setFilters}
        />

        {/* Transaction Form Modal */}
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
