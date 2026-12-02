import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageRoute } from './data/epoxyData';
import { CommercialPage } from './pages/CommercialPage';
import { HomePage } from './pages/HomePage';
import { OurWorkPage } from './pages/OurWorkPage';
import { ResidentialPage } from './pages/ResidentialPage';

const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Epoxy Direct | Professional Epoxy Flooring Houston, TX',
    description:
      'Professionally installed epoxy flooring, customizable marble-effect finishes, flake systems, diamond-blade grinding, crack filling, and polished concrete in Houston, TX.',
  },
  '/residential': {
    title: 'Residential Epoxy Flooring Houston, TX | Epoxy Direct',
    description:
      'Custom marble-effect epoxy floors, decorative flake garage systems, vertical step finishes, and concrete surface preparation for Houston homes.',
  },
  '/commercial': {
    title: 'Commercial Flooring & Concrete Services | Epoxy Direct Houston',
    description:
      'Commercial epoxy coatings, flake systems, diamond-blade concrete grinding, crack filling, and polished concrete for Houston businesses.',
  },
  '/our-work': {
    title: 'Our Work, About & Quote Enquiry | Epoxy Direct Houston, TX',
    description:
      'Explore authentic Epoxy Direct installations across Houston and The Woodlands, verify contact details, and request a flooring quotation.',
  },
};

function normalizePath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/residential') return '/residential';
  if (clean === '/commercial') return '/commercial';
  if (clean === '/our-work' || clean === '/contact') return '/our-work';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  const navigate = useCallback((nextRoute: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${nextRoute}${hash}` : nextRoute;
    if (window.location.pathname !== nextRoute || window.location.hash !== (hash || '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);

    if (hash) {
      const targetId = hash.replace('#', '');
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-[#263443]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1 w-full overflow-x-clip">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/residential' && <ResidentialPage onNavigate={navigate} />}
        {route === '/commercial' && <CommercialPage onNavigate={navigate} />}
        {route === '/our-work' && <OurWorkPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
