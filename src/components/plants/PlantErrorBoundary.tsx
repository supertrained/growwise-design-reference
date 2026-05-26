
import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface PlantErrorBoundaryProps {
  error?: Error | null;
  onRetry?: () => void;
  context?: string;
  children?: React.ReactNode;
}

const PlantErrorBoundary = ({ error, onRetry, context = 'plants', children }: PlantErrorBoundaryProps) => {
  if (!error) {
    return <>{children}</>;
  }

  const getErrorMessage = (error: Error) => {
    if (error.message.includes('PGRST201')) {
      return 'Database configuration issue. Our team has been notified.';
    }
    if (error.message.includes('Failed to fetch')) {
      return 'Network connection issue. Please check your internet connection.';
    }
    if (error.message.includes('plant_library_id')) {
      return 'Plant data issue. Please try refreshing the page.';
    }
    return error.message || 'An unexpected error occurred.';
  };

  const getErrorActions = () => {
    const errorMessage = error.message.toLowerCase();
    
    if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
      return (
        <div className="space-y-2">
          <p className="text-sm text-gray-600">
            Check your internet connection and try again.
          </p>
          {onRetry && (
            <Button onClick={onRetry} className="w-full" variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry Connection
            </Button>
          )}
        </div>
      );
    }
    
    if (errorMessage.includes('pgrst201') || errorMessage.includes('database')) {
      return (
        <div className="space-y-2">
          <p className="text-sm text-gray-600">
            There's a temporary database issue. Please try refreshing the page.
          </p>
          <Button onClick={() => window.location.reload()} className="w-full" variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Page
            </Button>
        </div>
      );
    }
    
    return onRetry ? (
      <Button onClick={onRetry} className="w-full" variant="outline">
        <RefreshCw className="w-4 h-4 mr-2" />
        Try Again
      </Button>
    ) : null;
  };

  return (
    <Card className="max-w-md mx-auto mt-8">
      <CardContent className="pt-6">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Error Loading {context.charAt(0).toUpperCase() + context.slice(1)}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              {getErrorMessage(error)}
            </p>
          </div>
          
          {getErrorActions()}
          
          {/* Debug info for development */}
          {process.env.NODE_ENV === 'development' && (
            <details className="mt-4 text-left">
              <summary className="text-xs text-gray-500 cursor-pointer">
                Debug Information
              </summary>
              <pre className="text-xs text-gray-400 mt-2 p-2 bg-gray-50 rounded overflow-auto">
                {error.message}
                {error.stack && '\n\nStack:\n' + error.stack}
              </pre>
            </details>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantErrorBoundary;
