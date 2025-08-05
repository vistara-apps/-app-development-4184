import React, { useState, useEffect } from 'react';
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
  ArrowRight,
  Brain,
  Cpu,
  Database,
  Shield,
  Sparkles,
  MessageSquare,
  Play,
  Pause,
  BarChart3,
  Globe,
  Layers
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Card from '../components/ui/Card';
import StatCard from '../components/ui/StatCard';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const { projects, workflows, resources, monitoring } = useCloud();
  const [aiInsights, setAiInsights] = useState([]);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');

  const runningResources = resources.filter(r => r.status === 'running').length;
  const activeWorkflows = workflows.filter(w => w.status === 'active').length;

  // Enhanced data with AI predictions
  const performanceData = [
    { time: '00:00', cpu: 45, memory: 62, prediction: 48, anomaly: false },
    { time: '04:00', cpu: 38, memory: 55, prediction: 42, anomaly: false },
    { time: '08:00', cpu: 62, memory: 78, prediction: 58, anomaly: true },
    { time: '12:00', cpu: 78, memory: 85, prediction: 72, anomaly: false },
    { time: '16:00', cpu: 55, memory: 68, prediction: 60, anomaly: false },
    { time: '20:00', cpu: 42, memory: 52, prediction: 45, anomaly: false },
  ];

  const costOptimizationData = [
    { time: 'Week 1', actual: 280, optimized: 245, savings: 35 },
    { time: 'Week 2', actual: 320, optimized: 275, savings: 45 },
    { time: 'Week 3', actual: 350, optimized: 295, savings: 55 },
    { time: 'Week 4', actual: 298, optimized: 260, savings: 38 },
  ];

  // AI-driven insights simulation
  useEffect(() => {
    const generateAiInsights = () => {
      setIsAiThinking(true);
      setTimeout(() => {
        setAiInsights([
          {
            id: 1,
            type: 'optimization',
            title: 'Cost Optimization Opportunity',
            message: 'AI detected 23% cost reduction potential by rightsizing EC2 instances',
            confidence: 94,
            impact: 'high',
            action: 'Optimize Now'
          },
          {
            id: 2,
            type: 'security',
            title: 'Security Enhancement',
            message: 'Recommend enabling AWS GuardDuty for advanced threat detection',
            confidence: 87,
            impact: 'medium',
            action: 'Enable Security'
          },
          {
            id: 3,
            type: 'performance',
            title: 'Performance Prediction',
            message: 'Traffic spike predicted in 2 hours. Auto-scaling recommended',
            confidence: 91,
            impact: 'high',
            action: 'Configure Auto-scaling'
          }
        ]);
        setIsAiThinking(false);
      }, 2000);
    };

    generateAiInsights();
    const interval = setInterval(generateAiInsights, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* AI-Driven Hero Section */}
      <div className="relative">
        <div className="text-center space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-500/30">
                <Brain className="h-8 w-8 text-purple-400" />
              </div>
              <h1 className="heading-1">
                <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  CloudBuddy AI
                </span>
              </h1>
            </div>
            <p className="body-large max-w-3xl mx-auto text-gray-300">
              Your intelligent DevOps companion powered by advanced AI. Automate, optimize, and scale your cloud infrastructure with unprecedented intelligence.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="primary" 
              size="lg" 
              icon={Sparkles}
              className="min-w-[220px] bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              Ask AI Assistant
            </Button>
            <Button 
              variant="secondary" 
              size="lg" 
              icon={Play}
              className="min-w-[220px]"
            >
              Auto-Optimize Now
            </Button>
          </div>
        </div>
      </div>

      {/* AI Insights Panel */}
      <Card variant="enhanced" padding="lg" className="border border-purple-500/20">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/20">
                <Brain className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="heading-5">AI Insights & Recommendations</h3>
                <p className="body-small">Real-time intelligence from your infrastructure</p>
              </div>
            </div>
            {isAiThinking && (
              <div className="flex items-center gap-2 text-purple-400">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-sm">AI analyzing...</span>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiInsights.map((insight) => (
              <div key={insight.id} className="glass-card p-4 space-y-3 border border-white/10">
                <div className="flex items-start justify-between">
                  <div className={`p-2 rounded-lg ${
                    insight.type === 'optimization' ? 'bg-green-500/20 text-green-400' :
                    insight.type === 'security' ? 'bg-red-500/20 text-red-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {insight.type === 'optimization' ? <TrendingUp className="h-4 w-4" /> :
                     insight.type === 'security' ? <Shield className="h-4 w-4" /> :
                     <Activity className="h-4 w-4" />}
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Confidence</div>
                    <div className="text-sm font-semibold text-white">{insight.confidence}%</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-white text-sm">{insight.title}</h4>
                  <p className="text-xs text-gray-300">{insight.message}</p>
                </div>
                <Button variant="ghost" size="sm" className="w-full text-xs">
                  {insight.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Card>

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

      {/* AI-Enhanced Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card variant="enhanced" padding="lg" className="border border-blue-500/20">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/20">
                  <Cpu className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="heading-5">Performance Analytics</h3>
                  <p className="body-small">AI-powered predictions & anomaly detection</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span>Actual</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span>AI Prediction</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="predictionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="cpu"
                  stroke="#60a5fa"
                  fillOpacity={1}
                  fill="url(#cpuGradient)"
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="prediction" 
                  stroke="#a855f7" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card variant="enhanced" padding="lg" className="border border-green-500/20">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/20">
                  <DollarSign className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <h3 className="heading-5">Cost Optimization</h3>
                  <p className="body-small">AI-driven savings recommendations</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">Potential Savings</div>
                <div className="text-lg font-bold text-green-400">$173/week</div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={costOptimizationData}>
                <defs>
                  <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="optimizedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#ef4444"
                  fillOpacity={1}
                  fill="url(#actualGradient)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="optimized"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#optimizedGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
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

      {/* AI-Powered Quick Actions */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="heading-3">AI-Powered Actions</h2>
          <p className="body-normal text-gray-400">Let AI handle your infrastructure management</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card variant="enhanced" className="text-center group cursor-pointer hover:border-purple-500/30 transition-all duration-300">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full w-fit mx-auto group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-all duration-300">
                <MessageSquare className="h-8 w-8 text-purple-400" />
              </div>
              <div className="space-y-2">
                <h4 className="heading-5">AI Chat</h4>
                <p className="body-small">Ask AI anything about your infrastructure</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full group-hover:bg-purple-500/10">
                Start Conversation
              </Button>
            </div>
          </Card>
          
          <Card variant="enhanced" className="text-center group cursor-pointer hover:border-green-500/30 transition-all duration-300">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full w-fit mx-auto group-hover:from-green-500/30 group-hover:to-emerald-500/30 transition-all duration-300">
                <Sparkles className="h-8 w-8 text-green-400" />
              </div>
              <div className="space-y-2">
                <h4 className="heading-5">Auto-Optimize</h4>
                <p className="body-small">Let AI optimize your resources automatically</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full group-hover:bg-green-500/10">
                Enable Auto-Pilot
              </Button>
            </div>
          </Card>
          
          <Card variant="enhanced" className="text-center group cursor-pointer hover:border-blue-500/30 transition-all duration-300">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full w-fit mx-auto group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all duration-300">
                <BarChart3 className="h-8 w-8 text-blue-400" />
              </div>
              <div className="space-y-2">
                <h4 className="heading-5">Predictive Analytics</h4>
                <p className="body-small">AI-powered forecasting and insights</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full group-hover:bg-blue-500/10">
                View Predictions
              </Button>
            </div>
          </Card>
          
          <Card variant="enhanced" className="text-center group cursor-pointer hover:border-orange-500/30 transition-all duration-300">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full w-fit mx-auto group-hover:from-orange-500/30 group-hover:to-red-500/30 transition-all duration-300">
                <Shield className="h-8 w-8 text-orange-400" />
              </div>
              <div className="space-y-2">
                <h4 className="heading-5">Security Scan</h4>
                <p className="body-small">AI-driven security analysis and recommendations</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full group-hover:bg-orange-500/10">
                Run Security Audit
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* AI Assistant Chat Interface */}
      <Card variant="enhanced" padding="lg" className="border border-cyan-500/20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/20">
              <MessageSquare className="h-6 w-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="heading-5">AI Assistant</h3>
              <p className="body-small">Ask me anything about your cloud infrastructure</p>
            </div>
          </div>
          
          <div className="bg-black/20 rounded-lg p-4 space-y-4 min-h-[200px]">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-cyan-500/20 flex-shrink-0">
                <Brain className="h-4 w-4 text-cyan-400" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-300">
                  Hello! I'm your AI DevOps assistant. I can help you with:
                </p>
                <ul className="text-xs text-gray-400 space-y-1 ml-4">
                  <li>• Optimizing resource costs and performance</li>
                  <li>• Predicting infrastructure needs</li>
                  <li>• Security recommendations and compliance</li>
                  <li>• Automated workflow suggestions</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <input 
              type="text" 
              placeholder="Ask AI about your infrastructure..." 
              className="flex-1 glass-card px-4 py-3 text-white placeholder-gray-400 border border-white/20 rounded-lg focus:border-cyan-400 focus:outline-none"
            />
            <Button variant="primary" className="bg-gradient-to-r from-cyan-600 to-blue-600">
              <Sparkles className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
