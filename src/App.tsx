import React, { useEffect } from "react";
import AppRouter from "./navigation/AppRouter";
import { useAuthStore } from "./stores/authStore";
import { validateTokenAndFetchUser } from "./api/authService";
import LoadingSpinner from "./components/LoadingSpinner";

const App: React.FC = () => {
  const { token, isInitializing, setIsInitializing, login, logout } =
    useAuthStore();

  useEffect(() => {
    // Logic to validate token and fetch user on load (as discussed previously)
    const initializeAuth = async () => {
      if (token) {
        const validatedUser = await validateTokenAndFetchUser();

        if (validatedUser) {
          login(token, validatedUser);
        } else {
          logout();
        }
      }
      setIsInitializing(false);
    };

    // Run the check if a token exists in the persistent store
    if (token) {
      initializeAuth();
    } else {
      setIsInitializing(false); // No token, initialization is immediately complete
    }
  }, [token, login, logout, setIsInitializing]);

  // Show a loading/splash screen while the authentication check is running
  if (isInitializing) {
    return <LoadingSpinner />;
  }

  // Once initialized, render the router which handles all routing and protection
  return <AppRouter />;
};

export default App;
