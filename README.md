# Our world

A small static photo/video gallery designed for GitHub Pages.

## Add your media

1. Put photos and videos in `assets/gallery/`.
2. Name them in order: `001-photo.jpg`, `002-video.mp4`, `003-photo.jpg`, etc.
3. Open `gallery.js` and update the matching filename in the list. The extension tells the page whether the item is a photo or video.
4. Commit and push. GitHub Pages will publish the update.

Supported photos: JPG, JPEG, PNG, WEBP. Supported videos: MP4, WEBM.

The grid shows three columns with a masonry layout. Videos preview muted in the grid. In the full-screen viewer, video controls are available so sound can be enabled. Swipe or use arrow keys to move between items.

## Publish

In the repository settings, enable GitHub Pages from the `main` branch and `/ (root)`.

## Privacy note

The page includes `noindex` directives and a `robots.txt` disallow rule. This asks compliant search engines not to index it; it does **not** make the site private or password-protected. Anyone with the URL can open it, and search-engine compliance is not guaranteed.
