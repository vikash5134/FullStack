import { useState } from 'react';
import { Plus, Download, TrendingUp, DollarSign, Target, Repeat, BarChart3, Sparkles } from 'lucide-react';
import NavbarPro from '../components/NavbarPro';
import DashboardStatsPro from '../components/DashboardStatsPro';
import Charts from '../components/Charts';
import { 
  mockDashboardData, 
  mockTransactions, 
  mockAnalytics, 
  mockBudgets, 
  mockGoals, 
  mockRecurring 
} from '../utils/mockData';
import { formatCurrency, formatDate } from '../utils/helpers';

const DemoPreview = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    { id: 'transactions', label: 'Transactions', icon: DollarSign },
    { id: 'budgets', label: 'Budgets', icon: Target },
    { id: 'goals', label: 'Goals', icon: TrendingUp },
    { id: 'recurring', label: 'Recurring', icon: Repeat },
    { id: 'insights', label: 'Analytics', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen">
      <NavbarPro />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Demo Banner */}
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold mb-1">📊 Demo Mode - Sample Data Preview</h2>
              <p className="text-sm opacity-90">This is sample data. Connect to database to use real data.</p>
            </div>
            <button className="px-4 py-2 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-all">
              Setup Database
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Financial Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your finances with intelligence and ease</p>
          </div>
          
          <div className="flex gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Download size={18} />
              Export
            </button>
            <button className="btn-primary flex items-center gap-2 shadow-glow">
              <Plus size={20} />
              Add Transaction
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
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
                balance={mockDashboardData.balance}
                totalIncome={mockDashboardData.totalIncome}
                totalExpense={mockDashboardData.totalExpense}
              />
              
              <Charts
                categoryData={mockAnalytics.categoryData}
                monthlyData={mockAnalytics.monthlyData}
              />
              
              <div className="card-glass">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Recent Activity</h2>
                  <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-semibold">
                    View All →
                  </button>
                </div>
                <div className="space-y-3">
                  {mockDashboardData.recentTransactions.map((transaction, index) => (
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
                          <TrendingUp size={20} className={`text-white ${transaction.type === 'expense' ? 'rotate-180' : ''}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-lg">{transaction.category}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.description}</p>
                          <p className="text-xs text-gray-400">{formatDate(transaction.date)}</p>
                        </div>
                      </div>
                      <span className={`font-bold text-xl ${
                        transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="card-glass">
              <h2 className="text-2xl font-bold mb-6">All Transactions</h2>
              <div className="space-y-2">
                {mockTransactions.map((transaction) => (
                  <div key={transaction._id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className={`badge ${transaction.type === 'income' ? 'badge-success' : 'badge-danger'}`}>
                        {transaction.type}
                      </span>
                      <div>
                        <p className="font-semibold">{transaction.category}</p>
                        <p className="text-sm text-gray-500">{transaction.description}</p>
                        <p className="text-xs text-gray-400">{formatDate(transaction.date)}</p>
                      </div>
                    </div>
                    <span className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'budgets' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text">Budget Management</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockBudgets.map((budget, index) => (
                  <div key={budget._id} className="card-glass animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <h3 className="font-bold text-lg mb-3">{budget.category}</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Spent</span>
                        <span className="font-medium">{formatCurrency(budget.spent)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Budget</span>
                        <span className="font-medium">{formatCurrency(budget.amount)}</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className={`progress-bar ${
                            budget.percentage >= 100 ? 'bg-gradient-to-r from-red-500 to-pink-500' :
                            budget.percentage >= budget.alertThreshold ? 'bg-gradient-to-r from-orange-500 to-yellow-500' :
                            'bg-gradient-to-r from-green-500 to-emerald-500'
                          }`}
                          style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                        />
                      </div>
                      <p className="text-xs text-center text-gray-500">{budget.percentage.toFixed(1)}% used</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text">Financial Goals</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockGoals.map((goal, index) => (
                  <div key={goal._id} className="card-glass animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="text-blue-600" size={20} />
                      <span className={`badge ${
                        goal.priority === 'high' ? 'badge-danger' :
                        goal.priority === 'medium' ? 'badge-warning' : 'badge-success'
                      }`}>
                        {goal.priority}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">{goal.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{goal.description}</p>
                    <div className="space-y-3">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className="progress-bar bg-gradient-to-r from-blue-500 to-purple-600"
                          style={{ width: `${goal.progress}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                          <p className="text-xs text-gray-600 dark:text-gray-400">Current</p>
                          <p className="font-bold text-sm">{formatCurrency(goal.currentAmount)}</p>
                        </div>
                        <div className="text-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                          <p className="text-xs text-gray-600 dark:text-gray-400">Target</p>
                          <p className="font-bold text-sm">{formatCurrency(goal.targetAmount)}</p>
                        </div>
                      </div>
                      <p className="text-xs text-center text-gray-500">{goal.daysLeft} days remaining</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'recurring' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text">Recurring Transactions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockRecurring.map((rec, index) => (
                  <div key={rec._id} className="card-glass animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex justify-between items-start mb-3">
                      <span className={`badge ${rec.type === 'income' ? 'badge-success' : 'badge-danger'}`}>
                        {rec.type}
                      </span>
                      <span className="badge badge-info">{rec.frequency}</span>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{rec.category}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{rec.description}</p>
                    <p className="text-2xl font-bold">{formatCurrency(rec.amount)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text">Analytics & Insights</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card-glass">
                  <h3 className="font-semibold mb-2">Avg Monthly Income</h3>
                  <p className="text-3xl font-bold text-green-600">{formatCurrency(5500)}</p>
                </div>
                <div className="card-glass">
                  <h3 className="font-semibold mb-2">Avg Monthly Expense</h3>
                  <p className="text-3xl font-bold text-red-600">{formatCurrency(3500)}</p>
                </div>
                <div className="card-glass">
                  <h3 className="font-semibold mb-2">Savings Rate</h3>
                  <p className="text-3xl font-bold text-blue-600">36.4%</p>
                </div>
              </div>
              
              <div className="card-glass">
                <h3 className="text-lg font-bold mb-4">Top Spending Categories</h3>
                <div className="space-y-3">
                  {mockAnalytics.topCategories.map((cat, index) => (
                    <div key={cat._id} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 font-bold flex items-center justify-center">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="font-medium">{cat._id}</span>
                          <span className="font-bold">{formatCurrency(cat.total)}</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(cat.total / mockAnalytics.topCategories[0].total) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DemoPreview;
