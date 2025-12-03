import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MOCK_CHART_DATA } from '../constants';
import { TrendingUp, Clock, AlertTriangle, ChevronDown, Maximize2, Camera, MoreHorizontal } from 'lucide-react';

const MarketView: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-donut-bg overflow-hidden relative">
      {/* Asset Header */}
      <div className="h-16 border-b border-donut-border px-6 flex items-center justify-between bg-donut-bg shrink-0">
        <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 cursor-pointer group">
                <div className="w-8 h-8 bg-donut-card border border-donut-border flex items-center justify-center text-donut-accent font-serif-display italic text-xl group-hover:border-donut-accent transition-colors">S</div>
                <div>
                    <h2 className="text-xl font-serif-display text-donut-text flex items-center gap-2 leading-none">
                        SOL <span className="text-donut-subtext text-sm font-sans tracking-widest font-normal">/ USDC</span>
                    </h2>
                </div>
                <ChevronDown size={14} className="text-donut-subtext" />
            </div>

            <div className="flex items-center gap-8 pl-4 border-l border-donut-border h-8">
                <div>
                    <span className="text-xl font-mono text-donut-text tracking-tight">$140.16</span>
                </div>
                <div className="hidden lg:block">
                    <div className="text-[10px] text-donut-subtext uppercase tracking-widest mb-0.5">24h Shift</div>
                    <div className="text-xs font-mono text-donut-success flex items-center gap-1">
                        +0.85%
                    </div>
                </div>
            </div>
        </div>

        <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-donut-card border border-transparent hover:border-donut-border text-donut-subtext hover:text-donut-text transition-all"><Camera size={18}/></button>
            <button className="p-2 hover:bg-donut-card border border-transparent hover:border-donut-border text-donut-subtext hover:text-donut-text transition-all"><Maximize2 size={18}/></button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="h-10 border-b border-donut-border flex items-center px-4 gap-4 bg-donut-bg">
        <div className="flex gap-1 border-r border-donut-border pr-4">
            {['1m', '5m', '15m', '1h', '4h', 'D', 'W'].map((tf) => (
                <button 
                    key={tf} 
                    className={`px-3 py-1 text-[10px] uppercase tracking-wider hover:text-donut-text transition-colors ${tf === '1h' ? 'text-donut-accent font-bold' : 'text-donut-subtext'}`}
                >
                    {tf}
                </button>
            ))}
        </div>
        <div className="flex items-center gap-2 text-donut-subtext text-xs cursor-pointer hover:text-donut-text">
            <TrendingUp size={14} />
            <span className="uppercase tracking-wider text-[10px]">Indicators</span>
        </div>
      </div>

      {/* Chart Area */}
      <div className="flex-1 w-full relative group bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900/20 to-transparent">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MOCK_CHART_DATA} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D46A43" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#D46A43" stopOpacity={0}/>
              </linearGradient>
              <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#222226" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gridPattern)" />
            
            <XAxis dataKey="time" hide />
            <YAxis 
                orientation="right" 
                domain={['dataMin - 2', 'dataMax + 2']} 
                tick={{fill: '#7D7295', fontSize: 10, fontFamily: 'JetBrains Mono'}} 
                axisLine={false}
                tickLine={false}
                tickCount={8}
                tickFormatter={(val) => val.toFixed(2)}
            />
            <Tooltip 
                contentStyle={{ backgroundColor: '#0C0C0E', borderColor: '#D46A43', color: '#E4DAC2', fontSize: '12px', fontFamily: 'Space Grotesk' }}
                itemStyle={{ color: '#D46A43' }}
                cursor={{ stroke: '#7D7295', strokeDasharray: '4 4' }}
            />
            <Area 
                type="step" 
                dataKey="value" 
                stroke="#D46A43" 
                strokeWidth={1.5}
                fillOpacity={1} 
                fill="url(#colorValue)" 
                isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
        
        {/* Floating AI Insight Pill on Chart */}
        <div className="absolute top-6 left-6 bg-donut-card/90 backdrop-blur-sm border border-donut-accent/30 p-4 max-w-xs shadow-2xl hidden md:block">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-donut-accent animate-pulse-slow"></div>
                <span className="text-[10px] font-bold text-donut-accent uppercase tracking-[0.2em]">Donut Insight</span>
            </div>
            <p className="text-xs text-donut-text leading-relaxed font-light">
                Price is testing the <span className="text-white font-mono">142.50</span> resistance level. Volume divergence suggests potential breakout.
            </p>
        </div>
      </div>
    </div>
  );
};

export default MarketView;