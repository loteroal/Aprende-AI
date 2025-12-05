import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Glossary from './pages/Glossary';
import Games from './pages/Games';
import QA from './pages/QA';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="aprende" element={<Glossary />} />
          <Route path="juega" element={<Games />} />
          <Route path="preguntas" element={<QA />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
