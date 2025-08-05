import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ 
  size = 'md', 
  className = '', 
  text = '',
  variant = 'primary' 
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };
  
  const variants = {
    primary: 'text-blue-400',
    secondary: 'text-green-400',
    accent: 'text-yellow-400',
    white: 'text-white'
  };
  
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <Loader2 
        className={`animate-spin ${sizes[size]} ${variants[variant]}`}
      />
      {text && (
        <span className="text-white/80 animate-pulse">
          {text}
        </span>
      )}
    </div>
  );
};

export default LoadingSpinner;
