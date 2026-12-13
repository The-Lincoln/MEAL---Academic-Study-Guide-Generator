/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { StudyGuideModule, PRELOADED_MEAL_MODULES } from '../types';
import { BookOpen, Upload, FileText, Sparkles, Check, AlertCircle, HelpCircle, FileUp } from 'lucide-react';
import { motion } from 'motion/react';

interface ModuleListProps {
  currentModuleId: string;
  onSelectModule: (module: StudyGuideModule) => void;
  onCustomGenerate: (title: string, content: string, focusTopic: string) => Promise<void>;
  isGenerating: boolean;
}

export default function ModuleList({
  currentModuleId,
  onSelectModule,
  onCustomGenerate,
  isGenerating
}: ModuleListProps) {
  const [activePresetOnly, setActivePresetOnly] = useState(true);
  const [pasteTitle, setPasteTitle] = useState('');
  const [pasteContent, setPasteContent] = useState('');
  const [focusTopic, setFocusTopic] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [errorText, setErrorText] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelectPreset = (mod: StudyGuideModule) => {
    setActivePresetOnly(true);
    onSelectModule(mod);
  };

  // Drag and drop events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    setErrorText('');
    setUploadedFileName(file.name);
    
    const allowedExtensions = ['txt', 'md', 'json', 'csv', 'yaml', 'yml'];
    const extension = file.name.split('.').pop()?.toLowerCase();
    
    if (extension === 'pdf') {
       setErrorText('Academic PDF contents can be copied and pasted directly in the input field above for 100% precise extraction.');
       setUploadedFileName('');
       return;
    }

    if (!allowedExtensions.includes(extension || '')) {
      setErrorText('File type not supported. Please upload a standard text file (.txt, .md, .csv) or paste key texts.');
      setUploadedFileName('');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text.trim().length === 0) {
        setErrorText('Uploaded study file appears to be empty.');
        return;
      }
      setPasteContent(text);
      if (!pasteTitle) {
        setPasteTitle(file.name.replace(/\.[^/.]+$/, ""));
      }
    };
    reader.onerror = () => {
      setErrorText('An error occurred while reading the study document.');
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const handleSubmitCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pasteContent.trim() || !pasteTitle.trim()) return;

    try {
      await onCustomGenerate(pasteTitle, pasteContent.trim(), focusTopic.trim());
      setUploadedFileName('');
      setPasteTitle('');
      setPasteContent('');
      setFocusTopic('');
    } catch (err: any) {
      setErrorText(err?.message || 'Failed to generate study guide from document.');
    }
  };

  return (
    <div className="space-y-6" id="module-selector-panel">
      {/* Selector layout tabs */}
      <div className="flex border-b border-slate-200 gap-6 mb-4">
        <button
          onClick={() => setActivePresetOnly(true)}
          className={`pb-3 text-xs uppercase font-extrabold tracking-wider relative transition-colors ${
            activePresetOnly ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🎓 Standard MEAL Modules
          {activePresetOnly && (
            <motion.div layoutId="preset-active-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
          )}
        </button>

        <button
          onClick={() => setActivePresetOnly(false)}
          className={`pb-3 text-xs uppercase font-extrabold tracking-wider relative transition-colors ${
            !activePresetOnly ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          📂 Upload Custom Documents
          {!activePresetOnly && (
            <motion.div layoutId="preset-active-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
          )}
        </button>
      </div>

      {activePresetOnly ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRELOADED_MEAL_MODULES.map((mod) => {
            const isSelected = currentModuleId === mod.id;
            return (
              <div
                key={mod.id}
                id={`preset-card-${mod.id}`}
                onClick={() => handleSelectPreset(mod)}
                className={`p-5 rounded-xl border text-left cursor-pointer transition-all duration-200 shadow-sm ${
                  isSelected 
                    ? 'bg-slate-900 border-slate-900 text-white shadow-lg scale-[1.01]' 
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50/85 hover:border-slate-300'
                }`}
              >
                <div className="flex justify-between items-start gap-2.5">
                  <span className="text-2xl">⚡</span>
                  <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded border ${
                    isSelected
                      ? 'bg-slate-800 text-slate-200 border-slate-700'
                      : 'bg-blue-50 text-blue-700 border-blue-100'
                  }`}>
                    {mod.category}
                  </span>
                </div>
                
                <h4 className={`text-sm font-bold mt-4 font-sans tracking-tight leading-snug ${
                  isSelected ? 'text-white' : 'text-slate-800'
                }`}>
                  {mod.title}
                </h4>
                <p className={`text-xs mt-1.5 leading-normal line-clamp-2 ${
                  isSelected ? 'text-slate-300' : 'text-slate-500'
                }`}>
                  {mod.summary}
                </p>
                
                <div className={`mt-4 pt-3 border-t flex justify-between items-center text-[10px] font-mono ${
                  isSelected ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-400'
                }`}>
                  <span>Logframe nodes: {mod.defaultLogframe.length}</span>
                  <span className={isSelected ? "text-blue-400 font-bold" : "text-blue-600 font-bold"}>
                    {isSelected ? "Currently Auditing ✓" : "Audit Topic ➔"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Dynamic generator box */
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-6 shadow-sm text-slate-800">
            <h3 className="text-sm font-bold text-slate-800 mb-3.5 flex items-center gap-2">
              <FileUp size={16} className="text-blue-600" />
              Dynamic Study Guide Generator
            </h3>

            <form onSubmit={handleSubmitCustom} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Knowledge Guide Title</label>
                  <input
                    type="text"
                    value={pasteTitle}
                    onChange={(e) => setPasteTitle(e.target.value)}
                    placeholder="e.g. Humanitarian Field Nutrition Guide"
                    className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Focus Criterion (Optional)</label>
                  <input
                    type="text"
                    value={focusTopic}
                    onChange={(e) => setFocusTopic(e.target.value)}
                    placeholder="e.g. key indicators, CommCare variables"
                    className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Academic Material / Paste Lecture Notes</label>
                <textarea
                  value={pasteContent}
                  onChange={(e) => setPasteContent(e.target.value)}
                  placeholder="Paste raw research, meeting logs, or document excerpts here..."
                  rows={6}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white font-mono leading-relaxed"
                  required
                />
              </div>

              {/* Drag and Drop box */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border border-dashed rounded-lg p-5 text-center cursor-pointer transition-all ${
                  isDragging 
                    ? 'border-blue-500 bg-blue-50/40' 
                    : 'border-slate-300 bg-slate-50 hover:bg-slate-100/70'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".txt,.md,.json,.csv"
                />
                <Upload size={18} className="mx-auto text-slate-400 mb-2" />
                <p className="text-xs text-slate-700 font-semibold">
                  {uploadedFileName ? `Attached: ${uploadedFileName}` : 'Drag and drop standard text files here, or click to browse'}
                </p>
                <p className="text-[10px] text-slate-500 mt-1">Supports .txt, .md, .csv formats.</p>
              </div>

              {errorText && (
                <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex gap-1.5 items-start">
                  <AlertCircle size={14} className="shrink-0 mt-0.5" />
                  <span>{errorText}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isGenerating || !pasteContent.trim() || !pasteTitle.trim()}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg text-xs font-bold shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles size={13} />
                {isGenerating ? 'Synthesizing with Gemini...' : 'Generate Personalized Study Guide'}
              </button>
            </form>
          </div>

          {/* Guidelines info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-slate-900 text-white rounded-xl p-6 space-y-4 shadow-md">
              <h4 className="text-xs font-bold uppercase text-slate-300 tracking-wider flex items-center gap-1.5">
                <FileText size={14} className="text-blue-400" />
                How Custom Guide Works
              </h4>
              <ul className="space-y-3.5 text-xs text-slate-200 leading-normal">
                <li className="p-2 border-l-2 border-blue-500 bg-slate-800/50 rounded-r">
                  <strong className="text-white block mb-0.5">1. Raw Content Parsing:</strong> Paste your slides, notes, or uploaded logs. Gemini extracts high-order insights instantly.
                </li>
                <li className="p-2 border-l-2 border-emerald-500 bg-slate-800/50 rounded-r">
                  <strong className="text-white block mb-0.5">2. Results Chain Builder:</strong> Our backend generates a comprehensive 5-tier causal Results Chain (Logframe) tailored specifically to your input text.
                </li>
                <li className="p-2 border-l-2 border-amber-555 bg-slate-800/50 rounded-r">
                  <strong className="text-white block mb-0.5">3. Recall Testing:</strong> A companion flippable Flashcard set and multiple-choice assessment are synthesized in parallel.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
