import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Navbar from './components/Layout/Navbar';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import AthleteProfile from './components/Athlete/AthleteProfile';
import AthleteAcademies from './components/Athlete/AthleteAcademies';
import AthleteTournaments from './components/Athlete/AthleteTournaments';
import AthleteTraining from './components/Athlete/AthleteTraining';
import CoachDashboard from './components/Coach/CoachDashboard';
import AcademyDashboard from './components/Academy/AcademyDashboard';
import SponsorDashboard from './components/Sponsor/SponsorDashboard';
import LandingPage from './components/LandingPage';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: string[] }> = ({ 
  children, 
  allowedRoles 
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// Main App Component
const AppContent: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={user ? <Navigate to={`/${user.role}/dashboard`} replace /> : <LandingPage />} />
        <Route path="/login" element={user ? <Navigate to={`/${user.role}/dashboard`} replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to={`/${user.role}/dashboard`} replace /> : <Register />} />

        {/* Athlete Routes */}
        <Route 
          path="/athlete/profile" 
          element={
            <ProtectedRoute allowedRoles={['athlete']}>
              <AthleteProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/athlete/academies" 
          element={
            <ProtectedRoute allowedRoles={['athlete']}>
              <AthleteAcademies />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/athlete/tournaments" 
          element={
            <ProtectedRoute allowedRoles={['athlete']}>
              <AthleteTournaments />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/athlete/training" 
          element={
            <ProtectedRoute allowedRoles={['athlete']}>
              <AthleteTraining />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/athlete/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['athlete']}>
              <AthleteProfile />
            </ProtectedRoute>
          } 
        />

        {/* Coach Routes */}
        <Route 
          path="/coach/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['coach']}>
              <CoachDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Academy Routes */}
        <Route 
          path="/academy/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['academy']}>
              <AcademyDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Sponsor Routes */}
        <Route 
          path="/sponsor/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['sponsor']}>
              <SponsorDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <AppContent />
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;