// Developer feature flags. Default values ship in code; Admin System
// Configuration can override helpAgent at runtime (localStorage demo —
// real value comes from backend app_settings once alp is wired).
export const FEATURES = {
  helpAgent: true, // floating "Can I help you?" website agent
} as const;

export const HELP_AGENT_KEY = 'careflow_feature_help_agent';
export const HELP_AGENT_EVENT = 'careflow-help-agent';

export function isHelpAgentEnabled(): boolean {
  try {
    const v = localStorage.getItem(HELP_AGENT_KEY);
    if (v === '1') return true;
    if (v === '0') return false;
  } catch { /* storage unavailable: fall through to code default */ }
  return FEATURES.helpAgent;
}

export function setHelpAgentEnabled(on: boolean): void {
  try { localStorage.setItem(HELP_AGENT_KEY, on ? '1' : '0'); } catch { /* demo only */ }
  window.dispatchEvent(new Event(HELP_AGENT_EVENT));
}

// App version + update manifest (dev/testing). Mock local manifest — real
// value comes from backend app_settings / store release once alp is wired.
// forced=true in manifest = blocking update popup; false = optional.
export const APP_VERSION = 'careflow-0.1.0-alp';
export const APP_BUILD = 'dev-testing';
export type UpdateSimulate = 'none' | 'optional' | 'forced';
export const UPDATE_MANIFEST = {
  latestVersion: 'careflow-0.1.1-alp',
  forced: false,
  notes: 'Bug fixes and performance improvements for testing.',
} as const;
