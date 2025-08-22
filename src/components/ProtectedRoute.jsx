import { Navigate, Outlet } from 'react-router-dom';
import AuthService from '../services/authService';

const ProtectedRoute = () => {
    const currentUser = AuthService.getCurrentUser();

    // If there's no user in local storage, redirect to the login page
    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    // If the user is logged in, render the child component
    return <Outlet />;
};

export default ProtectedRoute;