import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Workflows from './pages/Workflows';
import Resources from './pages/Resources';
import MonitoringPage from './pages/Monitoring';
import AIAssistant from './pages/AIAssistant';
import PricingPage from './pages/Pricing';
import { CloudProvider } from './context/CloudContext';

function App() {
  return (
    <CloudProvider>
      <Router>
        <div className="min-h-screen">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/workflows" element={<Workflows />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/monitoring" element={<MonitoringPage />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/pricing" element={<PricingPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CloudProvider>
  );
}

export default App;