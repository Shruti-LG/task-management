import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import {
  TextField,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Grid,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

const validationSchema = Yup.object({
  title: Yup.string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must not exceed 100 characters'),
  description: Yup.string()
    .max(500, 'Description must not exceed 500 characters'),
  status: Yup.string()
    .required('Status is required')
    .oneOf(['Pending', 'In Progress', 'Completed'], 'Invalid status'),
  dueDate: Yup.date()
    .required('Due date is required')
    .min(new Date(), 'Due date cannot be in the past'),
});

const TaskForm = ({ initialValues, onSubmit, submitButtonText = "Add Task", onCancel }) => {
  const defaultValues = {
    title: '',
    description: '',
    status: 'Pending',
    ...initialValues,
    dueDate: new Date(initialValues?.dueDate || new Date()),
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    onSubmit(values);
    setSubmitting(false);
    if (!initialValues) {
      resetForm();
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Formik
        initialValues={defaultValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ values, errors, touched, isSubmitting, setFieldValue, setFieldTouched }) => (
          <Form>
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Field name="title">
                    {({ field, meta }) => (
                      <TextField
                        {...field}
                        label="Task Title *"
                        fullWidth
                        variant="outlined"
                        error={meta.touched && meta.error}
                        helperText={meta.touched && meta.error}
                        placeholder="Enter task title"
                      />
                    )}
                  </Field>
                </Grid>

                <Grid item xs={12}>
                  <Field name="description">
                    {({ field, meta }) => (
                      <TextField
                        {...field}
                        label="Description"
                        fullWidth
                        multiline
                        rows={3}
                        variant="outlined"
                        error={meta.touched && meta.error}
                        helperText={meta.touched && meta.error}
                        placeholder="Enter task description (optional)"
                      />
                    )}
                  </Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Field name="status">
                    {({ field, meta }) => (
                      <FormControl fullWidth error={meta.touched && meta.error}>
                        <InputLabel>Status *</InputLabel>
                        <Select
                          {...field}
                          label="Status *"
                          onChange={(e) => setFieldValue('status', e.target.value)}
                        >
                          <MenuItem value="Pending">Pending</MenuItem>
                          <MenuItem value="In Progress">In Progress</MenuItem>
                          <MenuItem value="Completed">Completed</MenuItem>
                        </Select>
                        {meta.touched && meta.error && (
                          <FormHelperText>{meta.error}</FormHelperText>
                        )}
                      </FormControl>
                    )}
                  </Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Field name="dueDate">
                    {({ field, meta }) => (
                      <DatePicker
                        label="Due Date *"
                        value={values.dueDate}
                        onChange={(newValue) => {
                          setFieldValue('dueDate', newValue);
                          setFieldTouched('dueDate', true);
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            error={meta.touched && meta.error}
                            helperText={meta.touched && meta.error}
                          />
                        )}
                        minDate={new Date()}
                        format="MM/dd/yyyy"
                      />
                    )}
                  </Field>
                </Grid>

                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                    {onCancel && (
                      <Button
                        variant="outlined"
                        onClick={onCancel}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </Button>
                    )}
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={isSubmitting}
                      className="btn-hover"
                      sx={{ minWidth: 120 }}
                    >
                      {isSubmitting ? 'Saving...' : submitButtonText}
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Form>
        )}
      </Formik>
    </LocalizationProvider>
  );
};

export default TaskForm;
