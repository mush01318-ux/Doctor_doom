export type ScreenKey = 'splash'|'login'|'home'|'appointments'|'orders'|'digest'|'profile'|'settings';
export type Navigate = (s: ScreenKey) => void;
