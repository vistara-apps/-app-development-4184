import React, { useState } from 'react';
import { useCloud } from '../context/CloudContext';
import { Plus, Server, Database, HardDrive, Network, Cpu, MemoryStick } from 'lucide-react';

const Resources = () => {
  const { resources, projects, createResource } = useCloud();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'EC2 Instance',
    provider: 'AWS',
    region: 'us-east-1',
    projectId: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const resourceData = {
      ...formData,
      projectId: parseInt(formData.projectId)
    };
    createResource(resourceData);
    setFormData({
      name: '',
      type: 'EC2 Instance',
      provider: 'AWS',
      region: 'us-east-1',
      projectId: ''
    });
    setShowCreateForm(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'bg-green-500';
      case 'stopped': return 'bg-red-500';
      case 'pending': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getResourceIcon = (type) => {
    if (type.includes('Database') || type.includes('RDS')) {
      return <Database className="h-6 w-6" />;
    } else if (type.includes('Storage') || type.includes('S3')) {
      return <HardDrive className="h-6 w-6" />;
    } else if (type.includes('Network') || type.includes('VPC')) {
      return <Network className="h-6 w-6" />;
    }
    return <Server className="h-6 w-6" />;
  };

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown Project';
  };

  const resourceTypes = [
    'EC2 Instance',
    'RDS MySQL',
    'RDS PostgreSQL',
    'S3 Bucket',
    'Lambda Function',
    'ECS Service',
    'GKE Cluster',
    'Compute Engine VM',
    'Cloud SQL',
    'Azure VM',
    'Azure Database'
  ];

  const providers = ['AWS', 'GCP', 'Azure', 'DigitalOcean'];
  const regions = {
    AWS: ['us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1'],
    GCP: ['us-central1', 'us-east1', 'europe-west1', 'asia-southeast1'],
    Azure: ['eastus', 'westus2', 'westeurope', 'southeastasia'],
    DigitalOcean: ['nyc1', 'sfo2', 'lon1', 'sgp1']
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Cloud Resources</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
        >
          <Plus className="h-5 w-5" />
          <span>Add Resource</span>
        </button>
      </div>

      {/* Create Resource Form */}
      {showCreateForm && (
        <div className="glass p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Add New Resource</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Resource Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-blue-400 focus:outline-none"
                  placeholder="Enter resource name"
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-2">Resource Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-blue-400 focus:outline-none"
                >
                  {resourceTypes.map(type => (
                    <option key={type} value={type} className="bg-gray-800">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-white mb-2">Cloud Provider</label>
                <select
                  value={formData.provider}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    provider: e.target.value,
                    region: regions[e.target.value][0]
                  })}
                  className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-blue-400 focus:outline-none"
                >
                  {providers.map(provider => (
                    <option key={provider} value={provider} className="bg-gray-800">
                      {provider}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white mb-2">Region</label>
                <select
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-blue-400 focus:outline-none"
                >
                  {regions[formData.provider].map(region => (
                    <option key={region} value={region} className="bg-gray-800">
                      {region}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white mb-2">Project</label>
                <select
                  value={formData.projectId}
                  onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-blue-400 focus:outline-none"
                  required
                >
                  <option value="" className="bg-gray-800">Select a project</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id} className="bg-gray-800">
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
              >
                Create Resource
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <div key={resource.id} className="glass p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-blue-400">
                  {getResourceIcon(resource.type)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{resource.name}</h3>
                  <p className="text-white/60 text-sm">{resource.type}</p>
                </div>
              </div>
              <div className={`w-3 h-3 rounded-full ${getStatusColor(resource.status)}`}></div>
            </div>

            <div className="space-y-2">
              <div className="text-white/60 text-sm">
                {resource.provider} • {resource.region}
              </div>
              <div className="text-blue-400 text-sm">
                {getProjectName(resource.projectId)}
              </div>
              {resource.cost > 0 && (
                <div className="text-green-400 font-medium">
                  ${resource.cost}/month
                </div>
              )}
            </div>

            {resource.status === 'running' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Cpu className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">CPU</span>
                  </div>
                  <span className="text-white text-sm">{resource.cpu}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className="bg-blue-400 h-2 rounded-full"
                    style={{ width: `${resource.cpu}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MemoryStick className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">Memory</span>
                  </div>
                  <span className="text-white text-sm">{resource.memory}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className="bg-green-400 h-2 rounded-full"
                    style={{ width: `${resource.memory}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="flex space-x-2">
              {resource.status === 'stopped' ? (
                <button className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg hover:bg-green-700 transition-colors btn-hover">
                  Start
                </button>
              ) : (
                <button className="flex-1 bg-red-600 text-white py-2 px-3 rounded-lg hover:bg-red-700 transition-colors btn-hover">
                  Stop
                </button>
              )}
              <button className="bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors btn-hover">
                Monitor
              </button>
            </div>
          </div>
        ))}
      </div>

      {resources.length === 0 && !showCreateForm && (
        <div className="text-center py-12">
          <Server className="h-16 w-16 text-white/30 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No resources yet</h3>
          <p className="text-white/60 mb-6">Add your first cloud resource to start monitoring</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
          >
            Add Your First Resource
          </button>
        </div>
      )}
    </div>
  );
};

export default Resources;