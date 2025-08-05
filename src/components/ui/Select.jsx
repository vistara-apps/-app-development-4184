import React, { forwardRef } from 'react';
import { ChevronDown, AlertCircle, Check } from 'lucide-react';

const Select = forwardRef(({ 
  label,
  error,
  success,
  helperText,
  options = [],
  placeholder = 'Select an option',
  className = '',
  variant = 'default',
  size = 'md',
  ...props 
}, ref) => {
  const variants = {
    default: 'glass-card border-white/20',
    solid: 'bg-white/5 border-white/10',
    outline: 'bg-transparent border-white/30'
  };
  
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
    lg: 'px-5 py-4 text-lg'
  };
  
  const getStateClasses = () => {
    if (error) return 'border-red-400/50 focus:border-red-400 focus:ring-red-400/20';
    if (success) return 'border-green-400/50 focus:border-green-400 focus:ring-green-400/20';
    return 'focus:border-blue-400 focus:ring-blue-400/20';
  };
  
  const selectClasses = `
    w-full
    ${variants[variant]}
    ${sizes[size]}
    ${getStateClasses()}
    border
    rounded-lg
    text-white
    transition-all
    duration-200
    focus:outline-none
    focus:ring-2
    disabled:opacity-50
    disabled:cursor-not-allowed
    appearance-none
    cursor-pointer
    pr-12
    ${className}
  `;
  
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-white/90">
          {label}
        </label>
      )}
      
      <div className="relative">
        <select
          ref={ref}
          className={selectClasses}
          {...props}
        >
          <option value="" disabled className="bg-gray-800 text-white/60">
            {placeholder}
          </option>
          {options.map((option) => (
            <option 
              key={option.value} 
              value={option.value}
              className="bg-gray-800 text-white"
            >
              {option.label}
            </option>
          ))}
        </select>
        
        <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/60 pointer-events-none" />
        
        {error && (
          <AlertCircle className="absolute right-12 top-1/2 transform -translate-y-1/2 h-5 w-5 text-red-400" />
        )}
        
        {success && !error && (
          <Check className="absolute right-12 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-400" />
        )}
      </div>
      
      {(error || success || helperText) && (
        <div className="flex items-center gap-2 text-sm">
          {error && (
            <>
              <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0" />
              <span className="text-red-400">{error}</span>
            </>
          )}
          {success && !error && (
            <>
              <Check className="h-4 w-4 text-green-400 flex-shrink-0" />
              <span className="text-green-400">{success}</span>
            </>
          )}
          {helperText && !error && !success && (
            <span className="text-white/60">{helperText}</span>
          )}
        </div>
      )}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
