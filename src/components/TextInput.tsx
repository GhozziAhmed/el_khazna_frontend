// src/components/TextInput.tsx

import React, { type InputHTMLAttributes } from "react";
import {twMerge} from 'tailwind-merge';

// Extend the standard HTML input props to accept any default props (e.g., placeholder, type)
// We also add an optional 'error' message prop
interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id?: string;
  error?: string | null;
}

const baseStyles = "border rounded  focus:outline-1 py-2 px-3"

const variantStyles = {
  error : "border-red-400 bg-red-100 focus:outline-red-400",
  valid : "border-zinc-300 bg-white focus:outline-blue-400 focus:border-blue-400"
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  id,
  error,
  className,
  ...props
}) => {
  return (
    <div className={twMerge("flex flex-col mb-4", className)}>
      <label className="mb-1 font-semibold text-zinc-600">
        {label}
      </label>
      <input
        id={id}
        className={twMerge(baseStyles, variantStyles[error ? "error" : "valid"], className)} // Apply an error class for styling
        aria-invalid={!!error} // Accessibility attribute
        {...props} // Spread all standard input props (value, onChange, type, etc.)
      />
      {error && <p className="text-red-400">{error}</p>}
    </div>
  );
};
