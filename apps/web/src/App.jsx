
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'sonner';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import TeamPage from './pages/TeamPage.jsx';
import DiagnosticsPage from './pages/DiagnosticsPage.jsx';
import ResourcesPage from './pages/ResourcesPage.jsx';
import DoctorsPage from './pages/DoctorsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/diagnostics" element={<DiagnosticsPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
            <div className="text-center max-w-md px-4">
              <h1 className="text-5xl font-bold text-primary mb-4 tracking-tight">404</h1>
              <p className="text-xl font-medium mb-2">Page Not Found</p>
              <p className="text-muted-foreground mb-8">The requested medical resource or page could not be located on our server.</p>
              <a href="/" className="inline-flex h-10 items-center justify-center rounded-sm bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
                Return to Homepage
              </a>
            </div>
          </div>
        } />
      </Routes>
      <Toaster position="bottom-right" />
    </Router>
  );
}

export default App;
