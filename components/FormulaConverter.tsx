
import React, { useState } from 'react';
import { convertFormula } from '../services/geminiService';
import { FormulaConversion } from '../types';

const FormulaConverter: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversion, setConversion] = useState<FormulaConversion | null>(null);

  const handleConvert = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const data = await convertFormula(input);
      setConversion(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Formula to DAX Converter</h1>
        <p className="text-gray-600 mt-2">Stop using cell references. Start using data models. Convert your Excel logic to Power BI measures instantly.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <label className="block text-sm font-bold text-gray-700 mb-2">Excel Formula</label>
          <input
            type="text"
            className="w-full p-4 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-yellow-500 outline-none"
            placeholder="e.g. =SUMIFS(Sales[Amount], Sales[Region], 'East')"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={handleConvert}
            disabled={loading}
            className="w-full mt-4 py-3 powerbi-bg-yellow text-black font-bold rounded-lg transition-all hover:bg-yellow-400 shadow disabled:opacity-50"
          >
            {loading ? 'Converting...' : 'Convert to DAX'}
          </button>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
            <h4 className="text-xs font-bold text-yellow-800 uppercase mb-2 flex items-center">
              <i className="fas fa-lightbulb mr-2"></i> Did you know?
            </h4>
            <p className="text-xs text-yellow-700 leading-relaxed">
              In Power BI, you don't reference cells (A1:B10). You reference columns (Table[Column]). DAX measures are calculated dynamically based on user filters.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 overflow-hidden flex flex-col">
          <label className="block text-sm font-bold text-gray-700 mb-2">DAX Measurement</label>
          {conversion ? (
            <div className="flex-1 flex flex-col space-y-4">
              <div className="p-4 bg-slate-900 rounded-lg font-mono text-sm text-yellow-400 relative group">
                <button 
                   onClick={() => navigator.clipboard.writeText(conversion.dax)}
                   className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1.5 bg-white/10 rounded hover:bg-white/20 text-xs transition-opacity"
                >
                  <i className="fas fa-copy"></i>
                </button>
                <pre className="whitespace-pre-wrap">{conversion.dax}</pre>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800 mb-1">Logic Explanation</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{conversion.explanation}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-12">
              <i className="fas fa-calculator text-4xl mb-4"></i>
              <p className="text-sm">Input an Excel formula to see the conversion.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormulaConverter;
