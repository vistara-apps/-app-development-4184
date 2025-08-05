import React from 'react';
import { useCloud } from '../context/CloudContext';
import { Activity, TrendingUp, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const MonitoringPage = () => {
  const { resources, monitoring } = useCloud();

  const runningResources = resources.filter(r => r.status === 'running');
  const stoppedResources = resources.filter(r => r.status === 'stopped');

  // Sample monitoring data
  const performanceData = [
    { time: '00:00', cpu: 45, memory: 62, network: 23 },
    { time: '04:00', cpu: 38, memory: 58, network: 19 },
    { time: '08:00', cpu: 62, memory: 75, network: 45 },
    { time: '12:00', cpu: 78, memory: 82, network: 67 },
    { time: '16:00', cpu: 55, memory: 69, network: 34 },
    { time: '20:00', cpu: 42, memory: 51, network: 28 },
  ];

  const costBreakdown = [
    { service: 'EC2', cost: 450 },
    { service: 'RDS', cost: 320 },
    { service: 'S3', cost: 89 },
    { service: 'CloudWatch', cost: 45 },
    { service: 'Lambda', cost: 23 },
  ];

  const healthStatus = [
    { name: 'Infrastructure Health', status: 'healthy', score: 98 },
    { name: 'Security Compliance', status: 'warning', score: 85 },
    { name: 'Cost Optimization', status: 'healthy', score: 92 },
    { name: 'Performance', status: 'critical', score: 67 },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-400" />;
      case 'critical': return <XCircle className="h-5 w-5 text-red-400" />;
      default: return <Activity className="h-5 w-5 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <h1 className="text-3xl font-bold text-white">System Monitoring</h1>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass p-6 text-center">
          <Activity className="h-8 w-8 text-green-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white">{runningResources.length}</h3>
          <p className="text-white/60">Healthy Resources</p>
        </div>
        
        <div className="glass p-6 text-center">
          <AlertTriangle className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white">{monitoring.alerts.length}</h3>
          <p className="text-white/60">Active Alerts</p>
        </div>
        
        <div className="glass p-6 text-center">
          <TrendingUp className="h-8 w-8 text-blue-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white">98.5%</h3>
          <p className="text-white/60">Uptime</p>
        </div>
        
        <div className="glass p-6 text-center">
          <XCircle className="h-8 w-8 text-red-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white">{stoppedResources.length}</h3>
          <p className="text-white/60">Offline Resources</p>
        </div>
      </div>

      {/* Health Status */}
      <div className="glass p-6">
        <h2 className="text-2xl font-semibold text-white mb-4">Health Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {healthStatus.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div className="flex items-center space-x-3">
                {getStatusIcon(item.status)}
                <span className="text-white font-medium">{item.name}</span>
              </div>
              <div className="text-right">
                <div className="text-white font-bold">{item.score}%</div>
                <div className="w-20 bg-white/10 rounded-full h-2 mt-1">
                  <div
                    className={`h-2 rounded-full ${
                      item.status === 'healthy' ? 'bg-green-400' :
                      item.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                    }`}
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Performance Metrics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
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
              <Line type="monotone" dataKey="cpu" stroke="#60a5fa" name="CPU %" />
              <Line type="monotone" dataKey="memory" stroke="#10b981" name="Memory %" />
              <Line type="monotone" dataKey="network" stroke="#f59e0b" name="Network %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Cost Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={costBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="service" stroke="rgba(255,255,255,0.6)" />
              <YAxis stroke="rgba(255,255,255,0.6)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.8)', 
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="cost" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="glass p-6">
        <h2 className="text-2xl font-semibold text-white mb-4">Recent Alerts</h2>
        <div className="space-y-3">
          {monitoring.alerts.map((alert) => (
            <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertTriangle 
                  className={`h-5 w-5 ${
                    alert.type === 'warning' ? 'text-yellow-400' : 'text-blue-400'
                  }`} 
                />
                <div>
                  <span className="text-white">{alert.message}</span>
                  <div className="text-white/60 text-sm mt-1">
                    {new Date(alert.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                  Acknowledge
                </button>
                <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                  Resolve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resource Status */}
      <div className="glass p-6">
        <h2 className="text-2xl font-semibold text-white mb-4">Resource Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resources.map((resource) => (
            <div key={resource.id} className="p-4 bg-white/5 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-white">{resource.name}</h4>
                <div className={`w-3 h-3 rounded-full ${
                  resource.status === 'running' ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
              </div>
              <div className="text-white/60 text-sm">{resource.type}</div>
              {resource.status === 'running' && (
                <div className="mt-3 space-y-2">
                  <div className="text-xs text-white/60">CPU: {resource.cpu}%</div>
                  <div className="w-full bg-white/10 rounded-full h-1">
                    <div
                      className="bg-blue-400 h-1 rounded-full"
                      style={{ width: `${resource.cpu}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-white/60">Memory: {resource.memory}%</div>
                  <div className="w-full bg-white/10 rounded-full h-1">
                    <div
                      className="bg-green-400 h-1 rounded-full"
                      style={{ width: `${resource.memory}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MonitoringPage;