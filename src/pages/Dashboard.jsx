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
  Zap,
  ArrowRight
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../components/ui/Card';
import StatCard from '../components/ui/StatCard';
import Button from '../components/ui/Button';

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
    <div className="space-y-12 animate-fadeIn">
      {/* Enhanced Hero Section */}
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="heading-1 text-gradient">
            Welcome to CloudBuddy
          </h1>
          <p className="body-large max-w-2xl mx-auto">
            Your AI DevOps Sidekick - Automate cloud infrastructure at the speed of thought
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="primary" 
            size="lg" 
            icon={Cloud}
            className="min-w-[200px]"
          >
            Quick Deploy
          </Button>
          <Button 
            variant="secondary" 
            size="lg" 
            icon={ArrowRight}
            iconPosition="right"
            className="min-w-[200px]"
          >
            View Projects
          </Button>
        </div>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Server}
          title="Active Resources"
          value={runningResources}
          iconColor="text-blue-400"
          trend="+12%"
          trendDirection="up"
          subtitle="vs last month"
        />
        
        <StatCard
          icon={Workflow}
          title="Running Workflows"
          value={activeWorkflows}
          iconColor="text-green-400"
          trend="+8%"
          trendDirection="up"
          subtitle="vs last month"
        />
        
        <StatCard
          icon={DollarSign}
          title="Monthly Spend"
          value={`$${monitoring.monthlySpend}`}
          iconColor="text-yellow-400"
          trend="-5%"
          trendDirection="down"
          subtitle="vs last month"
        />
        
        <StatCard
          icon={AlertTriangle}
          title="Active Alerts"
          value={monitoring.alerts.length}
          iconColor="text-red-400"
          trend="2 new"
          trendDirection="neutral"
          subtitle="in last 24h"
        />
      </div>

      {/* Enhanced Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card variant="enhanced" padding="lg">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="heading-5 flex items-center gap-3">
                <Activity className="h-6 w-6 text-blue-400" />
                CPU Usage Trend
              </h3>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                <span className="body-small">Average: 55%</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={cpuData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="time" 
                  stroke="rgba(255,255,255,0.6)" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.6)" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(0,0,0,0.9)', 
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#60a5fa" 
                  strokeWidth={3}
                  dot={{ fill: '#60a5fa', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#60a5fa', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card variant="enhanced" padding="lg">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="heading-5 flex items-center gap-3">
                <TrendingUp className="h-6 w-6 text-green-400" />
                Weekly Costs
              </h3>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="body-small">Total: $1,248</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={costData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="time" 
                  stroke="rgba(255,255,255,0.6)" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.6)" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(0,0,0,0.9)', 
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Enhanced Recent Activity */}
      <Card variant="enhanced" padding="lg">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="heading-5 flex items-center gap-3">
              <Zap className="h-6 w-6 text-yellow-400" />
              Recent Alerts
            </h3>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>
          
          <div className="space-y-4">
            {monitoring.alerts.map((alert) => (
              <div 
                key={alert.id}
                className="flex items-center justify-between p-4 glass-card hover:bg-white/10 transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-full ${
                    alert.type === 'warning' 
                      ? 'bg-yellow-400/20 text-yellow-400' 
                      : 'bg-blue-400/20 text-blue-400'
                  }`}>
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="body-normal">{alert.message}</span>
                    <div className="flex items-center gap-2">
                      <span className="caption">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        alert.type === 'warning' 
                          ? 'bg-yellow-400/20 text-yellow-400' 
                          : 'bg-blue-400/20 text-blue-400'
                      }`}>
                        {alert.type}
                      </span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Resolve
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Enhanced Quick Actions */}
      <div className="space-y-6">
        <h2 className="heading-3 text-center">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="enhanced" className="text-center group cursor-pointer">
            <div className="space-y-4">
              <div className="p-4 bg-blue-400/20 rounded-full w-fit mx-auto group-hover:bg-blue-400/30 transition-colors">
                <Cloud className="h-8 w-8 text-blue-400" />
              </div>
              <div className="space-y-2">
                <h4 className="heading-5">Quick Deploy</h4>
                <p className="body-small">Deploy new resources instantly with AI assistance</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full">
                Get Started
              </Button>
            </div>
          </Card>
          
          <Card variant="enhanced" className="text-center group cursor-pointer">
            <div className="space-y-4">
              <div className="p-4 bg-green-400/20 rounded-full w-fit mx-auto group-hover:bg-green-400/30 transition-colors">
                <Workflow className="h-8 w-8 text-green-400" />
              </div>
              <div className="space-y-2">
                <h4 className="heading-5">Run Workflow</h4>
                <p className="body-small">Execute predefined workflows and automations</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full">
                Browse Workflows
              </Button>
            </div>
          </Card>
          
          <Card variant="enhanced" className="text-center group cursor-pointer">
            <div className="space-y-4">
              <div className="p-4 bg-purple-400/20 rounded-full w-fit mx-auto group-hover:bg-purple-400/30 transition-colors">
                <Activity className="h-8 w-8 text-purple-400" />
              </div>
              <div className="space-y-2">
                <h4 className="heading-5">Health Check</h4>
                <p className="body-small">Monitor system health and performance metrics</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full">
                View Status
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
