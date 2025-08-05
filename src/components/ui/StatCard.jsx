import React from 'react';
import Card from './Card';

const StatCard = ({ 
  icon: Icon, 
  title, 
  value, 
  subtitle,
  trend,
  trendDirection = 'up',
  iconColor = 'text-blue-400',
  className = '',
  loading = false
}) => {
  const trendColors = {
    up: 'text-green-400',
    down: 'text-red-400',
    neutral: 'text-yellow-400'
  };
  
  const trendIcons = {
    up: '↗',
    down: '↘',
    neutral: '→'
  };
  
  if (loading) {
    return (
      <Card className={`text-center ${className}`} hover={false}>
        <div className="animate-pulse space-y-3">
          <div className="w-8 h-8 bg-white/10 rounded mx-auto"></div>
          <div className="h-8 bg-white/10 rounded w-16 mx-auto"></div>
          <div className="h-4 bg-white/10 rounded w-24 mx-auto"></div>
        </div>
      </Card>
    );
  }
  
  return (
    <Card className={`text-center ${className}`}>
      <div className="space-y-3">
        {Icon && (
          <Icon className={`h-8 w-8 ${iconColor} mx-auto`} />
        )}
        
        <div className="space-y-1">
          <h3 className="heading-4">{value}</h3>
          <p className="body-small">{title}</p>
        </div>
        
        {subtitle && (
          <p className="caption">{subtitle}</p>
        )}
        
        {trend && (
          <div className={`flex items-center justify-center gap-1 ${trendColors[trendDirection]}`}>
            <span className="text-sm font-medium">{trendIcons[trendDirection]}</span>
            <span className="text-sm font-medium">{trend}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
