import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home/Home';
import { Features } from './pages/Features/Features';
import { Solutions } from './pages/Solutions/Solutions';
import { Pricing } from './pages/Pricing/Pricing';
import { About } from './pages/About/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;
