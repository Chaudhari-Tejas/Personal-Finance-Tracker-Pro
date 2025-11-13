import React from 'react';

const StatsCard = ({ title, value, icon: Icon, valueColor = 'text-gray-800', iconColor = 'text-indigo-500', trend }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{title}</p>
          <p className={`text-3xl lg:text-4xl font-bold ${valueColor}`}>
            ₹{value.toFixed(2)}
          </p>
          {trend && (
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{trend}</p>
          )}
        </div>
        <div className={`p-4 rounded-full ${iconColor.replace('text', 'bg').replace('600', '100').replace('500', '100')} dark:bg-opacity-20`}>
          <Icon className={iconColor} size={32} />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;

