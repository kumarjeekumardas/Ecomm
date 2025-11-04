import './App.css';
import Layout from './components/layouts/layout';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

// Import pages (capitalize)
import Home from './pages/home';
import About from './pages/about';
import Manu from './pages/manu';
import Contact from './pages/contact';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/manu" element={<Manu />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  );
}

export default App;
