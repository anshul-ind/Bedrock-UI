/**
 * Shared listing playback controller for /components and /backgrounds.
 * - Single IntersectionObserver (rootMargin: 300px)
 * - Max 12 live videos (sets src only while live, clears src on leave)
 * - Max 6 live WebGL canvases (DPR <= 1.5, 30fps shared loop, disposes & snapshots poster on leave)
 * - Pauses the farthest active cards when over budget
 * - Toggles .is-live on cards for CSS animation-play-state
 */

const MAX_VIDEOS = 12;
const MAX_WEBGL = 6;
const ROOT_MARGIN = '300px 0px';

type CardEntry = {
  card: HTMLElement;
  video: HTMLVideoElement | null;
  canvas: HTMLCanvasElement | null;
  near: boolean;
  liveVideo: boolean;
  liveCanvas: boolean;
  dist: number;
};

let observer: IntersectionObserver | null = null;
let initialized = false;
const entries = new Map<HTMLElement, CardEntry>();
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function distanceToViewportCenter(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  const vc = (window.innerHeight || 800) / 2;
  const cc = r.top + r.height / 2;
  return Math.abs(cc - vc);
}

function releaseVideo(video: HTMLVideoElement) {
  video.pause();
  if (video.hasAttribute('src')) {
    video.removeAttribute('src');
    video.load();
  }
}

function activateVideo(video: HTMLVideoElement) {
  if (reducedMotion() || document.hidden) return;
  const src = video.dataset.src;
  if (!src) return;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  if (video.getAttribute('src') !== src) {
    video.src = src;
    video.load();
  }
  video.play().catch(() => {});
}

function snapshotAndDisposeCanvas(card: HTMLElement, canvas: HTMLCanvasElement) {
  try {
    if (canvas.width > 0 && canvas.height > 0) {
      const dataUrl = canvas.toDataURL('image/webp', 0.8);
      if (dataUrl && dataUrl.startsWith('data:image')) {
        const wrap = card.querySelector('.stage-wrap');
        if (wrap) {
          let snap = wrap.querySelector<HTMLImageElement>('img[data-canvas-snap]');
          if (!snap) {
            snap = document.createElement('img');
            snap.dataset.canvasSnap = '1';
            snap.alt = '';
            snap.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;';
            wrap.prepend(snap);
          }
          snap.src = dataUrl;
        }
      }
    }
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    // Canvas may be 2D or tainted; safe to ignore
  }
}

function reconcile() {
  const hidden = document.hidden;
  const still = reducedMotion();

  // Refresh distances for near entries
  const nearEntries: CardEntry[] = [];
  for (const item of entries.values()) {
    if (!item.card.isConnected) {
      entries.delete(item.card);
      continue;
    }
    if (item.near && !hidden) {
      item.dist = distanceToViewportCenter(item.card);
      nearEntries.push(item);
    } else {
      item.card.classList.remove('is-live');
      if (item.liveVideo && item.video) {
        releaseVideo(item.video);
        item.liveVideo = false;
      }
      if (item.liveCanvas && item.canvas) {
        snapshotAndDisposeCanvas(item.card, item.canvas);
        item.liveCanvas = false;
      }
    }
  }

  // Sort closest to viewport center first; pause farthest when over budget
  nearEntries.sort((a, b) => a.dist - b.dist);

  let videoCount = 0;
  let canvasCount = 0;

  for (const item of nearEntries) {
    if (!still) item.card.classList.add('is-live');
    else item.card.classList.remove('is-live');

    if (item.video) {
      if (!still && videoCount < MAX_VIDEOS) {
        videoCount++;
        if (!item.liveVideo) {
          activateVideo(item.video);
          item.liveVideo = true;
        } else if (item.video.paused) {
          item.video.play().catch(() => {});
        }
      } else if (item.liveVideo) {
        releaseVideo(item.video);
        item.liveVideo = false;
      }
    }

    if (item.canvas) {
      if (!still && canvasCount < MAX_WEBGL) {
        canvasCount++;
        item.liveCanvas = true;
        const snap = item.card.querySelector('img[data-canvas-snap]');
        if (snap) snap.remove();
      } else if (item.liveCanvas) {
        snapshotAndDisposeCanvas(item.card, item.canvas);
        item.liveCanvas = false;
      }
    }
  }
}

export function mountLiveCards(root: ParentNode = document) {
  if (!initialized) {
    initialized = true;
    observer = new IntersectionObserver(
      (list) => {
        for (const entry of list) {
          const item = entries.get(entry.target as HTMLElement);
          if (!item) continue;
          item.near = entry.isIntersecting;
        }
        reconcile();
      },
      { rootMargin: ROOT_MARGIN },
    );

    document.addEventListener('visibilitychange', reconcile);
    window.addEventListener('pagehide', () => {
      for (const item of entries.values()) {
        item.near = false;
      }
      reconcile();
    });
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', reconcile);
  }

  root.querySelectorAll<HTMLElement>('.catalog-card').forEach((card) => {
    if (entries.has(card)) return;
    const video = card.querySelector<HTMLVideoElement>('video[data-card-video]');
    const canvas = card.querySelector<HTMLCanvasElement>('canvas');
    if (video && !video.dataset.mounted) {
      video.dataset.mounted = '1';
      video.poster = video.dataset.poster ?? '';
      video.addEventListener('loadeddata', () => {
        video.closest('.stage-wrap')?.querySelector('.media-skeleton')?.remove();
      }, { once: true });
      video.addEventListener('error', () => {
        const attempts = Number(video.dataset.attempt ?? '0');
        if (attempts < 3) {
          const delays = [400, 1000, 2500];
          video.dataset.attempt = String(attempts + 1);
          window.setTimeout(() => {
            if (!video.isConnected || !entries.get(card)?.liveVideo) return;
            const src = video.dataset.src ?? '';
            video.src = `${src}${src.includes('?') ? '&' : '?'}retry=${Date.now()}`;
            video.load();
          }, delays[attempts]);
        }
      });
    }
    entries.set(card, {
      card,
      video,
      canvas,
      near: false,
      liveVideo: false,
      liveCanvas: false,
      dist: Infinity,
    });
    observer?.observe(card);
  });
}
