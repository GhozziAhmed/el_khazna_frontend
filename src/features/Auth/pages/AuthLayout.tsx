import React from "react";
import { Outlet } from "react-router-dom";

const AuthLayout: React.FC = () => {
  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-50 p-6">
      <div className="w-100">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
