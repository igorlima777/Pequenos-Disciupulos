import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, MapPin, CheckCircle, ChevronLeft, ChevronRight, Play, Award, Sparkles, Star } from 'lucide-react';
import { Story, BibleChapter, JourneyNode, ChildProfile } from '../../types';
import { STORIES, BIBLE_CHAPTERS, JOURNEY_NODES } from '../../data';
import CommonAudioPlayer from './CommonAudioPlayer';

interface BibleContentProps {
  childId: string;
  activeTab: 'historias' | 'biblia' | 'jornada';
  currentChild: ChildProfile;
  onUpdateChild: (child: ChildProfile) => void;
}

export default function BibleContent({ childId, activeTab, currentChild, onUpdateChild }: BibleContentProps) {
  // Stories state
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<'all' | '0-3' | '4-6' | '7-10' | '10-15'>('all');
  const [readingStory, setReadingStory] = useState<Story | null>(null);

  // Bible state
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  // Selected Journey node detail
  const [selectedNode, setSelectedNode] = useState<JourneyNode | null>(null);

  // Complete a story
  const toggleCompleteStory = (storyId: string) => {
    const isCompleted = currentChild.completedStories.includes(storyId);
    let updatedStories = [...currentChild.completedStories];
    let pointsBonus = 0;

    if (isCompleted) {
      updatedStories = updatedStories.filter(id => id !== storyId);
    } else {
      updatedStories.push(storyId);
      pointsBonus = 50; // Earn points!
    }

    const updatedChild: ChildProfile = {
      ...currentChild,
      completedStories: updatedStories,
      points: currentChild.points + pointsBonus,
      level: Math.floor((currentChild.points + pointsBonus) / 100) + 1
    };
    onUpdateChild(updatedChild);
  };

  // Complete a bible chapter
  const toggleCompleteChapter = (chapId: string) => {
    const isCompleted = currentChild.completedBibleChapters.includes(chapId);
    let updatedChaps = [...currentChild.completedBibleChapters];
    let pointsBonus = 0;

    if (isCompleted) {
      updatedChaps = updatedChaps.filter(id => id !== chapId);
    } else {
      updatedChaps.push(chapId);
      pointsBonus = 40;
    }

    const updatedChild: ChildProfile = {
      ...currentChild,
      completedBibleChapters: updatedChaps,
      points: currentChild.points + pointsBonus,
      level: Math.floor((currentChild.points + pointsBonus) / 100) + 1
    };
    onUpdateChild(updatedChild);
  };

  // Lock logic for journey nodes: only complete previous ones first
  const isNodeAvailable = (node: JourneyNode) => {
    if (node.order === 1) return true;
    const prevNode = JOURNEY_NODES.find(n => n.order === node.order - 1);
    if (!prevNode) return true;
    return currentChild.completedJourneyNodes.includes(prevNode.id);
  };

  const toggleCompleteJourneyNode = (nodeId: string) => {
    const isCompleted = currentChild.completedJourneyNodes.includes(nodeId);
    let updatedNodes = [...currentChild.completedJourneyNodes];
    let pointsBonus = 0;

    if (isCompleted) {
      updatedNodes = updatedNodes.filter(id => id !== nodeId);
    } else {
      updatedNodes.push(nodeId);
      pointsBonus = 60;
    }

    const updatedChild: ChildProfile = {
      ...currentChild,
      completedJourneyNodes: updatedNodes,
      points: currentChild.points + pointsBonus,
      level: Math.floor((currentChild.points + pointsBonus) / 100) + 1
    };
    onUpdateChild(updatedChild);
  };

  // Filtered stories
  const filteredStories = STORIES.filter(story => {
    if (selectedAgeGroup === 'all') return true;
    return story.ageGroup === selectedAgeGroup;
  });

  return (
    <div className="w-full flex-1" id="bible-content-panel">
      
      {/* 1. HISTÓRIAS BÍBLICAS ILUSTRADAS */}
      {activeTab === 'historias' && (
        <div className="space-y-6" id="stories-view">
          {!readingStory ? (
            <>
              {/* Category selector */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div>
                  <h3 className="text-xl font-serif text-slate-800">Biblioteca das Crianças</h3>
                  <p className="text-sm text-slate-500">Histórias curtinhas de partilha, ética e amparo universal por Jesus</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['all', '0-3', '4-6', '7-10', '10-15'] as const).map(group => (
                    <button
                      key={group}
                      onClick={() => setSelectedAgeGroup(group)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold sans-label transition-all ${
                        selectedAgeGroup === group
                          ? 'bg-purple-600 text-white shadow-md shadow-purple-100'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                      id={`filter-story-${group}`}
                    >
                      {group === 'all' && '✨ Todas as Idades'}
                      {group === '0-3' && '👶 Bebês (0-3 anos)'}
                      {group === '4-6' && '🦁 Pequenos (4-6 anos)'}
                      {group === '7-10' && '⭐ Maiores (7-10 anos)'}
                      {group === '10-15' && '🎓 Jovens (10-15 anos)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stories grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStories.map((story, idx) => {
                  const isDone = currentChild.completedStories.includes(story.id);
                  return (
                    <motion.div
                      key={story.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-purple-200 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
                      onClick={() => setReadingStory(story)}
                      id={`story-card-${story.id}`}
                    >
                      <div>
                        {/* Custom illustration wrapper */}
                        <div className="h-44 bg-gradient-to-tr from-purple-50 to-indigo-100 flex items-center justify-center text-7xl relative">
                          <span className="scale-100 group-hover:scale-110 transition-transform duration-300">{story.illustration}</span>
                          <span className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold sans-label text-purple-600 flex items-center gap-1 shadow-sm">
                            <Star className="w-3 h-3 fill-current" /> Idade {story.ageGroup}
                          </span>
                          {isDone && (
                            <span className="absolute bottom-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 shadow-md">
                              <CheckCircle className="w-3 h-3 fill-current" /> Concluído
                            </span>
                          )}
                        </div>

                        <div className="p-5">
                          <h4 className="font-serif text-lg text-slate-800 leading-snug group-hover:text-purple-600 transition-colors">{story.title}</h4>
                          <p className="text-slate-500 text-sm mt-2 line-clamp-3">{story.summary}</p>
                        </div>
                      </div>

                      <div className="p-5 pt-0 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-purple-600">
                        <span className="flex items-center gap-1">
                          <Play className="w-3.5 h-3.5 fill-current" /> Ouvir Narração
                        </span>
                        <span className="text-slate-400 font-normal">Toque para ler →</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </>
          ) : (
            /* Reading pane */
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xl max-w-3xl mx-auto space-y-6"
              id="story-details"
            >
              <button
                onClick={() => setReadingStory(null)}
                className="flex items-center gap-1.5 text-slate-500 hover:text-purple-600 text-sm font-semibold sans-label transition-colors"
                id="btn-back-stories"
              >
                <ChevronLeft className="w-4 h-4" /> Voltar para a Biblioteca
              </button>

              <div className="flex flex-col items-center text-center space-y-3">
                <span className="text-7xl p-4 bg-purple-50 rounded-full">{readingStory.illustration}</span>
                <span className="bg-purple-50 text-purple-600 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                  Faixa recomendada: {readingStory.ageGroup} anos
                </span>
                <h2 className="text-2xl md:text-3xl font-serif text-slate-800">{readingStory.title}</h2>
                <p className="text-slate-500 max-w-lg italic">"{readingStory.summary}"</p>
              </div>

              {/* Interactive Player widget */}
              <CommonAudioPlayer 
                audioUrl={readingStory.audioUrl} 
                title={readingStory.title} 
                subtitle={`Narrativa em áudio para faixa etária de ${readingStory.ageGroup} anos`}
              />

              {/* Story text */}
              <div className="border-t border-slate-100 pt-6">
                <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed font-serif text-lg whitespace-pre-line space-y-4">
                  {readingStory.content}
                </div>
              </div>

              {/* Completion checklist trigger */}
              <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span className="text-sm text-slate-600 font-medium">Bônus da Missão: <strong>50 pontos digitais</strong></span>
                </div>
                
                <button
                  onClick={() => toggleCompleteStory(readingStory.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm shadow-md transition-all ${
                    currentChild.completedStories.includes(readingStory.id)
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-purple-600 text-white hover:bg-purple-700 shadow-purple-100'
                  }`}
                  id="btn-complete-story"
                >
                  <CheckCircle className="w-5 h-5 fill-current" />
                  {currentChild.completedStories.includes(readingStory.id)
                    ? 'Lição Aprendida! (Marcar como Não Lido)'
                    : 'Concluir esta História!'}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* 2. MINHA PRIMEIRA BÍBLIA */}
      {activeTab === 'biblia' && (
        <div className="flex flex-col items-center space-y-6" id="first-bible-reader">
          <div className="w-full text-center max-w-2xl">
            <h3 className="text-2xl font-serif text-slate-800">Minha Primeira Bíblia</h3>
            <p className="text-sm text-slate-500 mt-1">Conheça os grandes marcos éticos adaptados com carinho, foco na moral e no amor divino</p>
          </div>

          {/* Book frame */}
          <div className="relative w-full max-w-2xl bg-amber-50/20 rounded-3xl p-6 md:p-8 border border-amber-100 shadow-xl overflow-hidden before:absolute before:inset-0 before:bg-[radial-gradient(#fdfbf7_1px,transparent_1px)] before:[background-size:16px_16px] before:-z-10 bg-white">
            <div className="absolute top-4 left-4 text-xs font-mono text-amber-600/60 uppercase">Capítulo {BIBLE_CHAPTERS[currentChapterIndex].chapterNum}</div>
            
            <div className="space-y-6 mt-4">
              <h4 className="text-2xl font-serif text-slate-800 text-center leading-tight">
                {BIBLE_CHAPTERS[currentChapterIndex].title}
              </h4>

              {/* Large beautiful book content */}
              <div className="prose prose-amber max-w-none text-slate-700 leading-relaxed font-serif text-lg indent-4 italic">
                "{BIBLE_CHAPTERS[currentChapterIndex].content}"
              </div>

              {/* Ethical box (Devocional value box) */}
              <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3 text-amber-900 text-sm">
                <span className="text-2xl">💡</span>
                <div>
                  <strong className="block sans-label font-bold text-amber-900">Ensinamento Prático:</strong>
                  <p className="text-amber-800 mt-0.5">{BIBLE_CHAPTERS[currentChapterIndex].ethicalLesson}</p>
                </div>
              </div>

              {/* Completion Checkbox */}
              <div className="flex items-center justify-center pt-4">
                <button
                  onClick={() => toggleCompleteChapter(BIBLE_CHAPTERS[currentChapterIndex].id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    currentChild.completedBibleChapters.includes(BIBLE_CHAPTERS[currentChapterIndex].id)
                      ? 'bg-emerald-500 text-white shadow-md'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-purple-600 hover:text-purple-600'
                  }`}
                  id="btn-complete-bible-chapter"
                >
                  <CheckCircle className="w-4 h-4 fill-current" />
                  {currentChild.completedBibleChapters.includes(BIBLE_CHAPTERS[currentChapterIndex].id)
                    ? 'Capítulo Lido!'
                    : 'Marcar este Capítulo como Lido'}
                </button>
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-100">
              <button
                disabled={currentChapterIndex === 0}
                onClick={() => setCurrentChapterIndex(prev => prev - 1)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-100 text-xs font-bold font-sans disabled:opacity-40 hover:bg-slate-50 transition-colors cursor-pointer"
                id="btn-prev-chapter"
              >
                <ChevronLeft className="w-4 h-4" /> Capítulo Anterior
              </button>

              <span className="text-xs font-mono text-slate-400">
                Página {currentChapterIndex + 1} de {BIBLE_CHAPTERS.length}
              </span>

              <button
                disabled={currentChapterIndex === BIBLE_CHAPTERS.length - 1}
                onClick={() => setCurrentChapterIndex(prev => prev + 1)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-100 text-xs font-bold font-sans disabled:opacity-40 hover:bg-slate-50 transition-colors cursor-pointer"
                id="btn-next-chapter"
              >
                Próximo Capítulo <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. JORNADA COM JESUS (Candy Crush/Duolingo Map) */}
      {activeTab === 'jornada' && (
        <div className="space-y-6" id="journey-tab-view">
          <div className="text-center">
            <h3 className="text-xl font-serif text-slate-800">Trilha da Jornada com Jesus</h3>
            <p className="text-sm text-slate-500">Caminhe passo a passo pelos momentos históricos e descubra os ensinamentos eternos do Mestre</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start justify-center max-w-4xl mx-auto">
            
            {/* Interactive SVG / CSS Trail board */}
            <div className="w-full lg:w-3/5 bg-white rounded-3xl p-6 border border-slate-100 shadow-md relative overflow-hidden flex flex-col items-center">
              
              <div className="absolute inset-0 bg-[radial-gradient(#f0b3da_0.5px,transparent_0.5px)] [background-size:12px_12px] opacity-20"></div>

              {/* Simple connected track drawing */}
              <div className="relative w-full h-[450px] flex flex-col justify-between py-4 max-w-sm">
                
                {/* Visual Connector Path Lines */}
                <div className="absolute left-1/2 top-10 bottom-10 w-1 bg-gradient-to-b from-purple-200 via-sky-200 to-amber-200 -translate-x-1/2 z-0 hidden sm:block"></div>

                {JOURNEY_NODES.map((node, index) => {
                  const unlocked = isNodeAvailable(node);
                  const isCompleted = currentChild.completedJourneyNodes.includes(node.id);
                  const active = selectedNode?.id === node.id;
                  
                  // Zigzag offsets for nice track look
                  const shiftX = index % 2 === 0 ? 'sm:translate-x-12' : 'sm:-translate-x-12';

                  return (
                    <div 
                      key={node.id} 
                      className={`relative z-10 flex items-center gap-3 justify-center sm:justify-start ${shiftX} cursor-pointer`}
                      onClick={() => setSelectedNode(node)}
                      id={`journey-node-${node.id}`}
                    >
                      {/* Circle indicator button */}
                      <motion.div
                        whileHover={unlocked ? { scale: 1.1 } : {}}
                        whileTap={unlocked ? { scale: 0.95 } : {}}
                        className={`w-14 h-14 rounded-full flex items-center justify-center border-4 shadow-md transition-all ${
                          isCompleted
                            ? 'bg-emerald-500 border-white text-white shadow-emerald-100'
                            : unlocked
                            ? active 
                              ? 'bg-purple-600 border-white text-white ring-4 ring-purple-100 pulse-glow'
                              : 'bg-white border-purple-600 text-purple-600'
                            : 'bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle className="w-7 h-7 fill-current" />
                        ) : (
                          <span className="font-bold text-lg font-sans">{node.order}</span>
                        )}
                      </motion.div>

                      {/* Side info box (desktop only) */}
                      <div className="hidden sm:block bg-white/95 px-3 py-1.5 rounded-2xl border border-slate-100 shadow-sm text-left max-w-[150px]">
                        <h5 className="font-serif text-xs font-bold truncate text-slate-800">{node.title}</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">{node.ageRecommendation}</p>
                      </div>

                      {/* Small badge if unlocked but not completed */}
                      {!isCompleted && unlocked && (
                        <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 bg-yellow-400 rounded-full flex items-center justify-center text-[10px] shadow-sm text-slate-850">⭐</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 text-[10px] text-slate-400 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-current" /> Complete o nó para abrir o passo seguinte na trilha!
              </div>

            </div>

            {/* Sidebar detailing selected node */}
            <div className="w-full lg:w-2/5 space-y-4">
              {selectedNode ? (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }} 
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-3xl p-5 border border-slate-100 shadow-md space-y-4"
                  id="journey-node-details"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-mono text-purple-600 uppercase tracking-wider">Marco {selectedNode.order} na Estrada</span>
                    <span className="text-[10px] bg-slate-100 px-2.5 py-0.5 rounded-full text-slate-500">{selectedNode.ageRecommendation}</span>
                  </div>

                  <h4 className="text-xl font-serif text-slate-800">{selectedNode.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{selectedNode.description}</p>

                  <div className="p-3.5 bg-gradient-to-r from-blue-50 to-sky-100 rounded-2xl border border-blue-100 text-xs text-blue-900">
                    <strong className="block mb-1 font-bold">💡 Lição Moral Universal:</strong>
                    {selectedNode.ethicalLesson}
                  </div>

                  {isNodeAvailable(selectedNode) ? (
                    <button
                      onClick={() => toggleCompleteJourneyNode(selectedNode.id)}
                      className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-bold text-sm transition-all ${
                        currentChild.completedJourneyNodes.includes(selectedNode.id)
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold'
                          : 'bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-100'
                      }`}
                      id="btn-complete-journey-step"
                    >
                      <CheckCircle className="w-4 h-4 fill-current" />
                      {currentChild.completedJourneyNodes.includes(selectedNode.id)
                        ? 'Marco Concluído! (Marcar como Não Lido)'
                        : 'Chegar neste Marco! (+60 pontos)'}
                    </button>
                  ) : (
                    <div className="p-3 bg-slate-50 rounded-2xl text-center text-xs text-slate-400 border border-slate-100">
                      🔒 Você precisa completar as atividades anteriores no mapa para liberar esta jornada!
                    </div>
                  )}
                </motion.div>
                ) : (
                <div className="bg-slate-50 rounded-3xl p-8 border border-dashed border-slate-200 text-center text-sm text-slate-400">
                  👆 Toque em um dos números da trilha no mapa para descobrir as lições da jornada de Jesus!
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
