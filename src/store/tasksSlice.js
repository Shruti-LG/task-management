import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Load tasks from localStorage on app start
const loadTasksFromStorage = () => {
  try {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
    return [];
  }
};

// Save tasks to localStorage
const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error);
  }
};

// Mock API calls for demonstration
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  // Return empty array to preserve dummy data in initial state
  return [];
});

export const addTask = createAsyncThunk('tasks/addTask', async (task) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return task;
});

export const updateTask = createAsyncThunk('tasks/updateTask', async (task) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return task;
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async (taskId) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return taskId;
});

const initialState = {
  tasks: [
    {
      id: '1',
      title: 'Complete Project Documentation',
      description: 'Write comprehensive documentation for the new feature including API endpoints, user guides, and deployment instructions.',
      status: 'In Progress',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    },
    {
      id: '2',
      title: 'Review Code Changes',
      description: 'Perform code review for the latest pull request and provide feedback on implementation and best practices.',
      status: 'Pending',
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day from now
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    },
    {
      id: '3',
      title: 'Setup Development Environment',
      description: 'Configure local development environment including database setup, API keys, and necessary dependencies.',
      status: 'Completed',
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    },
    {
      id: '4',
      title: 'Design User Interface Mockups',
      description: 'Create wireframes and mockups for the new dashboard feature using Figma or similar design tools.',
      status: 'Pending',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    },
    {
      id: '5',
      title: 'Write Unit Tests',
      description: 'Create comprehensive unit tests for the new components and ensure good test coverage.',
      status: 'In Progress',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    },
    {
      id: '6',
      title: 'Deploy to Staging Environment',
      description: 'Deploy the latest changes to the staging environment and perform integration testing.',
      status: 'Completed',
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
    }
  ],
  status: 'succeeded',
  error: null,
  filters: {
    status: 'all',
    sortBy: 'dueDate',
    sortOrder: 'asc',
  },
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.filters.status = action.payload;
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.filters.sortOrder = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {
        status: 'all',
        sortBy: 'dueDate',
        sortOrder: 'asc',
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // Only set tasks if payload has data, otherwise preserve existing dummy data
        if (action.payload && action.payload.length > 0) {
          state.tasks = action.payload;
        }
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        const newTask = {
          ...action.payload,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        state.tasks.push(newTask);
        saveTasksToStorage(state.tasks);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = {
            ...state.tasks[index],
            ...action.payload,
            updatedAt: new Date().toISOString(),
          };
          saveTasksToStorage(state.tasks);
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(task => task.id !== action.payload);
        saveTasksToStorage(state.tasks);
      });
  },
});

export const { setStatusFilter, setSortBy, setSortOrder, clearFilters } = tasksSlice.actions;

// Selectors
export const selectAllTasks = (state) => state.tasks.tasks;
export const selectTasksStatus = (state) => state.tasks.status;
export const selectTasksError = (state) => state.tasks.error;
export const selectFilters = (state) => state.tasks.filters;

export const selectFilteredAndSortedTasks = (state) => {
  const { tasks, filters } = state.tasks;
  let filteredTasks = [...tasks];

  // Filter by status
  if (filters.status !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.status === filters.status);
  }

  // Sort tasks
  filteredTasks.sort((a, b) => {
    let aValue, bValue;

    switch (filters.sortBy) {
      case 'dueDate':
        aValue = new Date(a.dueDate);
        bValue = new Date(b.dueDate);
        break;
      case 'title':
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
        break;
      case 'status':
        aValue = a.status;
        bValue = b.status;
        break;
      case 'createdAt':
        aValue = new Date(a.createdAt);
        bValue = new Date(b.createdAt);
        break;
      default:
        aValue = new Date(a.dueDate);
        bValue = new Date(b.dueDate);
    }

    if (filters.sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  return filteredTasks;
};

export const selectTaskStats = (state) => {
  const tasks = state.tasks.tasks;
  return {
    total: tasks.length,
    pending: tasks.filter(task => task.status === 'Pending').length,
    inProgress: tasks.filter(task => task.status === 'In Progress').length,
    completed: tasks.filter(task => task.status === 'Completed').length,
  };
};

export default tasksSlice.reducer;
