import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

import { Home } from './pages/Home';
import { After10th } from './pages/After10th';
import { After12th } from './pages/After12th';
import { Scholarships } from './pages/Scholarships';
import { Schemes } from './pages/Schemes';
import { Colleges } from './pages/Colleges';
import { About } from './pages/About';
import { PolytechnicITI } from './pages/PolytechnicITI';
import { Roadmaps } from './pages/Roadmaps';
import { SearchResults } from './pages/SearchResults';
import { Wizard } from './pages/Wizard';
import { Sources } from './pages/Sources';
import { Dashboard } from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="after-10th" element={<After10th />} />
          <Route path="after-12th" element={<After12th />} />
          <Route path="scholarships" element={<Scholarships />} />
          <Route path="schemes" element={<Schemes />} />
          <Route path="colleges" element={<Colleges />} />
          <Route path="about" element={<About />} />
          <Route path="polytechnic-iti" element={<PolytechnicITI />} />
          <Route path="roadmaps" element={<Roadmaps />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="wizard" element={<Wizard />} />
          <Route path="sources" element={<Sources />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
