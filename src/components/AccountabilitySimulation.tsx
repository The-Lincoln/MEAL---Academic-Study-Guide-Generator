/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FeedbackMessage } from '../types';
import { MessageSquare, ShieldAlert, Sparkles, AlertTriangle, ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SIMULATION_FEEDBACKS: FeedbackMessage[] = [
  {
    id: "fb-1",
    channel: "Toll-Free Emergency Hotline (Reactive)",
    clientType: "Displaced Person",
    content: "The distribution queue is too chaotic, and elderly refugees are being pushed out of the lines by younger crowds. My 74-year-old mother waited 6 hours and left with zero supplies.",
    sentiment: "urgent",
    recommendedResponse: "Establish a prioritized 'Fast-Track Lane' for elderly and disabled clients, staffed with designated helpers and protected shaded waiting zones."
  },
  {
    id: "fb-2",
    channel: "Proactive Household Survey (Proactive)",
    clientType: "Local Farmer",
    content: "The agricultural toolkit contains high-yield seeds that are excellent, but you distributed them after the planting rains had already completed. Now the seeds are useless until next year, which might damage their viability.",
    sentiment: "critical",
    recommendedResponse: "Implement Adaptive Management: adjust the logistical calendar of suppliers to align with climate forecasts rather than rigid calendar quarters, and coordinate seed viability preservation workshops."
  },
  {
    id: "fb-3",
    channel: "SecureSuggestion Box (Reactive)",
    clientType: "Community Leader",
    content: "We appreciate the high-calorie peanut bars, but some milk ingredients make infants sick. Our families traditional style is to boil lentils and clean grains instead. Could you customize the packages?",
    sentiment: "neutral",
    recommendedResponse: "Pivot nutritional packages dynamically. Exchange a proportion of pre-packaged bar lots for cash-matching vouchers allowing families to secure traditional clean grains locally."
  },
  {
    id: "fb-4",
    channel: "Focus Group Discussion (Proactive)",
    clientType: "Health Volunteer",
    content: "The hygiene booklets are written in English only, but 80% of regional mothers are only literate in local dialect dialects and communicate via spoken language. They find the booklets confusing.",
    sentiment: "critical",
    recommendedResponse: "Revise outputs to be fully inclusive. Translate materials into local dialects and generate audio-narrated visual illustrations or community poster diagrams."
  }
];

export default function AccountabilitySimulation() {
  const [messages, setMessages] = useState<FeedbackMessage[]>(SIMULATION_FEEDBACKS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPivot, setSelectedPivot] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [simCompleted, setSimCompleted] = useState(false);
  
  const currentMsg = messages[currentIndex];

  const pivotOptions = [
    {
      id: "opt-1",
      text: "Ignore the feedback, noting that current distribution policies were already validated by central leadership.",
      isCorrect: false,
      critique: "Incorrect. The purpose of MEAL is Client-Responsive adaptation. Retaining rigid processes when they disrupt dignity violates primary accountability standards."
    },
    {
      id: "opt-2",
      text: currentMsg?.recommendedResponse || "",
      isCorrect: true,
      critique: "Excellent! Safe, timely adaptive management based directly on community voice is the gold standard of 'good enough' responsiveness."
    },
    {
      id: "opt-3",
      text: "Postpone action until a six-month scientific questionnaire evaluation study is performed across multiple regions.",
      isCorrect: false,
      critique: "Incorrect. While systematic checks are useful, 'good enough' timelines prioritize fast, light adjustments during sudden crises to prevent current suffering."
    }
  ];

  // Randomise option sorting so the correct answer is not always opt-2
  // We'll stable-sort by length to avoid random flickering on every render
  const sortedOptions = [...pivotOptions].sort((a, b) => a.text.length - b.text.length);

  const handleSelectOption = (optId: string) => {
    if (hasAnswered) return;
    setSelectedPivot(optId);
  };

  const handleSubmitDecision = () => {
    if (!selectedPivot) return;
    
    const chosen = pivotOptions.find(o => o.id === selectedPivot);
    if (chosen?.isCorrect) {
      setScore(prev => prev + 1);
    }
    setHasAnswered(true);
  };

  const handleNext = () => {
    setSelectedPivot(null);
    setHasAnswered(false);
    if (currentIndex < messages.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setSimCompleted(true);
    }
  };

  const handleResetSimulation = () => {
    setCurrentIndex(0);
    setSelectedPivot(null);
    setHasAnswered(false);
    setScore(0);
    setSimCompleted(false);
  };

  const getSentimentStyle = (sentiment: string) => {
    switch (sentiment) {
      case 'urgent': return 'bg-red-50 text-red-700 border border-red-200';
      case 'critical': return 'bg-amber-50 text-amber-700 border border-amber-200';
      default: return 'bg-slate-100 text-slate-600 border border-slate-200';
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm" id="accountability-sim">
      <div className="border-b border-slate-150 pb-4 mb-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-850 flex items-center gap-2">
            <MessageSquare size={18} className="text-blue-600" />
            Client Feedback & Adaptive Pivot Simulator
          </h3>
          <p className="text-xs text-slate-500">
            Practice humanitarian accountability by reviewing proactive/reactive communications and executing program adjustments.
          </p>
        </div>
        <div className="text-xs bg-slate-50 border border-slate-200 rounded px-2.5 font-bold text-slate-600 py-1">
          Module score: {score} / {messages.length}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!simCompleted ? (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Feedback ticket */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl" />
              
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                <div className="flex gap-2 text-xs">
                  <span className="bg-slate-200 text-slate-850 px-2.5 py-1 rounded-full border border-slate-300 font-bold">
                    🗣️ {currentMsg.clientType} Source
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-200 font-bold">
                    Channel: {currentMsg.channel}
                  </span>
                </div>
                <span className={`text-[10px] uppercase font-mono font-extrabold px-2 py-0.5 rounded ${getSentimentStyle(currentMsg.sentiment)}`}>
                  {currentMsg.sentiment}
                </span>
              </div>

              <div className="my-3 pl-3 border-l-2 border-emerald-500 py-1">
                <p className="text-sm font-medium italic text-slate-800 leading-relaxed">
                  &ldquo;{currentMsg.content}&rdquo;
                </p>
              </div>
            </div>

            {/* Pivot decision making options */}
            <div className="space-y-3 font-sans">
              <h4 className="text-[10px] uppercase font-extrabold text-slate-600 tracking-wider flex items-center gap-1.5 mb-1 bg-slate-50 p-2 border border-slate-150 rounded-lg">
                <span>🎯</span> Choose Adaptive Programmatic Response:
              </h4>

              <div className="grid grid-cols-1 gap-2.5 text-slate-800">
                {sortedOptions.map((opt) => {
                  const isSelected = selectedPivot === opt.id;
                  let cardStyle = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700';
                  
                  if (hasAnswered) {
                    if (opt.isCorrect) {
                      cardStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800';
                    } else if (isSelected) {
                      cardStyle = 'bg-red-50 border-red-400 text-red-800';
                    } else {
                      cardStyle = 'bg-slate-50/50 border-slate-100 text-slate-400 opacity-60';
                    }
                  } else if (isSelected) {
                    cardStyle = 'bg-blue-50 border-blue-400 text-blue-900';
                  }

                  return (
                    <button
                      key={opt.id}
                      id={`pivot-option-${opt.id}`}
                      onClick={() => handleSelectOption(opt.id)}
                      disabled={hasAnswered}
                      className={`p-3.5 text-left text-xs rounded-xl border transition-all duration-150 flex items-start gap-3 cursor-pointer ${cardStyle}`}
                    >
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 text-[10px] ${
                        isSelected ? 'border-blue-600 bg-blue-105 text-blue-700' : 'border-slate-300 bg-slate-50'
                      }`}>
                        {isSelected ? '✓' : ''}
                      </span>
                      <span className="font-semibold leading-relaxed">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Critique Feedback */}
            {hasAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl border bg-slate-50 border-slate-200 space-y-2"
              >
                {pivotOptions.find(o => o.id === selectedPivot)?.isCorrect ? (
                  <div className="flex gap-2 items-start">
                    <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-widest font-mono">Response Validated</p>
                      <p className="text-xs text-slate-705 mt-1 leading-relaxed font-sans">
                        {pivotOptions.find(o => o.id === selectedPivot)?.critique}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2 items-start">
                    <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-[10px] font-extrabold text-red-750 uppercase tracking-widest font-mono">Sub-optimal Remedy</p>
                      <p className="text-xs text-slate-705 mt-1 leading-relaxed font-sans">
                        {pivotOptions.find(o => o.id === selectedPivot)?.critique}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Submit or Next Controls */}
            <div className="flex justify-end pt-2">
              {!hasAnswered ? (
                <button
                  onClick={handleSubmitDecision}
                  disabled={!selectedPivot}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg text-xs font-bold cursor-pointer shadow-md transition-colors"
                >
                  Commit Action Response
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold cursor-pointer shadow-md flex items-center gap-1 transition-colors"
                >
                  {currentIndex < messages.length - 1 ? 'Go to next feedback' : 'Verify final grade'}
                  <ArrowRight size={13} />
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-10 space-y-6"
          >
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-2xl shadow-inner font-bold">
              ✓
            </div>

            <div className="space-y-2">
              <h4 className="text-base font-bold text-slate-800 font-sans tracking-tight">Responsiveness Training Completed</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Excellent! You successfully addressed {score} out of {messages.length} emergency local feedbacks with correct responsive pivots!
              </p>
            </div>

            <div className="max-w-md mx-auto p-4 bg-slate-100 border border-slate-200 rounded-xl space-y-2 text-left text-xs text-slate-705 leading-relaxed font-sans">
              <p className="font-extrabold text-blue-605 font-mono text-[9px] uppercase tracking-widest">Key Takeaway lesson:</p>
              <p className="font-sans">
                In emergencies, static logframes are secondary to community accountability. Setting up reactive (e.g. feedback collection boxes) and proactive (e.g. focused dialogue) channels satisfies the client rights guidelines and drives rapid, evidence-driven adaptive pivots!
              </p>
            </div>

            <button
              onClick={handleResetSimulation}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors"
            >
              Restart Simulator
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
