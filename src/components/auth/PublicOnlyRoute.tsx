import { type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface PublicOnlyRouteProps {
    children: ReactNode;
}

/**
 * Route wrapper that redirects authenticated users to dashboard
 * Use this for login/signup pages that should only be accessible to guests
 */
export function PublicOnlyRoute({ children }: PublicOnlyRouteProps) {
    const { user } = useAuth();

    // If user is authenticated, redirect to dashboard
    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    // Otherwise, show the public page (login/signup)
    return <>{children}</>;
}
