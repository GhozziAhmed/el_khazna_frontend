import React from 'react'
import { useAuthStore } from '../stores/authStore';
import { Navigate, Outlet } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

const PrivateRoute : React.FC = () => {
    const {isAuthenticated, isInitializing} = useAuthStore();
    if(isInitializing){
        return <LoadingSpinner/>
    }
    if(!isAuthenticated){
        return <Navigate to="/login" replace />
    }
  return (
    <Outlet />
  )
}

export default PrivateRoute