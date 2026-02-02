
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'yellow' | 'coral';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-extrabold uppercase tracking-tight transition-all duration-200 active:translate-x-1 active:translate-y-1 active:shadow-none border-[4px] border-[#1a1a1a] disabled:opacity-50 disabled:pointer-events-none rounded-[20px]";
  
  const variants = {
    primary: "bg-[#7B2CBF] text-white shadow-[6px_6px_0px_#1a1a1a] hover:bg-[#8A3CE2]",
    secondary: "bg-[#9DF9AC] text-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] hover:bg-[#b0fbbd]",
    yellow: "bg-[#FFD93D] text-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] hover:bg-[#ffdf66]",
    coral: "bg-[#FF85A1] text-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] hover:bg-[#ff9cb4]",
    outline: "bg-white text-[#1a1a1a] shadow-[6px_6px_0px_#1a1a1a] hover:bg-gray-50",
    ghost: "border-transparent bg-transparent text-[#1a1a1a] hover:bg-black/5"
  };

  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-5 text-xl"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
