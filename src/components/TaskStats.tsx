import { motion } from 'framer-motion';
import { CheckCircle2, Clock, AlertTriangle, ListTodo } from 'lucide-react';

interface TaskStatsProps {
  stats: {
    total: number;
    completed: number;
    pending: number;
    overdue: number;
  };
}

const TaskStats = ({ stats }: TaskStatsProps) => {
  const statItems = [
    { label: 'Total', value: stats.total, icon: ListTodo, color: 'text-foreground' },
    { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-muted-foreground' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'text-success' },
    { label: 'Overdue', value: stats.overdue, icon: AlertTriangle, color: 'text-destructive' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {statItems.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass rounded-xl p-4 flex items-center gap-3"
        >
          <div className={`p-2 rounded-lg bg-muted ${item.color}`}>
            <item.icon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-2xl font-semibold">{item.value}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TaskStats;
