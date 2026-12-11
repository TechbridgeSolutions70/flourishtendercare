import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import SurveyPage from './pages/SurveyPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import TestimonialPage from './pages/TestimonialPage';
import ProgramPage from './pages/ProgramPage';
import schoolLogo from './Public/logo/logo1.jpeg';
function App() {
  const [pageReady, setPageReady] = useState(false);
  const normalizePath = () => {
    if (typeof window === 'undefined') return '';
    return window.location.pathname.replace(/\/+$/, '').toLowerCase();
  };

  const isSurveyRoute = () => {
    const path = normalizePath();
    const search = new URLSearchParams(window.location.search);
    return ['/existing_parent', '/prospective_parent', '/survey'].includes(path) || search.get('survey') === '1';
  };

  const isTestimonialRoute = () => {
    const path = normalizePath();
    return path === '/testimonial' || path === '/testimonials';
  };

  const isAdminLoginRoute = () => {
    const path = normalizePath();
    return ['/login', '/admin', '/admin/login', '/admins', '/admins/login'].includes(path);
  };

  const isAdminRoute = () => {
    const path = normalizePath();
    return ['/dashboard', '/admin/dashboard', '/admins/dashboard'].includes(path);
  };
  const isProgramRoute = () => /^\/(?:chrismtmas|christmas|christmass|progra(?:mme|me))(?:\/[^/]+){0,2}\/?$/i.test(normalizePath());
  const [surveyPageActive, setSurveyPageActive] = useState(() => isSurveyRoute());
  const [testimonialPageActive, setTestimonialPageActive] = useState(() => isTestimonialRoute());
  const [adminPageActive, setAdminPageActive] = useState(() => isAdminRoute());
  const [adminLoginPageActive, setAdminLoginPageActive] = useState(() => isAdminLoginRoute());
  const [programPageActive, setProgramPageActive] = useState(() => isProgramRoute());
  const [routePath, setRoutePath] = useState(() => normalizePath());

  useEffect(() => {
    const syncRoute = () => {
      setSurveyPageActive(isSurveyRoute());
      setTestimonialPageActive(isTestimonialRoute());
      setAdminPageActive(isAdminRoute());
      setAdminLoginPageActive(isAdminLoginRoute());
      setProgramPageActive(isProgramRoute());
      setRoutePath(normalizePath());
    };

    syncRoute();
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  useEffect(() => {
    const handleProgramLink = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

      const url = new URL(link.href, window.location.href);
      const isProgramUrl = /^\/(?:chrismtmas|christmas|christmass|progra(?:mme|me))(?:\/[^/]+){0,2}\/?$/i.test(url.pathname);
      if (url.origin !== window.location.origin || !isProgramUrl) return;

      event.preventDefault();
      const nextLocation = `${url.pathname}${url.search}${url.hash}`;
      const currentLocation = `${window.location.pathname}${window.location.search}${window.location.hash}`;

      if (nextLocation !== currentLocation) {
        window.history.pushState(null, '', nextLocation);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }

      if (url.hash) {
        window.setTimeout(() => {
          const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      } else {
        const pageShell = document.querySelector('.program-page-shell');
        if (pageShell) pageShell.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleProgramLink);
    return () => document.removeEventListener('click', handleProgramLink);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setPageReady(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const loadingScreen = (
    <main className="site-loader" aria-label="Loading Flourish Tendercare School">
      <div className="site-loader-content">
        <img className="site-loader-logo" src={schoolLogo} alt="Flourish Tendercare School" />
        <p>Nurturing for greatness</p>
        <div className="site-loader-progress" role="progressbar" aria-label="Loading page">
          <span />
        </div>
      </div>
    </main>
  );

  if (testimonialPageActive) {
    return <TestimonialPage />;
  }

  if (surveyPageActive) {
    return <SurveyPage />;
  }

  if (adminLoginPageActive) {
    return <AdminLogin />;
  }

  if (adminPageActive) {
    return <AdminDashboard />;
  }

  if (programPageActive) {
    if (!pageReady) return loadingScreen;
    return <ProgramPage key={routePath} />;
  }

  if (!pageReady) {
    return loadingScreen;
  }

  return (
    <Hero />
  );
}

export default App;
