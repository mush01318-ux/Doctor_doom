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
