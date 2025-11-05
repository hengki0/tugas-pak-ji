import About from './pages/About'
import Contact from './pages/Contact'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import DataMhs from './pages/Dtmhs';

function App() {
  return (
    <>
      <Router>
        <nav style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <Link to="/">Home</Link>
          <Link to="/About">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/data-mhs">Data Mahasiswa</Link>
        </nav>

        <Routes>
          <Route path="/" element={<h1>Home</h1>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={ <Contact/>} />
          <Route path="/data-mhs" element={<DataMhs />} />
        </Routes>
      </Router>

      
    </>
  );
}

export default App;

