import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Task, TaskStatus, SortOption, FilterOption } from '@/types/task';
import { useDebounce } from './useDebounce';
import { toast } from 'sonner';

const STORAGE_KEY = 'todo-tasks';
const UNDO_TIMEOUT = 5000;

// Generate unique ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Get task status based on completion and due date
export const getTaskStatus = (task: Task): TaskStatus => {
  if (task.completed) return 'completed';
  
  if (task.dueDate) {
    const now = new Date();
    const dueDateTime = new Date(task.dueDate);
    
    if (task.dueTime) {
      const [hours, minutes] = task.dueTime.split(':').map(Number);
      dueDateTime.setHours(hours, minutes, 0, 0);
    } else {
      dueDateTime.setHours(23, 59, 59, 999);
    }
    
    if (now > dueDateTime) return 'overdue';
  }
  
  return 'pending';
};

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('dueDate');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');
  const deletedTaskRef = useRef<{ task: Task; timeoutId: NodeJS.Timeout } | null>(null);

  // Debounce search query for performance
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse tasks from localStorage');
      }
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = useCallback((title: string, description: string, dueDate: string | null, dueTime: string | null) => {
    const newTask: Task = {
      id: generateId(),
      title: title.trim(),
      description: description.trim(),
      dueDate,
      dueTime,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
    toast.success('Task created successfully');
  }, []);

  // Update an existing task
  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
    toast.success('Task updated');
  }, []);

  // Delete a task with undo capability
  const deleteTask = useCallback((id: string) => {
    const taskToDelete = tasks.find(task => task.id === id);
    if (!taskToDelete) return;

    // Clear any pending undo
    if (deletedTaskRef.current) {
      clearTimeout(deletedTaskRef.current.timeoutId);
    }

    setTasks(prev => prev.filter(task => task.id !== id));

    // Set up undo timeout
    const timeoutId = setTimeout(() => {
      deletedTaskRef.current = null;
    }, UNDO_TIMEOUT);

    deletedTaskRef.current = { task: taskToDelete, timeoutId };

    toast.success('Task deleted', {
      action: {
        label: 'Undo',
        onClick: () => {
          if (deletedTaskRef.current) {
            clearTimeout(deletedTaskRef.current.timeoutId);
            setTasks(prev => [deletedTaskRef.current!.task, ...prev]);
            deletedTaskRef.current = null;
            toast.success('Task restored');
          }
        },
      },
    });
  }, [tasks]);

  // Toggle task completion
  const toggleComplete = useCallback((id: string) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, []);

  // Memoized filter and sort tasks
  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Apply search filter with debounced query
    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase();
      result = result.filter(task =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    if (filterBy !== 'all') {
      result = result.filter(task => getTaskStatus(task) === filterBy);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        case 'status':
          const statusOrder = { overdue: 0, pending: 1, completed: 2 };
          return statusOrder[getTaskStatus(a)] - statusOrder[getTaskStatus(b)];
        case 'createdAt':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return result;
  }, [tasks, debouncedSearchQuery, sortBy, filterBy]);

  // Memoized task statistics
  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => getTaskStatus(t) === 'pending').length,
    overdue: tasks.filter(t => getTaskStatus(t) === 'overdue').length,
  }), [tasks]);

  return {
    tasks: filteredAndSortedTasks,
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
  };
};
