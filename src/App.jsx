import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Contact from './pages/Contact';
import Homepage from './pages/Homepage';
import { Suspense } from 'react';
import Auth from './pages/Auth';

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Router>
       

        <Routes>
          <Route index element={<Homepage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Auth />} />
        </Routes>
      </Router>
    </Suspense>
  );
}

export default App;
