/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Markdown from 'react-markdown';
import { HelpCircle, Terminal, CheckCircle2, ChevronRight, Briefcase, List } from 'lucide-react';
import { StudyGuideModule } from '../types';

interface GuideReaderProps {
  module: StudyGuideModule;
  customKeyTakeaways?: string[];
  customIstIndicators?: string[];
}

export default function GuideReader({ module, customKeyTakeaways, customIstIndicators }: GuideReaderProps) {
  // Use custom outputs if loaded from Gemini, otherwise fallback to modular presets
  const takeaways = customKeyTakeaways || module.goodEnoughTips;
  const indicators = customIstIndicators || module.suggestedTools.map(t => `${t.name}: ${t.description}`);

  return (
    <div className="space-y-6" id="guide-reader-container">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main core content panel */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex flex-col gap-2 pb-4 border-b border-slate-100 mb-6 font-sans">
            <span className="text-[10px] text-blue-600 font-mono font-extrabold uppercase tracking-widest">
              🛡️ HUMANITARIAN MEAL RESEARCH CURRICULUM
            </span>
            <h1 className="text-xl font-extrabold font-sans tracking-tight text-slate-800">{module.title}</h1>
            <p className="text-xs text-slate-500 leading-normal">{module.summary}</p>
          </div>

          {/* Markdown Content Block */}
          <div className="prose prose-slate max-w-none text-slate-700 text-xs leading-relaxed font-sans space-y-4">
            <div className="markdown-body">
              <Markdown>{module.fullContent}</Markdown>
            </div>
          </div>
        </div>

        {/* Side summary details card */}
        <div className="space-y-6">
          {/* Key deliverables takeaways */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5 font-sans tracking-tight">
              <CheckCircle2 size={16} className="text-blue-600" />
              Critical Takeaways / Tips
            </h3>
            <ul className="space-y-2.5">
              {takeaways.map((takeaway, idx) => (
                <li key={idx} className="flex gap-2.5 text-xs text-slate-700 items-start">
                  <span className="w-5 h-5 shrink-0 mt-0.5 rounded-full bg-slate-100 border border-slate-200 text-blue-600 flex items-center justify-center font-mono font-bold text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed font-sans">{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Standardized digital tools suggestions */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-3.5 flex items-center gap-1.5 font-sans tracking-tight">
              <Terminal size={16} className="text-amber-600 animate-pulse" />
              Indicators & Standardized Tools
            </h3>
            
            <div className="space-y-3">
              {module.suggestedTools && module.suggestedTools.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-[10px] uppercase font-bold text-slate-400 font-mono">Suggested Workflows</p>
                  {module.suggestedTools.map((tool, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all rounded-lg space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-800 font-sans">{tool.name}</span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-blue-100 uppercase text-blue-800 font-extrabold">
                          {tool.type}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-600">{tool.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Verified IST indicators from Gemini or modules */}
              <div className="space-y-2 pt-2.5 border-t border-slate-150">
                <p className="text-[10px] uppercase font-bold text-slate-400 font-mono">Standard Alignment Metrics (IST)</p>
                {indicators.map((ind, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-600 leading-normal pl-1">
                    <span className="text-blue-500 font-extrabold shrink-0 mt-0.5">▪</span>
                    <span className="font-sans">{ind}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
