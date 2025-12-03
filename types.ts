export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: number;
  // If the AI outputs a special JSON block, we parse it and attach it here
  structuredData?: MissionTemplate | MissionReview | null;
}

export type MissionStyle = 'conservative' | 'balanced' | 'aggressive';
export type MissionMode = 'HIL' | 'AUTO';

export interface MissionTemplate {
  type: 'MISSION_TEMPLATE';
  profile_id: string;
  capital_usd: number;
  duration_hours: number;
  max_loss_pct: number;
  target_return_pct: number;
  style: MissionStyle;
  mode: MissionMode;
  preferred_markets: string[];
  notes: string;
}

export interface MissionReview {
  type: 'MISSION_REVIEW';
  mission_id: string;
  outcome: 'WIN_CLEAN' | 'WIN_NOISY' | 'LOSS_WITHIN_PLAN' | 'LOSS_BREACH';
  pnl_pct: number;
  max_drawdown_pct: number;
  risk_budget_pct: number;
  vs_cash_pct: number;
  vs_benchmark_pct: number;
  recommendation: string;
  suggested_changes: string[];
}

export interface ActiveMission {
  id: string;
  template: MissionTemplate;
  startTime: number;
  status: 'running' | 'completed' | 'stopped';
  currentPnL?: number;
}

export interface Wallet {
  balance: number;
  currency: string;
}

export interface ChartDataPoint {
  time: string;
  value: number;
}