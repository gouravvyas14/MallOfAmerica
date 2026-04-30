import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Deck from './pages/Deck';
import './index.css';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<Deck />} />
      </Routes>
    </Router>
  );
}
