import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const useAuth = () => {
  const user_token = localStorage.getItem('token');
  return user_token;
};

const ProtectedRoute = ({ element }) => {
  const isAuthenticated = useAuth();
  const location = useLocation();
  const loginData = useSelector((state) => state.data.loginData);

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} />;
  }

  ///  JOB SEEKER  ///
  if (loginData?.type === 1 && location.pathname.includes('employer')) {
    return <Navigate to="/jobseeker/home" state={{ from: location }} />;
  }

  ///  EMPLOYER  ///
  if (loginData?.type === 2 && location.pathname.includes('jobseeker')) {
    return <Navigate to="/employer/home" state={{ from: location }} />;
  }

  return element;
};

export default ProtectedRoute;
