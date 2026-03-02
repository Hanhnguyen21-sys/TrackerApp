import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NoGroupNotice = ({ userName }) => (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
            <div className="text-4xl mb-4">👋</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Welcome, {userName}!</h2>
            <p className="text-gray-500 text-sm mb-4">
                You haven't been assigned to a group yet. Please contact your admin to get access to your team's workspace.
            </p>
            <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-medium px-3 py-1 rounded-full">
                Awaiting group assignment
            </span>
        </div>
    </div>
);

const ProtectedRoute = ({ children }) => {
    const { token, user } = useAuth();

    if (!token) return <Navigate to="/login" replace />;

    // Admins always get through — they manage groups
    if (user && user.role !== 'admin' && !user.group) {
        return <NoGroupNotice userName={user.name} />;
    }

    return children;
};

export default ProtectedRoute;
