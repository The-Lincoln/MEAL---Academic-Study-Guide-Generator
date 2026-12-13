/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StudyGuideModule, QuizQuestion, EvaluationResult, PRELOADED_MEAL_MODULES } from './types';
import ModuleList from './components/ModuleList';
import GuideReader from './components/GuideReader';
import ResultsChainGraph from './components/ResultsChainGraph';
import QuizPlayground from './components/QuizPlayground';
import OecdBentoEvaluator from './components/OecdBentoEvaluator';
import AccountabilitySimulation from './components/AccountabilitySimulation';
import { BookOpen, Sparkles, Award, MessageSquare, Workflow, RefreshCw, LayoutDashboard, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Static offline revision assets for 100% responsive instant experience of predefined topics
const PRELOADED_QUIZZES: Record<string, QuizQuestion[]> = {
  'meal-logic-models': [
    {
      id: 'lm-q1',
      question: 'What is the primary operational difference between a Theory of Change (ToC) and a Logical Framework (Logframe)?',
      options: [
        'A ToC maps out full causal pathways and prerequisites visually, whereas a Logframe is a complementary matrix tracing activities/outputs into outcomes.',
        'A ToC is designed only by donors, while the Logframe is designed only by field volunteers.',
        'A ToC tracks only materials, while the Logframe represents the budget outline.',
        'There is no operational difference; they are redundant terms.'
      ],
      correctAnswerIndex: 0,
      explanation: 'Theory of Change maps comprehensive, visual causal preconditions and causal links, whereas a Logical Framework complementary matrix organizes activities, outputs, and outcomes systematically alongside assumptions.'
    },
    {
      id: 'lm-q2',
      question: 'To ensure planning models are grounded in reality, what must they be collaboratively developed from?',
      options: [
        'The operational requirements of host governments only.',
        'Theoretical academic calculations exclusively.',
        'Client feedback, monitoring metrics, research, and lessons learned from past implementations.',
        'Unverified situational news posts.'
      ],
      correctAnswerIndex: 2,
      explanation: 'MEAL principles dictate that logic models must be grounded in client feedback, historical monitoring indicators, objective research, and program evaluations.'
    },
    {
      id: 'lm-q3',
      question: 'Within a standard Logical Framework (Logframe), what role do \"Assumptions\" serve?',
      options: [
        'They specify what financial compensation the MEAL monitors receive.',
        'They map out external factors beyond the program\'s direct control that must remain true for causal progress.',
        'They detail the internal timeline for compiling monthly reports.',
        'They list the names of digital tools like CommCare.'
      ],
      correctAnswerIndex: 1,
      explanation: 'Assumptions represent critical external conditions or risks that must remain stable in order for resources (Inputs) and actions (Activities) to advance up the results chain.'
    }
  ],
  'meal-good-enough': [
    {
      id: 'ge-q1',
      question: 'Under the MEAL \"Good Enough\" monitoring principle, what receives strategic priority in emergency response?',
      options: [
        'Perfect mathematical and scientific accuracy over operational timelines.',
        'Simplicity, timeliness, and direct utility over technical perfection.',
        'Expensive cloud database servers during week one.',
        'Rigidly adhering to a single quantitative questionnaire.'
      ],
      correctAnswerIndex: 1,
      explanation: 'During high-volatility shifts or crises, the good enough principle prioritizes getting timely, simple, fit-for-purpose actionable data tomorrow over highly complex data three months later.'
    },
    {
      id: 'ge-q2',
      question: 'How should MEAL monitoring systems evolve as a humanitarian situation stabilizes?',
      options: [
        'They should be terminated completely to save operational budget.',
        'They should increase in completeness and refinement, increasing data complexity as circumstances permit.',
        'They must remain absolutely static to prevent worker confusion.',
        'They should transition entirely to passive suggestion boxes.'
      ],
      correctAnswerIndex: 1,
      explanation: 'Good enough monitoring structures are built as evolving systems. As access stabilizes, practitioners scale up the complexity, scope, and quantitative integrity of data management.'
    }
  ],
  'meal-results-chain': [
    {
      id: 'rc-q1',
      question: 'Which of the following represents the correct causal flow along a standard Results Chain?',
      options: [
        'Activities ➔ Outputs ➔ Inputs ➔ Impact ➔ Outcomes',
        'Inputs ➔ Outcomes ➔ Activities ➔ Outputs ➔ Impact',
        'Inputs ➔ Activities ➔ Outputs ➔ Outcomes ➔ Impact',
        'Impact ➔ Outcomes ➔ Outputs ➔ Activities ➔ Inputs'
      ],
      correctAnswerIndex: 2,
      explanation: 'The logical backbone starts with resources (Inputs), unlocking tasks (Activities), providing services (Outputs), changing behavior (Outcomes), culminating in systemic shifts (Impact).'
    },
    {
      id: 'rc-q2',
      question: 'What is a distinguishing trait of \"Outputs\" within the results sequence?',
      options: [
        'They are high-level behavior shifts occurring 5 years after funding concludes.',
        'They represent the concrete deliverables and immediate products completely under the project\'s direct control.',
        'They represent internal administrative funds allocated by donors.',
        'They measure the qualitative trust rating of regional councils.'
      ],
      correctAnswerIndex: 1,
      explanation: 'Outputs constitute immediate materials, distributions, or courses completed (e.g. 500 kits delivered) which are under the direct control of the implementation team.'
    }
  ],
  'meal-accountability': [
    {
      id: 'ac-q1',
      question: 'How do MEAL guidelines distinguish between Proactive and Reactive client responsiveness channels?',
      options: [
        'Proactive channels gather quantitative data while reactive channels only record negative grievances.',
        'Proactive channels are actively initiated by the agency (e.g. surveys, FGDs) whereas reactive channels let clients communicate on their own initiative (e.g. suggestion boxes, toll-free lines).',
        'Reactive channels are only staffed by local volunteers, while proactive channels are automated.',
        'There is no distinction; they are historical synonyms.'
      ],
      correctAnswerIndex: 1,
      explanation: 'Proactive accountability means the agency reaches out (focus groups, surveys) to solicit feedback, while reactive accountability opens permanent feedback lines (suggestions desks, hotlines) for clients to use at will.'
    }
  ],
  'meal-oecd-dac': [
    {
      id: 'od-q1',
      question: 'Under the official OECD/DAC evaluation standards, which criteria measures the extent to which benefits continue after funding ends?',
      options: [
        'Relevance',
        'Sustainability',
        'Effectiveness',
        'Efficiency'
      ],
      correctAnswerIndex: 1,
      explanation: 'Sustainability is the core OECD criterion examining whether the structural, financial and societal benefits of an intervention can endure without foreign oversight or support.'
    }
  ]
};

const PRELOADED_FLASHCARDS: Record<string, { question: string, answer: string }[]> = {
  'meal-logic-models': [
    { question: "Theory of Change (ToC)", answer: "A comprehensive illustration of how and why a desired change is expected to happen, mapping prerequisites, preconditions, and causal pathways." },
    { question: "Logical Framework (Logframe)", answer: "A complementary structured 4x4 matrix or table linking activities/outputs directly to outcomes and goals while identifying verification metrics and external assumptions." },
    { question: "Assumptions", answer: "Logical external risks beyond the project's direct control that must remain stable or true in order for interventions to progress." }
  ],
  'meal-good-enough': [
    { question: "Good Enough Principle", answer: "An operational model prioritizing simplicity, timeliness, and immediate utility over scientific perfection to guide real-time decision-making in active crises." },
    { question: "Iterative Refinement", answer: "The deliberate process of improving and scaling up monitoring indicators and data collection complexity as a crisis stabilizes." }
  ],
  'meal-results-chain': [
    { question: "Inputs", answer: "The raw physical, human, and fiscal capital invested into a program." },
    { question: "Activities", answer: "The precise active tasks performed by the team to execute deliverables." },
    { question: "Outputs", answer: "The immediate products or services delivered under the direct supervision of the implementation project." },
    { question: "Outcomes", answer: "Short-term or medium-term detectable changes in client behavior, conditions, or local policies." },
    { question: "Impact", answer: "Broad, long-term societal, political, or institutional changes generated by the program." }
  ],
  'meal-accountability': [
    { question: "Client Responsive Programming", answer: "A core accountability posture prioritizing the rights, feedback, and choices of the affected community during logistics and planning." },
    { question: "Adaptive Management", answer: "A learning-centered framework where managers rapidly alter program directions (e.g. changing seed types) based on direct client feedback." },
    { question: "Lessons Learnt", answer: "The intentional capture and operational integration of previous failures or guidelines to prevent repeating costly design mistakes." }
  ],
  'meal-oecd-dac': [
    { question: "Relevance", answer: "Checks if program objectives align perfectly with client needs and priorities." },
    { question: "Effectiveness", answer: "Details whether the program actually met its target objectives." },
    { question: "Efficiency", answer: "Checks whether resources, funds, and time were leveraged in an economical, timely, and smart manner." },
    { question: "Impact", answer: "The broader intended or unintended high-altitude shifts caused by the project." },
    { question: "Sustainability", answer: "The durability of benefits once external funding ceases." }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'study' | 'results-chain' | 'quiz' | 'oecd' | 'feedback-sim'>('study');
  const [activeModule, setActiveModule] = useState<StudyGuideModule>(PRELOADED_MEAL_MODULES[0]);
  const [customModules, setCustomModules] = useState<StudyGuideModule[]>([]);
  const [logframeNodes, setLogframeNodes] = useState<any[]>(PRELOADED_MEAL_MODULES[0].defaultLogframe);

  // States for Quiz
  const [currentQuestions, setCurrentQuestions] = useState<QuizQuestion[]>(PRELOADED_QUIZZES[PRELOADED_MEAL_MODULES[0].id] || []);
  const [currentFlashcards, setCurrentFlashcards] = useState<any[]>(PRELOADED_FLASHCARDS[PRELOADED_MEAL_MODULES[0].id] || []);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);

  // General loader for custom document generation
  const [isGeneratingGuide, setIsGeneratingGuide] = useState(false);

  // When active module changes, re-populate default logframe layout and revise quiz/flashcards
  useEffect(() => {
    setLogframeNodes(activeModule.defaultLogframe);

    // Try finding predefined quiz assets
    const preQuiz = PRELOADED_QUIZZES[activeModule.id];
    const preFlash = PRELOADED_FLASHCARDS[activeModule.id];

    if (preQuiz) {
       setCurrentQuestions(preQuiz);
       setCurrentFlashcards(preFlash);
    } else {
       // It's a custom study module, trigger dynamic backend quiz generation if needed!
       handleGenerateCustomQuiz(activeModule.fullContent, activeModule.title);
    }
  }, [activeModule]);

  // Handle Dynamic Study Guide Generation via server API query
  const handleGenerateCustomGuide = async (title: string, rawContent: string, focusTopic: string): Promise<void> => {
    setIsGeneratingGuide(true);
    try {
      const response = await fetch('/api/generate-guide', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: rawContent,
          customTopic: focusTopic
        })
      });

      if (!response.ok) {
         const errorData = await response.json();
         throw new Error(errorData?.error || 'Gemini processing failed.');
      }

      const generatedData = await response.json();

      // Transform raw output to a compatible StudyGuideModule
      const newModule: StudyGuideModule = {
        id: `custom-mod-${Date.now()}`,
        title: title,
        category: 'Custom Document',
        summary: generatedData.summary ? generatedData.summary.substring(0, 150) + "..." : 'Custom generated guide.',
        fullContent: generatedData.summary || 'Summary unavailable.',
        goodEnoughTips: generatedData.keyTakeaways || [],
        suggestedTools: generatedData.istIndicators?.map((item: string) => {
          return { name: item.split(':')[0] || 'Indicator', type: 'digital', description: item.split(':')[1] || item };
        }) || [],
        defaultLogframe: generatedData.suggestedLogframe?.map((n: any, idx: number) => {
          return {
            id: `custom-lf-${idx}-${Date.now()}`,
            type: n.type || 'Input',
            content: n.content || '',
            assumptions: n.assumptions || undefined,
            indicators: n.indicators || undefined
          };
        }) || []
      };

      setCustomModules(prev => [newModule, ...prev]);
      setActiveModule(newModule);
      setActiveTab('study');
    } catch (err: any) {
      console.error('Error generating guide:', err);
      throw err;
    } finally {
      setIsGeneratingGuide(false);
    }
  };

  // Helper to generate custom quiz using the Gemini Express endpoint
  const handleGenerateCustomQuiz = async (content: string, category: string) => {
    setIsLoadingQuiz(true);
    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ content, category })
      });

      if (response.ok) {
        const data = await response.json();
        const formattedQuestions: QuizQuestion[] = data.questions.map((q: any, idx: number) => ({
          id: `custom-q-${idx}-${Date.now()}`,
          question: q.question,
          options: q.options,
          correctAnswerIndex: q.correctAnswerIndex,
          explanation: q.explanation
        }));
        
        setCurrentQuestions(formattedQuestions);

        // Generate synthetic flashcards based on the questions to match the playground
        const formattedFlash = data.questions.map((q: any) => ({
          question: `Recall: ${q.question.replace(/Which of the following|What is|What does|How do/i, '')}`,
          answer: q.options[q.correctAnswerIndex]
        }));
        setCurrentFlashcards(formattedFlash);
      }
    } catch (err) {
      console.error('Failed to generate dynamic custom quiz:', err);
    } finally {
      setIsLoadingQuiz(false);
    }
  };

  const handleTriggerQuizRegen = () => {
    handleGenerateCustomQuiz(activeModule.fullContent, activeModule.title);
  };

  // Call the server API to evaluate program against OECD/DAC
  const handleEvaluateProgramWithApi = async (title: string, description: string): Promise<EvaluationResult | null> => {
    try {
      const response = await fetch('/api/evaluate-program', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, description })
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate program on server.');
      }

      const result = await response.json();
      return result as EvaluationResult;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-800">
      
      {/* Visual Header */}
      <header className="border-b border-slate-850 bg-slate-900 text-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-sm text-white shadow-md shadow-blue-950/20">
              M
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight text-white font-sans">MEAL.suite</h1>
              <p className="text-[10px] text-slate-400">Adaptive Curriculum & Causal Logic sandbox</p>
            </div>
          </div>

          <div className="flex bg-slate-850 p-1.5 rounded-lg border border-slate-800 gap-1.5 text-[11px] font-semibold text-slate-300">
            <span className="px-2.5 py-1 rounded bg-red-100 text-red-800 border border-red-200 flex items-center gap-1 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              Good Enough Phase
            </span>
            <span className="px-2.5 py-1 rounded bg-slate-900 text-blue-400 border border-slate-800 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              Standard API active
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        
        {/* Module selection sidebar */}
        <div className="space-y-3">
          <ModuleList
            currentModuleId={activeModule.id}
            onSelectModule={setActiveModule}
            onCustomGenerate={handleGenerateCustomGuide}
            isGenerating={isGeneratingGuide}
          />
        </div>

        {/* Dynamic workspace selector */}
        <div className="flex bg-white border border-slate-200 shadow-sm rounded-xl p-1 gap-1 w-full max-w-3xl overflow-x-auto scroller-hidden">
          {[
            { id: 'study', label: '📘 Study Reader', icon: BookOpen },
            { id: 'results-chain', label: '🔗 Results Chain Canvas', icon: Workflow },
            { id: 'quiz', label: '📝 Assessment Revision', icon: RefreshCw },
            { id: 'oecd', label: '📐 OECD/DAC Auditor', icon: Award },
            { id: 'feedback-sim', label: '🗣️ Client Responsiveness Simulator', icon: MessageSquare }
          ].map(tab => {
            const Icon = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`workspace-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isTabActive 
                    ? 'bg-slate-900 text-white font-bold shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon size={13} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Global loading status for custom guide creation */}
        {isGeneratingGuide && (
          <div className="p-8 bg-white border border-dashed border-slate-300 rounded-xl flex flex-col justify-center items-center text-center space-y-3 shadow-sm">
            <span className="text-3xl animate-spin text-blue-600">⚡</span>
            <h4 className="text-sm font-semibold text-slate-800">Gemini Neural Processor is Sourcing Your File...</h4>
            <p className="text-xs text-slate-500 max-w-sm font-sans">Generating Markdown curricula summaries, custom key takeaways, standardized indicators, and an interactive causally-linked 5-tier Results Chain.</p>
          </div>
        )}

        {/* Active Workspace */}
        {!isGeneratingGuide && (
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === 'study' && (
                <motion.div
                  key="study-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <GuideReader
                    module={activeModule}
                    customKeyTakeaways={activeModule.id.startsWith('custom-') ? activeModule.goodEnoughTips : undefined}
                    customIstIndicators={activeModule.id.startsWith('custom-') ? activeModule.suggestedTools.map(t => t.name) : undefined}
                  />
                </motion.div>
              )}

              {activeTab === 'results-chain' && (
                <motion.div
                  key="results-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <ResultsChainGraph
                    nodes={logframeNodes}
                    onUpdateNodes={setLogframeNodes}
                  />
                </motion.div>
              )}

              {activeTab === 'quiz' && (
                <motion.div
                  key="quiz-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <QuizPlayground
                    questions={currentQuestions}
                    flashcards={currentFlashcards}
                    onGenerateNewQuiz={activeModule.id.startsWith('custom-') ? handleTriggerQuizRegen : undefined}
                    isLoadingNewQuiz={isLoadingQuiz}
                  />
                </motion.div>
              )}

              {activeTab === 'oecd' && (
                <motion.div
                  key="oecd-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <OecdBentoEvaluator onEvaluate={handleEvaluateProgramWithApi} />
                </motion.div>
              )}

              {activeTab === 'feedback-sim' && (
                <motion.div
                  key="sim-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <AccountabilitySimulation />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

      </main>

      {/* Soft Footer */}
      <footer className="border-t border-slate-205 bg-white py-5 text-center text-[10px] text-slate-500 font-mono shrink-0">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2026 MEAL.suite study companion. Built with Node, Express, Vite, and Google Gemini AI.</p>
          <p className="hover:text-slate-700 cursor-help transition-all">Good Enough Monitoring principle adhered.</p>
        </div>
      </footer>

    </div>
  );
}
