import React from 'react';

const SkeletonLoader = ({ 
  className = '', 
  variant = 'default',
  count = 1,
  height = 'h-4',
  width = 'w-full'
}) => {
  const variants = {
    default: 'bg-white/10',
    card: 'bg-white/5 rounded-lg',
    circle: 'bg-white/10 rounded-full',
    text: 'bg-white/10 rounded'
  };
  
  const skeletonElement = (
    <div 
      className={`
        ${variants[variant]} 
        ${height} 
        ${width} 
        animate-pulse
        ${className}
      `}
    />
  );
  
  if (count === 1) {
    return skeletonElement;
  }
  
  return (
    <div className="space-y-3">
      {Array.from({ length: count }, (_, index) => (
        <div key={index}>
          {skeletonElement}
        </div>
      ))}
    </div>
  );
};

// Predefined skeleton components for common use cases
export const SkeletonCard = ({ className = '' }) => (
  <div className={`glass p-6 space-y-4 ${className}`}>
    <SkeletonLoader variant="text" height="h-6" width="w-3/4" />
    <SkeletonLoader variant="text" height="h-4" width="w-full" />
    <SkeletonLoader variant="text" height="h-4" width="w-2/3" />
  </div>
);

export const SkeletonStats = ({ className = '' }) => (
  <div className={`glass p-6 text-center space-y-3 ${className}`}>
    <SkeletonLoader variant="circle" height="h-8" width="w-8" className="mx-auto" />
    <SkeletonLoader variant="text" height="h-8" width="w-16" className="mx-auto" />
    <SkeletonLoader variant="text" height="h-4" width="w-24" className="mx-auto" />
  </div>
);

export const SkeletonTable = ({ rows = 5, className = '' }) => (
  <div className={`glass p-6 space-y-4 ${className}`}>
    <SkeletonLoader variant="text" height="h-6" width="w-1/4" />
    <div className="space-y-3">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex space-x-4">
          <SkeletonLoader variant="text" height="h-4" width="w-1/4" />
          <SkeletonLoader variant="text" height="h-4" width="w-1/3" />
          <SkeletonLoader variant="text" height="h-4" width="w-1/6" />
          <SkeletonLoader variant="text" height="h-4" width="w-1/5" />
        </div>
      ))}
    </div>
  </div>
);

export default SkeletonLoader;
