import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ChargeProvider } from './context/ChargeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { StationDetails } from './pages/StationDetails';

export default function App() {
  return (
    <Router>
      <ChargeProvider>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 selection:bg-[#7CFF3B] selection:text-slate-950 font-sans">
          
          {/* Top Sticky Apple/Tesla Navbar */}
          <Navbar />

          {/* Main Container Content */}
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/station-details" element={<StationDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Premium Footer */}
          <Footer />

        </div>
      </ChargeProvider>
    </Router>
  );
}
