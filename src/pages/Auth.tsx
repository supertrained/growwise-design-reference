import AuthForm from "@/components/auth/AuthForm";
import { useAuth } from "@/context/AuthContext";
import { Navigate, useSearchParams } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Mail } from "lucide-react";

const Auth = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const [searchParams] = useSearchParams();
  const showConfirmationMessage = searchParams.get('confirm') === 'email';
  
  // Show loading state while auth is initializing
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  
  // Redirect based on authentication and onboarding status
  if (isAuthenticated) {
    if (!user?.onboarding_completed) {
      return <Navigate to="/onboarding" replace />;
    }
    return <Navigate to="/" replace />;
  }
  
  return (
    <div>
      {showConfirmationMessage && (
        <Alert className="mb-4 mx-4 border-blue-500 bg-blue-50">
          <Mail className="h-4 w-4" />
          <AlertDescription>
            <strong>Check your email!</strong> We've sent you a confirmation link. 
            Click it to activate your account.
          </AlertDescription>
        </Alert>
      )}
      <AuthForm />
    </div>
  );
};

export default Auth;
