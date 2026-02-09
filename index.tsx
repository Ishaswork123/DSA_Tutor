
import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { ALGORITHMS, CATEGORIES } from './constants';
import { Algorithm, DryRunStep, Category } from './types';
import { getTutorExplanation } from './services/geminiService';

const App = () => {
  const [selectedAlgoId, setSelectedAlgoId] = useState<string>(ALGORITHMS[0].id);
  const [activeTab, setActiveTab] = useState<'explanation' | 'code' | 'dry-run' | 'complexity'>('explanation');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [tutorQuery, setTutorQuery] = useState('');
  const [tutorResponse, setTutorResponse] = useState('');
  const [isTutorLoading, setIsTutorLoading] = useState(false);

  const selectedAlgo = useMemo(() => 
    ALGORITHMS.find(a => a.id === selectedAlgoId) || ALGORITHMS[0], 
  [selectedAlgoId]);

  const dryRunSteps = useMemo(() => {
    const defaultInput = [64, 34, 25, 12, 22, 11].slice(0, 6);
    return selectedAlgo.generateSteps(defaultInput);
  }, [selectedAlgo]);

  useEffect(() => {
    setCurrentStepIndex(0);
    setTutorResponse('');
    setTutorQuery('');
  }, [selectedAlgoId]);

  const handleAskTutor = async () => {
    if (!tutorQuery.trim()) return;
    setIsTutorLoading(true);
    const response = await getTutorExplanation(selectedAlgo.name, tutorQuery);
    setTutorResponse(response || 'Sorry, I could not generate an explanation at this time.');
    setIsTutorLoading(false);
  };

  const getComplexityColor = (val: string) => {
    if (val.includes('n²')) return 'text-rose-500 bg-rose-50 border-rose-100';
    if (val.includes('log n')) return 'text-emerald-500 bg-emerald-50 border-emerald-100';
    if (val.includes('n')) return 'text-sky-500 bg-sky-50 border-sky-100';
    return 'text-indigo-500 bg-indigo-50 border-indigo-100';
  };

  const renderSidebar = () => (
    <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0 shadow-2xl lg:shadow-none`}>
      <div className="flex flex-col h-full">
        <div className="p-8 border-b border-slate-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">D</div>
            <h1 className="text-xl font-bold text-white tracking-tight">DSA Workbench</h1>
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Interactive Learning</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-8 scrollbar-hide">
          {CATEGORIES.map(category => (
            <div key={category}>
              <h3 className="px-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1 h-1 bg-indigo-500 rounded-full"></span>
                {category}
              </h3>
              <div className="space-y-1">
                {ALGORITHMS.filter(a => a.category === category).map(algo => (
                  <button
                    key={algo.id}
                    onClick={() => {
                      setSelectedAlgoId(algo.id);
                      if (window.innerWidth < 1024) setIsSidebarOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-between group ${
                      selectedAlgoId === algo.id 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20 translate-x-1' 
                        : 'hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span>{algo.name}</span>
                    {selectedAlgoId === algo.id && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );

  const renderTabs = () => {
    const tabs = [
      { id: 'explanation', label: 'Concept', icon: '📖' },
      { id: 'code', label: 'Python Source', icon: '🐍' },
      { id: 'dry-run', label: 'Interactive Viz', icon: '⚡' },
      { id: 'complexity', label: 'Efficiency', icon: '📊' },
    ];

    return (
      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl mb-10 overflow-x-auto no-scrollbar max-w-fit">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'explanation':
        return (
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm mb-8">
              <h2 className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-4">The Challenge</h2>
              <p className="text-xl text-slate-800 font-medium leading-relaxed">{selectedAlgo.problem}</p>
            </div>
            
            <div className="space-y-12 pl-4 border-l-2 border-slate-50">
              <section>
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Mental Model</h2>
                <div className="text-slate-600 leading-[1.8] text-[1.05rem] whitespace-pre-wrap">
                  {selectedAlgo.explanation}
                </div>
              </section>

              <div className="bg-indigo-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-xl shadow-indigo-100">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">?</span>
                  Deep Dive with AI Tutor
                </h3>
                <div className="flex gap-3 mb-6 relative z-10">
                  <input 
                    type="text" 
                    value={tutorQuery}
                    onChange={(e) => setTutorQuery(e.target.value)}
                    placeholder="Ask anything (e.g., 'Explain the worst case')"
                    className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50 backdrop-blur-md"
                    onKeyDown={(e) => e.key === 'Enter' && handleAskTutor()}
                  />
                  <button 
                    onClick={handleAskTutor}
                    disabled={isTutorLoading}
                    className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-all active:scale-95 disabled:opacity-50"
                  >
                    {isTutorLoading ? '...' : 'Ask'}
                  </button>
                </div>
                {tutorResponse && (
                  <div className="bg-white text-slate-800 p-6 rounded-3xl animate-in zoom-in-95 duration-300 shadow-lg">
                    <p className="text-sm leading-relaxed">{tutorResponse}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'code':
        return (
          <div className="animate-in fade-in duration-500">
            <div className="bg-[#0f172a] rounded-[2.5rem] p-4 shadow-2xl border border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="ml-4 text-xs font-mono text-slate-500">algorithm_solution.py</span>
                </div>
                <button 
                  onClick={() => navigator.clipboard.writeText(selectedAlgo.pythonCode)}
                  className="text-xs bg-slate-800 text-slate-300 px-4 py-2 rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
                >
                  Copy
                </button>
              </div>
              <pre className="p-8 text-sm mono text-slate-300 overflow-x-auto leading-loose selection:bg-indigo-500/30">
                <code>{selectedAlgo.pythonCode}</code>
              </pre>
            </div>
          </div>
        );
      case 'dry-run':
        const currentStep = dryRunSteps[currentStepIndex];
        const progress = ((currentStepIndex + 1) / dryRunSteps.length) * 100;
        
        return (
          <div className="animate-in fade-in duration-500">
            <div className="mb-8">
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-500 ease-out rounded-full" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Start</span>
                <span>Progress: {Math.round(progress)}%</span>
                <span>Complete</span>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
              <div className="xl:col-span-7 space-y-8">
                <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
                  
                  <div className="flex gap-4 flex-wrap justify-center relative z-10">
                    {currentStep.array.map((val, idx) => {
                      const isHighlighted = currentStep.highlights.includes(idx);
                      const isSwapped = currentStep.swappedIndices.includes(idx);
                      return (
                        <div key={idx} className="flex flex-col items-center gap-3">
                          <div 
                            className={`w-16 h-16 flex items-center justify-center rounded-2xl border-4 transition-all duration-500 font-mono text-xl font-bold ${
                              isSwapped ? 'bg-emerald-500 border-emerald-600 text-white scale-110 shadow-lg shadow-emerald-200 rotate-3' :
                              isHighlighted ? 'bg-indigo-500 border-indigo-600 text-white scale-110 shadow-lg shadow-indigo-200' :
                              'bg-white border-slate-100 text-slate-700 shadow-sm'
                            }`}
                          >
                            {val}
                          </div>
                          <span className={`text-[10px] font-bold ${isHighlighted ? 'text-indigo-600' : 'text-slate-300'}`}>
                            idx {idx}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-16 flex items-center gap-6">
                    <button 
                      onClick={() => setCurrentStepIndex(Math.max(0, currentStepIndex - 1))}
                      disabled={currentStepIndex === 0}
                      className="w-14 h-14 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center hover:bg-white hover:shadow-md transition-all active:scale-90 disabled:opacity-30 group"
                    >
                      <svg className="w-6 h-6 text-slate-600 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    
                    <div className="text-center px-8">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Step</p>
                      <p className="text-2xl font-black text-slate-800">{currentStepIndex + 1} / {dryRunSteps.length}</p>
                    </div>

                    <button 
                      onClick={() => setCurrentStepIndex(Math.min(dryRunSteps.length - 1, currentStepIndex + 1))}
                      disabled={currentStepIndex === dryRunSteps.length - 1}
                      className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-90 disabled:opacity-30"
                    >
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-xl border-l-8 border-indigo-500">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">💡</span>
                    <h4 className="font-bold text-slate-300 uppercase tracking-widest text-xs">Explanation</h4>
                  </div>
                  <p className="text-lg font-medium leading-relaxed italic text-indigo-100">
                    "{currentStep.description}"
                  </p>
                </div>
              </div>

              <div className="xl:col-span-5">
                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-8 sticky top-8">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                    Execution Trace
                  </h3>
                  <div className="mono text-xs space-y-2">
                    {selectedAlgo.pythonCode.split('\n').map((line, i) => {
                      const isCurrentLine = currentStep.lineNumber === i + 1;
                      return (
                        <div key={i} className={`flex gap-6 px-4 py-2 rounded-2xl transition-all duration-300 ${isCurrentLine ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-[1.02]' : 'text-slate-500 opacity-60'}`}>
                          <span className="w-6 text-right font-bold select-none">{i + 1}</span>
                          <pre className="whitespace-pre truncate">{line}</pre>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'complexity':
        const timeClass = getComplexityColor(selectedAlgo.complexity.time);
        const spaceClass = getComplexityColor(selectedAlgo.complexity.space);
        
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-in fade-in zoom-in-95 duration-500">
            <div className={`p-10 rounded-[3rem] border-2 shadow-sm ${timeClass}`}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-white/60 flex items-center justify-center text-2xl shadow-sm">⏱️</div>
                <h3 className="text-xl font-bold">Time Efficiency</h3>
              </div>
              <div className="text-6xl font-black font-mono mb-8 tracking-tighter">{selectedAlgo.complexity.time}</div>
              <p className="text-sm font-medium leading-relaxed opacity-80">
                This metric represents the upper bound of steps required relative to input size (n).
                {selectedAlgo.complexity.time.includes('n²') 
                  ? ' Quadrating scaling: Execution time grows exponentially with data.' 
                  : ' Efficient scaling: Suitable for processing larger datasets.'}
              </p>
            </div>

            <div className={`p-10 rounded-[3rem] border-2 shadow-sm ${spaceClass}`}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-white/60 flex items-center justify-center text-2xl shadow-sm">💾</div>
                <h3 className="text-xl font-bold">Memory Footprint</h3>
              </div>
              <div className="text-6xl font-black font-mono mb-8 tracking-tighter">{selectedAlgo.complexity.space}</div>
              <p className="text-sm font-medium leading-relaxed opacity-80">
                Determines how much extra memory is needed while the algorithm is running.
                {selectedAlgo.complexity.space === 'O(1)' 
                  ? ' Constant space: Highly efficient as it sorts "in-place".' 
                  : ' Additional memory required proportional to the dataset.'}
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#fcfcfd]">
      {renderSidebar()}
      
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 flex items-center justify-between px-8 bg-white border-b border-slate-50 lg:hidden sticky top-0 z-40">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-500 bg-slate-50 rounded-xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <span className="font-bold text-slate-900 tracking-tight">Workbench</span>
          <div className="w-10 h-10 bg-indigo-500 rounded-xl"></div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 lg:p-16 scroll-smooth">
          <div className="max-w-6xl mx-auto">
            <header className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase rounded-lg tracking-widest">
                  {selectedAlgo.category}
                </span>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Verified Solution</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-tight">
                {selectedAlgo.name}<span className="text-indigo-600">.</span>
              </h1>
            </header>

            {renderTabs()}
            <div className="min-h-[600px]">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
