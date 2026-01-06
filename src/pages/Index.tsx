import { useState, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Task } from '@/types/task';
import { useTasks } from '@/hooks/useTasks';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import Header from '@/components/Header';
import TaskStats from '@/components/TaskStats';
import SearchAndFilter from '@/components/SearchAndFilter';
import TaskCard from '@/components/TaskCard';
import TaskForm from '@/components/TaskForm';
import EmptyState from '@/components/EmptyState';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';

const Index = () => {
  const {
    tasks,
    stats,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    filterBy,
    setFilterBy,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
  } = useTasks();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingTask(null);
  }, []);

  const handleOpenForm = useCallback(() => {
    setIsFormOpen(true);
  }, []);

  const handleFocusSearch = useCallback(() => {
    searchInputRef.current?.focus();
  }, []);

  // Keyboard shortcuts: Ctrl+N for new task, / for search, Escape to close
  useKeyboardShortcuts({
    onNewTask: handleOpenForm,
    onSearch: handleFocusSearch,
    onEscape: handleCloseForm,
  });

  const hasFilters = searchQuery !== '' || filterBy !== 'all';

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Stats */}
        <TaskStats stats={stats} />

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <SearchAndFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            filterBy={filterBy}
            onFilterChange={setFilterBy}
            searchInputRef={searchInputRef}
          />
        </motion.div>

        {/* Task List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          <AnimatePresence mode="popLayout">
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleComplete={toggleComplete}
                  onDelete={deleteTask}
                  onEdit={handleEdit}
                />
              ))
            ) : (
              <EmptyState onAddTask={handleOpenForm} hasFilters={hasFilters} />
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Floating Add Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.5 }}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8"
      >
        <Button
          onClick={handleOpenForm}
          size="lg"
          className="h-14 w-14 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow"
          title="Add new task (Ctrl+N)"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* Task Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={addTask}
        editingTask={editingTask}
        onUpdate={updateTask}
      />

      {/* Toast notifications */}
      <Toaster position="bottom-center" />
    </div>
  );
};

export default Index;
