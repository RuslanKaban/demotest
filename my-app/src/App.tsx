import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Registration from './assets/pages/registration/Registration';
import Login from './assets/pages/login/Login';
import Creation from './assets/pages/creation/Creation';
import Formation from './assets/pages/formation/Formation';
import Admin from './assets/pages/admin/Admin';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/creation" element={<Creation />} />
        <Route path="/formation" element={<Formation />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
};

export default App;