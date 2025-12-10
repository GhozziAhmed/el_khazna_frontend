import React from 'react';
import { Link } from 'react-router-dom';
import { Frown } from 'lucide-react';

// The NotFoundPage handles routing to non-existent URLs.
const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="text-center bg-white p-10 rounded-xl shadow-2xl">
        <Frown className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-5xl font-extrabold text-gray-900 mb-2">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Page Not Found</h2>
        <p className="text-gray-500 mb-8 max-w-md">
          The link you followed may be broken, or the page may have been removed. 
          It seems you've wandered off the financial map!
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-blue-600 transition duration-150"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;