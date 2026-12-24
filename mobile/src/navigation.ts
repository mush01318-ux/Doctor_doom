export type ScreenKey = 'splash'|'login'|'otp'|'home'|'course'|'appointments'|'digest'|'medicine-store'|'orders'|'prescriptions'|'reports'|'scans'|'profile'|'settings'|'lecture'|'query'|'onboarding'|'allergies'|'history'|'cart'|'order-detail'|'vaccination'|'articles'|'article';
export type Navigate = (s: ScreenKey) => void;
