import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import React from 'react';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactElement;
}) {
  const { teamId, isLoading } = useAuth();

  if (isLoading) {
    return <div className="container" style={{ textAlign: 'center', marginTop: '2rem' }}>Loading...</div>;
  }

  if (!teamId) {
    return <Navigate to="/login" replace />;
  }

  return children;
}