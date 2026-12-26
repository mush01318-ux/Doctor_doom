export type ScreenKey = 'splash'|'login'|'otp'|'home'|'appointments'|'digest'|'medicine-store'|'orders'|'prescriptions'|'reports'|'scans'|'profile'|'settings'|'lecture'|'query'|'onboarding'|'cart'|'order-detail'|'articles'|'article';
export type Navigate = (s: ScreenKey) => void;
