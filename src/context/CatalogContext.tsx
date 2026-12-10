import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface CanvasLoadEntry {
  loaded: number;
  total: number;
  ready: boolean;
}

interface CatalogContextValue {
  openMarketplace: (productName?: string, productPrice?: string) => void;
  registerCanvas: (id: string, totalFrames: number) => void;
  unregisterCanvas: (id: string) => void;
  updateCanvasProgress: (id: string, loaded: number, total: number) => void;
  setCanvasReady: (id: string, ready: boolean) => void;
  canvasesReady: boolean;
  canvasesProgress: number;
  modalState: {
    open: boolean;
    productName: string;
    productPrice: string;
  };
  closeMarketplace: () => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [modalState, setModalState] = useState({
    open: false,
    productName: 'Running T-Shirt',
    productPrice: 'Rp. 850.000,00',
  });

  const entriesRef = useRef<Map<string, CanvasLoadEntry>>(new Map());
  const [snapshot, setSnapshot] = useState<{
    ready: boolean;
    progress: number;
  }>({ ready: true, progress: 1 });

  const recompute = useCallback(() => {
    const entries = Array.from(entriesRef.current.values());
    if (entries.length === 0) {
      setSnapshot((prev) =>
        prev.ready && prev.progress === 1 ? prev : { ready: true, progress: 1 }
      );
      return;
    }

    let totalLoaded = 0;
    let totalFrames = 0;
    let allReady = true;

    for (const entry of entries) {
      totalLoaded += entry.loaded;
      totalFrames += entry.total;
      if (!entry.ready) allReady = false;
    }

    const progress = totalFrames > 0 ? totalLoaded / totalFrames : 1;
    setSnapshot((prev) =>
      prev.ready === allReady && Math.abs(prev.progress - progress) < 0.005
        ? prev
        : { ready: allReady, progress }
    );
  }, []);

  const registerCanvas = useCallback(
    (id: string, totalFrames: number) => {
      entriesRef.current.set(id, {
        loaded: 0,
        total: totalFrames,
        ready: false,
      });
      recompute();
    },
    [recompute]
  );

  const unregisterCanvas = useCallback(
    (id: string) => {
      entriesRef.current.delete(id);
      recompute();
    },
    [recompute]
  );

  const updateCanvasProgress = useCallback(
    (id: string, loaded: number, total: number) => {
      const existing = entriesRef.current.get(id);
      entriesRef.current.set(id, {
        loaded,
        total,
        ready: existing?.ready ?? false,
      });
      recompute();
    },
    [recompute]
  );

  const setCanvasReady = useCallback(
    (id: string, ready: boolean) => {
      const existing = entriesRef.current.get(id);
      if (!existing) {
        entriesRef.current.set(id, { loaded: 1, total: 1, ready });
      } else {
        existing.ready = ready;
      }
      recompute();
    },
    [recompute]
  );

  const openMarketplace = useCallback(
    (productName = 'Running T-Shirt', productPrice = 'Rp. 850.000,00') => {
      setModalState({
        open: true,
        productName,
        productPrice,
      });
    },
    []
  );

  const closeMarketplace = useCallback(() => {
    setModalState((prev) => ({ ...prev, open: false }));
  }, []);

  const value = useMemo<CatalogContextValue>(
    () => ({
      openMarketplace,
      closeMarketplace,
      modalState,
      registerCanvas,
      unregisterCanvas,
      updateCanvasProgress,
      setCanvasReady,
      canvasesReady: snapshot.ready,
      canvasesProgress: snapshot.progress,
    }),
    [
      openMarketplace,
      closeMarketplace,
      modalState,
      registerCanvas,
      unregisterCanvas,
      updateCanvasProgress,
      setCanvasReady,
      snapshot,
    ]
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  return useContext(CatalogContext);
}
