import React from 'react';
import { 
  LayoutDashboard, 
  MessageSquareText, 
  Wallet, 
  Settings, 
  Activity, 
  LineChart, 
  Layers, 
  History,
  MousePointer2
} from 'lucide-react';

interface SidebarProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = () => {
  const tools = [
    { icon: MousePointer2, label: 'Cursor' },
    { icon: LineChart, label: 'Trend Line' },
    { icon: Layers, label: 'Fibonacci' },
    { icon: Activity, label: 'Indicators' },
  ];

  return (
    <div className="w-14 bg-donut-bg border-r border-donut-border flex flex-col items-center py-6 gap-8 z-20 shrink-0">
      {/* Brand Icon */}
      <div className="w-8 h-8 flex items-center justify-center shrink-0 border border-donut-text rotate-45 group hover:bg-donut-text transition-all duration-300">
          <span className="font-serif-display font-bold text-donut-text text-xl -rotate-45 group-hover:text-donut-bg">D</span>
      </div>

      {/* Trading Tools (Visual only for aesthetic match) */}
      <div className="flex flex-col gap-6 w-full items-center pt-2">
        {tools.map((Tool, i) => (
          <button 
            key={i}
            className="text-donut-subtext hover:text-donut-text transition-all"
            title={Tool.label}
          >
            <Tool.icon size={18} strokeWidth={1.5} />
          </button>
        ))}
      </div>

      <div className="flex-1" />

      {/* Bottom Actions */}
      <button className="text-donut-subtext hover:text-donut-text transition-colors pb-4">
        <Settings size={20} strokeWidth={1.5} />
      </button>
    </div>
  );
};

export default Sidebar;