# User-supplied images

Original PNGs supplied 2026-12-24 (local repo staging `assets/`):
- `splashscreen.png` (1024x1024)
- `privacy-shield.png` (1024x1024)
- `physiotherapy.png` (1536x1024)
- `healthy-bowl.png` (1536x1024)
- `consultation.png` (1536x1024)
- `medical-team.png` (1536x1024)

The GitHub connector used here pushes UTF-8 text only, so the PNG binaries
themselves could not be committed through it. Optimized WebP copies are
committed as data URIs in `src/assets/userImages.ts` (web) and
`mobile/src/assets/userImages.ts` (React Native) and wired into the splash,
secure-login/privacy, physiotherapy, nutrition/daily-activity, Web Public
consultation hero and Medical Team showcase counterparts
with natural aspect ratio (object-contain / resizeMode contain, no crop).
To replace with the original PNG files, upload them to `assets/` and
`public/assets/` (manual GitHub upload) and swap the imports.
