import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  variant = 'default',
  padding = 'md',
  hover = true,
  ...props 
}) => {
  const variants = {
    default: 'glass-card',
    enhanced: 'glass-enhanced',
    solid: 'bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm',
    outline: 'border-2 border-white/20 rounded-lg backdrop-blur-sm'
  };
  
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10'
  };
  
  const hoverEffect = hover ? 'interactive' : '';
  
  return (
    <div 
      className={`
        ${variants[variant]}
        ${paddings[padding]}
        ${hoverEffect}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
