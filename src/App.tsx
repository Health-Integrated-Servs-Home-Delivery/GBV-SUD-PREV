import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Modules from './pages/Modules';
import Resources from './pages/Resources';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>© 2025 Health-Integrated Services Home Delivery · GBV-SUD-PREV Facilitator Training Platform</p>
          <p className="footer-note">
            NQF Level 5 Accredited · Trauma-Informed · Rights-Based
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
