import React from 'react';
import { useCloud } from '../context/CloudContext';
import { 
  Server, 
  Workflow, 
  DollarSign, 
  AlertTriangle,
  TrendingUp,
  Activity,
  Cloud,
  Zap
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { projects, workflows, resources, monitoring } = useCloud();

  const runningResources = resources.filter(r => r.status === 'running').length;
  const activeWorkflows = workflows.filter(w => w.status === 'active').length;

  // Sample data for charts
  const cpuData = [
    { time: '00:00', value: 45 },
    { time: '04:00', value: 38 },
    { time: '08:00', value: 62 },
    { time: '12:00', value: 78 },
    { time: '16:00', value: 55 },
    { time: '20:00', value: 42 },
  ];

  const costData = [
    { time: 'Week 1', value: 280 },
    { time: 'Week 2', value: 320 },
    { time: 'Week 3', value: 350 },
    { time: 'Week 4', value: 298 },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">
          Welcome to CloudBuddy
        </h1>
        <p className="text-xl text-white/80">
          Your AI DevOps Sidekick - Automate cloud infrastructure at the speed of thought
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass p-6 text-center">
          <Server className="h-8 w-8 text-blue-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white">{runningResources}</h3>
          <p className="text-white/60">Active Resources</p>
        </div>
        
        <div className="glass p-6 text-center">
          <Workflow className="h-8 w-8 text-green-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white">{activeWorkflows}</h3>
          <p className="text-white/60">Running Workflows</p>
        </div>
        
        <div className="glass p-6 text-center">
          <DollarSign className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white">${monitoring.monthlySpend}</h3>
          <p className="text-white/60">Monthly Spend</p>
        </div>
        
        <div className="glass p-6 text-center">
          <AlertTriangle className="h-8 w-8 text-red-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white">{monitoring.alerts.length}</h3>
          <p className="text-white/60">Active Alerts</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            CPU Usage Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={cpuData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="rgba(255,255,255,0.6)" />
              <YAxis stroke="rgba(255,255,255,0.6)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.8)', 
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#60a5fa" 
                strokeWidth={2}
                dot={{ fill: '#60a5fa' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Weekly Costs
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={costData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="rgba(255,255,255,0.6)" />
              <YAxis stroke="rgba(255,255,255,0.6)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.8)', 
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Zap className="h-5 w-5 mr-2" />
          Recent Alerts
        </h3>
        <div className="space-y-3">
          {monitoring.alerts.map((alert) => (
            <div 
              key={alert.id}
              className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <AlertTriangle 
                  className={`h-5 w-5 ${
                    alert.type === 'warning' ? 'text-yellow-400' : 'text-blue-400'
                  }`} 
                />
                <span className="text-white">{alert.message}</span>
              </div>
              <span className="text-white/60 text-sm">
                {new Date(alert.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 text-center btn-hover cursor-pointer">
          <Cloud className="h-12 w-12 text-blue-400 mx-auto mb-3" />
          <h4 className="text-lg font-semibold text-white mb-2">Quick Deploy</h4>
          <p className="text-white/60">Deploy new resources instantly</p>
        </div>
        
        <div className="glass p-6 text-center btn-hover cursor-pointer">
          <Workflow className="h-12 w-12 text-green-400 mx-auto mb-3" />
          <h4 className="text-lg font-semibold text-white mb-2">Run Workflow</h4>
          <p className="text-white/60">Execute predefined workflows</p>
        </div>
        
        <div className="glass p-6 text-center btn-hover cursor-pointer">
          <Activity className="h-12 w-12 text-purple-400 mx-auto mb-3" />
          <h4 className="text-lg font-semibold text-white mb-2">Health Check</h4>
          <p className="text-white/60">Monitor system health</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;