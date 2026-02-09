
import React, { useState } from 'react';
import { MigrationStep, MigrationStepStatus } from '../types';

const INITIAL_STEPS: MigrationStep[] = [
  { id: '1', title: 'Data Source Inventory', description: 'List all Excel files, worksheets, and named ranges used in your current reporting.', category: 'Data Prep', status: MigrationStepStatus.COMPLETED },
  { id: '2', title: 'Cleanse & Flatten Data', description: 'Transform multi-level headers and merged cells into flat tabular formats.', category: 'Data Prep', status: MigrationStepStatus.IN_PROGRESS },
  { id: '3', title: 'Power Query Migration', description: 'Translate Excel VLOOKUPs and manual cleanup steps into M language steps in Power Query.', category: 'Data Prep', status: MigrationStepStatus.NOT_STARTED },
  { id: '4', title: 'Define the Star Schema', description: 'Identify Fact and Dimension tables to build a high-performance data model.', category: 'Modeling', status: MigrationStepStatus.NOT_STARTED },
  { id: '5', title: 'Excel Formula to DAX', description: 'Convert cell-based formulas and Pivot Table calculations into reusable DAX Measures.', category: 'Modeling', status: MigrationStepStatus.NOT_STARTED },
  { id: '6', title: 'Design Interactive Visuals', description: 'Replace static Excel charts with Power BI interactive visuals and drill-throughs.', category: 'Visualization', status: MigrationStepStatus.NOT_STARTED },
  { id: '7', title: 'Publish to Service', description: 'Upload your .pbix file and configure scheduled data refreshes.', category: 'Governance', status: MigrationStepStatus.NOT_STARTED },
];

const Roadmap: React.FC = () => {
  const [steps, setSteps] = useState(INITIAL_STEPS);

  const toggleStatus = (id: string) => {
    setSteps(prev => prev.map(step => {
      if (step.id === id) {
        const statuses = Object.values(MigrationStepStatus);
        const currentIndex = statuses.indexOf(step.status);
        const nextStatus = statuses[(currentIndex + 1) % statuses.length];
        return { ...step, status: nextStatus };
      }
      return step;
    }));
  };

  const getStatusColor = (status: MigrationStepStatus) => {
    switch (status) {
      case MigrationStepStatus.COMPLETED: return 'bg-green-100 text-green-700 border-green-200';
      case MigrationStepStatus.IN_PROGRESS: return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Migration Roadmap</h1>
        <p className="text-gray-600 mt-2">Track your journey from legacy Excel workbooks to a modern Power BI architecture.</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {steps.map((step, idx) => (
          <div key={step.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between group transition-all hover:shadow-md">
            <div className="flex items-start space-x-4">
              <div className="mt-1 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500 shrink-0">
                {idx + 1}
              </div>
              <div>
                <div className="flex items-center space-x-3 mb-1">
                  <h3 className="text-lg font-bold text-gray-800">{step.title}</h3>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200">
                    {step.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <button 
                onClick={() => toggleStatus(step.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${getStatusColor(step.status)}`}
              >
                {step.status.replace('_', ' ')}
              </button>
              <div className="text-gray-300 group-hover:text-gray-400 hidden md:block">
                <i className="fas fa-chevron-right"></i>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roadmap;
