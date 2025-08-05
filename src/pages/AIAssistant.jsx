import React, { useState } from 'react';
import { Bot, Send, Lightbulb, Zap, Cloud, Terminal } from 'lucide-react';
import OpenAI from 'openai';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m CloudBuddy AI, your DevOps assistant. I can help you with cloud provisioning, infrastructure management, and automation workflows. What would you like to do today?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  const quickCommands = [
    {
      title: 'Provision EC2 Instance',
      description: 'Create a new AWS EC2 instance',
      icon: <Cloud className="h-5 w-5" />,
      prompt: 'Help me provision a new EC2 instance for a web application'
    },
    {
      title: 'Auto-scaling Setup',
      description: 'Configure auto-scaling for my application',
      icon: <Zap className="h-5 w-5" />,
      prompt: 'Set up auto-scaling rules for my application based on CPU and memory usage'
    },
    {
      title: 'Database Optimization',
      description: 'Optimize database performance',
      icon: <Lightbulb className="h-5 w-5" />,
      prompt: 'Analyze and suggest optimizations for my database performance'
    },
    {
      title: 'CI/CD Pipeline',
      description: 'Create deployment pipeline',
      icon: <Terminal className="h-5 w-5" />,
      prompt: 'Help me set up a CI/CD pipeline for automated deployment'
    }
  ];

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: message
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: `You are CloudBuddy AI, an expert DevOps assistant specializing in cloud infrastructure management and automation. You help users with:
            
            1. Cloud provisioning (AWS, GCP, Azure)
            2. Infrastructure as Code
            3. Monitoring and alerting
            4. Auto-scaling and optimization
            5. CI/CD pipelines
            6. Security best practices
            7. Cost optimization
            
            Provide practical, actionable advice with specific commands, configurations, or step-by-step instructions when appropriate. Keep responses concise but comprehensive.`
          },
          {
            role: 'user',
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });

      const aiResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: completion.choices[0].message.content
      };

      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error('Error calling AI:', error);
      const errorMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: 'I apologize, but I encountered an error processing your request. Please try again or contact support if the issue persists.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickCommand = (prompt) => {
    handleSendMessage(prompt);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center space-x-3">
        <Bot className="h-8 w-8 text-blue-400" />
        <h1 className="text-3xl font-bold text-white">AI Assistant</h1>
      </div>

      {/* Quick Commands */}
      <div className="glass p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Quick Commands</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickCommands.map((command, index) => (
            <button
              key={index}
              onClick={() => handleQuickCommand(command.prompt)}
              className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-200 btn-hover text-left"
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="text-blue-400">
                  {command.icon}
                </div>
                <h3 className="font-medium text-white">{command.title}</h3>
              </div>
              <p className="text-white/60 text-sm">{command.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="glass overflow-hidden">
        {/* Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-3xl p-4 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/10 text-white'
                }`}
              >
                {message.type === 'bot' && (
                  <div className="flex items-center space-x-2 mb-2">
                    <Bot className="h-5 w-5 text-blue-400" />
                    <span className="text-blue-400 font-medium">CloudBuddy AI</span>
                  </div>
                )}
                <div className="whitespace-pre-wrap">{message.content}</div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white/10 text-white p-4 rounded-lg max-w-3xl">
                <div className="flex items-center space-x-2 mb-2">
                  <Bot className="h-5 w-5 text-blue-400" />
                  <span className="text-blue-400 font-medium">CloudBuddy AI</span>
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-white/20 p-6">
          <form onSubmit={handleSubmit} className="flex space-x-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me anything about cloud infrastructure, DevOps, or automation..."
              className="flex-1 p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-blue-400 focus:outline-none"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed btn-hover"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {/* AI Capabilities */}
      <div className="glass p-6">
        <h2 className="text-xl font-semibold text-white mb-4">What I Can Help You With</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <h3 className="font-medium text-white">Infrastructure Management</h3>
            <ul className="text-white/60 text-sm space-y-1">
              <li>• Cloud resource provisioning</li>
              <li>• Infrastructure as Code</li>
              <li>• Multi-cloud strategies</li>
              <li>• Resource optimization</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-medium text-white">Automation & Monitoring</h3>
            <ul className="text-white/60 text-sm space-y-1">
              <li>• Workflow automation</li>
              <li>• Monitoring setup</li>
              <li>• Alert configuration</li>
              <li>• Self-healing systems</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-medium text-white">Best Practices</h3>
            <ul className="text-white/60 text-sm space-y-1">
              <li>• Security configurations</li>
              <li>• Cost optimization</li>
              <li>• Performance tuning</li>
              <li>• Disaster recovery</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;