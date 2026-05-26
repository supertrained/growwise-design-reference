
import { useAuth } from "@/context/AuthContext";

const AuthDebug = () => {
  const { user, isLoading, isAuthenticated, authError } = useAuth();

  // Only show in development
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-2 rounded text-xs max-w-xs overflow-auto max-h-48">
      <h4 className="font-bold mb-1">Auth Debug</h4>
      <div>Loading: {isLoading ? 'true' : 'false'}</div>
      <div>Authenticated: {isAuthenticated ? 'true' : 'false'}</div>
      <div>User ID: {user?.id || 'null'}</div>
      <div>Profile: {user ? 'exists' : 'null'}</div>
      {authError && (
        <div className="mt-1">
          <div className="text-red-300 font-bold">Error:</div>
          <div className="text-red-300 break-words">{authError}</div>
        </div>
      )}
    </div>
  );
};

export default AuthDebug;
