import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Collapse,
  TableSortLabel,
} from '@mui/material';
import {
  MoreVert as MoreIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  KeyboardArrowDown as ExpandIcon,
  KeyboardArrowUp as CollapseIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';
import { deleteTask } from '../store/tasksSlice';
import TaskForm from './TaskForm';

const TaskTable = ({ tasks, onEdit, onAddTask }) => {
  const dispatch = useDispatch();
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [sortField, setSortField] = useState('dueDate');
  const [sortDirection, setSortDirection] = useState('asc');

  const handleMenuOpen = (event, task) => {
    setAnchorEl(event.currentTarget);
    setSelectedTask(task);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    handleMenuClose();
    setEditDialogOpen(true);
  };

  const handleDelete = () => {
    handleMenuClose();
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedTask) {
      dispatch(deleteTask(selectedTask.id));
      setDeleteDialogOpen(false);
    }
  };

  const handleEditSubmit = (updatedTask) => {
    onEdit(updatedTask);
    setEditDialogOpen(false);
  };

  const toggleRowExpansion = (taskId) => {
    const newExpandedRows = new Set(expandedRows);
    if (newExpandedRows.has(taskId)) {
      newExpandedRows.delete(taskId);
    } else {
      newExpandedRows.add(taskId);
    }
    setExpandedRows(newExpandedRows);
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'warning';
      case 'In Progress':
        return 'info';
      case 'Completed':
        return 'success';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return '⏳';
      case 'In Progress':
        return '🔄';
      case 'Completed':
        return '✅';
      default:
        return '📋';
    }
  };

  const isOverdue = (dueDate, status) => {
    return new Date(dueDate) < new Date() && status !== 'Completed';
  };

  // Sort tasks
  const sortedTasks = [...tasks].sort((a, b) => {
    let aValue, bValue;

    switch (sortField) {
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

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Group tasks by status
  const tasksByStatus = {
    'Pending': sortedTasks.filter(task => task.status === 'Pending'),
    'In Progress': sortedTasks.filter(task => task.status === 'In Progress'),
    'Completed': sortedTasks.filter(task => task.status === 'Completed'),
  };

  const renderStatusSection = (status, statusTasks) => {
    if (statusTasks.length === 0) return null;

    return (
      <React.Fragment key={status}>
        {/* Status Header */}
        <TableRow sx={{ backgroundColor: '#f8fafc' }}>
          <TableCell colSpan={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip
                label={`${getStatusIcon(status)} ${status} (${statusTasks.length})`}
                color={getStatusColor(status)}
                variant="outlined"
                sx={{ fontWeight: 600 }}
              />
              <Typography variant="subtitle2" color="text.secondary">
                {statusTasks.length} task{statusTasks.length !== 1 ? 's' : ''}
              </Typography>
            </Box>
          </TableCell>
        </TableRow>

        {/* Tasks in this status */}
        {statusTasks.map((task) => (
          <React.Fragment key={task.id}>
            <TableRow 
              sx={{ 
                '&:hover': { backgroundColor: '#f8fafc' },
                borderLeft: isOverdue(task.dueDate, task.status) ? '4px solid #ef4444' : 'none'
              }}
            >
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <IconButton
                    size="small"
                    onClick={() => toggleRowExpansion(task.id)}
                  >
                    {expandedRows.has(task.id) ? <CollapseIcon /> : <ExpandIcon />}
                  </IconButton>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      fontWeight: 500,
                      color: isOverdue(task.dueDate, task.status) ? 'error.main' : 'text.primary'
                    }}
                  >
                    {task.title}
                  </Typography>
                  {isOverdue(task.dueDate, task.status) && (
                    <Chip
                      label="OVERDUE"
                      size="small"
                      color="error"
                      sx={{ fontSize: '0.6rem', height: 20 }}
                    />
                  )}
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={`${getStatusIcon(task.status)} ${task.status}`}
                  color={getStatusColor(task.status)}
                  size="small"
                  sx={{ fontWeight: 600 }}
                />
              </TableCell>
              <TableCell>
                <Typography 
                  variant="body2" 
                  color={isOverdue(task.dueDate, task.status) ? 'error.main' : 'text.secondary'}
                  sx={{ fontWeight: isOverdue(task.dueDate, task.status) ? 600 : 400 }}
                >
                  {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {format(new Date(task.createdAt), 'MMM dd, yyyy')}
                </Typography>
              </TableCell>
              <TableCell>
                <IconButton
                  size="small"
                  onClick={(e) => handleMenuOpen(e, task)}
                >
                  <MoreIcon />
                </IconButton>
              </TableCell>
            </TableRow>

            {/* Expanded row for description */}
            <TableRow>
              <TableCell colSpan={6} sx={{ py: 0 }}>
                <Collapse in={expandedRows.has(task.id)} timeout="auto" unmountOnExit>
                  <Box sx={{ p: 2, backgroundColor: '#fafafa', borderTop: '1px solid #e5e7eb' }}>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Description:</strong> {task.description || 'No description provided'}
                    </Typography>
                  </Box>
                </Collapse>
              </TableCell>
            </TableRow>
          </React.Fragment>
        ))}
      </React.Fragment>
    );
  };

  return (
    <>
      {/* Add Task Button */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAddTask}
          size="large"
          className="btn-hover"
          sx={{ minWidth: 150 }}
        >
          Add New Task
        </Button>
      </Box>

      {/* Tasks Table */}
      <TableContainer component={Paper} elevation={1}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8fafc' }}>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'title'}
                  direction={sortField === 'title' ? sortDirection : 'asc'}
                  onClick={() => handleSort('title')}
                >
                  Task Title
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'status'}
                  direction={sortField === 'status' ? sortDirection : 'asc'}
                  onClick={() => handleSort('status')}
                >
                  Status
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'dueDate'}
                  direction={sortField === 'dueDate' ? sortDirection : 'asc'}
                  onClick={() => handleSort('dueDate')}
                >
                  Due Date
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'createdAt'}
                  direction={sortField === 'createdAt' ? sortDirection : 'asc'}
                  onClick={() => handleSort('createdAt')}
                >
                  Created
                </TableSortLabel>
              </TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Object.entries(tasksByStatus).map(([status, statusTasks]) =>
              renderStatusSection(status, statusTasks)
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: { minWidth: 120 }
        }}
      >
        <MenuItem onClick={handleEdit}>
          <EditIcon sx={{ mr: 1, fontSize: 18 }} />
          Edit
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1, fontSize: 18 }} />
          Delete
        </MenuItem>
      </Menu>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Task</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedTask?.title}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Task Dialog */}
      <Dialog 
        open={editDialogOpen} 
        onClose={() => setEditDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Edit Task</DialogTitle>
        <DialogContent>
          <TaskForm
            initialValues={selectedTask}
            onSubmit={handleEditSubmit}
            submitButtonText="Update Task"
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TaskTable;
