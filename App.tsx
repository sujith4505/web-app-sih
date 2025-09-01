
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import type { User } from './types';
import Layout from './components/layout/Layout';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/student/StudentDashboard';
import MyActivitiesPage from './pages/student/MyActivitiesPage';
import AddActivityPage from './pages/student/AddActivityPage';
import FacultyQueuePage from './pages/faculty/FacultyQueuePage';
import AdminDashboard from './pages/admin/AdminDashboard';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
};

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <HashRouter>
      <Routes>
        {!user ? (
          <>
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        ) : (
          <Route element={<Layout />}>
            {user.role === 'student' && (
              <>
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="/dashboard" element={<StudentDashboard />} />
                <Route path="/activities" element={<MyActivitiesPage />} />
                <Route path="/activities/add" element={<AddActivityPage />} />
              </>
            )}
            {user.role === 'faculty' && (
               <>
                <Route path="/" element={<Navigate to="/approval-queue" />} />
                <Route path="/approval-queue" element={<FacultyQueuePage />} />
               </>
            )}
            {user.role === 'admin' && (
               <>
                <Route path="/" element={<Navigate to="/analytics" />} />
                <Route path="/analytics" element={<AdminDashboard />} />
               </>
            )}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        )}
      </Routes>
    </HashRouter>
  );
};

export default App;
