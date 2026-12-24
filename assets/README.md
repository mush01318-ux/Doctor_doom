# User-supplied images

Original PNGs supplied 2026-12-24, committed in `assets/` and `public/assets/`:
- `splashscreen.png` (1024x1024)
- `privacy-shield.png` (1024x1024)
- `physiotherapy.png` (1536x1024)
- `healthy-bowl.png` (1536x1024)
- `consultation.png` (1536x1024)
- `medical-team.png` (1536x1024)

Web imports file paths via `src/assets/userImages.ts`
(`${import.meta.env.BASE_URL}assets/*.png`, served from `public/assets/`,
copied to `docs/assets/` by the Vite build). React Native requires the
repo-root files via `mobile/src/assets/userImages.ts`. No embedded
base64/data-URI copies. Wired into splash, secure-login/privacy,
physiotherapy, nutrition/daily-activity, Web Public consultation hero and
Medical Team showcase with natural aspect ratio (object-contain /
resizeMode contain, no crop).

Note: GitHub Pages serves `docs/`, so `docs/assets/*.png` must exist in the
repo for the live site; the build copies them there locally, but binary
files cannot be pushed through the text-only GitHub connector used here.
