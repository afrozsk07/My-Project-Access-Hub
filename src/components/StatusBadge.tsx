interface StatusBadgeProps {
  status: 'Live' | 'In Development' | 'Beta' | 'Archived' | 'Ideation';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const statusStyles = {
    'Live': 'border border-green-500 text-green-600 dark:text-green-400',
    'In Development': 'border border-yellow-500 text-yellow-600 dark:text-yellow-400',
    'Beta': 'border border-blue-500 text-blue-600 dark:text-blue-400',
    'Archived': 'border border-gray-400 text-gray-600 dark:text-gray-400',
    'Ideation': 'border border-purple-500 text-purple-600 dark:text-purple-400'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5"></span>
      {status}
    </span>
  );
}
