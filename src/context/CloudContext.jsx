import React, { createContext, useContext, useState } from 'react';

const CloudContext = createContext();

export const useCloud = () => {
  const context = useContext(CloudContext);
  if (!context) {
    throw new Error('useCloud must be used within a CloudProvider');
  }
  return context;
};

export const CloudProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'E-commerce Platform',
      description: 'Main production environment',
      provider: 'AWS',
      region: 'us-east-1',
      status: 'running',
      resources: 12,
      lastUpdated: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      name: 'Analytics Pipeline',
      description: 'Data processing workflow',
      provider: 'GCP',
      region: 'us-central1',
      status: 'stopped',
      resources: 8,
      lastUpdated: '2024-01-14T15:45:00Z'
    }
  ]);

  const [workflows, setWorkflows] = useState([
    {
      id: 1,
      name: 'Auto Scale Web Servers',
      description: 'Automatically scale web servers based on CPU usage',
      projectId: 1,
      status: 'active',
      triggers: ['CPU > 80%', 'Memory > 90%'],
      lastRun: '2024-01-15T08:15:00Z',
      nextRun: '2024-01-15T12:15:00Z'
    },
    {
      id: 2,
      name: 'Database Backup',
      description: 'Daily backup of production database',
      projectId: 1,
      status: 'active',
      triggers: ['Daily at 2:00 AM'],
      lastRun: '2024-01-15T02:00:00Z',
      nextRun: '2024-01-16T02:00:00Z'
    }
  ]);

  const [resources, setResources] = useState([
    {
      id: 1,
      name: 'web-server-01',
      type: 'EC2 Instance',
      provider: 'AWS',
      region: 'us-east-1',
      status: 'running',
      projectId: 1,
      cpu: 45,
      memory: 62,
      cost: 156.23
    },
    {
      id: 2,
      name: 'prod-database',
      type: 'RDS MySQL',
      provider: 'AWS',
      region: 'us-east-1',
      status: 'running',
      projectId: 1,
      cpu: 23,
      memory: 78,
      cost: 89.45
    },
    {
      id: 3,
      name: 'analytics-cluster',
      type: 'GKE Cluster',
      provider: 'GCP',
      region: 'us-central1',
      status: 'stopped',
      projectId: 2,
      cpu: 0,
      memory: 0,
      cost: 0
    }
  ]);

  const [monitoring, setMonitoring] = useState({
    totalResources: 20,
    activeWorkflows: 8,
    monthlySpend: 1247.85,
    alerts: [
      {
        id: 1,
        type: 'warning',
        message: 'High CPU usage detected on web-server-01',
        timestamp: '2024-01-15T09:30:00Z'
      },
      {
        id: 2,
        type: 'info',
        message: 'Database backup completed successfully',
        timestamp: '2024-01-15T02:15:00Z'
      }
    ]
  });

  const createProject = (project) => {
    const newProject = {
      ...project,
      id: projects.length + 1,
      status: 'pending',
      resources: 0,
      lastUpdated: new Date().toISOString()
    };
    setProjects([...projects, newProject]);
    return newProject;
  };

  const createWorkflow = (workflow) => {
    const newWorkflow = {
      ...workflow,
      id: workflows.length + 1,
      status: 'active',
      lastRun: null,
      nextRun: null
    };
    setWorkflows([...workflows, newWorkflow]);
    return newWorkflow;
  };

  const createResource = (resource) => {
    const newResource = {
      ...resource,
      id: resources.length + 1,
      status: 'pending',
      cpu: 0,
      memory: 0,
      cost: 0
    };
    setResources([...resources, newResource]);
    return newResource;
  };

  const executeWorkflow = (workflowId) => {
    setWorkflows(workflows.map(w => 
      w.id === workflowId 
        ? { ...w, lastRun: new Date().toISOString(), status: 'running' }
        : w
    ));
    
    // Simulate workflow completion
    setTimeout(() => {
      setWorkflows(prev => prev.map(w => 
        w.id === workflowId 
          ? { ...w, status: 'active' }
          : w
      ));
    }, 3000);
  };

  const value = {
    projects,
    workflows,
    resources,
    monitoring,
    createProject,
    createWorkflow,
    createResource,
    executeWorkflow,
    setProjects,
    setWorkflows,
    setResources
  };

  return (
    <CloudContext.Provider value={value}>
      {children}
    </CloudContext.Provider>
  );
};