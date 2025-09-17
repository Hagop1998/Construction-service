import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import Contact from './pages/Contact'
import About from './pages/About'
import Footer from './components/Footer'
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
      <Router>
          <Navbar />
          <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          <Footer/>
      </Router>
  )
}

export default App 