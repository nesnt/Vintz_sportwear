import { useEffect, useId, useRef, useState } from 'react';
import { useCatalog } from '../context/CatalogContext';

interface TShirtSequenceCanvasProps {
  sequenceBasePath: string;
  switchDirection: 1 | -1;
  preloadPaths?: readonly string[];
  view: 'front' | 'back';
  spinTrigger: number;
  spinDirection: 1 | -1;
  onSideChange?: (side: 'front' | 'back') => void;
  onLoadProgress?: (loaded: number, total: number) => void;
  onReadyChange?: (ready: boolean) => void;
  editorPreview?: boolean;
  interactive?: boolean;
}

const TOTAL_FRAMES = 36;
const BACK_FRAME = 18;

const sequenceCache = new Map<string, (HTMLImageElement | null)[]>();

function wrapFrame(n: number): number {
  return ((n % TOTAL_FRAMES) + TOTAL_FRAMES) % TOTAL_FRAMES;
}

export function getFrameUrl(basePath: string, index: number): string {
  return `${basePath}/frame_${String(wrapFrame(index)).padStart(2, '0')}.png`;
}

export function TShirtSequenceCanvas({
  sequenceBasePath,
  switchDirection,
  preloadPaths,
  view,
  spinTrigger,
  spinDirection,
  onSideChange,
  onLoadProgress,
  onReadyChange,
  editorPreview = false,
  interactive = true,
}: TShirtSequenceCanvasProps) {
  const instanceId = useId();
  const catalog = useCatalog();
  const catalogRef = useRef(catalog);
  catalogRef.current = catalog;
  const initialReportedReadyRef = useRef(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeWrapRef = useRef<HTMLDivElement>(null);
  const basePathRef = useRef<string>(sequenceBasePath);
  const prevBasePathRef = useRef<string>(sequenceBasePath);

  const initialFrame = view === 'back' ? BACK_FRAME : 0;
  const currentFrameRef = useRef<number>(initialFrame);
  const targetFrameRef = useRef<number>(initialFrame);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const lastXRef = useRef<number>(0);
  const lastDrawnKeyRef = useRef<string>('');
  const lastReportedSideRef = useRef<'front' | 'back'>(view);
  const onSideChangeRef = useRef(onSideChange);
  onSideChangeRef.current = onSideChange;
  const onLoadProgressRef = useRef(onLoadProgress);
  onLoadProgressRef.current = onLoadProgress;
  const onReadyChangeRef = useRef(onReadyChange);
  onReadyChangeRef.current = onReadyChange;
  const allFramesSettledRef = useRef<boolean>(false);
  const hasDrawnActiveRef = useRef<boolean>(false);
  const lastReportedReadyRef = useRef<boolean>(false);

  const [readyCount, setReadyCount] = useState(0);
  const [transitionState, setTransitionState] = useState<{
    key: number;
    dir: 1 | -1;
    ghostSrc: string | null;
  }>({ key: 0, dir: 1, ghostSrc: null });

  // Register this canvas instance with CatalogContext for global initial loading curtain
  useEffect(() => {
    if (editorPreview || !catalogRef.current) return;
    catalogRef.current.registerCanvas(instanceId, TOTAL_FRAMES);
    return () => {
      catalogRef.current?.unregisterCanvas(instanceId);
    };
  }, [editorPreview, instanceId]);

  // Warm up frame 0 for all sibling models so first switch is instant
  useEffect(() => {
    if (editorPreview || !preloadPaths) return;
    preloadPaths.forEach((p) => {
      if (!sequenceCache.has(p)) {
        sequenceCache.set(p, new Array(TOTAL_FRAMES).fill(null));
      }
      const frames = sequenceCache.get(p)!;
      if (!frames[0]) {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          frames[0] = img;
        };
        img.src = getFrameUrl(p, 0);
      }
    });
  }, [preloadPaths, editorPreview]);

  // Trigger smooth cross-glide exit/enter whenever model changes
  useEffect(() => {
    if (editorPreview) return;
    if (prevBasePathRef.current !== sequenceBasePath) {
      const prevFrames = sequenceCache.get(prevBasePathRef.current);
      const wrapped = wrapFrame(Math.round(currentFrameRef.current));
      const prevImg = prevFrames?.[wrapped] ?? prevFrames?.[0] ?? null;
      const ghostSrc = prevImg ? prevImg.src : null;

      prevBasePathRef.current = sequenceBasePath;
      basePathRef.current = sequenceBasePath;
      lastDrawnKeyRef.current = '';

      setTransitionState((prev) => ({
        key: prev.key + 1,
        dir: switchDirection,
        ghostSrc,
      }));

      const wrap = activeWrapRef.current;
      if (wrap) {
        wrap.classList.remove('shirt-enter-right', 'shirt-enter-left');
        void wrap.offsetWidth;
        wrap.classList.add(
          switchDirection === 1 ? 'shirt-enter-right' : 'shirt-enter-left'
        );
      }

      const timer = window.setTimeout(() => {
        setTransitionState((prev) => ({ ...prev, ghostSrc: null }));
      }, 420);

      return () => window.clearTimeout(timer);
    }
    basePathRef.current = sequenceBasePath;
  }, [sequenceBasePath, switchDirection, editorPreview]);

  // Preload all 36 frames for the active model
  useEffect(() => {
    if (editorPreview) return;
    let cancelled = false;

    if (!sequenceCache.has(sequenceBasePath)) {
      sequenceCache.set(sequenceBasePath, new Array(TOTAL_FRAMES).fill(null));
    }
    const frames = sequenceCache.get(sequenceBasePath)!;
    const settled = new Set<number>();
    frames.forEach((img, i) => {
      if (img) settled.add(i);
    });

    allFramesSettledRef.current = settled.size >= TOTAL_FRAMES;
    hasDrawnActiveRef.current = false;
    if (lastReportedReadyRef.current !== false) {
      lastReportedReadyRef.current = false;
      onReadyChangeRef.current?.(false);
    }

    setReadyCount(frames.filter(Boolean).length);
    onLoadProgressRef.current?.(settled.size, TOTAL_FRAMES);
    if (!initialReportedReadyRef.current) {
      catalogRef.current?.updateCanvasProgress(
        instanceId,
        settled.size,
        TOTAL_FRAMES
      );
    }
    lastDrawnKeyRef.current = '';

    const checkAndNotifyReady = () => {
      const isReady = allFramesSettledRef.current && hasDrawnActiveRef.current;
      if (isReady && !lastReportedReadyRef.current) {
        lastReportedReadyRef.current = true;
        onReadyChangeRef.current?.(true);
        if (!initialReportedReadyRef.current) {
          initialReportedReadyRef.current = true;
          catalogRef.current?.setCanvasReady(instanceId, true);
        }
      }
    };

    const markSettled = (idx: number) => {
      settled.add(idx);
      onLoadProgressRef.current?.(settled.size, TOTAL_FRAMES);
      if (!initialReportedReadyRef.current) {
        catalogRef.current?.updateCanvasProgress(
          instanceId,
          settled.size,
          TOTAL_FRAMES
        );
      }
      if (settled.size >= TOTAL_FRAMES) {
        allFramesSettledRef.current = true;
        checkAndNotifyReady();
      }
    };

    const loadFrame = (idx: number) => {
      if (frames[idx]) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        frames[idx] = img;
        lastDrawnKeyRef.current = '';
        setReadyCount((c) => c + 1);
        markSettled(idx);
      };
      img.onerror = () => {
        if (cancelled) return;
        markSettled(idx);
      };
      img.src = getFrameUrl(sequenceBasePath, idx);
    };

    loadFrame(0);
    loadFrame(BACK_FRAME);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      if (i !== BACK_FRAME) loadFrame(i);
    }

    return () => {
      cancelled = true;
    };
  }, [sequenceBasePath, editorPreview, instanceId]);

  // Animate smoothly to Front (0) or Back (18) when user flips side
  useEffect(() => {
    if (editorPreview || spinTrigger === 0) return;
    const goal = view === 'back' ? BACK_FRAME : 0;
    const cur = currentFrameRef.current;
    const curWrapped = wrapFrame(cur);

    let delta = goal - curWrapped;
    if (spinDirection === 1 && delta <= 0) delta += TOTAL_FRAMES;
    if (spinDirection === -1 && delta >= 0) delta -= TOTAL_FRAMES;
    if (Math.abs(delta) === TOTAL_FRAMES) delta = 0;

    velocityRef.current = 0;
    targetFrameRef.current = cur + delta;
  }, [view, spinTrigger, spinDirection, editorPreview]);

  // 60fps Canvas render loop
  useEffect(() => {
    if (editorPreview) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const drawFrame = (frameIndex: number) => {
      const wrapped = wrapFrame(Math.round(frameIndex));
      const basePath = basePathRef.current;
      const frames = sequenceCache.get(basePath);
      const img = frames?.[wrapped] ?? frames?.[0];
      if (!img) return;

      const drawKey = `${basePath}:${wrapped}`;
      if (drawKey === lastDrawnKeyRef.current && canvas.width === 900) return;

      if (canvas.width !== 900 || canvas.height !== 900) {
        canvas.width = 900;
        canvas.height = 900;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawnKeyRef.current = drawKey;

      if (!hasDrawnActiveRef.current) {
        hasDrawnActiveRef.current = true;
        if (allFramesSettledRef.current && !lastReportedReadyRef.current) {
          lastReportedReadyRef.current = true;
          onReadyChangeRef.current?.(true);
          if (!initialReportedReadyRef.current) {
            initialReportedReadyRef.current = true;
            catalogRef.current?.setCanvasReady(instanceId, true);
          }
        }
      }

      const side: 'front' | 'back' =
        wrapped >= 9 && wrapped <= 27 ? 'back' : 'front';
      if (side !== lastReportedSideRef.current) {
        lastReportedSideRef.current = side;
        onSideChangeRef.current?.(side);
      }
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.01) {
          currentFrameRef.current += velocityRef.current;
          targetFrameRef.current = currentFrameRef.current;
          velocityRef.current *= 0.9;
        } else {
          const diff = targetFrameRef.current - currentFrameRef.current;
          if (Math.abs(diff) > 0.02) {
            currentFrameRef.current += diff * 0.14;
          } else {
            currentFrameRef.current = targetFrameRef.current;
          }
        }
      }

      drawFrame(currentFrameRef.current);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [editorPreview, instanceId]);

  if (editorPreview) {
    const previewFrame = view === 'back' ? BACK_FRAME : 0;
    return (
      <div
        className="hero-sequence-stage hero-sequence-stage--editor"
        aria-label="360-degree VINTZ SportWear T-Shirt Preview"
      >
        <div className="hero-sequence-active">
          <img
            src={getFrameUrl(sequenceBasePath, previewFrame)}
            alt="VINTZ 3D Preview"
            className="hero-sequence-canvas"
            style={{ pointerEvents: 'none', objectFit: 'contain' }}
          />
        </div>
      </div>
    );
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;

    const frameDelta = -dx / 11;
    currentFrameRef.current += frameDelta;
    targetFrameRef.current = currentFrameRef.current;
    velocityRef.current = frameDelta * 0.65;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const exitClass =
    transitionState.dir === 1 ? 'shirt-exit-left' : 'shirt-exit-right';

  return (
    <div
      className="hero-sequence-stage"
      style={!interactive ? { cursor: 'default' } : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Interactive 360-degree VINTZ SportWear T-Shirt"
    >
      {transitionState.ghostSrc && (
        <img
          key={`ghost-${transitionState.key}`}
          src={transitionState.ghostSrc}
          alt=""
          aria-hidden="true"
          className={`hero-sequence-ghost ${exitClass}`}
        />
      )}

      <div ref={activeWrapRef} className="hero-sequence-active">
        <canvas ref={canvasRef} className="hero-sequence-canvas" />
      </div>

      {readyCount === 0 && (
        <div className="hero-3d-loading">Loading Render...</div>
      )}
    </div>
  );
}
