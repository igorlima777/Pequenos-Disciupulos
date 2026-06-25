import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  BookOpen, 
  Play, 
  Pause, 
  Volume2, 
  CheckCircle2, 
  HelpCircle, 
  Plus, 
  Maximize2, 
  X, 
  Heart, 
  Award, 
  Smile, 
  ChevronRight, 
  ArrowLeft, 
  Compass, 
  Layers, 
  Flame, 
  MessageCircle,
  FileText,
  Bookmark,
  Share2,
  Copy,
  Check
} from 'lucide-react';
import { ChildProfile } from '../../types';
import { JESUS_STORIES, JesusStory } from '../../data/jesusStories';

// Resolve clean, colorful 3D claymation icons instead of system emojis
const jesusBabyIcon = new URL('../../assets/images/jesus_baby_icon_1782071804634.jpg', import.meta.url).href;
const starMagosIcon = new URL('../../assets/images/star_magos_icon_1782071817059.jpg', import.meta.url).href;
const temple12Icon = new URL('../../assets/images/temple_12_icon_1782071826729.jpg', import.meta.url).href;
const waterDropIcon = new URL('../../assets/images/water_drop_icon_1782071836417.jpg', import.meta.url).href;
const desertCactusIcon = new URL('../../assets/images/desert_cactus_icon_1782071847596.jpg', import.meta.url).href;
const fishDiscipleIcon = new URL('../../assets/images/fish_disciple_icon_1782071871879.jpg', import.meta.url).href;
const grapesCanaIcon = new URL('../../assets/images/grapes_cana_icon_1782071881693.jpg', import.meta.url).href;
const sermonMountainIcon = new URL('../../assets/images/sermon_mountain_icon_1782071893656.jpg', import.meta.url).href;
const prayerHandsIcon = new URL('../../assets/images/prayer_hands_icon_1782071905343.jpg', import.meta.url).href;
const crownGoldenIcon = new URL('../../assets/images/crown_golden_icon_1782071915543.jpg', import.meta.url).href;

// Helper to resolve clean, colorful 3D claymation icons instead of system emojis
const getStoryIllustration = (emoji: string): string => {
  switch (emoji) {
    case '👶':
    case '👧':
      return jesusBabyIcon;
    case '🌟':
    case '🕯️':
    case '🌃':
    case '🌅':
      return starMagosIcon;
    case '⛪':
    case '🏠':
      return temple12Icon;
    case '💧':
    case '🌊':
    case '🏺':
    case '🧼':
      return waterDropIcon;
    case '🏜️':
    case '🪨':
      return desertCactusIcon;
    case '🎣':
    case '⛵':
      return fishDiscipleIcon;
    case '🍇':
    case '🍷':
      return grapesCanaIcon;
    case '⛰️':
    case '🌱':
    case '🌳':
    case '🌿':
      return sermonMountainIcon;
    case '👑':
    case '🪙':
    case '🦪':
      return crownGoldenIcon;
    case '🙏':
    case '🙌':
    case '👁️':
    case '🛡️':
    case '🐑':
    case '👋':
    case '❤️':
    case '🍞':
    case '🛌':
    case '✝️':
    case '🔓':
    case '🌍':
    default:
      return prayerHandsIcon;
  }
};

interface JesusStoriesViewProps {
  currentChild: ChildProfile;
  onUpdateChild: (child: ChildProfile) => void;
}

export default function JesusStoriesView({ currentChild, onUpdateChild }: JesusStoriesViewProps) {
  // Determine child's native age bracket
  const getChildAgeBracket = (age: number): '0-3' | '4-6' | '7-10' | '10-15' => {
    if (age <= 3) return '0-3';
    if (age <= 6) return '4-6';
    if (age <= 10) return '7-10';
    return '10-15';
  };

  const nativeBracket = getChildAgeBracket(currentChild.age);

  // States
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'Vida de Jesus' | 'Milagre' | 'Parábola' | 'Ensinamento'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStory, setActiveStory] = useState<JesusStory | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  
  // Overlay/Details features states
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'extra'>('large');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [tabMode, setTabMode] = useState<'leitura' | 'reflexao' | 'oracao'>('leitura');
  const [childNote, setChildNote] = useState('');
  const [savedNotes, setSavedNotes] = useState<{ [storyId: string]: string }>({});
  const [confetti, setConfetti] = useState<{
    id: number;
    color: string;
    size: number;
    rotate: number;
    delay: number;
    shape: 'circle' | 'square' | 'triangle' | 'star';
    duration: number;
    targetX: number;
    targetY: number;
  }[]>([]);

  const triggerConfetti = () => {
    const colors = ['#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#f43f5e', '#a855f7'];
    const shapes: ('circle' | 'square' | 'triangle' | 'star')[] = ['circle', 'square', 'triangle', 'star'];
    const newConfetti = Array.from({ length: 70 }).map((_, i) => {
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const power = 90 + Math.random() * 220;
      return {
        id: Date.now() + i,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 6 + Math.random() * 11,
        rotate: Math.random() * 720 - 360,
        delay: Math.random() * 0.25,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        duration: 2.0 + Math.random() * 1.5,
        targetX: Math.cos(angle) * power,
        targetY: Math.sin(angle) * (power * 0.6) - (140 + Math.random() * 140)
      };
    });
    setConfetti(newConfetti);
    
    // Clear confetti particles after they finish animating to keep DOM lightweight
    setTimeout(() => {
      setConfetti([]);
    }, 4500);
  };

  // Simulate audio track progression
  useEffect(() => {
    let interval: any = null;
    if (isPlayingAudio) {
      interval = setInterval(() => {
        setAudioProgress(prev => {
          if (prev >= 100) {
            setIsPlayingAudio(false);
            return 100;
          }
          return prev + 1.2;
        });
      }, 300);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingAudio]);

  // Load saved child reflections
  useEffect(() => {
    const storaged = localStorage.getItem(`notes_jesus_stories_${currentChild.id}`);
    if (storaged) {
      try {
        setSavedNotes(JSON.parse(storaged));
      } catch (e) {
        // Safe fail
      }
    }
  }, [currentChild.id]);

  const saveChildReflection = (storyId: string, text: string) => {
    const updated = { ...savedNotes, [storyId]: text };
    setSavedNotes(updated);
    localStorage.setItem(`notes_jesus_stories_${currentChild.id}`, JSON.stringify(updated));
  };

  // Mark/Toggle Story Completion
  const isCompleted = (storyId: string) => {
    // We can save completed stories in local state on ChildProfile or in a separate array
    // Let's check if we have custom field on currentChild or we can extend currentChild.completedStories
    return (currentChild.completedStories || []).includes(storyId);
  };

  const handleToggleComplete = (storyId: string) => {
    const completed = currentChild.completedStories || [];
    let updatedStories = [...completed];

    const completedState = updatedStories.includes(storyId);

    if (completedState) {
      updatedStories = updatedStories.filter(id => id !== storyId);
    } else {
      updatedStories.push(storyId);
      triggerConfetti();
    }

    const updatedChild: ChildProfile = {
      ...currentChild,
      completedStories: updatedStories
    };

    onUpdateChild(updatedChild);
  };

  // Filter logic
  const filteredStories = JESUS_STORIES.filter(story => {
    const hasCategory = selectedCategory === 'all' || story.category === selectedCategory;
    const matchesQuery = story.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         story.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return hasCategory && matchesQuery;
  });

  // Get active text based on selected filter or native bracket
  const getStoryTextForBracket = (story: JesusStory) => {
    return story.content[nativeBracket] || story.content['7-10'];
  };

  return (
    <div className="w-full flex-1 bg-slate-50/50 p-4 md:p-8 rounded-3xl" id="jesus-stories-container">
      
      {/* HEADER SUMMARY SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 p-6 md:p-8 rounded-3xl text-white shadow-xl shadow-indigo-100/40 relative overflow-hidden" id="jesus-stories-hero-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-xl -ml-20 -mb-20 pointer-events-none"></div>
        
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            <span>Conheça a História do Filho do Criador</span>
          </div>
          <h1 className="text-2xl md:text-3.5xl font-serif font-black tracking-tight leading-none">
            As Histórias de Jesus Cristo
          </h1>
          <p className="text-white/80 text-sm max-w-xl font-sans font-medium line-clamp-2 md:line-clamp-none">
            70 jornadas inesquecíveis contadas com linguagem especial e adaptativa para cultivar amor, paz e espírito de comunidade no coraçãozinho de <strong className="text-yellow-300 font-bold">{currentChild.name}</strong>.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl relative z-10 border border-white/10 shrink-0 select-none">
          <div className="text-right">
            <span className="text-[10px] uppercase font-mono tracking-wider text-purple-200 block">Leituras Concluídas</span>
            <span className="text-lg font-black font-sans tracking-tight text-white">
              {(currentChild.completedStories || []).length} / 70 Histórias
            </span>
            <div className="w-32 bg-white/20 h-2 rounded-full mt-1.5 overflow-hidden border border-white/5">
              <div 
                className="bg-yellow-400 h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (((currentChild.completedStories || []).length) / 70) * 100)}%` }}
              ></div>
            </div>
          </div>
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-indigo-200">
            📖
          </div>
        </div>
      </div>

      {/* FILTER & CONTROL PANEL */}
      <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4 mb-6" id="jesus-stories-filter-bar">
        
        {/* Top search & category controls */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar histórias por palavras ou ensinamentos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-100 rounded-2xl py-2.5 pl-10 pr-4 text-xs font-sans text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-400 transition-all font-semibold"
              id="jesus-stories-search-input"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'Todas as Categorias' },
              { id: 'Vida de Jesus', label: 'Vida de Jesus' },
              { id: 'Milagre', label: 'Milagres' },
              { id: 'Parábola', label: 'Parábolas' },
              { id: 'Ensinamento', label: 'Ensinamentos' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-3 py-2 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-100'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100/60'
                }`}
                id={`cat-filter-${cat.id.toLowerCase().replace(/\s/g, '-')}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Automatic Age Adaptivity Indicator */}
        <div className="h-[1px] bg-slate-100 my-1"></div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3" id="age-auto-intelligence-banner">
          <div className="flex items-center gap-1.5 text-slate-500 font-sans text-xs">
            <Layers className="w-4 h-4 text-purple-500" />
            <span className="font-semibold">Linguagem Inteligente e Adaptativa:</span>
          </div>

          <div className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-indigo-50/50 border border-purple-100/40 px-3 py-1.5 rounded-xl text-purple-950 font-sans text-[11px] font-bold select-none shadow-xs">
            <span>✨</span>
            <span>Identificamos que <strong className="text-purple-700 font-extrabold">{currentChild.name}</strong> tem {currentChild.age} anos e adaptamos as escritas automaticamente!</span>
          </div>
        </div>
      </div>

      {/* DETAILED CARDS GRID */}
      {filteredStories.length === 0 ? (
        <div className="bg-white p-16 rounded-3xl border border-slate-100 text-center space-y-4 shadow-sm" id="no-jesus-stories-match">
          <div className="w-16 h-16 bg-purple-50 text-3xl flex items-center justify-center rounded-full mx-auto animate-bounce">
            🔍
          </div>
          <h3 className="font-serif text-lg font-black text-slate-800">Nenhuma história encontrada</h3>
          <p className="text-slate-400 font-sans text-xs max-w-sm mx-auto">
            Experimente mudar a palavra digitada na busca ou selecionar outra categoria para ver mais lições de Jesus.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="px-5 py-2.5 bg-purple-600 text-white text-xs font-bold rounded-xl shadow-lg hover:bg-purple-700 transition-all cursor-pointer"
          >
            Limpar Filtros e Voltar Novamente
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="jesus-stories-grid">
          {filteredStories.map((story, idx) => {
            const hasRead = isCompleted(story.id);
            
            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(10, idx) * 0.04 }}
                key={story.id}
                onClick={() => {
                  setActiveStory(story);
                  setIsPlayingAudio(false);
                  setAudioProgress(0);
                  setTabMode('leitura');
                  setChildNote(savedNotes[story.id] || '');
                }}
                className={`bg-white rounded-2xl border transition-all p-5 flex flex-col justify-between cursor-pointer group shadow-sm relative overflow-hidden ${
                  hasRead 
                    ? 'border-indigo-100 hover:border-indigo-300 bg-gradient-to-br from-white to-indigo-50/20' 
                    : 'border-slate-100 hover:border-purple-200 hover:shadow-md hover:shadow-purple-50'
                }`}
                id={`story-card-${story.id}`}
              >
                {/* Completed badge decor */}
                {hasRead && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-[9px] font-black font-sans uppercase tracking-widest px-3.5 py-1 rounded-bl-xl shadow-sm z-10 flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5 fill-white text-emerald-600" />
                    Completo
                  </div>
                )}

                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black font-sans uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      story.category === 'Milagre' 
                        ? 'bg-blue-50 text-blue-600' 
                        : story.category === 'Parábola' 
                          ? 'bg-amber-50 text-amber-600' 
                          : story.category === 'Ensinamento' 
                            ? 'bg-emerald-50 text-emerald-600' 
                            : 'bg-purple-50 text-purple-600'
                    }`}>
                      {story.category}
                    </span>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-14 h-14 bg-white border border-purple-100/60 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden select-none group-hover:scale-110 transition-transform shadow-xs">
                      <img 
                        src={getStoryIllustration(story.illustration)} 
                        alt={story.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <h3 className="font-serif text-sm font-black text-slate-800 leading-tight group-hover:text-purple-700 transition-colors">
                        {story.title}
                      </h3>
                      <p className="text-slate-400 text-[11px] font-sans leading-relaxed line-clamp-2">
                        {story.summary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-[1px] bg-slate-100/70 my-3.5"></div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 font-sans font-bold select-none">
                  {/* Clean, custom 3D matched theme badge on bottom-left */}
                  <span className="bg-purple-50/80 text-purple-700 border border-purple-100/40 flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold font-sans">
                    <BookOpen className="w-3.5 h-3.5 text-purple-500" />
                    {story.bibleReference}
                  </span>

                  <span className="text-purple-600 font-black flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                    Abrir História <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* OVERLAID MASTER VIEW SUB-TAB MODAL */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/65 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            id="jesus-story-overlay"
            onClick={() => setActiveStory(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col md:flex-row h-auto md:h-[82vh]"
              id="jesus-story-modal-body"
            >
              
              {/* LEFT COLUMN: VISUAL DECORATION, CONTROLS & TRACKS */}
              <div className="w-full md:w-[35%] bg-gradient-to-b from-purple-100 via-indigo-50/85 to-violet-100 text-slate-800 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-purple-100 relative overflow-hidden shrink-0">
                

                {/* Confetti Spawner anchor centered horizontally and aligned matching the button height */}
                <div className="absolute top-[48%] left-[50%] pointer-events-none z-50 overflow-visible w-1 h-1">
                  {confetti.map((c) => (
                    <motion.div
                      key={c.id}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                      animate={{ 
                        x: c.targetX, 
                        y: c.targetY, 
                        scale: [0, 1.2, 1, 0.7, 0],
                        opacity: [1, 1, 1, 0.8, 0],
                        rotate: c.rotate 
                      }}
                      transition={{ 
                        duration: c.duration, 
                        delay: c.delay, 
                        ease: [0.1, 0.8, 0.3, 1] 
                      }}
                      className="absolute pointer-events-none"
                      style={{
                        position: 'absolute',
                        width: `${c.size}px`,
                        height: `${c.size}px`,
                        backgroundColor: c.shape !== 'triangle' && c.shape !== 'star' ? c.color : 'transparent',
                        borderRadius: c.shape === 'circle' ? '50%' : c.shape === 'square' ? '2px' : '0px',
                        transformOrigin: 'center',
                        marginLeft: `-${c.size / 2}px`,
                        marginTop: `-${c.size / 2}px`,
                      }}
                    >
                      {c.shape === 'triangle' && (
                        <div 
                          style={{
                            width: 0,
                            height: 0,
                            borderLeft: `${c.size / 2}px solid transparent`,
                            borderRight: `${c.size / 2}px solid transparent`,
                            borderBottom: `${c.size}px solid ${c.color}`,
                          }}
                        />
                      )}
                      {c.shape === 'star' && (
                        <span style={{ color: c.color, fontSize: `${c.size * 1.5}px`, lineHeight: 1 }} className="block -mt-1 leading-none select-none font-sans">
                          ★
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveStory(null)}
                      className="w-8 h-8 rounded-full bg-white/85 hover:bg-white flex items-center justify-center text-slate-700 hover:text-slate-900 transition-all cursor-pointer shadow-xs border border-slate-200/40"
                      title="Voltar para a Coleção"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <span className="text-[10px] bg-purple-600/10 text-purple-700 font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border border-purple-200/50 font-sans">
                      {activeStory.category}
                    </span>
                  </div>

                  <div className="space-y-3 pt-4">
                    <div className="w-18 h-18 bg-white border border-purple-200/40 rounded-2.5xl flex items-center justify-center shadow-sm pointer-events-none select-none overflow-hidden animate-bounce-slow">
                      <img 
                        src={getStoryIllustration(activeStory.illustration)} 
                        alt={activeStory.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <h2 className="font-serif text-lg md:text-xl font-black text-slate-800 leading-tight">
                      {activeStory.title}
                    </h2>
                    <p className="text-slate-500 text-xs font-sans font-semibold">
                      Referência: <span className="font-mono text-indigo-700 bg-indigo-50/80 px-2 py-0.5 rounded border border-indigo-100/50">{activeStory.bibleReference}</span>
                    </p>
                    <p className="text-slate-500 text-[11px] font-sans leading-relaxed pt-1.5 select-none">
                      Linguagem adaptada para <strong className="text-purple-700 font-extrabold">{currentChild.name}</strong>, que tem <strong className="text-purple-700 font-extrabold">{currentChild.age} {currentChild.age === 1 ? 'ano' : 'anos'} de idade</strong>.
                    </p>
                  </div>

                  {/* Clean standalone active completion trigger */}
                  <div className="pt-6">
                    <button
                      onClick={() => handleToggleComplete(activeStory.id)}
                      className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer select-none ${
                        isCompleted(activeStory.id)
                          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100'
                          : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg shadow-purple-150'
                      }`}
                      id="btn-confirm-completed-story"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isCompleted(activeStory.id) ? 'História Lida com Sucesso!' : 'Marcar como Lida'}</span>
                    </button>
                  </div>

                  {/* CUSTOM CONGRATULATIONS ANIMATION IN BLUE AREA */}
                  <AnimatePresence>
                    {isCompleted(activeStory.id) && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 5 }}
                        transition={{ type: "spring", damping: 20, stiffness: 150 }}
                        className="p-4 rounded-xl bg-white border border-purple-100 shadow-xs flex items-center gap-3.5 relative overflow-hidden"
                        id="congrats-sidebar-panel"
                      >
                        {/* A very clean animated background pulse light */}
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-indigo-500/5 pointer-events-none" />

                        {/* Animated Icon with high quality subtle rotate & pulse */}
                        <motion.div 
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ repeat: Infinity, duration: 2.1, ease: "easeInOut" }}
                          className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-650 shrink-0 relative"
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                            className="absolute inset-0 rounded-full border border-dashed border-emerald-350/40"
                          />
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        </motion.div>

                        <div className="relative z-10 flex-1 text-left min-w-0">
                          <h3 className="font-serif text-xs font-black tracking-tight text-slate-800 flex items-center gap-1.5 leading-tight">
                            <span>Parabéns, {currentChild.name}!</span>
                            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                          </h3>
                          <p className="text-[10px] text-slate-400 font-medium leading-relaxed mt-0.5 font-sans">
                            História marcada como lida e concluída!
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* RIGHT COLUMN: RICH TEXT DISPLAY, NOTES & CONVOLUTED DATA */}
              <div className="flex-1 flex flex-col justify-between bg-slate-50 h-full overflow-hidden">
                
                {/* Mode top tabs switcher */}
                <div className="bg-white border-b border-slate-100 px-6 py-3.5 flex items-center justify-between shrink-0">
                  <div className="flex bg-slate-100 p-1 rounded-xl gap-0.5 select-none">
                    <button
                      onClick={() => setTabMode('leitura')}
                      className={`px-4 py-2 rounded-lg text-xs font-black font-sans transition-all flex items-center gap-1.5 cursor-pointer ${
                        tabMode === 'leitura'
                          ? 'bg-white text-slate-800 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 text-purple-600" />
                      Leitura Adaptada
                    </button>
                    <button
                      onClick={() => setTabMode('reflexao')}
                      className={`px-4 py-2 rounded-lg text-xs font-black font-sans transition-all flex items-center gap-1.5 cursor-pointer ${
                        tabMode === 'reflexao'
                          ? 'bg-white text-slate-800 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-indigo-600" />
                      O Que Aprendi
                    </button>
                    <button
                      onClick={() => setTabMode('oracao')}
                      className={`px-4 py-2 rounded-lg text-xs font-black font-sans transition-all flex items-center gap-1.5 cursor-pointer ${
                        tabMode === 'oracao'
                          ? 'bg-white text-slate-800 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <Heart className="w-3.5 h-3.5 text-rose-500" />
                      Oração da Família
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveStory(null)}
                      className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer border border-slate-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* MIDDLE CONTAINER: FLOW/TAB CONTENTS */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto" id="modal-tab-content-scroller">
                  
                  {/* TAB 1: STORY TEXT READ */}
                  {tabMode === 'leitura' && (
                    <motion.div
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-2 bg-purple-50 border border-purple-100/40 p-3.5 rounded-2xl">
                        <Smile className="w-5 h-5 text-purple-600 shrink-0" />
                        <span className="text-[11px] font-sans font-bold text-purple-900/80 leading-relaxed">
                          Linguagem Inteligente Ativa: Esta história foi automaticamente adaptada pela inteligência de leitura para cultivar o amor no coraçãozinho de <strong className="text-purple-950 font-black">{currentChild.name} ({currentChild.age} anos)</strong>.
                        </span>
                      </div>

                      <div 
                        className={`text-slate-700 font-serif font-medium leading-relaxed font-sans prose prose-slate max-w-none prose-p:mb-5 tracking-wide whitespace-pre-line ${
                          fontSize === 'normal' 
                            ? 'text-sm' 
                            : fontSize === 'large' 
                              ? 'text-base md:text-[17px]' 
                              : 'text-lg md:text-xl md:leading-loose'
                        }`}
                        id="jesus-story-text-container"
                      >
                        {getStoryTextForBracket(activeStory)}
                      </div>

                      {/* Sweet ending decoration */}
                      <div className="my-4"></div>
                    </motion.div>
                  )}

                  {/* TAB 2: CHILD REFLECTS/NOTES */}
                  {tabMode === 'reflexao' && (
                    <motion.div
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-5"
                    >
                      <div className="flex items-center gap-2.5 bg-indigo-50 border border-indigo-100 p-4 rounded-2xl text-indigo-900">
                        <Award className="w-5 h-5 text-indigo-600 shrink-0" />
                        <div>
                          <h4 className="font-sans font-black text-xs">Diário dos Ensinamentos de Jesus</h4>
                          <p className="text-[11px] text-indigo-700/80 mt-0.5 leading-relaxed font-sans font-medium">
                            {currentChild.name}, o que você aprendeu com essa maravilhosa história sobre {activeStory.title}? Escreva abaixo seu pensamento fofo ou conte para o papai e mamãe!
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <textarea
                          rows={6}
                          placeholder="Exemplo: Aprendi que Jesus nos perdoa com amor fraternal muito grande e que devemos dar abraços bem quentinhos em nossa família!"
                          value={childNote}
                          onChange={(e) => {
                            setChildNote(e.target.value);
                            saveChildReflection(activeStory.id, e.target.value);
                          }}
                          className="w-full bg-white border border-slate-200 rounded-2.5xl p-4 text-xs font-sans text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-400 transition-all font-semibold shadow-inner leading-relaxed resize-none"
                          id="textarea-child-reflection"
                        />

                        {childNote.trim().length > 0 && (
                          <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center justify-between text-emerald-800 text-xs font-bold">
                            <span className="flex items-center gap-1.5 font-sans">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              Pensamento salvo na memória do app!
                            </span>
                            <span className="text-[9px] bg-emerald-200 text-emerald-950 px-2 py-0.5 rounded uppercase font-mono font-bold">
                              Excelente!
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs space-y-3">
                        <span className="text-xs font-black text-slate-800 font-sans flex items-center gap-1.5">
                          <HelpCircle className="w-4 h-4 text-purple-600" /> Perguntas para Refletir Juntos:
                        </span>
                        <ul className="text-xs text-slate-600 font-sans leading-relaxed space-y-2 list-disc pl-4 font-semibold">
                          <li>Quais sentimentos fofos surgiram no seu peito enquanto ouvia sobre {activeStory.title}?</li>
                          <li>Como você pode imitar a sabedoria e amparo desse ensinamento amanhã no colégio ou em casa com seus irmãos?</li>
                          <li>Qual é o maior superpoder do bem revelado nessa história de Jesus Cristo?</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 3: THEMATIC GENERAL PRAYER */}
                  {tabMode === 'oracao' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6 max-w-xl mx-auto text-center"
                    >
                      <div className="w-14 h-14 bg-rose-50 text-rose-500 text-2.5xl flex items-center justify-center rounded-full mx-auto shadow-inner animate-pulse">
                        🙏
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-serif text-lg font-black text-slate-800 leading-tight">Oração de Conexão com Deus</h4>
                        <p className="text-slate-400 text-xs font-sans font-semibold">
                          Abençoada prece de cabeceira baseada na história: <strong className="text-purple-600 font-extrabold">{activeStory.title}</strong>
                        </p>
                      </div>

                      <div className="bg-gradient-to-br from-rose-50/50 via-white to-rose-50/30 border border-rose-100 p-6 rounded-3xl relative overflow-hidden shadow-xs">
                        <div className="text-rose-200 text-5xl font-serif absolute -top-2 left-4 opacity-45 pointer-events-none select-none">“</div>
                        <p className="font-serif text-slate-700 text-sm md:text-base leading-relaxed italic relative z-10 py-2">
                          Querido Papai do Céu, muito obrigado por colocar no meu caminho de vida o maior de todos os amigos: o Menino Jesus Cristo! <br/><br/>
                          Ajuda-me a purificar meus pensamentos e sentimentos cotidianos, a escutar os conselhos amáveis dos meus pais e a compartilhar meus pequenos brinquedos e lanchinhos com imensa bondade. <br/><br/>
                          Desejo do fundo do coração irradiar a minha doce luzinha espiritual de harmonia sobre toda a minha casinha, perdoando quem me chateou e consolando meus irmãos com carinho de paz.<br/><br/>
                          Estende os teus fortes braços de bênçãos sobre a saúde e vida de toda a família hoje e sempre. Amém!
                        </p>
                        <div className="text-rose-200 text-5xl font-serif absolute -bottom-8 right-4 opacity-45 pointer-events-none select-none">”</div>
                      </div>


                    </motion.div>
                  )}

                </div>

                {/* BOTTOM ACTION BAR INSIDE OVERLAY */}
                <div className="bg-white border-t border-slate-100 px-6 py-4 flex items-center justify-between shrink-0 select-none">
                  <div></div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setShareCopied(false);
                        setIsShareModalOpen(true);
                      }}
                      className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 transition-all cursor-pointer flex items-center gap-1"
                      title="Compartilhar"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Compartilhar</span>
                    </button>

                    <button
                      onClick={() => setActiveStory(null)}
                      className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-705 hover:to-indigo-605 text-white rounded-xl text-xs font-black transition-all cursor-pointer shadow-md shadow-purple-100"
                    >
                      Concluir e Voltar
                    </button>
                  </div>
                </div>

              </div>

              {/* Sub-aba sobreposta de Compartilhamento */}
              <AnimatePresence>
                {isShareModalOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 bg-slate-910/45 backdrop-blur-md flex items-center justify-center p-4"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      transition={{ type: "spring", damping: 25, stiffness: 220 }}
                      className="bg-white rounded-3xl shadow-2xl p-6 max-w-sm w-full border border-slate-100 flex flex-col relative text-left"
                    >
                      {/* Close button inside share */}
                      <button
                        onClick={() => setIsShareModalOpen(false)}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 p-1.5 rounded-full hover:bg-slate-55 transition-all cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <div className="flex flex-col items-center text-center space-y-4">
                        {/* Icon container */}
                        <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shadow-xs">
                          <Share2 className="w-5 h-5" />
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-serif text-base font-black text-slate-800">
                            Compartilhar Ensinamento
                          </h4>
                          <p className="text-[11px] text-slate-400 font-medium leading-normal">
                            Propague essa linda mensagem bíblica com quem você ama
                          </p>
                        </div>

                        {/* Curated Pre-formatted message */}
                        <div className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl text-left relative overflow-hidden">
                          <span className="text-[9px] uppercase font-mono font-bold text-indigo-500 block mb-1 tracking-wider">
                            Mensagem formatada
                          </span>
                          <p className="text-[11px] font-sans text-slate-700 font-medium leading-relaxed italic select-all">
                            "Olha que lindo ensinamento de Jesus sobre '{activeStory.title}' para as crianças! Aprendemos juntos com o Pequenos Discípulos hoje. ✨📖"
                          </p>
                        </div>

                        {/* Actions container */}
                        <div className="w-full space-y-2 pt-2">
                          {/* Copiar Link */}
                          <button
                            onClick={() => {
                              const textToShare = `Olha que lindo ensinamento de Jesus sobre "${activeStory.title}" para as crianças! Aprendemos juntos com o Pequenos Discípulos hoje. ✨📖`;
                              navigator.clipboard.writeText(textToShare);
                              setShareCopied(true);
                              setTimeout(() => setShareCopied(false), 3000);
                            }}
                            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 border ${
                              shareCopied
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {shareCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Copiado com Sucesso!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copiar Ensinamento</span>
                              </>
                            )}
                          </button>

                          {/* WhatsApp Share */}
                          <button
                            onClick={() => {
                              const shareText = encodeURIComponent(`Olha que lindo ensinamento de Jesus sobre "${activeStory.title}" para as crianças! Aprendemos juntos com o Pequenos Discípulos hoje. ✨📖`);
                              window.open(`https://api.whatsapp.com/send?text=${shareText}`, '_blank');
                            }}
                            className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                          >
                            <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                              <path d="M12.004 2C6.48 2 2 6.48 2 12.004c0 1.83.496 3.614 1.437 5.187L2 22l4.957-1.3c1.517.828 3.224 1.265 5.047 1.265 5.524 0 10.004-4.48 10.004-10.004C22.008 6.48 17.528 2 12.004 2zm5.72 13.9c-.24.68-1.2 1.24-1.92 1.32-.43.05-.98.08-2.65-.61-2.14-.88-3.48-3.08-3.59-3.23-.11-.15-.89-1.19-.89-2.27 0-1.08.56-1.61.76-1.83.2-.23.43-.28.57-.28.14 0 .28 0 .4.01.12.01.28-.05.43.32.17.41.57 1.39.62 1.49.05.1.08.22.01.35-.07.13-.15.28-.29.45-.14.17-.3.37-.43.5-.15.15-.31.31-.13.62.18.31.81 1.34 1.74 2.17.82.73 1.29.96 1.58 1.13.31.18.49.15.68-.06.18-.21.79-.92.99-1.23.2-.31.4-.26.68-.15.28.11 1.79.84 2.1 1 .31.15.51.23.59.35.08.12.08.68-.16 1.36z"/>
                            </svg>
                            <span>WhatsApp</span>
                          </button>
                        </div>

                        {/* Back Button */}
                        <button
                          onClick={() => setIsShareModalOpen(false)}
                          className="text-[11px] font-bold text-slate-450 hover:text-slate-650 tracking-tight transition-all cursor-pointer pt-1 font-sans"
                        >
                          Voltar para a Leitura
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
