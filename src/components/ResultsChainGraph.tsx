/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LogframeNode } from '../types';
import { ArrowRight, HelpCircle, AlertCircle, PlusCircle, Trash2, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResultsChainGraphProps {
  nodes: LogframeNode[];
  onUpdateNodes: (updated: LogframeNode[]) => void;
}

export default function ResultsChainGraph({ nodes, onUpdateNodes }: ResultsChainGraphProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(nodes[0]?.id || null);
  const [customType, setCustomType] = useState<'Input' | 'Activity' | 'Output' | 'Outcome' | 'Impact'>('Input');
  const [customContent, setCustomContent] = useState('');
  const [customAssumptions, setCustomAssumptions] = useState('');
  const [customIndicators, setCustomIndicators] = useState('');

  const nodeColors: Record<LogframeNode['type'], { bg: string; border: string; text: string; badge: string }> = {
    Input: {
      bg: 'bg-indigo-50/40 border-indigo-200 hover:bg-indigo-50 text-indigo-900',
      border: 'border-indigo-200',
      text: 'text-indigo-600',
      badge: 'bg-indigo-100 text-indigo-800 border border-indigo-200'
    },
    Activity: {
      bg: 'bg-emerald-50/40 border-emerald-200 hover:bg-emerald-50 text-emerald-900',
      border: 'border-emerald-200',
      text: 'text-emerald-600',
      badge: 'bg-emerald-100 text-emerald-800 border border-emerald-200'
    },
    Output: {
      bg: 'bg-cyan-50/40 border-cyan-200 hover:bg-cyan-50 text-cyan-900',
      border: 'border-cyan-200',
      text: 'text-cyan-600',
      badge: 'bg-cyan-100 text-cyan-800 border border-cyan-200'
    },
    Outcome: {
      bg: 'bg-purple-50/40 border-purple-200 hover:bg-purple-50 text-purple-900',
      border: 'border-purple-200',
      text: 'text-purple-600',
      badge: 'bg-purple-100 text-purple-800 border border-purple-200'
    },
    Impact: {
      bg: 'bg-amber-50/40 border-amber-200 hover:bg-amber-50 text-amber-900',
      border: 'border-amber-200',
      text: 'text-amber-600',
      badge: 'bg-amber-100 text-amber-800 border border-amber-200'
    }
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  const handleAddNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customContent.trim()) return;

    const newNode: LogframeNode = {
      id: `custom-node-${Date.now()}`,
      type: customType,
      content: customContent,
      assumptions: customAssumptions || undefined,
      indicators: customIndicators || undefined
    };

    const updated = [...nodes, newNode];
    onUpdateNodes(updated);
    setSelectedNodeId(newNode.id);
    
    // reset form
    setCustomContent('');
    setCustomAssumptions('');
    setCustomIndicators('');
  };

  const handleDeleteNode = (id: string) => {
    const updated = nodes.filter(n => n.id !== id);
    onUpdateNodes(updated);
    if (selectedNodeId === id) {
      setSelectedNodeId(updated[0]?.id || null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="results-chain-grid">
      {/* Visual interactive flow */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800 font-sans tracking-tight">Causal Sequence Canvas</h3>
              <p className="text-xs text-slate-500">Underneath every developmental design is a causal chain of resources translating to long-term impact.</p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded border border-slate-200 font-mono">
              Nodes: {nodes.length}
            </span>
          </div>

          {/* Flow list with responsive arrows */}
          <div className="space-y-4">
            {['Input', 'Activity', 'Output', 'Outcome', 'Impact'].map((tierType) => {
              const tierNodes = nodes.filter(n => n.type === tierType);
              return (
                <div key={tierType} className="border-l-2 border-dashed border-slate-200 pl-4 py-1 relative">
                  <div className="absolute -left-[7px] top-6 w-3 h-3 rounded-full bg-slate-300" />
                  
                  <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded uppercase mb-2 ${nodeColors[tierType as any].badge}`}>
                    {tierType}s
                  </span>
                  
                  {tierNodes.length === 0 ? (
                    <p className="text-xs text-slate-400 italic py-2 pl-2">No defined {tierType.toLowerCase()} elements</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {tierNodes.map((node) => {
                        const style = nodeColors[node.type];
                        const isSelected = selectedNodeId === node.id;
                        return (
                          <div
                            key={node.id}
                            id={`node-card-${node.id}`}
                            onClick={() => setSelectedNodeId(node.id)}
                            className={`p-3.5 rounded-lg border text-left cursor-pointer transition-all duration-200 relative ${
                              isSelected 
                                ? 'bg-slate-900 border-slate-950 text-white shadow-md scale-[1.01]' 
                                : `${style.bg} ${style.border}`
                            }`}
                          >
                            <div className="flex justify-between items-start gap-2">
                              <p className={`text-xs font-bold leading-relaxed line-clamp-2 pr-4 ${
                                isSelected ? 'text-white' : 'text-slate-800'
                              }`}>{node.content}</p>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteNode(node.id);
                                }}
                                className={`p-0.5 rounded hover:bg-slate-150 transition-colors ${
                                  isSelected ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-400 hover:text-red-500 hover:bg-slate-50'
                                }`}
                                title="Remove node"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>

                            <div className={`mt-2.5 flex items-center justify-between text-[10px] ${
                              isSelected ? 'text-slate-300' : 'text-slate-500'
                            }`}>
                              <span className="flex items-center gap-1 font-sans">
                                {node.indicators && <List size={11} className={isSelected ? 'text-blue-300' : style.text} />}
                                {node.indicators ? 'Indicators set' : 'No indicators'}
                              </span>
                              <span className="flex items-center gap-1 font-sans">
                                {node.assumptions && <AlertCircle size={11} className={isSelected ? 'text-slate-300' : 'text-slate-400'} />}
                                {node.assumptions ? 'Assumptions logged' : 'No assumptions'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sandbox Node insertion */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm text-slate-800">
          <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
            <PlusCircle size={16} className="text-blue-600" />
            Add Custom Causal Element
          </h4>
          <form onSubmit={handleAddNode} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Causal Tier</label>
                <select
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
                >
                  <option value="Input">Input (Resources)</option>
                  <option value="Activity">Activity (Tasks/Actions)</option>
                  <option value="Output">Output (Deliverables)</option>
                  <option value="Outcome">Outcome (Behavior Changes)</option>
                  <option value="Impact">Impact (Structural Changes)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Standard Indicators</label>
                <input
                  type="text"
                  value={customIndicators}
                  onChange={(e) => setCustomIndicators(e.target.value)}
                  placeholder="e.g. % drop in waterborne disease rate, metric tons distributed"
                  className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Description of element</label>
              <textarea
                value={customContent}
                onChange={(e) => setCustomContent(e.target.value)}
                placeholder="e.g. Conduct clean hygiene courses, or distribute 200 fuel-efficient stoves."
                rows={2}
                className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Risk Assumptions (Crucial Logframe constraint)</label>
              <input
                type="text"
                value={customAssumptions}
                onChange={(e) => setCustomAssumptions(e.target.value)}
                placeholder="External realities required (e.g. local customs permit female agency attendance)"
                className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer"
            >
              Add to Results Chain
            </button>
          </form>
        </div>
      </div>

      {/* Side Details inspectorpanel */}
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm sticky top-6">
          <h3 className="text-sm font-bold text-slate-850 mb-4 flex items-center gap-2">
            <HelpCircle size={18} className="text-blue-600" />
            Causal Node Inspector
          </h3>

          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-5"
              >
                <div>
                  <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded uppercase mb-2 ${nodeColors[selectedNode.type].badge}`}>
                    {selectedNode.type} Details
                  </span>
                  <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 text-slate-800">
                    <p className="text-xs text-slate-700 font-sans font-medium leading-relaxed">{selectedNode.content}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1 font-mono">
                    <span>📐</span> Measurement Indicator
                  </h4>
                  <div className="bg-slate-50/55 p-3 rounded-lg border border-slate-150">
                    {selectedNode.indicators ? (
                      <p className="text-[11px] text-slate-600 font-mono leading-relaxed">{selectedNode.indicators}</p>
                    ) : (
                      <p className="text-xs text-slate-400 italic">No verification indicators added yet. Standardized criteria recommends committing a clear metric index.</p>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1 font-mono">
                    <span>⚠️</span> Risks & Causal Assumptions
                  </h4>
                  <div className="bg-slate-50/55 p-3 rounded-lg border border-slate-150">
                    {selectedNode.assumptions ? (
                      <p className="text-xs text-slate-600 leading-relaxed font-sans">{selectedNode.assumptions}</p>
                    ) : (
                      <p className="text-xs text-slate-400 italic">No analytical constraints mapped. Real programs rely heavily on external variables remaining stable.</p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-150 text-[10px] text-blue-900 space-y-1 bg-blue-50/60 p-3 rounded-lg border border-blue-100">
                  <p className="font-extrabold uppercase tracking-wide text-blue-950 font-sans">Methodological Tip:</p>
                  <p className="leading-normal font-sans">
                    {selectedNode.type === 'Input' && "Inputs include personnel, materials and currencies. They unlock the planned tasks."}
                    {selectedNode.type === 'Activity' && "Activities must be documented inside dynamic tracker calendars for operational timeliness."}
                    {selectedNode.type === 'Output' && "Outputs constitute products direct under your command. Deliverables are measured strictly by quantity."}
                    {selectedNode.type === 'Outcome' && "Outcomes capture shift in community behavior. This represents target utility of goods."}
                    {selectedNode.type === 'Impact' && "Impact signifies systemic change years after project completion, monitored with OECD/DAC guidelines."}
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="text-center py-12 text-slate-400 font-sans">
                <p className="text-sm font-semibold">No node selected.</p>
                <p className="text-xs mt-1 leading-normal">Select any causal card on the left to inspect variables, verification tools, and assumptions.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
