import { lazy, Suspense, useEffect, useState } from 'react';
import { Render } from '@puckeditor/core';
import { MarketplaceModal } from './components/MarketplaceModal';
import { OpeningCurtain } from './components/OpeningCurtain';
import { CatalogProvider, useCatalog } from './context/CatalogContext';
import { puckConfig } from './puck/puckConfig';
import { loadPuckData, type VintzPageData } from './puck/puckStorage';

const PuckEditorPage = lazy(() => import('./pages/PuckEditorPage'));

function isEditPathname(pathname: string): boolean {
  return pathname === '/edit' || pathname.startsWith('/edit/');
}

function CatalogLiveInner({ data }: { data: VintzPageData }) {
  const catalog = useCatalog();
  const [loading, setLoading] = useState(true);
  const [systemReady, setSystemReady] = useState(false);
  const [mountedFrame, setMountedFrame] = useState(false);

  // Update document title if configured in Puck root props
  useEffect(() => {
    const rootTitle = data.root?.props?.title;
    if (rootTitle) {
      document.title = rootTitle;
    }
  }, [data.root?.props?.title]);

  // Ensure children (and any TShirtSequenceCanvas instances) have mounted and registered first
  useEffect(() => {
    const raf = requestAnimationFrame(() => setMountedFrame(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Wait for window load, web fonts, and all DOM images
  useEffect(() => {
    let cancelled = false;

    const waitForWindowLoad = () =>
      new Promise<void>((resolve) => {
        if (document.readyState === 'complete') {
          resolve();
          return;
        }
        window.addEventListener('load', () => resolve(), { once: true });
      });

    const waitForFonts = () =>
      document.fonts?.ready
        ? document.fonts.ready.then(() => undefined)
        : Promise.resolve();

    const waitForImages = () => {
      const imgs = Array.from(document.images);
      const pending = imgs.filter((img) => !img.complete);
      if (pending.length === 0) return Promise.resolve();
      return Promise.all(
        pending.map(
          (img) =>
            new Promise<void>((resolve) => {
              img.addEventListener('load', () => resolve(), { once: true });
              img.addEventListener('error', () => resolve(), { once: true });
            })
        )
      ).then(() => undefined);
    };

    Promise.all([waitForWindowLoad(), waitForFonts()]).then(() =>
      waitForImages().then(() => {
        if (!cancelled) {
          setSystemReady(true);
        }
      })
    );

    return () => {
      cancelled = true;
    };
  }, []);

  const canvasesReady = catalog?.canvasesReady ?? true;
  const canvasesProgress = catalog?.canvasesProgress ?? 1;

  useEffect(() => {
    if (!loading) return;
    if (!mountedFrame || !systemReady || !canvasesReady) return;

    const rafId = requestAnimationFrame(() => {
      setLoading(false);
    });
    return () => cancelAnimationFrame(rafId);
  }, [loading, mountedFrame, systemReady, canvasesReady]);

  const loadingProgress =
    (systemReady ? 0.2 : 0.05) + canvasesProgress * 0.8;

  return (
    <>
      <OpeningCurtain loading={loading} progress={loadingProgress} />
      <Render config={puckConfig} data={data} />
      <MarketplaceModal
        open={catalog?.modalState.open ?? false}
        onClose={() => catalog?.closeMarketplace()}
        productName={catalog?.modalState.productName}
        productPrice={catalog?.modalState.productPrice}
      />
    </>
  );
}

export default function App() {
  const [isEditRoute, setIsEditRoute] = useState(() =>
    typeof window !== 'undefined'
      ? isEditPathname(window.location.pathname)
      : false
  );
  const [pageData, setPageData] = useState<VintzPageData>(() => loadPuckData());

  useEffect(() => {
    const syncRoute = () => {
      const editing = isEditPathname(window.location.pathname);
      setIsEditRoute(editing);
      if (!editing) {
        setPageData(loadPuckData());
      }
    };

    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    const editing = isEditPathname(path);
    setIsEditRoute(editing);
    if (!editing) {
      setPageData(loadPuckData());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  if (isEditRoute) {
    return (
      <Suspense
        fallback={
          <div
            style={{
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#111111',
              color: '#ffffff',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            }}
          >
            Loading VINTZ Studio Editor...
          </div>
        }
      >
        <PuckEditorPage onNavigateLive={() => navigateTo('/')} />
      </Suspense>
    );
  }

  return (
    <CatalogProvider>
      <CatalogLiveInner data={pageData} />
    </CatalogProvider>
  );
}
