
import { Suspense, ReactNode } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface LoadingBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

const LoadingBoundary = ({ children, fallback }: LoadingBoundaryProps) => {
  const defaultFallback = (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="text-center space-y-4">
        <LoadingSpinner />
        <p className="text-gray-600">Loading page...</p>
      </div>
    </div>
  );

  return (
    <Suspense fallback={fallback || defaultFallback}>
      {children}
    </Suspense>
  );
};

export default LoadingBoundary;
