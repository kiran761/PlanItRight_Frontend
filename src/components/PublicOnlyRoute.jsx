import { Navigate, Outlet } from 'react-router-dom';
import AuthService from '../services/authService';

const PublicOnlyRoute = () => {
    const currentUser = AuthService.getCurrentUser();

    // If a user is logged in, redirect them away from the public page
    if (currentUser) {
        return <Navigate to="/dashboard" replace />;
    }

    // If no user is logged in, show the requested public page (Login, Register)
    return <Outlet />;
};

export default PublicOnlyRoute;