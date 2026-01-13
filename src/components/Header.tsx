import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/Button';

export function Header() {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const handleLogoClick = () => {
        navigate('/');
    };

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <header className="sticky top-0 z-50 glass border-b border-white/20 backdrop-blur-xl">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Left Section - Logo */}
                    <div className="flex items-center">
                        <button
                            onClick={handleLogoClick}
                            className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent hover:scale-105 transition-transform"
                        >
                            <span className="text-3xl">🎉</span>
                            Party Planner
                        </button>
                    </div>

                    {/* Right Section - Navigation */}
                    <div className="flex items-center gap-4">
                        {user ? (
                            // Authenticated User Navigation
                            <>
                                <Link
                                    to="/dashboard"
                                    className="hidden sm:block text-gray-700 hover:text-primary-600 font-medium transition-colors"
                                >
                                    Dashboard
                                </Link>
                                <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-gray-300">
                                    <span className="text-sm text-gray-600">{user.email}</span>
                                    <Button
                                        variant="secondary"
                                        onClick={handleSignOut}
                                        className="text-sm px-4 py-2"
                                    >
                                        Logout
                                    </Button>
                                </div>

                                {/* Mobile Menu for Authenticated Users */}
                                <div className="sm:hidden">
                                    <Button
                                        variant="secondary"
                                        onClick={handleSignOut}
                                        className="text-sm px-4 py-2"
                                    >
                                        Logout
                                    </Button>
                                </div>
                            </>
                        ) : (
                            // Unauthenticated User Navigation
                            <>
                                <Link
                                    to="/"
                                    className="hidden sm:block text-gray-700 hover:text-primary-600 font-medium transition-colors"
                                >
                                    Home
                                </Link>
                                <Link
                                    to="/login"
                                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                                >
                                    Login
                                </Link>
                                <Link to="/signup">
                                    <Button variant="primary" className="text-sm px-4 py-2">
                                        Sign Up
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
}
