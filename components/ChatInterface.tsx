import React, { useRef, useEffect } from 'react';
import { Send, Loader2, Sparkles, ChevronRight, Shield, Scale, Rocket, Crosshair, Timer, Activity } from 'lucide-react';
import { Message, MissionTemplate, ActiveMission } from '../types';
import MissionCard from './MissionCard';
import ReactMarkdown from 'react-markdown';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  input: string;
  setInput: (v: string) => void;
  onSend: () => void;
  onStartMission: (template: MissionTemplate) => void;
  activeMission: ActiveMission | null;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  messages, 
  isLoading, 
  input, 
  setInput, 
  onSend,
  onStartMission,
  activeMission
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  const cleanContent = (content: string) => {
    return content.replace(/```json[\s\S]*?```/, '').trim();
  };

  const handleQuickStart = (type: 'Conservative' | 'Balanced' | 'Aggressive') => {
    const prompts = {
      'Conservative': "Draft a CONSERVATIVE mission template for SOL/USDC with low risk (max 3% loss) and a 24h duration.",
      'Balanced': "Draft a BALANCED swing trading mission for SOL/USDC. Target 5-8% return with standard risk.",
      'Aggressive': "Draft an AGGRESSIVE scalping mission for SOL with tight stops and high activity."
    };
    setInput(prompts[type]);
  };

  return (
    <div className="flex flex-col h-full bg-donut-bg border-l border-donut-border w-[400px] shrink-0">
      {/* Header */}
      <div className="h-16 px-5 border-b border-donut-border flex items-center justify-between shrink-0 bg-donut-bg">
        <div>
            <h2 className="text-xl font-serif-display text-donut-text flex items-center gap-2 tracking-wide">
                <Crosshair size={18} className={activeMission ? "text-donut-accent animate-pulse" : "text-donut-subtext"} />
                Mission Control
            </h2>
            <div className="flex items-center gap-2">
                <div className={`w-1 h-1 rounded-sm ${activeMission ? 'bg-donut-accent' : 'bg-donut-subtext'}`}></div>
                <p className="text-[10px] text-donut-subtext uppercase tracking-[0.2em]">
                    {activeMission ? 'Uplink Active' : 'System Idle'}
                </p>
            </div>
        </div>
        <button className="text-donut-subtext hover:text-donut-text transition-colors">
            <ChevronRight size={18} />
        </button>
      </div>

      {/* Live Mission Status Widget (Visible when running) */}
      {activeMission && (
          <div className="px-5 py-4 bg-donut-card border-b border-donut-accent/20 shrink-0">
            <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold text-donut-subtext uppercase tracking-widest">Active Protocol</span>
                <span className="text-[10px] text-donut-accent bg-donut-accent/10 px-2 py-0.5 border border-donut-accent/20 animate-pulse-slow">LIVE SIGNAL</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-donut-bg border border-donut-border rounded-none text-donut-text">
                    {activeMission.template.style === 'conservative' && <Shield size={18}/>}
                    {activeMission.template.style === 'balanced' && <Scale size={18}/>}
                    {activeMission.template.style === 'aggressive' && <Rocket size={18}/>}
                </div>
                <div>
                    <div className="text-base font-serif-display text-donut-text leading-none mb-1.5">{activeMission.template.style.charAt(0).toUpperCase() + activeMission.template.style.slice(1)} Class</div>
                    <div className="text-xs text-donut-subtext font-mono">
                        {activeMission.template.preferred_markets.join('/')} • <span className="text-donut-accent">${activeMission.template.capital_usd}</span>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-px bg-donut-border border border-donut-border">
                <div className="bg-donut-card p-2 flex items-center gap-2">
                    <Timer size={12} className="text-donut-subtext"/>
                    <div className="text-xs text-donut-text font-mono">
                        T-Minus {activeMission.template.duration_hours}h
                    </div>
                </div>
                <div className="bg-donut-card p-2 flex items-center gap-2">
                    <Activity size={12} className="text-donut-subtext"/>
                    <div className="text-xs text-donut-text font-mono">
                        Risk {activeMission.template.max_loss_pct}%
                    </div>
                </div>
            </div>
          </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-8 scrollbar-thin scrollbar-thumb-donut-border relative">
        {messages.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 border border-donut-border bg-donut-card flex items-center justify-center mb-8 rotate-45">
                   <div className="-rotate-45">
                        <Crosshair size={32} className="text-donut-accent opacity-80" />
                   </div>
                </div>
                
                <h2 className="text-2xl font-serif-display text-donut-text mb-3">Initialize Uplink</h2>
                <p className="text-donut-subtext text-sm mb-10 max-w-[260px] leading-relaxed font-light">
                  "In the void of the market, a strategy is your only tether."
                </p>

                <div className="grid gap-4 w-full max-w-xs">
                   <button 
                        onClick={() => handleQuickStart('Conservative')}
                        className="group flex items-center gap-4 w-full p-3 bg-donut-bg hover:bg-donut-card border border-donut-border hover:border-donut-success/40 transition-all text-left"
                   >
                        <div className="p-2 bg-donut-card group-hover:bg-donut-success/10 text-donut-subtext group-hover:text-donut-success transition-colors">
                            <Shield size={18} />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-donut-text font-serif-display tracking-wide">Conservative</div>
                            <div className="text-[10px] text-donut-subtext font-mono">Low Volatility • Secure</div>
                        </div>
                   </button>

                   <button 
                        onClick={() => handleQuickStart('Balanced')}
                        className="group flex items-center gap-4 w-full p-3 bg-donut-bg hover:bg-donut-card border border-donut-border hover:border-donut-accent/40 transition-all text-left"
                   >
                        <div className="p-2 bg-donut-card group-hover:bg-donut-accent/10 text-donut-subtext group-hover:text-donut-accent transition-colors">
                            <Scale size={18} />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-donut-text font-serif-display tracking-wide">Balanced</div>
                            <div className="text-[10px] text-donut-subtext font-mono">Standard • Swing</div>
                        </div>
                   </button>

                   <button 
                        onClick={() => handleQuickStart('Aggressive')}
                        className="group flex items-center gap-4 w-full p-3 bg-donut-bg hover:bg-donut-card border border-donut-border hover:border-donut-danger/40 transition-all text-left"
                   >
                        <div className="p-2 bg-donut-card group-hover:bg-donut-danger/10 text-donut-subtext group-hover:text-donut-danger transition-colors">
                            <Rocket size={18} />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-donut-text font-serif-display tracking-wide">Aggressive</div>
                            <div className="text-[10px] text-donut-subtext font-mono">High Risk • Velocity</div>
                        </div>
                   </button>
                </div>
            </div>
        ) : (
            messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`flex max-w-[95%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
                
                {/* Bubble */}
                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    {/* Role Label */}
                    <span className="text-[10px] text-donut-subtext mb-1.5 ml-1 uppercase tracking-widest font-mono">{msg.role === 'user' ? 'USER_01' : 'DONUT_CORE'}</span>
                    
                    <div className={`px-5 py-4 text-sm leading-relaxed ${
                    msg.role === 'user' 
                        ? 'bg-donut-border/50 text-donut-text border border-donut-border' 
                        : 'bg-transparent text-donut-text w-full'
                    }`}>
                    <ReactMarkdown 
                        className="markdown-content space-y-3 text-[14px] font-light"
                        components={{
                            p: ({node, ...props}) => <p {...props} className="mb-3 last:mb-0" />,
                            ul: ({node, ...props}) => <ul {...props} className="list-disc pl-4 mb-3 text-donut-subtext" />,
                            ol: ({node, ...props}) => <ol {...props} className="list-decimal pl-4 mb-3 text-donut-subtext" />,
                            li: ({node, ...props}) => <li {...props} className="mb-1" />,
                            strong: ({node, ...props}) => <strong {...props} className="font-bold text-donut-accent" />
                        }}
                    >
                        {cleanContent(msg.content)}
                    </ReactMarkdown>
                    </div>

                    {/* Structured Data (Mission Template or Review) */}
                    {msg.structuredData && (
                    <div className="mt-4 w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <MissionCard 
                            data={msg.structuredData} 
                            onStart={() => {
                                if (msg.structuredData?.type === 'MISSION_TEMPLATE') {
                                    onStartMission(msg.structuredData);
                                }
                            }}
                        />
                    </div>
                    )}
                </div>
                </div>
            </div>
            ))
        )}
        
        {isLoading && (
          <div className="flex justify-start w-full px-5">
            <div className="flex items-center gap-3 text-donut-accent">
                <Loader2 className="animate-spin" size={16} />
                <span className="text-xs font-mono uppercase tracking-widest animate-pulse">Computing Trajectory...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-5 border-t border-donut-border bg-donut-bg">
        <div className="relative flex items-end bg-donut-card border border-donut-border focus-within:border-donut-accent transition-colors">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={messages.length === 0 ? "Enter command..." : "Transmit data..."}
            className="w-full bg-transparent text-donut-text px-4 py-4 outline-none placeholder-donut-subtext/50 text-sm resize-none h-[56px] max-h-[120px] font-mono"
            disabled={isLoading}
            rows={1}
          />
          <button 
            onClick={onSend}
            disabled={!input.trim() || isLoading}
            className="p-3 m-1 text-donut-accent hover:text-donut-text disabled:opacity-30 disabled:cursor-not-allowed transition-colors shrink-0"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;