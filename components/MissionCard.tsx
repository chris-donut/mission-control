import React from 'react';
import { Play, TrendingUp, TrendingDown, AlertCircle, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';
import { MissionTemplate, MissionReview } from '../types';

interface MissionCardProps {
  data: MissionTemplate | MissionReview;
  onStart?: () => void;
}

const MissionCard: React.FC<MissionCardProps> = ({ data, onStart }) => {
  // Render Mission Template (Proposal)
  if (data.type === 'MISSION_TEMPLATE') {
    return (
      <div className="bg-donut-card border border-donut-border p-6 my-2 max-w-md shadow-lg relative overflow-hidden group">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-donut-accent/50"></div>
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-1.5 border border-donut-accent/30 rounded-none text-donut-accent">
                <ShieldCheck size={16} />
            </div>
            <h3 className="font-serif-display text-donut-text text-xl italic tracking-wide">Mission Proposal</h3>
          </div>
          <span className="text-[10px] uppercase tracking-widest px-2 py-1 bg-donut-bg border border-donut-border text-donut-subtext">
            {data.style}
          </span>
        </div>

        <div className="space-y-4 mb-8 font-mono text-xs">
            <div className="flex justify-between items-end border-b border-donut-border/50 pb-1 border-dashed">
                <span className="text-donut-subtext uppercase">Capital Alloc.</span>
                <span className="text-donut-text font-bold text-sm">${data.capital_usd}</span>
            </div>
            <div className="flex justify-between items-end border-b border-donut-border/50 pb-1 border-dashed">
                <span className="text-donut-subtext uppercase">Duration</span>
                <span className="text-donut-text">{data.duration_hours} Hours</span>
            </div>
            <div className="flex justify-between items-end border-b border-donut-border/50 pb-1 border-dashed">
                <span className="text-donut-subtext uppercase">Max Risk</span>
                <span className="text-donut-danger">-{data.max_loss_pct}%</span>
            </div>
            <div className="flex justify-between items-end border-b border-donut-border/50 pb-1 border-dashed">
                <span className="text-donut-subtext uppercase">Target</span>
                <span className="text-donut-success">+{data.target_return_pct}%</span>
            </div>
            <div className="flex justify-between items-end border-b border-donut-border/50 pb-1 border-dashed">
                <span className="text-donut-subtext uppercase">Markets</span>
                <span className="text-donut-text">{data.preferred_markets.join(', ')}</span>
            </div>
        </div>

        <div className="bg-donut-bg p-4 mb-6 text-xs text-donut-subtext italic font-light border-l-2 border-donut-border">
            "{data.notes}"
        </div>

        <button 
            onClick={onStart}
            className="w-full py-4 bg-donut-text hover:bg-white text-donut-bg font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all hover:shadow-[0_0_15px_rgba(228,218,194,0.3)]"
        >
            <Play size={12} fill="currentColor" />
            Initialize
        </button>
      </div>
    );
  }

  // Render Mission Review (Profit Card)
  if (data.type === 'MISSION_REVIEW') {
    const isWin = data.pnl_pct >= 0;
    const isBreach = data.outcome === 'LOSS_BREACH';

    return (
      <div className="bg-donut-card border border-donut-border p-6 my-2 max-w-md relative overflow-hidden">
        {/* Abstract Planet Graphic Background */}
        <div className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-2xl opacity-10 ${isWin ? 'bg-donut-success' : 'bg-donut-danger'}`}></div>

        <div className="flex items-center justify-between mb-8 relative z-10">
          <h3 className="font-serif-display text-donut-text text-xl italic flex items-center gap-3">
            Profit Card
            {isWin ? <CheckCircle2 size={16} className="text-donut-success"/> : <AlertCircle size={16} className="text-donut-danger"/>}
          </h3>
          <span className={`text-[10px] uppercase tracking-widest px-2 py-1 border ${
            isWin 
                ? 'text-donut-success border-donut-success/30' 
                : 'text-donut-danger border-donut-danger/30'
          }`}>
            {data.outcome.replace('_', ' ')}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
            <div className="bg-donut-bg border border-donut-border p-4">
                <p className="text-[10px] text-donut-subtext uppercase tracking-widest mb-2">Net PnL</p>
                <p className={`text-2xl font-serif-display ${isWin ? 'text-donut-success' : 'text-donut-danger'}`}>
                    {data.pnl_pct > 0 ? '+' : ''}{data.pnl_pct}%
                </p>
            </div>
            <div className="bg-donut-bg border border-donut-border p-4">
                <p className="text-[10px] text-donut-subtext uppercase tracking-widest mb-2">Drawdown</p>
                <p className={`text-2xl font-serif-display ${isBreach ? 'text-donut-danger' : 'text-donut-accent'}`}>
                    {data.max_drawdown_pct}%
                </p>
            </div>
        </div>

        <div className="space-y-3 text-xs font-mono text-donut-subtext mb-8 relative z-10">
            <div className="flex justify-between border-b border-donut-border pb-2 border-dashed">
                <span>vs Cash</span>
                <span className={data.pnl_pct > 0 ? 'text-donut-success' : 'text-donut-subtext'}>
                    {data.vs_cash_pct > 0 ? '+' : ''}{data.vs_cash_pct}%
                </span>
            </div>
            <div className="flex justify-between border-b border-donut-border pb-2 border-dashed">
                <span>vs Benchmark</span>
                <span className={data.vs_benchmark_pct > 0 ? 'text-donut-success' : 'text-donut-danger'}>
                    {data.vs_benchmark_pct > 0 ? '+' : ''}{data.vs_benchmark_pct}%
                </span>
            </div>
        </div>

        <div className="bg-donut-accent/5 border border-donut-accent/10 p-4 relative z-10">
            <p className="text-donut-accent font-bold uppercase tracking-widest text-[10px] mb-2 flex items-center gap-2">
                <ShieldCheck size={12}/> Analysis
            </p>
            <p className="text-donut-text text-xs leading-relaxed font-light">
                {data.recommendation === 'RUN_AGAIN' ? 'System recommends iteration to establish baseline.' : 'Volatility breach detected. Adjust parameters.'}
                <br/>
                <span className="text-donut-subtext mt-2 block opacity-70">
                    &gt; {data.suggested_changes.map(s => s.replace(/_/g, ' ')).join(' / ')}
                </span>
            </p>
        </div>
      </div>
    );
  }

  return null;
};

export default MissionCard;