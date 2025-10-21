import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TemplateSelection from './components/TemplateSelection';
import PortfolioForm from './components/PortfolioForm';
import ProfessionalsList from './components/ProfessionalsList';
import PortfolioPage from './components/PortfolioPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<TemplateSelection />} />
          <Route path="/form/:templateId" element={<PortfolioForm />} />
          <Route path="/professionals" element={<ProfessionalsList />} />
          <Route path="/portfolio/:id" element={<PortfolioPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

