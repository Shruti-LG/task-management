import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AllTasks from './pages/AllTasks';
import CompletedTasks from './pages/CompletedTasks';
import './App.css';

function App() {

  return (
    <div className="App">
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/all-tasks" replace />} />
          <Route path="/all-tasks" element={<AllTasks />} />
          <Route path="/completed-tasks" element={<CompletedTasks />} />
        </Routes>
      </Layout>
    </div>
  );
}

export default App;
