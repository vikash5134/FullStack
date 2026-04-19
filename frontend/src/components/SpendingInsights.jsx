import { TrendingUp, TrendingDown, AlertCircle, Award } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { formatCurrency } from '../utils/helpers';

const SpendingInsights = ({ analytics }) => {
  const { trends = [], topCategories = [] } = analytics;

  // Transform trends data
  const trendData = trends.reduce((acc, item) => {
    const key = `${item._id.year}-${String(item._id.month).padStart(2, '0')}`;
    const existing = acc.find(d => d.month === key);
    
    if (existing) {
      existing[item._id.type] = item.total;
    } else {
      acc.push({
        month: key,
        [item._id.type]: item.total
      });
    }
    return acc;
  }, []);

  // Calculate insights
  const avgMonthlyExpense = trends
    .filter(t => t._id.type === 'expense')
    .reduce((sum, t) => sum + t.total, 0) / (trends.filter(t => t._id.type === 'expense').length || 1);

  const avgMonthlyIncome = trends
    .filter(t => t._id.type === 'income')
    .reduce((sum, t) => sum + t.total, 0) / (trends.filter(t => t._id.type === 'income').length || 1);

  const savingsRate = avgMonthlyIncome > 0 ? ((avgMonthlyIncome - avgMonthlyExpense) / avgMonthlyIncome * 100) : 0;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Spending Insights & Analytics</h2>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
              <TrendingUp className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400">Avg Monthly Income</h3>
          </div>
          <p className="text-2xl font-bold">{formatCurrency(avgMonthlyIncome)}</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-full">
              <TrendingDown className="text-red-600 dark:text-red-400" size={20} />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400">Avg Monthly Expense</h3>
          </div>
          <p className="text-2xl font-bold">{formatCurrency(avgMonthlyExpense)}</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-full ${
              savingsRate > 20 ? 'bg-green-100 dark:bg-green-900' : 'bg-orange-100 dark:bg-orange-900'
            }`}>
              <Award className={savingsRate > 20 ? 'text-green-600' : 'text-orange-600'} size={20} />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400">Savings Rate</h3>
          </div>
          <p className="text-2xl font-bold">{savingsRate.toFixed(1)}%</p>
        </div>
      </div>

      {/* Trend Chart */}
      <div className="card">
        <h3 className="text-lg font-bold mb-4">6-Month Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="income" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} name="Income" />
            <Area type="monotone" dataKey="expense" stackId="2" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} name="Expense" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Top Spending Categories */}
      <div className="card">
        <h3 className="text-lg font-bold mb-4">Top Spending Categories</h3>
        <div className="space-y-3">
          {topCategories.map((cat, index) => (
            <div key={cat._id} className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 font-bold text-sm">
                {index + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-medium">{cat._id}</span>
                  <span className="font-bold">{formatCurrency(cat.total)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>{cat.count} transactions</span>
                  <span>Avg: {formatCurrency(cat.avgAmount)}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(cat.total / topCategories[0].total) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="card bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-3">
          <AlertCircle className="text-blue-600 dark:text-blue-400 mt-1" size={24} />
          <div>
            <h3 className="font-bold text-lg mb-2">Smart Recommendations</h3>
            <ul className="space-y-2 text-sm">
              {savingsRate < 10 && (
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400">•</span>
                  <span>Your savings rate is low. Try to reduce expenses in your top spending categories.</span>
                </li>
              )}
              {savingsRate >= 20 && (
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>Great job! You're saving {savingsRate.toFixed(0)}% of your income.</span>
                </li>
              )}
              {topCategories.length > 0 && (
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400">•</span>
                  <span>Your highest spending is on {topCategories[0]._id}. Consider setting a budget for this category.</span>
                </li>
              )}
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400">•</span>
                <span>Set up recurring transactions for regular expenses to automate your tracking.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpendingInsights;
