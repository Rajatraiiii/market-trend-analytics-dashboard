import { useState } from 'react';
import Dashboard from './components/Dashboard';
import AboutPage from './components/AboutPage';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard'); // 'dashboard' or 'about'

  return (
    <>
      {currentPage === 'dashboard' && <Dashboard onNavigate={setCurrentPage} />}
      {currentPage === 'about' && <AboutPage onNavigate={setCurrentPage} />}
    </>
  );
}

export default App;