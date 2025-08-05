import React, { useState } from 'react';
import { useCloud } from '../context/CloudContext';
import { Plus, Play, Pause, Settings, Trash2, Clock, Activity } from 'lucide-react';

const Workflows = () => {
  const { workflows, projects, createWorkflow, executeWorkflow } = useCloud();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    projectId: '',
    triggers: [''],
    actions: ['']
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const workflowData = {
      ...formData,
      projectId: parseInt(formData.projectId),
      triggers: formData.triggers.filter(t => t.trim()),
      actions: formData.actions.filter(a => a.trim())
    };
    createWorkflow(workflowData);
    setFormData({
      name: '',
      description: '',
      projectId: '',
      triggers: [''],
      actions: ['']
    });
    setShowCreateForm(false);
  };

  const addTrigger = () => {
    setFormData({
      ...formData,
      triggers: [...formData.triggers, '']
    });
  };

  const removeTrigger = (index) => {
    setFormData({
      ...formData,
      triggers: formData.triggers.filter((_, i) => i !== index)
    });
  };

  const updateTrigger = (index, value) => {
    const newTriggers = [...formData.triggers];
    newTriggers[index] = value;
    setFormData({ ...formData, triggers: newTriggers });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'running': return 'bg-blue-500 animate-pulse';
      case 'failed': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown Project';
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Workflows</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
        >
          <Plus className="h-5 w-5" />
          <span>New Workflow</span>
        </button>
      </div>

      {/* Create Workflow Form */}
      {showCreateForm && (
        <div className="glass p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Create New Workflow</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Workflow Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-blue-400 focus:outline-none"
                  placeholder="Enter workflow name"
                  required
                />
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
            
            <div>
              <label className="block text-white mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-blue-400 focus:outline-none"
                rows="3"
                placeholder="Describe what this workflow does"
              />
            </div>

            <div>
              <label className="block text-white mb-2">Triggers</label>
              {formData.triggers.map((trigger, index) => (
                <div key={index} className="flex space-x-2 mb-2">
                  <input
                    type="text"
                    value={trigger}
                    onChange={(e) => updateTrigger(index, e.target.value)}
                    className="flex-1 p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:border-blue-400 focus:outline-none"
                    placeholder="e.g., CPU > 80%, Daily at 2:00 AM"
                  />
                  {formData.triggers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTrigger(index)}
                      className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addTrigger}
                className="text-blue-400 hover:text-blue-300 text-sm"
              >
                + Add another trigger
              </button>
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
              >
                Create Workflow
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

      {/* Workflows Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {workflows.map((workflow) => (
          <div key={workflow.id} className="glass p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{workflow.name}</h3>
                <p className="text-white/60 mt-1">{workflow.description}</p>
                <p className="text-blue-400 text-sm mt-1">{getProjectName(workflow.projectId)}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${getStatusColor(workflow.status)}`}></div>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="text-white font-medium mb-2">Triggers:</h4>
                <div className="space-y-1">
                  {workflow.triggers.map((trigger, index) => (
                    <div key={index} className="text-sm text-white/80 bg-white/5 px-3 py-1 rounded">
                      {trigger}
                    </div>
                  ))}
                </div>
              </div>

              {workflow.lastRun && (
                <div className="flex items-center space-x-2 text-white/60">
                  <Clock className="h-4 w-4" />
                  <span>Last run: {new Date(workflow.lastRun).toLocaleString()}</span>
                </div>
              )}

              {workflow.nextRun && (
                <div className="flex items-center space-x-2 text-white/60">
                  <Activity className="h-4 w-4" />
                  <span>Next run: {new Date(workflow.nextRun).toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="flex space-x-2">
              <button 
                onClick={() => executeWorkflow(workflow.id)}
                className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg hover:bg-green-700 transition-colors btn-hover flex items-center justify-center space-x-1"
                disabled={workflow.status === 'running'}
              >
                <Play className="h-4 w-4" />
                <span>{workflow.status === 'running' ? 'Running...' : 'Run Now'}</span>
              </button>
              <button className="bg-yellow-600 text-white py-2 px-3 rounded-lg hover:bg-yellow-700 transition-colors btn-hover">
                <Pause className="h-4 w-4" />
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

      {workflows.length === 0 && !showCreateForm && (
        <div className="text-center py-12">
          <Activity className="h-16 w-16 text-white/30 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No workflows yet</h3>
          <p className="text-white/60 mb-6">Create automated workflows to manage your infrastructure</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
          >
            Create Your First Workflow
          </button>
        </div>
      )}
    </div>
  );
};

export default Workflows;