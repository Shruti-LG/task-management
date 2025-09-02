import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  Alert,
  CircularProgress,
  Fab,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { Add as AddIcon, ViewModule as GridIcon, ViewList as TableIcon } from '@mui/icons-material';
import {
  selectFilteredAndSortedTasks,
  selectTasksStatus,
  selectTasksError,
  addTask,
  updateTask,
} from '../store/tasksSlice';
import TaskCard from '../components/TaskCard';
import TaskTable from '../components/TaskTable';
import TaskForm from '../components/TaskForm';
import TaskFilters from '../components/TaskFilters';

const AllTasks = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectFilteredAndSortedTasks);
  const status = useSelector(selectTasksStatus);
  const error = useSelector(selectTasksError);
  
  const [addTaskDialogOpen, setAddTaskDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const handleAddTask = (taskData) => {
    dispatch(addTask(taskData));
    setAddTaskDialogOpen(false);
  };

  const handleEditTask = (updatedTask) => {
    dispatch(updateTask(updatedTask));
  };

  const handleAddTaskDialogClose = () => {
    setAddTaskDialogOpen(false);
  };

  const handleViewModeChange = (event, newViewMode) => {
    if (newViewMode !== null) {
      setViewMode(newViewMode);
    }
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

    if (tasks.length === 0) {
      return (
        <Paper elevation={0} sx={{ p: 8, textAlign: 'center', backgroundColor: 'white', borderRadius: 2 }}>
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No tasks found
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {status === 'succeeded' 
              ? 'Create your first task to get started!'
              : 'Start by adding a new task using the + button.'
            }
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddTaskDialogOpen(true)}
            size="large"
            className="btn-hover"
          >
            Add Your First Task
          </Button>
        </Paper>
      );
    }

  
    // Grid view (card-based)
    return (
      <Grid container spacing={3}>
        {tasks.map((task) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={task.id}>
            <TaskCard task={task} onEdit={handleEditTask} />
          </Grid>
        ))}
      </Grid>
    );
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
          All Tasks
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* View Mode Toggle */}
          {/* <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={handleViewModeChange}
            size="small"
          >
            <ToggleButton value="table" aria-label="table view">
              <TableIcon />
            </ToggleButton>
            <ToggleButton value="grid" aria-label="grid view">
              <GridIcon />
            </ToggleButton>
          </ToggleButtonGroup> */}
          
          {/* Add Task Button */}
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddTaskDialogOpen(true)}
            size="large"
            className="btn-hover"
          >
            Add New Task
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <TaskFilters />

      {/* Tasks Content */}
      {renderContent()}

      {/* Floating Action Button for Mobile */}
      <Fab
        color="primary"
        aria-label="add task"
        onClick={() => setAddTaskDialogOpen(true)}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          display: { xs: 'flex', sm: 'none' },
        }}
        className="btn-hover"
      >
        <AddIcon />
      </Fab>

      {/* Add Task Dialog */}
      <Dialog
        open={addTaskDialogOpen}
        onClose={handleAddTaskDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add New Task</DialogTitle>
        <DialogContent>
          <TaskForm
            onSubmit={handleAddTask}
            onCancel={handleAddTaskDialogClose}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default AllTasks;
