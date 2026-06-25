import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Star, Sparkles, BookOpen, Clock, Heart, Mic, MicOff, Send, MessageSquare, Inbox, Calendar, Smile, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ChildProfile, QuizQuestion, DiaryEntry, Character, Letter } from '../../types';
import { QUIZ_QUESTIONS, CHARACTERS } from '../../data';
import { getDiaryEntries, addDiaryEntry, getLetters, addLetter } from '../../lib/storage';

interface InteractionAndSelfcareProps {
  childId: string;
  activeTab: 'quiz' | 'diario' | 'personagens' | 'cartinhas';
  currentChild: ChildProfile;
  onUpdateChild: (child: ChildProfile) => void;
}

export default function InteractionAndSelfcare({ childId, activeTab, currentChild, onUpdateChild }: InteractionAndSelfcareProps) {
  
  // 1. QUIZ BÍBLICO INFANTIL
  const [selectedDifficulty, setSelectedDifficulty] = useState<'facil' | 'medio' | 'dificil'>('facil');
  const [selectedCategory, setSelectedCategory] = useState<'jesus' | 'criador' | 'valores'>('jesus');
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const [customQuestions, setCustomQuestions] = useState<QuizQuestion[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Reset index when changing selected difficulty, selected category or child
  useEffect(() => {
    setCurrentQuizIdx(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [selectedDifficulty, selectedCategory, childId]);

  // Filter quiz questions according to kids age, difficulty level and selected spiritual category
  const quizAgeBracket = currentChild.age <= 3 
    ? '0-3' 
    : currentChild.age <= 6 
      ? '4-6' 
      : currentChild.age <= 10 
        ? '7-10' 
        : '10-15';

  const combinedQuestions = [
    ...QUIZ_QUESTIONS,
    ...customQuestions
  ];

  const childQuizQuestions = combinedQuestions.filter(q => 
    q.ageGroup === quizAgeBracket && 
    (q.difficulty || 'facil') === selectedDifficulty &&
    (q.category || 'jesus') === selectedCategory
  );
  const activeQuiz = childQuizQuestions[currentQuizIdx];

  const handleGenerateAIQuestion = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const response = await fetch('/api/gemini/generate-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          childName: currentChild.name,
          childAge: currentChild.age,
          difficulty: selectedDifficulty,
          category: selectedCategory
        }),
      });

      if (!response.ok) {
        throw new Error('Erro ao chamar API');
      }

      const newQuestion: QuizQuestion = await response.json();
      setCustomQuestions(prev => [...prev, newQuestion]);
      setCurrentQuizIdx(childQuizQuestions.length);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } catch (err) {
      console.error("Erro gerando pergunta:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const getDifficultyStyles = (level: 'facil' | 'medio' | 'dificil') => {
    switch (level) {
      case 'facil':
        return {
          cardBorder: 'border-emerald-100 shadow-emerald-50/50',
          badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-100',
          optionNumberSelected: 'bg-emerald-600 text-white',
          optionBorderSelected: 'border-emerald-600 bg-emerald-50/30 text-emerald-600 shadow-inner',
          confirmBtn: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100',
          confirmBtnGradient: 'from-emerald-500 to-teal-600/90 hover:brightness-105 active:scale-98',
          illustrationBg: 'bg-emerald-50/60 text-emerald-600',
        };
      case 'medio':
        return {
          cardBorder: 'border-amber-100 shadow-amber-50/50',
          badgeBg: 'bg-amber-50 text-amber-700 border-amber-100',
          optionNumberSelected: 'bg-amber-600 text-white',
          optionBorderSelected: 'border-amber-600 bg-amber-50/30 text-amber-600 shadow-inner',
          confirmBtn: 'bg-amber-600 hover:bg-amber-700 shadow-amber-100',
          confirmBtnGradient: 'from-amber-500 to-orange-600/90 hover:brightness-105 active:scale-98',
          illustrationBg: 'bg-amber-50/60 text-amber-600',
        };
      case 'dificil':
        return {
          cardBorder: 'border-rose-100 shadow-rose-50/50',
          badgeBg: 'bg-rose-50 text-rose-700 border-rose-100',
          optionNumberSelected: 'bg-rose-600 text-white',
          optionBorderSelected: 'border-rose-600 bg-rose-50/30 text-rose-600 shadow-inner',
          confirmBtn: 'bg-rose-600 hover:bg-rose-700 shadow-rose-100',
          confirmBtnGradient: 'from-rose-500 to-pink-600/90 hover:brightness-105 active:scale-98',
          illustrationBg: 'bg-rose-50/70 text-rose-600',
        };
    }
  };
  const diffStyle = getDifficultyStyles(selectedDifficulty);

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedAnswer(idx);
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null || isAnswered) return;
    
    setIsAnswered(true);
    const correct = selectedAnswer === activeQuiz.correctIndex;
    let pointAward = 0;

    if (correct) {
      setQuizScore(prev => prev + 1);
      pointAward = 30; // 30 points for correct answers

      // Beautiful colorful confetti explosion!
      confetti({
        particleCount: 100,
        spread: 60,
        origin: { y: 0.75 },
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'],
        scalar: 1.1
      });

      // Staggered extra premium bursts
      setTimeout(() => {
        confetti({
          particleCount: 40,
          angle: 60,
          spread: 45,
          origin: { x: 0.15, y: 0.75 },
          colors: ['#10b981', '#f59e0b', '#ec4899']
        });
      }, 150);

      setTimeout(() => {
        confetti({
          particleCount: 40,
          angle: 120,
          spread: 45,
          origin: { x: 0.85, y: 0.75 },
          colors: ['#3b82f6', '#8b5cf6', '#06b6d4']
        });
      }, 300);
    }

    const updatedChild: ChildProfile = {
      ...currentChild,
      points: currentChild.points + pointAward,
      level: Math.floor((currentChild.points + pointAward) / 100) + 1
    };
    onUpdateChild(updatedChild);
  };

  const handleNextQuiz = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    if (currentQuizIdx < childQuizQuestions.length - 1) {
      setCurrentQuizIdx(prev => prev + 1);
    } else {
      // Reached end, reset score and start over
      setCurrentQuizIdx(0);
      setQuizScore(0);
    }
  };

  // 2. DIÁRIO DE GRATIDÃO
  const [diaryTimeline, setDiaryTimeline] = useState<DiaryEntry[]>([]);
  const [isRecordingDiary, setIsRecordingDiary] = useState(false);
  const [diaryInputs, setDiaryInputs] = useState({
    q1: '', // Pelo que agradeceu hoje?
    q2: '', // O que aprendeu?
    q3: ''  // O que fez de bom?
  });

  useEffect(() => {
    setDiaryTimeline(getDiaryEntries(childId));
  }, [childId]);

  const handleSaveDiary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diaryInputs.q1.trim() && !diaryInputs.q2.trim() && !diaryInputs.q3.trim()) return;

    const newObj = addDiaryEntry({
      childId,
      date: new Date().toLocaleDateString('pt-BR'),
      q1: diaryInputs.q1 || 'Apenas agradecido pela vida.',
      q2: diaryInputs.q2 || 'Novos ensinamentos e brincadeiras.',
      q3: diaryInputs.q3 || 'Atitude carinhosa em casa.',
      audioNoteUrl: isRecordingDiary ? 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3' : undefined
    });

    setDiaryTimeline([newObj, ...diaryTimeline]);
    setDiaryInputs({ q1: '', q2: '', q3: '' });
    setIsRecordingDiary(false);

    // Also earn local points!
    const updatedChild: ChildProfile = {
      ...currentChild,
      points: currentChild.points + 25,
      level: Math.floor((currentChild.points + 25) / 100) + 1
    };
    onUpdateChild(updatedChild);
  };

  // 3. CARTINHAS PARA JESUS
  const [lettersTimeline, setLettersTimeline] = useState<Letter[]>([]);
  const [letterText, setLetterText] = useState('');
  const [isRecordingVoiceLetter, setIsRecordingVoiceLetter] = useState(false);
  const [letterStatus, setLetterStatus] = useState<string | null>(null);

  // 5. CHAT COM PERSONAGENS BÍBLICOS (Gemini AI Companion)
  const [activeChatCharacter, setActiveChatCharacter] = useState<Character | null>(null);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  useEffect(() => {
    setLettersTimeline(getLetters(childId));
  }, [childId]);

  const handleSendLetter = async () => {
    if (!letterText.trim() && !isRecordingVoiceLetter) return;

    setLetterStatus('sending');
    const contentToSend = isRecordingVoiceLetter 
      ? 'Gravou um recado fofo com suas preces e sentimentos sinceros.' 
      : letterText;

    let responseReply = '';
    try {
      const response = await fetch('/api/gemini/letter-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: currentChild.name,
          age: currentChild.age,
          letterContent: contentToSend,
          type: isRecordingVoiceLetter ? 'audio' : 'text'
        })
      });
      if (response.ok) {
        const data = await response.json();
        responseReply = data.reply;
      }
    } catch (e) {
      console.error("Gemini failed to generate letter reply:", e);
    }

    const newLetter = addLetter({
      childId,
      date: new Date().toLocaleDateString('pt-BR'),
      type: isRecordingVoiceLetter ? 'audio' : 'text',
      content: contentToSend,
      audioUrl: isRecordingVoiceLetter ? 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3' : undefined,
      reply: responseReply || undefined,
      replyReceivedAt: responseReply ? new Date().toLocaleDateString('pt-BR') : undefined
    });

    setLettersTimeline([newLetter, ...lettersTimeline]);
    setLetterText('');
    setIsRecordingVoiceLetter(false);
    setLetterStatus('sent');

    setTimeout(() => {
      setLetterStatus(null);
    }, 4000);
  };

  // 4. PERSONAGENS BÍBLICOS FAVORITOS
  const [flippedCharId, setFlippedCharId] = useState<string | null>(null);

  return (
    <div className="w-full flex-1" id="interaction-selfcare-panel">
      
      {/* 1. QUIZ BÍBLICO INFANTIL */}
      {activeTab === 'quiz' && (
        <div className="space-y-6 max-w-xl mx-auto" id="quiz-view">

          {/* CATEGORY FILTER TABS */}
          <div className="flex justify-center gap-2 w-full bg-slate-50/75 p-1 rounded-full border border-slate-100 shadow-sm animate-fade-in" id="category-filter-container">
            {[
              { id: 'jesus', label: '⛪ Vida de Jesus', activeClass: 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-indigo-100 border-transparent shadow-md font-semibold scale-[1.01]', inactiveClass: 'text-indigo-700 hover:bg-indigo-50/80 border-transparent' },
              { id: 'criador', label: '🌈 O Criador', activeClass: 'bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-sky-100 border-transparent shadow-md font-semibold scale-[1.01]', inactiveClass: 'text-sky-700 hover:bg-sky-50/80 border-transparent' },
              { id: 'valores', label: '❤️ Valores', activeClass: 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-rose-100 border-transparent shadow-md font-semibold scale-[1.01]', inactiveClass: 'text-rose-700 hover:bg-rose-50/80 border-transparent' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as 'jesus' | 'criador' | 'valores')}
                className={`flex-1 text-center font-sans text-xs px-2.5 py-2.5 rounded-full border transition-all duration-300 transform active:scale-95 cursor-pointer ${
                  selectedCategory === cat.id ? cat.activeClass : cat.inactiveClass
                }`}
                id={`btn-category-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* DIFFICULTY FILTER TABS */}
          <div className="flex justify-center gap-2.5 w-full bg-slate-50/75 p-1.5 rounded-full border border-slate-100 shadow-sm" id="difficulty-filter-container">
            {[
              { id: 'facil', label: '🌱 Fácil', activeClass: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald-100 border-transparent shadow-md font-bold scale-[1.02]', inactiveClass: 'text-emerald-700 hover:bg-emerald-50/80 border-transparent hover:scale-[1.01]' },
              { id: 'medio', label: '☀️ Médio', activeClass: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-amber-100 border-transparent shadow-md font-bold scale-[1.02]', inactiveClass: 'text-amber-700 hover:bg-amber-50/80 border-transparent hover:scale-[1.01]' },
              { id: 'dificil', label: '🔥 Difícil', activeClass: 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-rose-100 border-transparent shadow-md font-bold scale-[1.02]', inactiveClass: 'text-rose-700 hover:bg-rose-50/80 border-transparent hover:scale-[1.01]' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSelectedDifficulty(lvl.id as 'facil' | 'medio' | 'dificil')}
                className={`flex-1 text-center font-sans text-xs px-3.5 py-2.5 rounded-full border transition-all duration-300 transform active:scale-95 cursor-pointer ${
                  selectedDifficulty === lvl.id ? lvl.activeClass : lvl.inactiveClass
                }`}
                id={`btn-difficulty-${lvl.id}`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeQuiz ? (
              <motion.div
                key={`${selectedDifficulty}-${currentQuizIdx}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`bg-white rounded-3xl p-6 border shadow-md space-y-6 transition-all duration-300 ${diffStyle.cardBorder}`}
              >
                
                {/* Display progress index */}
                <div className="flex justify-end items-center text-xs text-slate-400 font-mono">
                  <span className="text-amber-500 font-bold flex items-center gap-1">🌟 Pontos Acumulados: {quizScore * 30}</span>
                </div>

                {/* Question layout */}
                <div className="space-y-4">
                  <div className="flex flex-col items-center justify-center py-4 text-center">
                    <span className={`text-6xl p-5 rounded-full animate-bounce mb-3 shadow-inner ${diffStyle.illustrationBg}`}>{activeQuiz.illustration || '❓'}</span>
                    
                    {/* Under 4 logic: Emoji Figure Association layout */}
                    {currentChild.age <= 3 && (
                      <span className="bg-amber-100 text-amber-800 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider mb-2">
                        Visual e Associação • menores de 4 anos
                      </span>
                    )}
                    
                    <h4 className="text-lg md:text-xl font-serif text-slate-800 leading-snug">{activeQuiz.question}</h4>
                  </div>

                  {/* Options panel */}
                  <div className="grid grid-cols-1 gap-3">
                    {activeQuiz.options.map((option, idx) => {
                      const isSelected = selectedAnswer === idx;
                      const showSuccess = isAnswered && idx === activeQuiz.correctIndex;
                      const showFailure = isAnswered && isSelected && idx !== activeQuiz.correctIndex;

                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(idx)}
                          className={`w-full text-left p-4 rounded-2xl border font-sans text-sm font-semibold transition-all duration-200 flex items-center justify-between cursor-pointer ${
                            showSuccess 
                              ? 'border-emerald-500 bg-emerald-50/50 text-emerald-900 shadow-sm'
                              : showFailure
                              ? 'border-rose-500 bg-rose-50/50 text-rose-900'
                              : isSelected
                              ? diffStyle.optionBorderSelected
                              : 'border-slate-100 bg-white hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-colors duration-200 ${
                              isSelected ? diffStyle.optionNumberSelected : 'bg-slate-100 text-slate-400'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{option}</span>
                          </span>
                          <span>
                            {showSuccess && '✅'}
                            {showFailure && '❌'}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                   {/* SUB-ABA DE CONTEXTO / FEEDBACK SE ACERTOU A PERGUNTA */}
                  <AnimatePresence>
                    {isAnswered && selectedAnswer === activeQuiz.correctIndex && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="overflow-hidden mt-4"
                        id="quiz-success-explanation-panel"
                      >
                        <div className="bg-gradient-to-br from-emerald-50 via-teal-50/40 to-emerald-50 rounded-2xl p-4 border border-emerald-100 shadow-md space-y-3 relative overflow-hidden">
                          {/* Cartoon style magical touch decorations */}
                          <div className="absolute top-1 right-2 text-lg opacity-80 animate-bounce select-none">✨</div>
                          <div className="absolute bottom-2 left-2 text-lg opacity-80 animate-bounce select-none">🌟</div>
                          
                          <div className="flex items-start gap-2.5">
                            <span className="text-3xl animate-bounce select-none">🏆</span>
                            <div className="flex-1">
                              <h5 className="font-serif font-bold text-sm text-emerald-900 leading-tight flex items-center gap-1.5 flex-wrap">
                                <span>Parabéns, {currentChild.name || 'Pequeno'}! Você ACERTOU!</span>
                                <span className="animate-spin text-xs">⭐</span>
                              </h5>
                              <p className="text-[11px] text-emerald-700 font-medium leading-normal mt-0.5">
                                Que lindo ver sua sabedoria brilhar tanto! Você ganhou <strong className="text-emerald-850 font-extrabold">+30 pontos de luz</strong> para o seu pequeno discípulo!
                              </p>
                            </div>
                          </div>

                          <div className="bg-white/90 rounded-xl p-3 border border-emerald-100/50 space-y-2 shadow-xs">
                            <div className="text-xs text-emerald-800 font-bold flex flex-wrap items-center gap-1.5">
                              <span>🌟 Sabedoria da Resposta:</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                              {activeQuiz.explanation || 'Jesus se alegra imensamente com a nossa sintonia e amor! Continue brilhando esta luz linda no dia a dia com sua família!'}
                            </p>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[10px] text-emerald-600/95 font-sans font-semibold gap-1 px-1">
                            <span>🎉 Cada acerto enche o céu de alegria, parabéns!</span>
                            <span className="font-bold text-emerald-700 flex items-center gap-0.5">🚀 Siga em frente com confiança!</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* SUB-ABA DE CONTEXTO / FEEDBACK SE ERROU A PERGUNTA */}
                  <AnimatePresence>
                    {isAnswered && selectedAnswer !== activeQuiz.correctIndex && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden mt-4"
                        id="quiz-error-explanation-panel"
                      >
                        <div className="bg-gradient-to-br from-amber-50/90 via-orange-50/30 to-amber-50/90 rounded-2xl p-4 border border-amber-100/70 shadow-sm space-y-3">
                          <div className="flex items-start gap-2.5">
                            <span className="text-2xl animate-pulse select-none">🌱</span>
                            <div className="flex-1">
                              <h5 className="font-serif font-bold text-sm text-amber-900 leading-tight">
                                Sem desânimo, {currentChild.name || 'Pequeno'}! Errar faz parte da vida! ✨
                              </h5>
                              <p className="text-[11px] text-amber-700 font-medium leading-normal mt-0.5">
                                Cada plantinha cresce um pouquinho por dia. Errando e tentando de novo, seu coração fica ainda mais sábio e iluminado!
                              </p>
                            </div>
                          </div>

                          <div className="bg-white/80 rounded-xl p-3 border border-amber-100/40 space-y-2 shadow-xs">
                            <div className="text-xs text-amber-800 font-bold flex flex-wrap items-center gap-1.5">
                              <span>🎯 A Resposta Certa é:</span>
                              <span className="bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-emerald-100/80">
                                {activeQuiz.options[activeQuiz.correctIndex]}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                              {activeQuiz.explanation || 'Jesus nos ensina com amor e paciência infinita. O importante é continuarmos espalhando a luz do bem em tudo o que fazemos!'}
                            </p>
                          </div>


                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom action trigger */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t border-slate-50">
                  {/* BUTTON: NOVA PERGUNTA WITH AI */}
                  <button
                    onClick={handleGenerateAIQuestion}
                    disabled={isGenerating}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:brightness-110 active:scale-95 disabled:opacity-50 cursor-pointer transition-all duration-300 shadow-md shadow-indigo-100 animate-pulse hover:animate-none"
                    id="btn-generate-ai-quiz"
                  >
                    {isGenerating ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Sintonizando Céu...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                        <span>Nova Pergunta</span>
                      </>
                    )}
                  </button>

                  <div className="w-full sm:w-auto flex justify-end">
                    {!isAnswered ? (
                      <button
                        disabled={selectedAnswer === null}
                        onClick={handleConfirmAnswer}
                        className={`w-full sm:w-auto px-6 py-3 rounded-full text-white font-bold text-sm shadow-md transition-all duration-300 active:scale-95 disabled:opacity-40 cursor-pointer bg-gradient-to-r ${diffStyle.confirmBtnGradient}`}
                        id="btn-confirm-quiz"
                      >
                        Confirmar Resposta!
                      </button>
                    ) : selectedAnswer === activeQuiz.correctIndex ? (
                      <button
                        onClick={handleGenerateAIQuestion}
                        disabled={isGenerating}
                        className="w-full sm:w-auto px-7 py-3 rounded-full text-white font-bold text-sm shadow-md transition-all duration-300 active:scale-95 cursor-pointer bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center gap-2"
                        id="btn-finish-quiz"
                      >
                        {isGenerating ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            <span>Criando Nova...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-emerald-200" />
                            <span>Finalizar</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedAnswer(null);
                          setIsAnswered(false);
                        }}
                        className="w-full sm:w-auto px-7 py-3 rounded-full text-white font-bold text-sm shadow-md transition-all duration-300 active:scale-95 cursor-pointer bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center gap-2 animate-bounce-subtle"
                        id="btn-restart-quiz"
                      >
                        <span>Reiniciar o Quiz</span>
                      </button>
                    )}
                  </div>
                </div>

              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white rounded-3xl p-8 border border-dashed border-slate-200 text-center space-y-6 shadow-sm"
                id="quiz-empty-state"
              >
                <div className="flex flex-col items-center justify-center p-4 animate-pulse">
                  <span className="text-6xl p-5 bg-slate-50 rounded-full mb-4 select-none">✨</span>
                  <h4 className="text-lg font-serif font-bold text-slate-800 leading-snug">
                    Cultivando Sementes de Luz...
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
                    Você escolheu uma combinação nova de categoria e dificuldade! Que tal pedir para a nossa Inteligência Artificial criar uma atividade novinha e inspiradora agora mesmo?
                  </p>
                </div>
                
                <button
                  onClick={handleGenerateAIQuestion}
                  disabled={isGenerating}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full text-white font-bold text-sm bg-gradient-to-r from-violet-500 to-indigo-600 shadow-md hover:brightness-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2 mx-auto disabled:opacity-50 transition-all duration-300"
                  id="btn-generate-initial-ai"
                >
                  {isGenerating ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Criando Pergunta de Luz...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-violet-200" />
                      <span>Gerar com IA</span>
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 2. DIÁRIO DE GRATIDÃO (Twilight cozy space) */}
      {activeTab === 'diario' && (
        <div className="space-y-6 max-w-4xl mx-auto" id="gratitude-diary-view">
          
          <div className="bg-slate-900 border border-slate-800 text-indigo-100 rounded-3xl p-5 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-0.5">
              <h3 className="text-xl font-serif text-white">Espaço Noturno da Gratidão 🌙</h3>
              <p className="text-xs text-slate-400">Pensado para o final do dia, ajudando a registrar o bem que cultivamos</p>
            </div>
            <span className="text-[10px] bg-slate-800 text-yellow-300 font-bold px-3 py-1 rounded-full border border-slate-700">🌱 Cada nota rende 25 pontos</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start">
            
            {/* Input Log block */}
            <div className="w-full lg:w-1/2 bg-slate-950 border border-slate-900 rounded-3xl p-6 shadow-xl space-y-6">
              <h4 className="font-serif text-white text-lg border-b border-slate-900 pb-3">Registro de Amor de Hoje</h4>

              <form onSubmit={handleSaveDiary} className="space-y-4">
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-indigo-300 flex items-center gap-1">1. Pelo que {currentChild.name} agradeceu hoje?</label>
                  <textarea
                    value={diaryInputs.q1}
                    onChange={e => setDiaryInputs(prev => ({ ...prev, q1: e.target.value }))}
                    placeholder="Seu filho(a) agradeceu pela mamãe? Pelo lanche gostoso? Pelo Solzinho?"
                    className="w-full rounded-2xl bg-slate-900 border border-slate-800 p-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 h-18 resize-none"
                    id="input-diary-q1"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-indigo-300 flex items-center gap-1">2. O que {currentChild.name} aprendeu de bonito?</label>
                  <textarea
                    value={diaryInputs.q2}
                    onChange={e => setDiaryInputs(prev => ({ ...prev, q2: e.target.value }))}
                    placeholder="Aprendeu a importância de perdoar? De repartir o lanche com carinho?"
                    className="w-full rounded-2xl bg-slate-900 border border-slate-800 p-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 h-18 resize-none"
                    id="input-diary-q2"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-indigo-300 flex items-center gap-1">3. Qual foi a atitude bondosa realizada hoje?</label>
                  <textarea
                    value={diaryInputs.q3}
                    onChange={e => setDiaryInputs(prev => ({ ...prev, q3: e.target.value }))}
                    placeholder="Ajudou nas tarefas? Deu um abraço apertado surpresa em alguém?"
                    className="w-full rounded-2xl bg-slate-900 border border-slate-800 p-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 h-18 resize-none"
                    id="input-diary-q3"
                  />
                </div>

                {/* Voice narration check */}
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900 border border-slate-900">
                  <span className="text-xs text-indigo-300 flex items-center gap-1.5">
                    <Mic className={`w-4 h-4 ${isRecordingDiary ? 'text-red-500 animate-pulse' : 'text-slate-400'}`} />
                    Anexar Nota de Voz da Criança
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => setIsRecordingDiary(!isRecordingDiary)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-all ${
                      isRecordingDiary ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                    id="btn-diary-voice-record"
                  >
                    {isRecordingDiary ? '🔴 Gravando...' : '🎙️ Gravar Áudio'}
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-md shadow-indigo-950/50"
                  id="btn-save-diary"
                >
                  Salvar Recordação no Diário Histórico
                </button>
              </form>
            </div>

            {/* Diary output list */}
            <div className="flex-1 bg-white rounded-3xl p-6 border border-slate-100 shadow-md space-y-4 max-h-[500px] overflow-y-auto">
              <h4 className="font-serif text-slate-800 text-lg border-b pb-3 flex items-center justify-between">
                <span>Linha do Tempo de Lembranças</span>
                <span className="text-xs font-mono text-slate-400">{diaryTimeline.length} registros</span>
              </h4>

              {diaryTimeline.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-400">
                  🍃 Nenhum registro de gratidão salvo ainda. Escreva o primeiro momento acima para iniciar uma bela memória!
                </div>
              ) : (
                <div className="space-y-4">
                  {diaryTimeline.map((item, index) => (
                    <div key={item.id} className="border-l-2 border-indigo-200 pl-4 space-y-2 relative" id={`diary-log-${item.id}`}>
                      {/* Circle dot */}
                      <span className="absolute left-[-5px] top-1 w-2.5 h-2.5 bg-indigo-500 rounded-full"></span>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-400 font-mono flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> {item.date}
                        </span>
                        {item.audioNoteUrl && (
                          <span className="text-[10px] bg-red-50 border border-red-100 text-red-500 px-2 py-0.5 rounded-full font-bold flex items-center gap-0.5">
                            🎙️ Áudio Anexo
                          </span>
                        )}
                      </div>

                      <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                        <p>💖 <strong>Agradeceu:</strong> "{item.q1}"</p>
                        <p>💡 <strong>Aprendeu:</strong> "{item.q2}"</p>
                        <p>🕊️ <strong>Fez de bom:</strong> "{item.q3}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* 3. CARTINHAS PARA JESUS */}
      {activeTab === 'cartinhas' && (
        <div className="space-y-6 max-w-3xl mx-auto" id="letters-to-jesus-view">
          <div className="p-5 bg-gradient-to-r from-blue-50 to-sky-50 rounded-3xl border border-blue-100 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-xl font-serif text-slate-800 flex items-center gap-1.5">Caixa de Correio Celestial 📮</h3>
              <p className="text-xs text-slate-500">Um espaço sagrado para a criança conversar por cartinhas ou áudio. Apenas a mãe tem acesso aos relatos no painel parental.</p>
            </div>
            <span className="text-[10px] bg-white text-slate-500 px-3 py-1 rounded-full border border-slate-100 uppercase font-bold tracking-widest leading-none">Seguro e Privado</span>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-stretch">
            
            {/* Direct write screen */}
            <div className="w-full md:w-1/2 bg-white rounded-3xl p-6 border border-slate-100 shadow-md flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex justify-center py-2">
                  <motion.div 
                    animate={{ rotate: letterStatus === 'sending' ? [0, 15, -15, 0] : 0 }}
                    transition={{ repeat: letterStatus === 'sending' ? Infinity : 0, duration: 0.5 }}
                    className="text-6xl p-4 bg-blue-50 rounded-full"
                  >
                    📬
                  </motion.div>
                </div>

                <h4 className="font-serif text-slate-800 text-center text-lg">Escreva ou Fale o seu Desejo</h4>
                
                {!isRecordingVoiceLetter ? (
                  <textarea
                    value={letterText}
                    onChange={e => setLetterText(e.target.value)}
                    placeholder="Querido Jesus, hoje meu coração quer pedir paz para o papai, ou contar sobre meu lindo sonho..."
                    className="w-full rounded-2xl border border-slate-200 p-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 h-36 resize-none"
                    id="input-letter-text"
                  />
                ) : (
                  <div className="w-full border border-dashed border-red-200 rounded-2xl p-6 flex flex-col items-center justify-center bg-red-50/20 h-36 gap-2">
                    <span className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center animate-ping">🎙️</span>
                    <span className="text-xs font-bold text-red-500 mt-2 font-mono">Microfone Ativo (Simulado)</span>
                    <p className="text-[11px] text-slate-500 text-center">Fale com calma sobre seus pensamentos, medos ou sonhos...</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center bg-slate-55 p-1 rounded-xl">
                  <button
                    onClick={() => {
                      setIsRecordingVoiceLetter(!isRecordingVoiceLetter);
                      setLetterText('');
                    }}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      isRecordingVoiceLetter ? 'bg-red-500 text-white shadow-sm' : 'bg-white text-slate-500 hover:text-purple-600'
                    }`}
                    id="btn-toggle-letter-record"
                  >
                    <Mic className="w-4 h-4" />
                    {isRecordingVoiceLetter ? 'Gravar Mensagem de Voz de Jesus' : 'Gravar por Voz'}
                  </button>
                </div>

                <button
                  onClick={handleSendLetter}
                  disabled={!letterText.trim() && !isRecordingVoiceLetter}
                  className="w-full py-3 rounded-full bg-blue hover:bg-blue-600 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-1.5 disabled:opacity-40"
                  id="btn-submit-letter"
                >
                  <Send className="w-4 h-4" />
                  {letterStatus === 'sending' ? 'Depositando na Caixinha...' : 'Colocar na Caixa de Correio Celeste'}
                </button>
              </div>
            </div>

            {/* Letter logs output with dynamic replies */}
            <div className="flex-1 bg-slate-50 rounded-3xl p-6 border border-slate-100 flex flex-col justify-start space-y-4 overflow-y-auto max-h-[500px]">
              <h4 className="font-serif text-slate-800 text-lg text-left flex items-center gap-1.5 border-b pb-2">
                🌟 Minha Caixinha Celestial ({lettersTimeline.length})
              </h4>
              
              {lettersTimeline.length === 0 ? (
                <div className="py-12 space-y-3 text-center my-auto">
                  <MessageSquare className="w-12 h-12 text-slate-300 mx-auto" strokeWidth={1.5} />
                  <p className="text-xs text-slate-400 max-w-xs leading-relaxed mx-auto">
                    Você pode registrar preces diárias, desejos, sonhos ou até medos que tenha sentido. Jesus quer que partilhemos tudo com paz e tranquilidade!
                  </p>
                </div>
              ) : (
                <div className="space-y-3 w-full text-left">
                  {lettersTimeline.map(l => (
                    <div key={l.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-3">
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>📅 {l.date}</span>
                        <span className="font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                          {l.type === 'audio' ? '🎙️ Voz' : '✏️ Escrita'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 italic">"{l.content}"</p>
                      
                      {l.reply ? (
                        <div className="bg-amber-50/50 border border-amber-100 p-3 rounded-xl space-y-1">
                          <span className="text-[10px] font-bold text-amber-600 flex items-center gap-1">
                            ✨ Resposta de Luz Recebida:
                          </span>
                          <p className="text-xs text-slate-700 font-serif font-semibold leading-relaxed">
                            {l.reply}
                          </p>
                        </div>
                      ) : (
                        <div className="text-[9px] text-slate-400 flex items-center gap-1 bg-slate-50 p-2 rounded-xl border border-slate-100">
                          <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></span>
                          Estrelas lendo e enviando energias boas...
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* 4. PERSONAGENS BÍBLICOS FAVORITOS */}
      {activeTab === 'personagens' && (
        <div className="space-y-6" id="biblical-characters-album">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl font-serif text-slate-800">Personagens Bíblicos Favoritos</h3>
            <p className="text-sm text-slate-500">Toque em qualquer personagem para folhear e descobrir curiosidades e tarefas offline para fazer em família!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {CHARACTERS.map(c => {
              const flipped = flippedCharId === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setFlippedCharId(flipped ? null : c.id)}
                  className="h-96 w-full relative perspective-1000 cursor-pointer group"
                  id={`character-sticker-${c.id}`}
                >
                  <div className={`w-full h-full duration-500 preserve-3d relative flex flex-col justify-between ${
                    flipped ? '[transform:rotateY(180deg)]' : ''
                  }`}>
                    
                    {/* Front cover sticker card */}
                    <div className="absolute inset-0 backface-hidden bg-white border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-md flex flex-col justify-between group-hover:border-purple-200 transition-all">
                      <div className="space-y-3 text-center">
                        <div className="w-24 h-24 rounded-full bg-purple-50 flex items-center justify-center text-5xl mx-auto border-2 border-purple-100 shadow-inner">
                          {c.illustration}
                        </div>
                        <h4 className="font-serif text-lg text-slate-800 font-bold mt-1 leading-tight">{c.name}</h4>
                        <span className="text-[10px] bg-purple-50 text-purple-600 font-bold px-2.5 py-0.5 rounded-full uppercase leading-none">{c.role}</span>
                      </div>

                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] text-slate-500 leading-snug">
                        <strong>Curiosidade:</strong> {c.funFact}
                      </div>

                      <div className="text-center text-[10px] font-bold text-purple-600 py-1 bg-purple-50/50 rounded-full sans-label uppercase tracking-wider leading-none">
                        Toque para folhear história →
                      </div>
                    </div>

                    {/* Back informational card */}
                    <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] bg-gradient-to-b from-purple-600 to-indigo-600 text-white border border-purple-500 rounded-3xl p-5 shadow-sm flex flex-col justify-between text-left">
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-widest font-mono text-purple-200 font-bold">História de Amor</span>
                        <h4 className="font-serif text-lg leading-tight font-bold">{c.name}</h4>
                        <p className="text-[11px] leading-relaxed text-purple-50 max-h-24 overflow-y-auto">{c.shortStory}</p>
                      </div>

                      <div className="bg-white/10 border border-white/15 p-2 rounded-xl text-[10px] text-white">
                        <strong className="block text-yellow-200 mb-0.5">🌱 Jogo Offline em Família:</strong>
                        {c.offlineActivity}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation(); // Avoid flipping card
                          setActiveChatCharacter(c);
                        }}
                        className="w-full py-2 bg-yellow-400 hover:bg-yellow-300 hover:scale-[1.02] active:scale-95 text-slate-900 font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        💬 Conversar com {c.name}
                      </button>

                      <div className="text-center text-[9px] text-purple-200 tracking-wider font-mono uppercase">
                        Toque no card para desvirar
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. OVERLAY CHAT DRAWER DE AMIGUINHO BÍBLICO (Com Gemini) */}
      <AnimatePresence>
        {activeChatCharacter && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-lg w-full h-[550px] flex flex-col justify-between overflow-hidden shadow-2xl border border-slate-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-1 bg-white/10 rounded-full">{activeChatCharacter.illustration}</span>
                  <div className="text-left">
                    <h4 className="font-serif text-lg font-bold">Conversando com {activeChatCharacter.name}</h4>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-purple-200">{activeChatCharacter.role}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveChatCharacter(null);
                    setChatMessages([]);
                    setChatInput('');
                  }}
                  className="p-1 px-3 bg-white/10 hover:bg-white/20 rounded-full text-xs font-bold transition-all cursor-pointer"
                >
                  Fechar X
                </button>
              </div>

              {/* Chat Log */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/50">
                <div className="flex gap-2 text-left">
                  <span className="text-2xl">{activeChatCharacter.illustration}</span>
                  <div className="bg-purple-50/70 border border-purple-150 text-slate-800 text-xs rounded-2xl p-3.5 max-w-[85%] leading-relaxed shadow-sm">
                    Olá, <strong>{currentChild.name}</strong>! Sou eu, <strong>{activeChatCharacter.name}</strong>! Que alegria poder conversar com você! O que você gostaria de me perguntar sobre a minha história ou sobre como confiar em Deus com coragem? 🌟
                  </div>
                </div>

                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex gap-2 text-left ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'model' && <span className="text-2xl">{activeChatCharacter.illustration}</span>}
                    <div className={`text-xs rounded-2xl p-3.5 max-w-[80%] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-purple-600 text-white rounded-tr-none shadow-sm text-left'
                        : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none shadow-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isChatLoading && (
                  <div className="flex gap-2 items-center text-xs text-slate-400 pl-8 text-left">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    {activeChatCharacter.name} está respondendo...
                  </div>
                )}
              </div>

              {/* Input section */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!chatInput.trim() || isChatLoading) return;

                  const userMsg = chatInput;
                  setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
                  setChatInput('');
                  setIsChatLoading(true);

                  try {
                    const response = await fetch('/api/gemini/bible-chat', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        characterName: activeChatCharacter.name,
                        childName: currentChild.name,
                        childAge: currentChild.age,
                        message: userMsg,
                        history: chatMessages
                      })
                    });

                    if (response.ok) {
                      const data = await response.json();
                      setChatMessages(prev => [...prev, { role: 'model', text: data.reply }]);
                    } else {
                      setChatMessages(prev => [...prev, { role: 'model', text: `Humm, minha conexão com o céu falhou um pouquinho. Mas continuo aqui do seu lado enviando luz!` }]);
                    }
                  } catch (err) {
                    console.error("Bible Chat error:", err);
                    setChatMessages(prev => [...prev, { role: 'model', text: "O céu ficou nublado por um instante. Podia repetir por favor?" }]);
                  } finally {
                    setIsChatLoading(false);
                  }
                }}
                className="p-4 border-t border-slate-100 bg-white flex gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  placeholder={`Pergunte algo para ${activeChatCharacter.name}...`}
                  className="flex-1 rounded-full border border-slate-200 px-4 py-2.5 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  disabled={isChatLoading}
                  required
                />
                <button
                  type="submit"
                  disabled={isChatLoading || !chatInput.trim()}
                  className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-purple-700 transition-all disabled:opacity-40 cursor-pointer"
                >
                  <Send className="w-4 h-4" strokeWidth={2.5} />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
