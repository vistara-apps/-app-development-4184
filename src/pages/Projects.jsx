import React, { useState } from 'react';
import { useCloud } from '../context/CloudContext';
import { Plus, Settings, Play, Pause, Trash2, Cloud } from 'lucide-react';

const Projects = () => {
  const { projects, createProject } = useCloud();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    provider: 'AWS',
    region: 'us-east-1'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createProject(formData);
    setFormData({ name: '', description: '', provider: 'AWS', region: 'us-east-1' });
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
        <h1 className="text-3xl font-bold text-white">Projects</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
        >
          <Plus className="h-5 w-5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Create Project Form */}
      {showCreateForm && (
        <div className="glass p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Create New Project</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Project Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-blue-400 focus:outline-none"
                  placeholder="Enter project name"
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-2">Cloud Provider</label>
                <select
                  value={formData.provider}
                  onChange={(e) => setFormData({ ...formData, provider: e.target.value, region: regions[e.target.value][0] })}
                  className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-blue-400 focus:outline-none"
                >
                  {providers.map(provider => (
                    <option key={provider} value={provider} className="bg-gray-800">
                      {provider}
                    </option>
                  ))}
                </select>
              </div>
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
              <label className="block text-white mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-blue-400 focus:outline-none"
                rows="3"
                placeholder="Enter project description"
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
              >
                Create Project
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="glass p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                <p className="text-white/60 mt-1">{project.description}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${getStatusColor(project.status)}`}></div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Cloud className="h-4 w-4 text-blue-400" />
                <span className="text-white">{project.provider}</span>
                <span className="text-white/60">({project.region})</span>
              </div>
              <div className="text-white/60">
                {project.resources} resources • Last updated: {new Date(project.lastUpdated).toLocaleDateString()}
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg hover:bg-green-700 transition-colors btn-hover flex items-center justify-center space-x-1">
                <Play className="h-4 w-4" />
                <span>Deploy</span>
              </button>
              <button className="bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors btn-hover">
                <Settings className="h-4 w-4" />
              </button>
              <button className="bg-red-600 text-white py-2 px-3 rounded-lg hover:bg-red-700 transition-colors btn-hover">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && !showCreateForm && (
        <div className="text-center py-12">
          <Cloud className="h-16 w-16 text-white/30 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No projects yet</h3>
          <p className="text-white/60 mb-6">Create your first project to get started with CloudBuddy</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
          >
            Create Your First Project
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;