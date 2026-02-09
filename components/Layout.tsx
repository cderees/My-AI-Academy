
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'roadmap', label: 'Roadmap', icon: 'fa-map' },
    { id: 'analyzer', label: 'Excel Analyzer', icon: 'fa-magnifying-glass-chart' },
    { id: 'converter', label: 'Formula Converter', icon: 'fa-calculator' },
    { id: 'assistant', label: 'AI Assistant', icon: 'fa-robot' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 powerbi-dark text-white flex flex-col shrink-0">
        <div className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 powerbi-bg-yellow rounded-lg flex items-center justify-center text-black font-bold text-xl">
            P
          </div>
          <span className="font-bold text-lg tracking-tight">Migration Hub</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === tab.id 
                  ? 'bg-yellow-500/20 text-yellow-400 border-l-4 border-yellow-500' 
                  : 'hover:bg-white/5 text-gray-400'
              }`}
            >
              <i className={`fas ${tab.icon} w-5`}></i>
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10 text-xs text-gray-500">
          <p>Powered by Gemini AI</p>
          <p>© 2024 BI Professional Hub</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50 p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
