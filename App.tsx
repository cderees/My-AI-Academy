
import React, { useState } from 'react';
import Layout from './components/Layout';
import Roadmap from './components/Roadmap';
import MigrationAnalyzer from './components/MigrationAnalyzer';
import FormulaConverter from './components/FormulaConverter';
import ChatAssistant from './components/ChatAssistant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('roadmap');

  const renderContent = () => {
    switch (activeTab) {
      case 'roadmap':
        return <Roadmap />;
      case 'analyzer':
        return <MigrationAnalyzer />;
      case 'converter':
        return <FormulaConverter />;
      case 'assistant':
        return <ChatAssistant />;
      default:
        return <Roadmap />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="animate-fadeIn">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
