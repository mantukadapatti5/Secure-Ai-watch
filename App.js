import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LiveFeed from './pages/LiveFeed';
import RecordedEvents from './pages/RecordedEvents';
import HelpPage from './pages/HelpPage';
import Login from './pages/Login';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LiveFeed />} />
            <Route path="/live-feed" element={<LiveFeed />} />
            <Route path="/recorded-events" element={<RecordedEvents />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

