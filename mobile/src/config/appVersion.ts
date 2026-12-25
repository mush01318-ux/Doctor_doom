// App version + update manifest (dev/testing). Mock local manifest — real
// value comes from backend app_settings / store release once alp is wired.
export const APP_VERSION = 'careflow-0.1.0-alp';
export const APP_BUILD = 'dev-testing';
export type UpdateSimulate = 'none' | 'optional' | 'forced';
export const UPDATE_MANIFEST = {
  latestVersion: 'careflow-0.1.1-alp',
  forced: false,
  notes: 'Bug fixes and performance improvements for testing.',
} as const;
