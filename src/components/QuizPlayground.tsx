/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle2, XCircle, RotateCcw, AlertTriangle, ChevronRight, BookOpen, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuizPlaygroundProps {
  questions: QuizQuestion[];
  flashcards: { question: string; answer: string }[];
  onGenerateNewQuiz?: () => void;
  isLoadingNewQuiz?: boolean;
}

export default function QuizPlayground({
  questions,
  flashcards,
  onGenerateNewQuiz,
  isLoadingNewQuiz
}: QuizPlaygroundProps) {
  const [activeTab, setActiveTab] = useState<'quiz' | 'flashcards'>('quiz');
  
  // Quiz states
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  
  // Flashcard states
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleSelectAnswer = (questionId: string, optionIndex: number) => {
    if (showResults) return; // locked after submission
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswerIndex) {
        score++;
      }
    });
    return score;
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setShowResults(false);
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex(prev => (prev + 1) % flashcards.length);
    }, 150);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex(prev => (prev - 1 + flashcards.length) % flashcards.length);
    }, 150);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm text-slate-800">
      {/* Switch menu */}
      <div className="flex border-b border-slate-200 mb-6 gap-6">
        <button
          onClick={() => setActiveTab('quiz')}
          className={`pb-3 text-sm font-bold transition-colors flex items-center gap-2 relative ${
            activeTab === 'quiz' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookOpen size={16} />
          Knowledge Quiz
          {activeTab === 'quiz' && (
            <motion.div layoutId="play-active-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('flashcards')}
          className={`pb-3 text-sm font-bold transition-colors flex items-center gap-2 relative ${
            activeTab === 'flashcards' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Layers size={16} />
          Flashcards ({flashcards.length})
          {activeTab === 'flashcards' && (
            <motion.div layoutId="play-active-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
          )}
        </button>
      </div>

      {activeTab === 'quiz' ? (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Adaptive Revision Assessment</h3>
              <p className="text-xs text-slate-500">Apply rigorous thinking to these concept alignment checks.</p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleResetQuiz}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded text-xs font-semibold cursor-pointer transition-colors"
              >
                <RotateCcw size={13} />
                Reset Quiz
              </button>

              {onGenerateNewQuiz && (
                <button
                  onClick={onGenerateNewQuiz}
                  disabled={isLoadingNewQuiz}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoadingNewQuiz ? 'Generating...' : 'Regenerate Questions'}
                </button>
              )}
            </div>
          </div>

          <div className="space-y-6">
            {questions.map((q, idx) => {
              const isAnswered = userAnswers[q.id] !== undefined;
              const selectedAnswer = userAnswers[q.id];
              const isCorrect = selectedAnswer === q.correctAnswerIndex;
              const hasSubmitted = showResults;

              return (
                <div key={q.id} className="p-4 bg-slate-50/50 border border-slate-200 rounded-lg space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 flex items-center justify-center bg-slate-200 text-blue-600 rounded-full text-xs font-bold font-mono">
                      {idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800 font-sans leading-snug">{q.question}</h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 ml-8">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = selectedAnswer === oIdx;
                      let optionStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
                      
                      if (hasSubmitted) {
                        if (oIdx === q.correctAnswerIndex) {
                          optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 font-medium';
                        } else if (isSelected && !isCorrect) {
                          optionStyle = 'bg-red-50 border-red-500 text-red-800 font-medium';
                        } else {
                          optionStyle = 'bg-white border-slate-100 text-slate-400 opacity-60';
                        }
                      } else if (isSelected) {
                        optionStyle = 'bg-blue-50 border-blue-500 text-blue-800 font-medium shadow-sm';
                      }

                      return (
                        <button
                          key={oIdx}
                          id={`quiz-option-${q.id}-${oIdx}`}
                          onClick={() => handleSelectAnswer(q.id, oIdx)}
                          disabled={hasSubmitted}
                          className={`p-3 text-left text-xs rounded border transition-all duration-150 cursor-pointer ${optionStyle}`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <span>{opt}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {hasSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="ml-8 p-3 bg-slate-50 rounded border border-slate-200 text-xs mt-3 flex gap-2 items-start"
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="text-emerald-600 mt-0.5 shrink-0" size={14} />
                      ) : (
                        <XCircle className="text-red-500 mt-0.5 shrink-0" size={14} />
                      )}
                      <div>
                        <p className={`font-semibold ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
                          {isCorrect ? 'Correct Answer' : 'Incorrect Answer'}
                        </p>
                        <p className="text-slate-600 mt-1 leading-relaxed">{q.explanation}</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Results check panel */}
          {!showResults ? (
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowResults(true)}
                disabled={Object.keys(userAnswers).length === 0}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.01] text-white rounded text-xs font-semibold shadow-md transition-all cursor-pointer"
              >
                Grade Quiz ({Object.keys(userAnswers).length} / {questions.length} Answered)
              </button>
            </div>
          ) : (
            <div className="p-5 bg-slate-900 border border-slate-950 text-white rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="space-y-1 text-center md:text-left">
                <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Revision Scorecard</p>
                <div className="flex items-center justify-center md:justify-start gap-2.5">
                  <span className="text-3xl font-bold font-sans tracking-tight text-white">
                    {calculateScore()} / {questions.length}
                  </span>
                  <span className="text-xs text-slate-300">
                    ({Math.round((calculateScore() / questions.length) * 100)}% Accurately Answered)
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  {calculateScore() === questions.length 
                    ? 'Superb! You demonstrate comprehensive command of these frameworks!' 
                    : 'Analyze the educational explanations to consolidate structural gaps.'}
                </p>
              </div>

              <div className="flex gap-2.5">
                <button
                  onClick={handleResetQuiz}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-xs text-slate-205 border border-slate-700 rounded font-semibold transition-colors cursor-pointer"
                >
                  Configure Retake
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Flashcards card container */
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-base font-bold text-slate-800">Flippable Knowledge Cards</h3>
            <p className="text-xs text-slate-500">Constructive active-recall exercises. Click the cards to flip over.</p>
          </div>

          <div className="flex justify-center py-6">
            <div className="w-full max-w-lg min-h-[220px]" style={{ perspective: '1000px' }}>
              <motion.div
                id="interactive-flashcard"
                onClick={() => setIsFlipped(!isFlipped)}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                style={{ transformStyle: 'preserve-3d' }}
                className="w-full h-full min-h-[220px] bg-white border border-slate-250 rounded-2xl p-6 shadow-md flex flex-col items-center justify-center cursor-pointer hover:border-slate-300 relative text-center select-none"
              >
                {/* Front face */}
                <div 
                  className="absolute inset-0 p-6 flex flex-col justify-between items-center bg-white rounded-2xl border border-slate-200"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">
                    Recall Exercise • Card {currentCardIndex + 1} of {flashcards.length}
                  </span>

                  <p className="text-base font-bold text-slate-800 leading-snug px-3">
                    {flashcards[currentCardIndex]?.question}
                  </p>

                  <span className="text-[11px] text-blue-600 font-mono font-semibold">
                    Click card to reveal definition ➔
                  </span>
                </div>

                {/* Back face */}
                <div 
                  className="absolute inset-0 p-6 flex flex-col justify-between items-center bg-slate-50 border border-slate-200 rounded-2xl"
                  style={{ 
                    backfaceVisibility: 'hidden', 
                    transform: 'rotateY(180deg)' 
                  }}
                >
                  <span className="text-[10px] text-blue-600 font-mono uppercase tracking-widest font-extrabold">
                    Verification Answer
                  </span>

                  <p className="text-xs text-slate-700 leading-relaxed max-w-sm font-sans font-medium">
                    {flashcards[currentCardIndex]?.answer}
                  </p>

                  <span className="text-[11px] text-slate-400 font-mono">
                    Click card to flip back
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center gap-4">
            <button
              onClick={handlePrevCard}
              className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 hover:bg-slate-200 rounded-lg text-xs font-semibold text-slate-600 transition-colors cursor-pointer"
            >
              Back
            </button>
            <span className="text-xs text-slate-500 font-mono font-bold">
              {currentCardIndex + 1} / {flashcards.length}
            </span>
            <button
              onClick={handleNextCard}
              className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 hover:bg-slate-200 rounded-lg text-xs font-semibold text-slate-600 transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
