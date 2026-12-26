export type ScreenKey = 'splash'|'login'|'otp'|'home'|'appointments'|'digest'|'medicine'|'orders'|'prescriptions'|'reports'|'scans'|'profile'|'settings'|'lecture'|'query'|'onboarding'|'order-detail'|'articles'|'article';
export type Navigate = (s: ScreenKey) => void;
