import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";

// Import your page components
// import LoginPage from "../features/Auth/pages/LoginPage";
// import RegisterPage from "../features/Auth/pages/RegisterPage";
import DashboardPage from "../features/Dashboard/pages/DashboardPage";
import TransactionsPage from "../features/Transactions/pages/TransactionsPage";
import PrivateRoute from "./PrivateRoute"; // The component we just created
import AuthLayout from "../features/Auth/pages/AuthLayout";
import LoginForm from "../features/Auth/components/LoginForm";
import RegisterForm from "../features/Auth/components/RegisterForm";
import NotFoundPage from "./NotFoundPage";
import ForgotPasswordForm from "../features/Auth/components/ForgotPasswordForm";
import ResetPasswordForm from "../features/Auth/components/ResetPasswordForm";
import MainLayout from "../layouts/MainLayout";
import BudgetsPage from "../features/Budgets/Pages/BudgetsPage";
import CategoriesPage from "@/features/Categories/Pages/CategoriesPage";

const AppRouter: React.FC = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        {/* 1. PUBLIC ROUTES */}
        {/* If the user is logged in, redirect them away from the login/register pages */}
        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <LoginForm />
              )
            }
          />
          <Route
            path="/register"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <RegisterForm />
              )
            }
          />
          <Route
            path="/forgot-password"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <ForgotPasswordForm />
              )
            }
          />
          <Route
            path="/reset-password"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <ResetPasswordForm />
              )
            }
          />
        </Route>

        {/* 2. PRIVATE ROUTES (Wrapped by PrivateRoute) */}
        <Route path="/" element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            {/* The root path redirects to the dashboard if logged in */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* All routes defined here are only accessible if the user is authenticated */}
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="transactions" element={<TransactionsPage />} />
            <Route path="budgets" element={<BudgetsPage />} />
            <Route path="categories" element={<CategoriesPage />} />
          </Route>
        </Route>
        {/* 3. FALLBACK: 404 Page (optional) */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
