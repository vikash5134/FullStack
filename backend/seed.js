require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Transaction = require('./models/Transaction');
const Budget = require('./models/Budget');
const RecurringTransaction = require('./models/RecurringTransaction');
const Goal = require('./models/Goal');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Transaction.deleteMany({});
    await Budget.deleteMany({});
    await RecurringTransaction.deleteMany({});
    await Goal.deleteMany({});

    // Create demo user
    console.log('Creating demo user...');
    const hashedPassword = await bcrypt.hash('demo123', 10);
    const user = await User.create({
      name: 'Demo User',
      email: 'demo@financeflow.com',
      password: hashedPassword,
      currency: 'USD',
      monthlyBudget: 5000,
      notifications: {
        budgetAlerts: true,
        weeklyReport: true
      }
    });

    console.log('Demo User Created:');
    console.log('Email: demo@financeflow.com');
    console.log('Password: demo123');

    // Sample transactions for the last 6 months
    console.log('Creating sample transactions...');
    const transactions = [];
    const now = new Date();
    
    // Income transactions
    for (let i = 0; i < 6; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      
      // Monthly salary
      transactions.push({
        userId: user._id,
        type: 'income',
        amount: 5000 + Math.random() * 500,
        category: 'Salary',
        description: 'Monthly salary payment',
        date: new Date(date.getFullYear(), date.getMonth(), 1),
        paymentMethod: 'Bank Transfer',
        tags: ['salary', 'monthly']
      });

      // Freelance income
      if (Math.random() > 0.5) {
        transactions.push({
          userId: user._id,
          type: 'income',
          amount: 500 + Math.random() * 1000,
          category: 'Freelance',
          description: 'Freelance project payment',
          date: new Date(date.getFullYear(), date.getMonth(), 15),
          paymentMethod: 'Digital Wallet',
          tags: ['freelance', 'side-income']
        });
      }
    }

    // Expense transactions
    const expenseCategories = [
      { category: 'Food', descriptions: ['Grocery shopping', 'Restaurant dinner', 'Coffee shop', 'Fast food'], avgAmount: 50, frequency: 15 },
      { category: 'Transport', descriptions: ['Gas station', 'Uber ride', 'Public transport', 'Car maintenance'], avgAmount: 40, frequency: 10 },
      { category: 'Rent', descriptions: ['Monthly rent payment'], avgAmount: 1200, frequency: 1 },
      { category: 'Entertainment', descriptions: ['Movie tickets', 'Concert', 'Streaming service', 'Gaming'], avgAmount: 60, frequency: 8 },
      { category: 'Healthcare', descriptions: ['Pharmacy', 'Doctor visit', 'Gym membership', 'Vitamins'], avgAmount: 80, frequency: 5 },
      { category: 'Shopping', descriptions: ['Clothing', 'Electronics', 'Home decor', 'Books'], avgAmount: 100, frequency: 6 },
      { category: 'Bills', descriptions: ['Electricity bill', 'Internet bill', 'Phone bill', 'Water bill'], avgAmount: 70, frequency: 4 },
      { category: 'Education', descriptions: ['Online course', 'Books', 'Workshop', 'Certification'], avgAmount: 150, frequency: 2 }
    ];

    for (let i = 0; i < 6; i++) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      
      expenseCategories.forEach(cat => {
        for (let j = 0; j < cat.frequency; j++) {
          const day = Math.floor(Math.random() * 28) + 1;
          const amount = cat.avgAmount * (0.7 + Math.random() * 0.6);
          const description = cat.descriptions[Math.floor(Math.random() * cat.descriptions.length)];
          
          transactions.push({
            userId: user._id,
            type: 'expense',
            amount: Math.round(amount * 100) / 100,
            category: cat.category,
            description: description,
            date: new Date(monthDate.getFullYear(), monthDate.getMonth(), day),
            paymentMethod: ['Cash', 'Credit Card', 'Debit Card', 'Digital Wallet'][Math.floor(Math.random() * 4)],
            tags: [cat.category.toLowerCase()],
            notes: Math.random() > 0.7 ? 'Important expense' : ''
          });
        }
      });
    }

    await Transaction.insertMany(transactions);
    console.log(`Created ${transactions.length} sample transactions`);

    // Create budgets for current month
    console.log('Creating sample budgets...');
    const budgets = [
      { category: 'Food', amount: 600, alertThreshold: 80 },
      { category: 'Transport', amount: 400, alertThreshold: 85 },
      { category: 'Entertainment', amount: 300, alertThreshold: 75 },
      { category: 'Shopping', amount: 500, alertThreshold: 80 },
      { category: 'Bills', amount: 350, alertThreshold: 90 }
    ];

    const budgetDocs = budgets.map(b => ({
      userId: user._id,
      category: b.category,
      amount: b.amount,
      month: now.getMonth() + 1,
      year: now.getFullYear(),
      alertThreshold: b.alertThreshold
    }));

    await Budget.insertMany(budgetDocs);
    console.log(`Created ${budgets.length} sample budgets`);

    // Create recurring transactions
    console.log('Creating recurring transactions...');
    const recurring = [
      {
        userId: user._id,
        type: 'expense',
        amount: 1200,
        category: 'Rent',
        description: 'Monthly rent payment',
        frequency: 'monthly',
        startDate: new Date(now.getFullYear(), now.getMonth(), 1),
        isActive: true
      },
      {
        userId: user._id,
        type: 'expense',
        amount: 15.99,
        category: 'Entertainment',
        description: 'Netflix subscription',
        frequency: 'monthly',
        startDate: new Date(now.getFullYear(), now.getMonth(), 5),
        isActive: true
      },
      {
        userId: user._id,
        type: 'expense',
        amount: 50,
        category: 'Bills',
        description: 'Internet bill',
        frequency: 'monthly',
        startDate: new Date(now.getFullYear(), now.getMonth(), 10),
        isActive: true
      },
      {
        userId: user._id,
        type: 'expense',
        amount: 30,
        category: 'Healthcare',
        description: 'Gym membership',
        frequency: 'monthly',
        startDate: new Date(now.getFullYear(), now.getMonth(), 1),
        isActive: true
      },
      {
        userId: user._id,
        type: 'income',
        amount: 5000,
        category: 'Salary',
        description: 'Monthly salary',
        frequency: 'monthly',
        startDate: new Date(now.getFullYear(), now.getMonth(), 1),
        isActive: true
      }
    ];

    await RecurringTransaction.insertMany(recurring);
    console.log(`Created ${recurring.length} recurring transactions`);

    // Create financial goals
    console.log('Creating financial goals...');
    const goals = [
      {
        userId: user._id,
        title: 'Emergency Fund',
        targetAmount: 10000,
        currentAmount: 3500,
        deadline: new Date(now.getFullYear() + 1, 11, 31),
        category: 'Emergency',
        priority: 'high',
        description: 'Build an emergency fund covering 6 months of expenses',
        status: 'active'
      },
      {
        userId: user._id,
        title: 'Vacation to Europe',
        targetAmount: 5000,
        currentAmount: 1200,
        deadline: new Date(now.getFullYear(), 8, 1),
        category: 'Purchase',
        priority: 'medium',
        description: 'Save for a 2-week vacation to Europe',
        status: 'active'
      },
      {
        userId: user._id,
        title: 'New Laptop',
        targetAmount: 2000,
        currentAmount: 800,
        deadline: new Date(now.getFullYear(), 6, 1),
        category: 'Purchase',
        priority: 'medium',
        description: 'Save for a new MacBook Pro',
        status: 'active'
      },
      {
        userId: user._id,
        title: 'Investment Portfolio',
        targetAmount: 15000,
        currentAmount: 5000,
        deadline: new Date(now.getFullYear() + 2, 11, 31),
        category: 'Investment',
        priority: 'high',
        description: 'Build a diversified investment portfolio',
        status: 'active'
      },
      {
        userId: user._id,
        title: 'Pay Off Credit Card',
        targetAmount: 3000,
        currentAmount: 2100,
        deadline: new Date(now.getFullYear(), 5, 30),
        category: 'Debt',
        priority: 'high',
        description: 'Clear credit card debt',
        status: 'active'
      }
    ];

    await Goal.insertMany(goals);
    console.log(`Created ${goals.length} financial goals`);

    console.log('\n✅ Sample data seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`- User: demo@financeflow.com (Password: demo123)`);
    console.log(`- Transactions: ${transactions.length}`);
    console.log(`- Budgets: ${budgets.length}`);
    console.log(`- Recurring: ${recurring.length}`);
    console.log(`- Goals: ${goals.length}`);
    console.log('\n🚀 You can now login and explore the application!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
