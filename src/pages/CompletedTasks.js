import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  Chip,
} from '@mui/material';
import { CheckCircle as CompletedIcon } from '@mui/icons-material';
import {
  selectFilteredAndSortedTasks,
  selectTasksStatus,
  selectTasksError,
  updateTask,
} from '../store/tasksSlice';
import TaskTable from '../components/TaskTable';

const CompletedTasks = () => {
  const dispatch = useDispatch();
  const allTasks = useSelector(selectFilteredAndSortedTasks);
  const status = useSelector(selectTasksStatus);
  const error = useSelector(selectTasksError);
  
  // Filter only completed tasks
  const completedTasks = allTasks.filter(task => task.status === 'Completed');

  const handleEditTask = (updatedTask) => {
    dispatch(updateTask(updatedTask));
  };

  const renderContent = () => {
    if (status === 'loading') {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
          <CircularProgress size={60} />
        </Box>
      );
    }

    if (status === 'failed') {
      return (
        <Alert severity="error" sx={{ mb: 3 }}>
          Error loading tasks: {error}
        </Alert>
      );
    }

    if (completedTasks.length === 0) {
      return (
        <Paper elevation={0} sx={{ p: 8, textAlign: 'center', backgroundColor: 'white', borderRadius: 2 }}>
          <CompletedIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No completed tasks yet
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Complete some tasks to see them here!
          </Typography>
        </Paper>
      );
    }

    return (
      <>
        {/* Completed Tasks Stats */}
        <Paper elevation={0} sx={{ p: 3, mb: 3, backgroundColor: '#f0fdf4', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <CompletedIcon sx={{ fontSize: 32, color: 'success.main' }} />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'success.main' }}>
                  {completedTasks.length} Completed Tasks
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Great job! Keep up the productivity
                </Typography>
              </Box>
            </Box>
            <Chip
              label="Completed"
              color="success"
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Box>
        </Paper>

        {/* Completed Tasks Table */}
        <TaskTable 
          tasks={completedTasks} 
          onEdit={handleEditTask}
          onAddTask={() => {}} // No add task functionality in completed view
        />
      </>
    );
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <CompletedIcon sx={{ fontSize: 32, color: 'success.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Completed Tasks
          </Typography>
        </Box>
        <Chip
          label={`${completedTasks.length} tasks`}
          color="success"
          variant="outlined"
          sx={{ fontWeight: 600 }}
        />
      </Box>

      {/* Content */}
      {renderContent()}
    </Box>
  );
};

export default CompletedTasks;
