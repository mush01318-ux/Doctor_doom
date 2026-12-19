export type ScreenKey = 'splash'|'login'|'home'|'appointments'|'orders'|'medicine-store'|'digest'|'profile'|'settings';
export type Navigate = (s: ScreenKey) => void;
