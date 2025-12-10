import React from 'react';
import { Loader2 } from 'lucide-react'; // Using lucide-react for a modern spinner icon

// The LoadingSpinner is a global utility component used during data fetching or app initialization.
export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-500">
      <Loader2 className="h-20 w-20 animate-spin text-blue-600 mb-4" />
    </div>
  );
};

// Exporting the component as a utility function
export default LoadingSpinner;