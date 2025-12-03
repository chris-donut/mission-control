import React from 'react';
import { ActiveMission, Wallet } from '../types';
import { MoreHorizontal } from 'lucide-react';

interface PositionsPanelProps {
  walletBalance: number;
  activeMission: ActiveMission | null;
}

const PositionsPanel: React.FC<PositionsPanelProps> = ({ walletBalance, activeMission }) => {
  return (
    <div className="h-64 border-t border-donut-border bg-donut-bg flex flex-col shrink-0">
      <div className="flex items-center px-6 border-b border-donut-border">
        {['Positions', 'Orders', 'History', 'Log'].map((tab, i) => (
          <button 
            key={tab}
            className={`px-4 py-3 text-xs uppercase tracking-widest font-medium transition-colors border-b-2 ${
              i === 0 
                ? 'text-donut-text border-donut-accent' 
                : 'text-donut-subtext border-transparent hover:text-donut-text hover:border-donut-subtext'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] uppercase tracking-wider text-donut-subtext border-b border-donut-border/50">
              <th className="px-6 py-4 font-normal">Asset</th>
              <th className="px-6 py-4 font-normal">Type</th>
              <th className="px-6 py-4 font-normal text-right">Size</th>
              <th className="px-6 py-4 font-normal text-right">Value</th>
              <th className="px-6 py-4 font-normal text-right">Est. PnL</th>
              <th className="px-6 py-4 font-normal text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm font-light">
            {/* Cash Row */}
            <tr className="border-b border-donut-border/30 hover:bg-donut-card/50 transition-colors group">
                <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-6 h-6 border border-donut-subtext flex items-center justify-center text-donut-subtext text-xs group-hover:border-donut-text group-hover:text-donut-text">$</div>
                    <span className="text-donut-text font-serif-display text-lg tracking-wide">USDC</span>
                </td>
                <td className="px-6 py-4 text-donut-subtext font-mono text-xs">Wallet</td>
                <td className="px-6 py-4 text-right font-mono text-donut-text">{(walletBalance).toFixed(2)}</td>
                <td className="px-6 py-4 text-right font-mono text-donut-text">${(walletBalance).toFixed(2)}</td>
                <td className="px-6 py-4 text-right font-mono text-donut-subtext">-</td>
                <td className="px-6 py-4 text-right">
                    <button className="text-donut-accent hover:text-white text-xs uppercase tracking-widest">Deposit</button>
                </td>
            </tr>

            {/* Active Mission Row */}
            {activeMission ? (
                <tr className="bg-donut-accent/5 border-b border-donut-accent/20 hover:bg-donut-accent/10 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-6 h-6 bg-donut-accent text-donut-bg flex items-center justify-center font-bold text-xs">M</div>
                        <div>
                            <span className="text-donut-text font-serif-display text-lg block leading-none">{activeMission.template.preferred_markets[0]}</span>
                            <span className="text-[10px] text-donut-accent uppercase tracking-widest">{activeMission.template.style}</span>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                         <span className="px-2 py-0.5 border border-donut-accent/30 text-[10px] text-donut-accent uppercase tracking-widest">
                            ACTIVE
                         </span>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-donut-text">
                        ${activeMission.template.capital_usd.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-donut-text">
                        ${activeMission.template.capital_usd.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-donut-subtext">
                        <span className="animate-pulse">Pending...</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                        <button className="p-1 hover:bg-donut-border rounded-none text-donut-subtext">
                            <MoreHorizontal size={16} />
                        </button>
                    </td>
                </tr>
            ) : (
                <tr className="border-b border-donut-border/20">
                   <td colSpan={6} className="px-6 py-12 text-center text-donut-subtext text-xs font-mono uppercase tracking-widest opacity-50">
                       // No Active Signals Detected
                   </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PositionsPanel;