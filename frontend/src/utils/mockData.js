// Mock data for instant dashboard preview (no database required)

export const mockUser = {
  id: '1',
  name: 'Demo User',
  email: 'demo@financeflow.com'
};

export const mockDashboardData = {
  balance: 12450.75,
  totalIncome: 32500.00,
  totalExpense: 20049.25,
  recentTransactions: [
    {
      _id: '1',
      type: 'expense',
      amount: 85.50,
      category: 'Food',
      description: 'Grocery shopping at Whole Foods',
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      paymentMethod: 'Credit Card'
    },
    {
      _id: '2',
      type: 'income',
      amount: 5000.00,
      category: 'Salary',
      description: 'Monthly salary payment',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      paymentMethod: 'Bank Transfer'
    },
    {
      _id: '3',
      type: 'expense',
      amount: 45.00,
      category: 'Transport',
      description: 'Gas station fill-up',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      paymentMethod: 'Debit Card'
    },
    {
      _id: '4',
      type: 'expense',
      amount: 1200.00,
      category: 'Rent',
      description: 'Monthly rent payment',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      paymentMethod: 'Bank Transfer'
    },
    {
      _id: '5',
      type: 'expense',
      amount: 65.99,
      category: 'Entertainment',
      description: 'Movie tickets and dinner',
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      paymentMethod: 'Credit Card'
    }
  ]
};

export const mockTransactions = [
  ...mockDashboardData.recentTransactions,
  {
    _id: '6',
    type: 'expense',
    amount: 120.00,
    category: 'Shopping',
    description: 'New running shoes',
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    paymentMethod: 'Credit Card'
  },
  {
    _id: '7',
    type: 'expense',
    amount: 55.00,
    category: 'Bills',
    description: 'Internet bill',
    date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    paymentMethod: 'Bank Transfer'
  },
  {
    _id: '8',
    type: 'income',
    amount: 850.00,
    category: 'Freelance',
    description: 'Web design project',
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    paymentMethod: 'Digital Wallet'
  }
];

export const mockAnalytics = {
  categoryData: [
    { _id: 'Food', total: 1250.50 },
    { _id: 'Rent', total: 1200.00 },
    { _id: 'Transport', total: 450.00 },
    { _id: 'Entertainment', total: 380.99 },
    { _id: 'Shopping', total: 620.00 },
    { _id: 'Bills', total: 285.00 },
    { _id: 'Healthcare', total: 180.00 }
  ],
  monthlyData: [
    { _id: { month: 1, type: 'income' }, total: 5500 },
    { _id: { month: 1, type: 'expense' }, total: 3200 },
    { _id: { month: 2, type: 'income' }, total: 5200 },
    { _id: { month: 2, type: 'expense' }, total: 3800 },
    { _id: { month: 3, type: 'income' }, total: 6000 },
    { _id: { month: 3, type: 'expense' }, total: 3500 },
    { _id: { month: 4, type: 'income' }, total: 5800 },
    { _id: { month: 4, type: 'expense' }, total: 4100 },
    { _id: { month: 5, type: 'income' }, total: 5500 },
    { _id: { month: 5, type: 'expense' }, total: 3400 },
    { _id: { month: 6, type: 'income' }, total: 5000 },
    { _id: { month: 6, type: 'expense' }, total: 2049.25 }
  ],
  trends: [
    { _id: { year: 2024, month: 1, type: 'income' }, total: 5500, count: 2 },
    { _id: { year: 2024, month: 1, type: 'expense' }, total: 3200, count: 45 },
    { _id: { year: 2024, month: 2, type: 'income' }, total: 5200, count: 2 },
    { _id: { year: 2024, month: 2, type: 'expense' }, total: 3800, count: 52 },
    { _id: { year: 2024, month: 3, type: 'income' }, total: 6000, count: 3 },
    { _id: { year: 2024, month: 3, type: 'expense' }, total: 3500, count: 48 },
    { _id: { year: 2024, month: 4, type: 'income' }, total: 5800, count: 2 },
    { _id: { year: 2024, month: 4, type: 'expense' }, total: 4100, count: 55 },
    { _id: { year: 2024, month: 5, type: 'income' }, total: 5500, count: 2 },
    { _id: { year: 2024, month: 5, type: 'expense' }, total: 3400, count: 47 },
    { _id: { year: 2024, month: 6, type: 'income' }, total: 5000, count: 1 },
    { _id: { year: 2024, month: 6, type: 'expense' }, total: 2049.25, count: 28 }
  ],
  topCategories: [
    { _id: 'Food', total: 1250.50, count: 15, avgAmount: 83.37 },
    { _id: 'Rent', total: 1200.00, count: 1, avgAmount: 1200.00 },
    { _id: 'Shopping', total: 620.00, count: 6, avgAmount: 103.33 },
    { _id: 'Transport', total: 450.00, count: 10, avgAmount: 45.00 },
    { _id: 'Entertainment', total: 380.99, count: 8, avgAmount: 47.62 }
  ]
};

export const mockBudgets = [
  {
    _id: '1',
    category: 'Food',
    amount: 600,
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    alertThreshold: 80,
    spent: 485.50,
    remaining: 114.50,
    percentage: 80.92
  },
  {
    _id: '2',
    category: 'Transport',
    amount: 400,
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    alertThreshold: 85,
    spent: 280.00,
    remaining: 120.00,
    percentage: 70.00
  },
  {
    _id: '3',
    category: 'Entertainment',
    amount: 300,
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    alertThreshold: 75,
    spent: 245.99,
    remaining: 54.01,
    percentage: 81.99
  },
  {
    _id: '4',
    category: 'Shopping',
    amount: 500,
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    alertThreshold: 80,
    spent: 320.00,
    remaining: 180.00,
    percentage: 64.00
  },
  {
    _id: '5',
    category: 'Bills',
    amount: 350,
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    alertThreshold: 90,
    spent: 285.00,
    remaining: 65.00,
    percentage: 81.43
  }
];

export const mockGoals = [
  {
    _id: '1',
    title: 'Emergency Fund',
    targetAmount: 10000,
    currentAmount: 3500,
    deadline: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    category: 'Emergency',
    priority: 'high',
    description: 'Build an emergency fund covering 6 months of expenses',
    status: 'active',
    progress: 35,
    remaining: 6500,
    daysLeft: 365
  },
  {
    _id: '2',
    title: 'Vacation to Europe',
    targetAmount: 5000,
    currentAmount: 1200,
    deadline: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
    category: 'Purchase',
    priority: 'medium',
    description: 'Save for a 2-week vacation to Europe',
    status: 'active',
    progress: 24,
    remaining: 3800,
    daysLeft: 180
  },
  {
    _id: '3',
    title: 'New Laptop',
    targetAmount: 2000,
    currentAmount: 800,
    deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    category: 'Purchase',
    priority: 'medium',
    description: 'Save for a new MacBook Pro',
    status: 'active',
    progress: 40,
    remaining: 1200,
    daysLeft: 90
  },
  {
    _id: '4',
    title: 'Investment Portfolio',
    targetAmount: 15000,
    currentAmount: 5000,
    deadline: new Date(Date.now() + 730 * 24 * 60 * 60 * 1000),
    category: 'Investment',
    priority: 'high',
    description: 'Build a diversified investment portfolio',
    status: 'active',
    progress: 33.33,
    remaining: 10000,
    daysLeft: 730
  },
  {
    _id: '5',
    title: 'Pay Off Credit Card',
    targetAmount: 3000,
    currentAmount: 2100,
    deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    category: 'Debt',
    priority: 'high',
    description: 'Clear credit card debt',
    status: 'active',
    progress: 70,
    remaining: 900,
    daysLeft: 60
  }
];

export const mockRecurring = [
  {
    _id: '1',
    type: 'expense',
    amount: 1200,
    category: 'Rent',
    description: 'Monthly rent payment',
    frequency: 'monthly',
    startDate: new Date(2024, 0, 1),
    isActive: true
  },
  {
    _id: '2',
    type: 'expense',
    amount: 15.99,
    category: 'Entertainment',
    description: 'Netflix subscription',
    frequency: 'monthly',
    startDate: new Date(2024, 0, 5),
    isActive: true
  },
  {
    _id: '3',
    type: 'expense',
    amount: 50,
    category: 'Bills',
    description: 'Internet bill',
    frequency: 'monthly',
    startDate: new Date(2024, 0, 10),
    isActive: true
  },
  {
    _id: '4',
    type: 'expense',
    amount: 30,
    category: 'Healthcare',
    description: 'Gym membership',
    frequency: 'monthly',
    startDate: new Date(2024, 0, 1),
    isActive: true
  },
  {
    _id: '5',
    type: 'income',
    amount: 5000,
    category: 'Salary',
    description: 'Monthly salary',
    frequency: 'monthly',
    startDate: new Date(2024, 0, 1),
    isActive: true
  }
];

export const useMockData = () => {
  return {
    mockUser,
    mockDashboardData,
    mockTransactions,
    mockAnalytics,
    mockBudgets,
    mockGoals,
    mockRecurring
  };
};
