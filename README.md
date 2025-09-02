# Task Management Dashboard

A modern, responsive Task Management Dashboard built with React, Redux, Material-UI, and Tailwind CSS. This application provides a comprehensive solution for managing tasks with advanced filtering, sorting, and CRUD operations.

## 🚀 Features

### Core Functionality
- **Task Management**: Create, read, update, and delete tasks
- **Task Properties**: Title, description, status, and due date
- **Status Tracking**: Pending, In Progress, and Completed
- **Due Date Management**: Set and track task deadlines with overdue indicators

### Advanced Features
- **Smart Filtering**: Filter tasks by status
- **Flexible Sorting**: Sort by due date, title, status, or creation date
- **Responsive Design**: Mobile-first approach with grid/list views
- **Real-time Updates**: Instant UI updates with Redux state management
- **Data Persistence**: Local storage for data persistence across sessions

### User Experience
- **Modern UI**: Clean, intuitive interface with Material-UI components
- **Responsive Layout**: Optimized for all device sizes
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Form Validation**: Comprehensive validation using Formik and Yup
- **Error Handling**: Graceful error handling and user feedback

### Navigation & Views
- **All Tasks View**: Complete task management with filters and sorting
- **Completed Tasks View**: Dedicated view for completed tasks
- **Task Summary Dashboard**: Real-time statistics and task counts

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **State Management**: Redux Toolkit
- **UI Components**: Material-UI (MUI)
- **Styling**: Tailwind CSS + Custom CSS
- **Form Management**: Formik + Yup validation
- **Date Handling**: date-fns
- **Routing**: React Router DOM
- **Build Tool**: Create React App

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- **Mobile**: Single column layout with floating action button
- **Tablet**: Two-column grid layout
- **Desktop**: Multi-column grid with enhanced spacing
- **Large Screens**: Optimal use of screen real estate

## 🎨 Design Features

- **Color-coded Status**: Visual status indicators with appropriate colors
- **Overdue Alerts**: Clear visual indicators for overdue tasks
- **Hover Effects**: Interactive elements with smooth transitions
- **Card-based Layout**: Clean, organized task presentation
- **Typography Hierarchy**: Clear information hierarchy and readability

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-management-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📖 Usage Guide

### Adding Tasks
1. Click the "Add New Task" button
2. Fill in the required fields (title and due date are mandatory)
3. Select the appropriate status
4. Click "Add Task" to save

### Managing Tasks
- **Edit**: Click the three-dot menu on any task card and select "Edit"
- **Delete**: Use the delete option from the task menu
- **Status Change**: Edit a task to change its status

### Filtering and Sorting
- **Status Filter**: Filter tasks by Pending, In Progress, or Completed
- **Sort Options**: Sort by due date, title, status, or creation date
- **Order**: Choose ascending or descending order
- **Clear Filters**: Reset all filters to default settings

### Navigation
- **All Tasks**: View and manage all tasks
- **Completed Tasks**: View only completed tasks with option to mark as incomplete

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.js       # Main layout with navigation
│   ├── TaskCard.js     # Individual task display
│   ├── TaskForm.js     # Add/edit task form
│   └── TaskFilters.js  # Filtering and sorting controls
├── pages/              # Page components
│   ├── AllTasks.js     # Main tasks view
│   └── CompletedTasks.js # Completed tasks view
├── store/              # Redux store configuration
│   ├── index.js        # Store setup
│   └── tasksSlice.js   # Tasks state management
├── App.js              # Main application component
├── index.js            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🔧 Customization

### Styling
- Modify `tailwind.config.js` for custom colors and themes
- Update `src/App.css` for custom animations and effects
- Customize Material-UI theme in `src/index.js`

### Adding New Features
- Extend the Redux slice in `src/store/tasksSlice.js`
- Create new components in the `src/components/` directory
- Add new routes in `src/App.js`

## 📊 State Management

The application uses Redux Toolkit for efficient state management:

- **Tasks Slice**: Handles all task-related operations
- **Async Actions**: Simulated API calls with loading states
- **Local Storage**: Automatic data persistence
- **Selectors**: Optimized data selection and filtering

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 🚀 Deployment

### Build and Deploy
1. Run `npm run build`
2. Deploy the `build` folder to your hosting service
3. Configure routing for single-page application

### Environment Variables
- No environment variables required for basic functionality
- Configure API endpoints in production if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

## 🔮 Future Enhancements

- **User Authentication**: Multi-user support
- **Task Categories**: Organize tasks by projects or categories
- **Due Date Reminders**: Email or push notifications
- **Task Dependencies**: Link related tasks
- **Progress Tracking**: Time tracking and progress bars
- **Data Export**: Export tasks to CSV or PDF
- **Dark Mode**: Theme switching capability
- **Offline Support**: Service worker for offline functionality

---

**Built with ❤️ using React, Redux, and Material-UI**
