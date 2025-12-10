import React, { type ButtonHTMLAttributes } from "react";
import {twMerge} from 'tailwind-merge';

const baseStyles = "py-1 px-4 rounded text-lg cursor-pointer disabled:opacity-50 disabled:cursor-default";

const variantStyles = {
  primary: "bg-blue-500 text-white",
  secondary: "bg-white text-zinc-600 border border-zinc-600",
  danger: "bg-red-400 text-white",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  isLoading?: boolean; // For showing a loading spinner when an API call is active
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  isLoading = false,
  className,
  ...props
}) => {
  return (
    <button
      className={twMerge(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};

export default Button;
