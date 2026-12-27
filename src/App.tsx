import { useCallback, useEffect, useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { FALLBACK_ARTICLES, fetchSheetArticles } from './data/thedalData';
import { ArticlesPage } from './pages/ArticlesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MediaPage } from './pages/MediaPage';
import { PublicationsPage } from './pages/PublicationsPage';
import type { Article, PageKey } from './types';

const VALID_PAGES: PageKey[] = [
  'home',
  'articles',
  'publications',
  'media',
  'contact',
];

function readInitialRoute(): { page: PageKey; category: string } {
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get('page') as PageKey | null;
  const page = rawPage && VALID_PAGES.includes(rawPage) ? rawPage : 'home';
  const category = params.get('cat') || 'ALL';
  return { page, category };
}

export default function App() {
  const [route, setRoute] = useState(readInitialRoute);
  const [articles, setArticles] = useState<Article[]>(FALLBACK_ARTICLES);
  const [isSyncing, setIsSyncing] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  useEffect(() => {
    let active = true;

    fetchSheetArticles()
      .then((sheetArticles) => {
        if (active && sheetArticles && sheetArticles.length > 0) {
          setArticles(sheetArticles);
        }
      })
      .finally(() => {
        if (active) setIsSyncing(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((page: PageKey) => {
    const url = new URL(window.location.href);
    if (page === 'home') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', page);
    }
    if (page !== 'articles') {
      url.searchParams.delete('cat');
    }
    window.history.pushState({}, '', url);
    setRoute((prev) => ({
      page,
      category: page === 'articles' ? prev.category : 'ALL',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCategoryChange = useCallback((category: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('page', 'articles');
    if (category === 'ALL') {
      url.searchParams.delete('cat');
    } else {
      url.searchParams.set('cat', category);
    }
    window.history.replaceState({}, '', url);
    setRoute({ page: 'articles', category });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteHeader activePage={route.page} onNavigate={navigate} />

      <div className="flex-1">
        {route.page === 'home' && (
          <HomePage
            articles={articles}
            onNavigate={navigate}
            onSelectArticle={setSelectedArticle}
          />
        )}
        {route.page === 'articles' && (
          <ArticlesPage
            articles={articles}
            activeCategory={route.category}
            isSyncing={isSyncing}
            onCategoryChange={handleCategoryChange}
            onSelectArticle={setSelectedArticle}
          />
        )}
        {route.page === 'publications' && <PublicationsPage />}
        {route.page === 'media' && <MediaPage />}
        {route.page === 'contact' && <ContactPage />}
      </div>

      <SiteFooter activePage={route.page} onNavigate={navigate} />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}
