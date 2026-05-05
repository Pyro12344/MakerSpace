import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import CompetitionsPage from './pages/CompetitionsPage';
import AboutPage from './pages/AboutPage';
import SupportPage from './pages/SupportPage';

type Page = 'home' | 'projects' | 'competitions' | 'about' | 'support';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  function navigate(page: Page) {
    setCurrentPage(page);
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main>
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'projects' && <ProjectsPage />}
        {currentPage === 'competitions' && <CompetitionsPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'support' && <SupportPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
