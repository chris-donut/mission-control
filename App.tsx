import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import MarketView from './components/MarketView';
import PositionsPanel from './components/PositionsPanel';
import { Message, MissionTemplate, ActiveMission, MissionReview } from './types';
import { sendMessageToGemini } from './services/gemini';
import { Zap, StopCircle, Wallet } from 'lucide-react';

const generateId = () => Math.random().toString(36).substr(2, 9);

const App: React.FC = () => {
  // App state
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeMission, setActiveMission] = useState<ActiveMission | null>(null);
  const [walletBalance, setWalletBalance] = useState(350.27); 

  // Init chat
  useEffect(() => {
    const initChat = async () => {};
    initChat();
  }, []);

  const handleSendMessage = async (text: string = input) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: generateId(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const { text: responseText, structuredData } = await sendMessageToGemini(text, messages);
      
      const aiMsg: Message = {
        id: generateId(),
        role: 'model',
        content: responseText,
        timestamp: Date.now(),
        structuredData
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const startMission = (template: MissionTemplate) => {
    const newMission: ActiveMission = {
      id: generateId(),
      template,
      startTime: Date.now(),
      status: 'running',
      currentPnL: 0
    };
    setActiveMission(newMission);
    
    // System acknowledgment in chat
    const sysMsg: Message = {
        id: generateId(),
        content: `**Uplink Established:** ${template.style} protocol on ${template.preferred_markets.join(', ')}. Capital locked: $${template.capital_usd}.`,
        timestamp: Date.now(),
        role: 'model'
    };
    setMessages(prev => [...prev, sysMsg]);
  };

  // DEBUG TOOL: Simulate Mission End
  const simulateMissionEnd = async (outcomeType: 'WIN' | 'LOSS') => {
    if (!activeMission) return;
    setIsLoading(true);

    const pnl = outcomeType === 'WIN' 
        ? (Math.random() * 5 + 1).toFixed(2)
        : (Math.random() * -5 - 0.5).toFixed(2);
    
    const drawdown = (Number(pnl) - Math.random() * 2).toFixed(2);
    
    const summary = JSON.stringify({
        invested_capital: activeMission.template.capital_usd,
        duration_hours: activeMission.template.duration_hours,
        final_pnl_pct: pnl,
        max_drawdown_pct: drawdown,
        number_of_trades: Math.floor(Math.random() * 10) + 2,
        benchmark_hold_pct: (Math.random() * 4 - 2).toFixed(2),
        risk_budget_pct: activeMission.template.max_loss_pct,
        did_breach_risk: Number(drawdown) < -activeMission.template.max_loss_pct
    });

    const prompt = `[SYSTEM_EVENT: MISSION_COMPLETED]
    Here is the data from the execution engine. 
    1. Analyze the results.
    2. Output the MISSION_REVIEW JSON.
    3. Provide a brief reflection text.
    4. End with a 3-option multiple choice question to guide the next mission.
    Data: ${summary}`;

    try {
        const { text, structuredData } = await sendMessageToGemini(prompt, messages);
        const aiMsg: Message = {
            id: generateId(),
            role: 'model',
            content: text,
            timestamp: Date.now(),
            structuredData
        };
        setMessages(prev => [...prev, aiMsg]);
        setActiveMission(null);
        
        const pnlAmount = (activeMission.template.capital_usd * Number(pnl)) / 100;
        setWalletBalance(prev => prev + pnlAmount);
    } catch (e) {
        console.error("Simulation failed", e);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-donut-bg text-donut-text overflow-hidden font-sans selection:bg-donut-accent selection:text-donut-bg">
      {/* 1. Left Vertical Toolbar */}
      <Sidebar />

      {/* 2. Main Workspace (Chart + Bottom Panel) */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <div className="h-16 border-b border-donut-border flex items-center justify-between px-6 shrink-0 bg-donut-bg">
          <div className="flex items-center gap-8 text-sm font-medium">
             <span className="text-donut-text hover:text-donut-accent cursor-pointer uppercase tracking-widest text-xs border-b border-donut-accent pb-0.5">Trade</span>
             <span className="text-donut-subtext hover:text-donut-text cursor-pointer uppercase tracking-widest text-xs">Markets</span>
             <span className="text-donut-subtext hover:text-donut-text cursor-pointer uppercase tracking-widest text-xs">Earn</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 text-sm text-donut-text mr-2 bg-donut-card px-3 py-1.5 border border-donut-border">
                <Wallet size={14} className="text-donut-subtext"/>
                <span className="font-mono">${walletBalance.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
             </div>
             <button className="bg-donut-text text-donut-bg hover:bg-white border border-transparent px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all">
                Deposit
             </button>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="flex-1 flex overflow-hidden">
            {/* Center: Chart & Positions */}
            <div className="flex-1 flex flex-col min-w-0 border-r border-donut-border">
                <div className="flex-1 min-h-0">
                    <MarketView />
                </div>
                {/* Fixed Height Bottom Panel */}
                <PositionsPanel 
                    walletBalance={walletBalance} 
                    activeMission={activeMission} 
                />
            </div>

            {/* Right: AI Panel (Persistent) */}
            <ChatInterface 
                messages={messages} 
                isLoading={isLoading} 
                input={input} 
                setInput={setInput} 
                onSend={() => handleSendMessage()}
                onStartMission={startMission}
                activeMission={activeMission}
            />
        </div>
      </div>

      {/* Hidden Dev Tools for Simulation */}
      {activeMission && (
          <div className="fixed bottom-4 left-20 z-50 flex gap-2">
            <button 
                onClick={() => simulateMissionEnd('WIN')}
                className="flex items-center gap-1 text-[10px] bg-donut-card text-donut-success px-2 py-1 border border-donut-success/30 uppercase tracking-widest hover:bg-donut-success/10"
            >
                <Zap size={10} /> Sim Win
            </button>
            <button 
                onClick={() => simulateMissionEnd('LOSS')}
                className="flex items-center gap-1 text-[10px] bg-donut-card text-donut-danger px-2 py-1 border border-donut-danger/30 uppercase tracking-widest hover:bg-donut-danger/10"
            >
                <StopCircle size={10} /> Sim Loss
            </button>
        </div>
      )}
    </div>
  );
};

export default App;