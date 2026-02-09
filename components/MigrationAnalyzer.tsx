
import React, { useState } from 'react';
import { analyzeExcelMigration } from '../services/geminiService';
import { AnalysisResult } from '../types';

const MigrationAnalyzer: React.FC = () => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!description.trim()) return;
    setLoading(true);
    try {
      const data = await analyzeExcelMigration(description);
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze. Check your API key or description.");
    } finally {
      setLoading(false);
    }
  };

  const getComplexityColor = (c: string) => {
    if (c === 'Low') return 'text-green-600 bg-green-50';
    if (c === 'Medium') return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Excel Structure Analyzer</h1>
        <p className="text-gray-600 mt-2">Describe your Excel workbook's tables, sheets, and logic to get a tailored Power BI migration plan.</p>
      </header>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <label className="block text-sm font-bold text-gray-700 mb-2">Workbook Description</label>
        <textarea
          className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 outline-none transition-all"
          placeholder="Example: I have 3 sheets. 'Sales' contains transactions with 15 columns. 'Products' is a lookup table. I use several VLOOKUPs between them and have a Pivot Table showing monthly trends..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="mt-4 flex justify-between items-center">
          <div className="text-xs text-gray-500 flex items-center">
            <i className="fas fa-info-circle mr-2"></i>
            Be specific about table names and messy formatting.
          </div>
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className={`px-6 py-2.5 powerbi-bg-yellow text-black font-bold rounded-lg shadow transition-all hover:bg-yellow-400 flex items-center ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <><i className="fas fa-circle-notch fa-spin mr-2"></i> Analyzing...</>
            ) : (
              <><i className="fas fa-wand-magic-sparkles mr-2"></i> Generate Plan</>
            )}
          </button>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
          {/* Complexity & Recommendations */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800">Complexity Assessment</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getComplexityColor(result.complexity)}`}>
                  {result.complexity}
                </span>
              </div>
              <ul className="space-y-3">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-600">
                    <i className="fas fa-check-circle text-green-500 mt-1 mr-3 shrink-0"></i>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">Suggested Star Schema</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Fact Tables</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.suggestedSchema.factTables.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-50 text-purple-700 border border-purple-100 rounded text-xs font-medium">{t}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Dimension Tables</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.suggestedSchema.dimensionTables.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded text-xs font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Power Query Steps */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-full">
            <h3 className="font-bold text-gray-800 mb-4">Power Query Transformation Guide</h3>
            <div className="space-y-4">
              {result.powerQuerySteps.map((step, i) => (
                <div key={i} className="relative pl-8 pb-6 border-l-2 border-gray-100 last:border-0 last:pb-0">
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-yellow-400 border-2 border-white shadow-sm"></div>
                  <p className="text-sm font-medium text-gray-700">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MigrationAnalyzer;
