const gallery = document.getElementById('gallery');
const viewer = document.getElementById('viewer');
const stage = document.getElementById('viewerStage');
const counter = document.getElementById('counter');
let currentIndex = 0;
let touchStartX = 0;

const videoExtensions = /\.(mp4|webm)$/i;
const validItems = galleryItems.filter(Boolean);

function createMedia(src, inViewer = false) {
  const isVideo = videoExtensions.test(src);
  const media = document.createElement(isVideo ? 'video' : 'img');
  media.src = `assets/gallery/${src}`;
  if (isVideo) {
    media.playsInline = true;
    media.loop = true;
    media.preload = inViewer ? 'metadata' : 'none';
    const isSilentClip = src === '024-video.mp4';
    media.muted = !inViewer || isSilentClip;
    if (isSilentClip) media.volume = 0;
    if (inViewer) {
      media.controls = true;
      media.autoplay = true;
    } else {
      media.autoplay = true;
    }
  } else {
    media.alt = 'A moment from our world';
    media.loading = 'lazy';
    media.decoding = 'async';
  }
  return media;
}

function stopViewerVideo() {
  stage.querySelectorAll('video').forEach(video => {
    video.pause();
    video.muted = true;
    video.currentTime = 0;
    video.removeAttribute('src');
    video.querySelectorAll('source').forEach(source => source.remove());
    video.load();
  });
}

validItems.forEach((src, index) => {
  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.type = 'button';
  tile.setAttribute('aria-label', `Open item ${index + 1}`);
  const media = createMedia(src);
  tile.appendChild(media);
  if (videoExtensions.test(src)) {
    const mark = document.createElement('span');
    mark.className = 'video-mark';
    mark.textContent = '▶';
    tile.appendChild(mark);
    // Only videos near the viewport play; muted autoplay is used in the grid.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) media.play().catch(() => {});
        else media.pause();
      });
    }, { rootMargin: '120px' });
    observer.observe(tile);
  }
  tile.addEventListener('click', () => openViewer(index));
  gallery.appendChild(tile);
});

function openViewer(index) {
  currentIndex = index;
  renderViewer();
  if (!viewer.open) viewer.showModal();
}
function renderViewer() {
  stopViewerVideo();
  stage.replaceChildren();
  const src = validItems[currentIndex];
  const media = createMedia(src, true);
  stage.appendChild(media);
  counter.textContent = `${currentIndex + 1} / ${validItems.length}`;
}
function move(step) {
  currentIndex = (currentIndex + step + validItems.length) % validItems.length;
  renderViewer();
}
document.getElementById('close').addEventListener('click', () => {
  stopViewerVideo();
  viewer.close();
});
document.getElementById('prev').addEventListener('click', () => move(-1));
document.getElementById('next').addEventListener('click', () => move(1));
viewer.addEventListener('cancel', stopViewerVideo);
viewer.addEventListener('close', stopViewerVideo);
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
document.addEventListener('keydown', event => {
  if (!viewer.open) return;
  if (event.key === 'ArrowLeft') move(-1);
  if (event.key === 'ArrowRight') move(1);
});
viewer.addEventListener('touchstart', event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });
viewer.addEventListener('touchend', event => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 55) move(delta < 0 ? 1 : -1);
}, { passive: true });
