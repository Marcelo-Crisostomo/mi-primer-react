
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Router> {/* Habilita navegación */}
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<About />} />

      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
