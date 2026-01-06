import { motion } from 'framer-motion';
import { ClipboardList, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  onAddTask: () => void;
  hasFilters: boolean;
}

const EmptyState = ({ onAddTask, hasFilters }: EmptyStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.1 }}
        className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-6"
      >
        <ClipboardList className="w-10 h-10 text-muted-foreground" />
      </motion.div>

      <h3 className="text-xl font-semibold mb-2">
        {hasFilters ? 'No tasks found' : 'No tasks yet'}
      </h3>
      <p className="text-muted-foreground mb-6 max-w-sm">
        {hasFilters
          ? 'Try adjusting your filters or search query to find what you\'re looking for.'
          : 'Create your first task to get started. Stay organized and boost your productivity!'}
      </p>

      {!hasFilters && (
        <Button onClick={onAddTask} size="lg">
          <Plus className="w-5 h-5 mr-2" />
          Create Your First Task
        </Button>
      )}
    </motion.div>
  );
};

export default EmptyState;
