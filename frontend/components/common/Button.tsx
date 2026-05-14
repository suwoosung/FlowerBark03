import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: "primary" | "outline" | "ghost";
  fullWidth?: boolean;
}

export default function Button({
  loading = false,
  variant = "primary",
  fullWidth = false,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const base = "rounded-lg py-2 px-4 text-sm font-medium transition disabled:opacity-50 cursor-pointer";

  const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    outline: "border border-blue-500 text-blue-500 hover:bg-blue-50",
    ghost: "text-gray-500 hover:bg-gray-100",
  };

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${props.className ?? ""}`}
    >
      {loading ? "처리 중..." : children}
    </button>
  );
}