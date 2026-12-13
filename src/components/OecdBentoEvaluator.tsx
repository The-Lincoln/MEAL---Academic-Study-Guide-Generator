/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EvaluationResult } from '../types';
import { Award, ShieldAlert, Sparkles, CheckSquare, Loader2, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface OecdBentoEvaluatorProps {
  onEvaluate: (title: string, description: string) => Promise<EvaluationResult | null>;
}

export default function OecdBentoEvaluator({ onEvaluate }: OecdBentoEvaluatorProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const resp = await onEvaluate(title, description);
      if (resp) {
        setResult(resp);
      } else {
        setError('Server returned no response. Verify settings and try again.');
      }
    } catch (err: any) {
      setError(err?.message || 'Verification of project against OECD benchmark failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadPreset = (pTitle: string, pDesc: string) => {
    setTitle(pTitle);
    setDescription(pDesc);
    setResult(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'bg-emerald-500';
    if (score >= 6) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getScoreTextClass = (score: number) => {
    if (score >= 8) return 'text-emerald-400';
    if (score >= 6) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm" id="oecd-bento-assessor">
      <div className="border-b border-slate-150 pb-4 mb-5">
        <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
          <Award size={18} className="text-blue-600" />
          OECD/DAC Program Criteria Assessor
        </h3>
        <p className="text-xs text-slate-500">
          Grade and bulletproof your relief program design against standard OECD/DAC evaluation criteria.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form panel */}
        <div className="lg:col-span-2 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4 text-slate-800">
            <div>
              <label className="block text-xs uppercase font-extrabold text-slate-500 mb-1 font-mono tracking-wider">
                Program Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Multi-Sector Health & Hygiene in Sud Refugee Camps"
                className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-extrabold text-slate-500 mb-1 font-mono tracking-wider">
                Proposed Interventions & Resources (Description)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail what inputs you distribute, training format, community feedbacks channels, and post-project logistics."
                rows={5}
                className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white font-sans leading-relaxed"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !title.trim() || !description.trim()}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg text-xs font-bold shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  Running OECD Evaluator...
                </>
              ) : (
                <>
                  <Sparkles size={13} />
                  Analyze Program Integrity
                </>
              )}
            </button>
          </form>

          {/* Quick presets */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-widest font-mono">Example Presets</p>
            <div className="space-y-1.5">
              <button
                onClick={() => loadPreset(
                  "Seed Kits & Agri-Coop Distribution",
                  "Distribute standard climate-resilient crop packages to 600 smallholder families in arid sub-district. Standard cash grant given in local coins. No feedback logs established on site yet, and monitoring is handled monthly on printed papers."
                )}
                className="w-full text-left p-2.5 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition-all text-xs text-slate-705 block font-medium"
              >
                🌾 Sub-optimal Agronomy Program (Good for training)
              </button>
              <button
                onClick={() => loadPreset(
                  "Solar Water Infrastructure & WASH Training",
                  "Installing 5 solar-pumped deep aquifers in marginalized villages with 10% cash matching contribution from residents. Setting reactive Suggestion Box and localized Toll-Free SMS service to report leaks. Deploying CommCare case files for community water committee monitors to check ongoing sanitation behaviors."
                )}
                className="w-full text-left p-2.5 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition-all text-xs text-slate-705 block font-medium"
              >
                💧 Sound Solar Water & WASH System (High scoring)
              </button>
            </div>
          </div>
        </div>

        {/* Results panel - Bento design */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="h-full min-h-[300px] bg-slate-50 border border-dashed border-slate-300 rounded-xl flex flex-col justify-center items-center text-center p-6 text-slate-500">
              <Loader2 size={32} className="animate-spin text-blue-600 mb-3" />
              <p className="text-sm font-bold text-slate-800">Gemini AI is parsing your program...</p>
              <p className="text-xs mt-1 max-w-sm text-slate-400 leading-normal">Evaluating Relevance, Effectiveness, Efficiency, Impact, and Sustainability using official OECD/DAC guidelines.</p>
            </div>
          ) : error ? (
            <div className="h-full min-h-[300px] bg-red-50 border border-red-200 rounded-xl flex items-center justify-center p-6 text-center text-red-655">
              <div className="space-y-2">
                <ShieldAlert className="mx-auto text-red-500" size={28} />
                <p className="text-sm font-bold">Evaluation Obstacle</p>
                <p className="text-xs text-red-600 max-w-xs">{error}</p>
              </div>
            </div>
          ) : result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              {/* Score Bento Matrix */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
                {[
                  { key: 'relevance', label: 'Relevance', data: result.relevance },
                  { key: 'effectiveness', label: 'Effectiveness', data: result.effectiveness },
                  { key: 'efficiency', label: 'Efficiency', data: result.efficiency },
                  { key: 'impact', label: 'Impact', data: result.impact },
                  { key: 'sustainability', label: 'Sustainability', data: result.sustainability },
                ].map((crit) => (
                  <div key={crit.key} className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex flex-col justify-between hover:border-slate-300 transition-colors">
                    <p className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-wider">{crit.label}</p>
                    <div className="my-2 text-center">
                      <span className={`text-2xl font-black font-sans ${getScoreTextClass(crit.data.score)}`}>
                        {crit.data.score}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold">/10</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                      <div className={`h-full ${getScoreColor(crit.data.score)}`} style={{ width: `${crit.data.score * 10}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary / Critique */}
              <div className="bg-slate-100/70 border border-slate-200 rounded-xl p-4">
                <h4 className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1.5 font-mono">Cumulative Evaluative Verdict</h4>
                <p className="text-xs text-slate-705 leading-relaxed font-sans">{result.summary}</p>
              </div>

              {/* Criterion Highlights */}
              <div className="space-y-2 bg-slate-50/70 p-2 border border-slate-200 rounded-xl max-h-[220px] overflow-y-auto">
                <p className="text-[9px] uppercase font-mono font-bold text-slate-400 px-2 pb-1 border-b border-slate-150 tracking-wider">Evaluation Detail Breakdown</p>
                {[
                  { label: 'Relevance', text: result.relevance.text },
                  { label: 'Effectiveness', text: result.effectiveness.text },
                  { label: 'Efficiency', text: result.efficiency.text },
                  { label: 'Impact', text: result.impact.text },
                  { label: 'Sustainability', text: result.sustainability.text },
                ].map((item) => (
                  <div key={item.label} className="p-2 hover:bg-slate-100/50 rounded transition-colors text-xs leading-normal">
                    <span className="font-bold text-slate-700">{item.label}:</span> <span className="text-slate-500">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Actionable recommendations checklist */}
              <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-blue-950">
                <h4 className="text-xs font-extrabold text-blue-900 mb-2 flex items-center gap-1">
                  <CheckSquare size={14} className="text-blue-600" />
                  Actionable MEAL Optimization Requirements
                </h4>
                <ul className="space-y-1.5">
                  {result.recommendations.map((rec, rIdx) => (
                    <li key={rIdx} className="flex gap-2 text-xs text-blue-900 items-start">
                      <CheckCircle2 size={13} className="text-blue-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[350px] bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center text-center p-6 text-slate-400">
              <div className="space-y-1">
                <span className="text-3xl">🧩</span>
                <p className="text-sm font-bold text-slate-700 mt-2">Inspector is idle.</p>
                <p className="text-xs max-w-sm mt-1 leading-normal text-slate-400">Load a sub-optimal or sound template preset at the left, or input your custom relief project details to generate a complete evaluation.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
