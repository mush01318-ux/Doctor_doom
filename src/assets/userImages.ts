// User-supplied images (2026-12-24), served as files from public/assets/
// (copied to docs/assets/ by the Vite build). No embedded data URIs.
// BASE_URL is './' so paths resolve on GitHub Pages project sites and locally.
// Natural aspect ratios preserved; render with object-contain, no crop.
const base = import.meta.env.BASE_URL;

export const splashscreenImage = `${base}assets/splashscreen.png`;
export const privacyShieldImage = `${base}assets/privacy-shield.png`;
export const physiotherapyImage = `${base}assets/physiotherapy.png`;
export const healthyBowlImage = `${base}assets/healthy-bowl.png`;
export const consultationImage = `${base}assets/consultation.png`;
export const medicalTeamImage = `${base}assets/medical-team.png`;
