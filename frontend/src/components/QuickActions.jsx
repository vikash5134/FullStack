import { Plus, TrendingUp, TrendingDown, Target, Repeat, Download } from 'lucide-react';

const QuickActions = ({ onAddTransaction }) => {
  const actions = [
    { icon: TrendingUp, label: 'Add Income', color: 'green', action: () => onAddTransaction('income') },
    { icon: TrendingDown, label: 'Add Expense', color: 'red', action: () => onAddTransaction('expense') },
    { icon: Target, label: 'Set Budget', color: 'blue', action: () => {} },
    { icon: Repeat, label: 'Recurring', color: 'purple', action: () => {} }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={action.action}
          className={`card hover:shadow-lg transition-all p-4 flex flex-col items-center gap-2 border-2 border-transparent hover:border-${action.color}-500`}
        >
          <div className={`p-3 rounded-full bg-${action.color}-100 dark:bg-${action.color}-900`}>
            <action.icon className={`text-${action.color}-600 dark:text-${action.color}-400`} size={24} />
          </div>
          <span className="font-medium text-sm">{action.label}</span>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
