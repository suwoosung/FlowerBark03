import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}
      <input
        {...props}
        className={`border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 transition
          ${error
            ? "border-red-400 focus:ring-red-300"
            : "border-gray-300 focus:ring-blue-300"
          }
          ${props.className ?? ""}
        `}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}