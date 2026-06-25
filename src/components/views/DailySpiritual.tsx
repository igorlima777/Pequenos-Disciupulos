import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sun, Flame, Moon, Compass, Star, CheckSquare, Trophy, Award, Sparkles, CheckCircle, VolumeX, Volume2, RotateCcw, Wand2 } from 'lucide-react';
import { ChildProfile, Devotional, Prayer, Challenge, Medal } from '../../types';
import { DEVOTIONALS, PRAYERS, CHALLENGES, MEDALS } from '../../data';
import CommonAudioPlayer from './CommonAudioPlayer';
import { addCustomPrayerToCloud, addFavoritePrayerToCloud, removeFavoritePrayerFromCloud } from '../../lib/storage';
import { PRE_GENERATED_PRAYERS } from '../../predefinedPrayers';
import { db } from '../../lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

export const VIRTUES = [
  { id: 'bondade', label: 'Bondade e Generosidade', icon: '❤️', activeColor: 'bg-gradient-to-r from-amber-500 to-yellow-500 border-amber-500 text-white shadow-md shadow-amber-200/40 hover:brightness-105 scale-[1.02]', inactiveColor: 'bg-amber-50/60 hover:bg-amber-100 border-amber-200 text-amber-950 hover:scale-[1.01]' },
  { id: 'gratidao', label: 'Gratidão Diária', icon: '🙏', activeColor: 'bg-gradient-to-r from-rose-500 to-pink-650 border-rose-500 text-white shadow-md shadow-rose-200/40 hover:brightness-105 scale-[1.02]', inactiveColor: 'bg-rose-50/60 hover:bg-rose-100 border-rose-200 text-rose-950 hover:scale-[1.01]' },
  { id: 'respeito', label: 'Respeito e Obediência', icon: '🤝', activeColor: 'bg-gradient-to-r from-blue-500 to-sky-600 border-blue-500 text-white shadow-md shadow-blue-200/40 hover:brightness-105 scale-[1.02]', inactiveColor: 'bg-blue-50/60 hover:bg-blue-100 border-blue-200 text-blue-950 hover:scale-[1.01]' },
  { id: 'paciencia', label: 'Paciência e Controle', icon: '⏳', activeColor: 'bg-gradient-to-r from-teal-500 to-emerald-600 border-teal-500 text-white shadow-md shadow-teal-200/40 hover:brightness-105 scale-[1.02]', inactiveColor: 'bg-teal-50/60 hover:bg-teal-100 border-teal-200 text-teal-950 hover:scale-[1.01]' },
  { id: 'amizade', label: 'Amizade e Partilha', icon: '🎒', activeColor: 'bg-gradient-to-r from-purple-500 to-indigo-600 border-purple-500 text-white shadow-md shadow-purple-200/40 hover:brightness-105 scale-[1.02]', inactiveColor: 'bg-purple-50/60 hover:bg-purple-100 border-purple-200 text-purple-950 hover:scale-[1.01]' },
  { id: 'humildade', label: 'Humildade e Perdão', icon: '🕊️', activeColor: 'bg-gradient-to-r from-emerald-500 to-teal-600 border-emerald-500 text-white shadow-md shadow-emerald-200/40 hover:brightness-105 scale-[1.02]', inactiveColor: 'bg-emerald-50/60 hover:bg-emerald-100 border-emerald-200 text-emerald-950 hover:scale-[1.01]' },
  { id: 'coragem', label: 'Coragem e Força', icon: '🦁', activeColor: 'bg-gradient-to-r from-orange-500 to-amber-600 border-orange-500 text-white shadow-md shadow-orange-200/40 hover:brightness-105 scale-[1.02]', inactiveColor: 'bg-orange-50/60 hover:bg-orange-100 border-orange-200 text-orange-950 hover:scale-[1.01]' }
];

export const PRESET_MISSIONS: Record<string, { id: string; title: string; description: string; points: number; virtueId: string }> = {
  bondade: {
    id: 'missao-bondade-base',
    virtueId: 'bondade',
    title: 'Missão do Sorriso Amigo',
    description: 'Hoje, faça uma boa ação secreta para alegrar o dia de alguém em casa! Pode ser guardar um brinquedo fora do lugar ou dar um lindo desenho feito por você.',
    points: 30
  },
  gratidao: {
    id: 'missao-gratidao-base',
    virtueId: 'gratidao',
    title: 'Detetive do Obrigado',
    description: 'Encontre 3 coisas simples na sua casa hoje pelas quais você é muito grato (pode ser sua cama quentinha, seu prato de comida ou um brinquedo) e diga "Obrigado, Papai do Céu!".',
    points: 30
  },
  respeito: {
    id: 'missao-respeito-base',
    virtueId: 'respeito',
    title: 'Escutador Super Atento',
    description: 'Quando a mamãe, o papai ou seu responsável chamar ou falar com você hoje, pare o que estiver fazendo imediatamente, olhe nos olhos deles e ouça com um lindo sorriso de amor.',
    points: 35
  },
  paciencia: {
    id: 'missao-paciencia-base',
    virtueId: 'paciencia',
    title: 'Respirar do Balão Mágico',
    description: 'Se você sentir pressa ou ficar chateado hoje, feche os olhos e respire fundo 3 vezes imaginando encher um balão de luz bem grande, soltando devagar com muita calma!',
    points: 35
  },
  amizade: {
    id: 'missao-amizade-base',
    virtueId: 'amizade',
    title: 'Partilha do Brinquedo de Ouro',
    description: 'Escolha um de seus brinquedos preferidos e convide um amiguinho, primo ou irmão para brincar junto com você de forma super carinhosa e divertida.',
    points: 40
  },
  humildade: {
    id: 'missao-humildade-base',
    virtueId: 'humildade',
    title: 'Abraço de Reconciliação',
    description: 'Peça desculpas por alguma pequena bobeira ou dê um abraço apertado de perdão em alguém que você ama hoje, lembrando que errar faz parte e o perdão cura tudo.',
    points: 40
  },
  coragem: {
    id: 'missao-coragem-base',
    virtueId: 'coragem',
    title: 'Super Protetor Valente',
    description: 'Mostre sua coragem de herói diante de algum desafio hoje (como dormir no escuro sabendo que o amor te protege de todo perigo, ou experimentar um novo alimento saudável).',
    points: 45
  }
};

interface DailySpiritualProps {
  childId: string;
  activeTab: 'devocional' | 'oracao' | 'desafios' | 'medalhas';
  currentChild: ChildProfile;
  onUpdateChild: (child: ChildProfile) => void;
}

export default function DailySpiritual({ childId, activeTab, currentChild, onUpdateChild }: DailySpiritualProps) {
  // Devotional state
  const [devotionalChecklist, setDevotionalChecklist] = useState<Record<string, boolean>>({});

  // Guided prayers states
  const [selectedCategory, setSelectedCategory] = useState<string>('manha');
  const [ambientSound, setAmbientSound] = useState(false);
  const [customPrayers, setCustomPrayers] = useState<Record<string, Prayer[]>>({});
  const [currentPrayerIndices, setCurrentPrayerIndices] = useState<Record<string, number>>({});
  const [isGeneratingPrayer, setIsGeneratingPrayer] = useState(false);

  // Daily missions states
  const [selectedVirtue, setSelectedVirtue] = useState<string>('bondade');
  const [customMissions, setCustomMissions] = useState<Record<string, { id: string; title: string; description: string; points: number; virtueId: string; isCompleted?: boolean }[]>>({});
  const [currentMissionIndices, setCurrentMissionIndices] = useState<Record<string, number>>({});
  const [isGeneratingMission, setIsGeneratingMission] = useState(false);

  // Challenges confetti state
  const [completedChallengeId, setCompletedChallengeId] = useState<string | null>(null);
  const [confettiSplashes, setConfettiSplashes] = useState<{ id: number; x: number; y: number; color: string; scale: number }[]>([]);
  
  // Liked prayers states & confetti
  const [likedPrayers, setLikedPrayers] = useState<Record<string, boolean>>({});
  const [favoritePrayersList, setFavoritePrayersList] = useState<Prayer[]>([]);
  const [showHeartMessage, setShowHeartMessage] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Load custom data & liked states on mount/child change
  useEffect(() => {
    if (childId) {
      try {
        const storedLiked = localStorage.getItem(`liked_prayers_${childId}`);
        if (storedLiked) {
          setLikedPrayers(JSON.parse(storedLiked));
        } else {
          setLikedPrayers({});
        }

        const storedFavorites = localStorage.getItem(`favorite_prayers_list_${childId}`);
        if (storedFavorites) {
          setFavoritePrayersList(JSON.parse(storedFavorites));
        } else {
          // Fallback to building list from local liked map and default loaded content if empty
          setFavoritePrayersList([]);
        }

        const storedCustom = localStorage.getItem(`custom_prayers_${childId}`);
        if (storedCustom) {
          setCustomPrayers(JSON.parse(storedCustom));
        } else {
          setCustomPrayers({});
        }

        const storedMissions = localStorage.getItem(`custom_missions_${childId}`);
        if (storedMissions) {
          setCustomMissions(JSON.parse(storedMissions));
        } else {
          setCustomMissions({});
        }

        // Reset index when changing selected category/child
        setCurrentPrayerIndices({});
        setCurrentMissionIndices({});
        setConfirmDeleteId(null);
      } catch (e) {
         console.error("Error loading daily spiritual data:", e);
      }
    }
  }, [childId]);

  // Trigger local confetti when a challenge is marked done
  const triggerConfetti = () => {
    const colors = ['#f43f5e', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
    const splats = Array.from({ length: 45 }).map((_, i) => ({
      id: i + Date.now(),
      x: (Math.random() - 0.5) * 500,
      y: (Math.random() - 0.5) * 400 - 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      scale: Math.random() * 1.5 + 0.5
    }));
    setConfettiSplashes(splats);
    // Auto clear after 2.5 seconds
    setTimeout(() => {
      setConfettiSplashes([]);
    }, 2500);
  };

  const handleLikePrayer = async (prayerId: string, prayerToSave?: Prayer) => {
    const isLiked = !!likedPrayers[prayerId];
    const updated = { ...likedPrayers, [prayerId]: !isLiked };
    setLikedPrayers(updated);
    
    try {
      localStorage.setItem(`liked_prayers_${childId}`, JSON.stringify(updated));
    } catch (e) {
      console.error("Error saving liked prayers:", e);
    }

    let updatedFavoritesList = [...favoritePrayersList];

    if (isLiked) {
      // Unliking/removing from favorites
      updatedFavoritesList = updatedFavoritesList.filter(p => p.id !== prayerId);
      setFavoritePrayersList(updatedFavoritesList);
      try {
        localStorage.setItem(`favorite_prayers_list_${childId}`, JSON.stringify(updatedFavoritesList));
      } catch (e) {
        console.error("Error saving favorite prayers list locally:", e);
      }

      // Fire and forget cloud delete
      removeFavoritePrayerFromCloud(childId, prayerId).catch(err => {
        console.error("Error deleting favorite prayer from cloud:", err);
      });
    } else {
      // Liked/adding to favorites
      let targetPrayer: Prayer | undefined = prayerToSave;
      if (!targetPrayer) {
        targetPrayer = PRAYERS.find(p => p.id === prayerId);
      }
      if (!targetPrayer) {
        targetPrayer = (customPrayers[selectedCategory] || []).find(p => p.id === prayerId);
      }
      if (!targetPrayer) {
        for (const cat of Object.keys(customPrayers)) {
          const match = (customPrayers[cat] || []).find(p => p.id === prayerId);
          if (match) {
            targetPrayer = match;
            break;
          }
        }
      }

      if (targetPrayer) {
        if (!updatedFavoritesList.some(p => p.id === prayerId)) {
          updatedFavoritesList.push(targetPrayer);
        }
        setFavoritePrayersList(updatedFavoritesList);
        try {
          localStorage.setItem(`favorite_prayers_list_${childId}`, JSON.stringify(updatedFavoritesList));
        } catch (e) {
          console.error("Error saving favorite prayers list locally:", e);
        }

        // Fire and forget cloud save
        addFavoritePrayerToCloud(childId, targetPrayer).catch(err => {
          console.error("Error saving favorite prayer to cloud:", err);
        });
      }

      setShowHeartMessage(true);
      const colors = ['#f43f5e', '#ec4899', '#ff0d55', '#fda4af', '#f43f5e'];
      const splats = Array.from({ length: 40 }).map((_, i) => ({
        id: i + Date.now(),
        x: (Math.random() - 0.5) * 450,
        y: (Math.random() - 0.5) * 350 - 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        scale: Math.random() * 1.6 + 0.6
      }));
      setConfettiSplashes(splats);
      setTimeout(() => {
        setConfettiSplashes([]);
        setShowHeartMessage(false);
      }, 2500);
    }
  };

  const getCategoryDetails = (category: string) => {
    switch (category) {
      case 'manha':
        return { label: 'Manhã Feliz', icon: '☀️', color: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'refeicoes':
        return { label: 'Refeições', icon: '🍞', color: 'bg-orange-50 text-orange-700 border-orange-200' };
      case 'escola':
        return { label: 'Descobridores', icon: '⛵', color: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'gratidao':
        return { label: 'Gratidão', icon: '❤️', color: 'bg-rose-50 text-rose-700 border-rose-200' };
      case 'medo':
        return { label: 'Sem Medo', icon: '🛡️', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case 'dormir':
        return { label: 'Hora de Dormir', icon: '🌙', color: 'bg-purple-50 text-purple-700 border-purple-200' };
      default:
        return { label: 'Oração', icon: '🙏', color: 'bg-slate-50 text-slate-700 border-slate-200' };
    }
  };

  const getFormattedDate = () => {
    const daysOfWeek = [
      'Domingo',
      'Segunda',
      'Terça',
      'Quarta',
      'Quinta',
      'Sexta',
      'Sábado'
    ];
    const date = new Date();
    const dayName = daysOfWeek[date.getDay()];
    const formattedDate = date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    return `${dayName} • ${formattedDate}`;
  };

  const handleToggleChallenge = (challenge: Challenge) => {
    const isCompleted = currentChild.completedChallenges.includes(challenge.id);
    let updatedChallenges = [...currentChild.completedChallenges];
    let pointsMod = 0;

    if (isCompleted) {
      updatedChallenges = updatedChallenges.filter(id => id !== challenge.id);
      pointsMod = -challenge.points;
    } else {
      updatedChallenges.push(challenge.id);
      pointsMod = challenge.points;
      // Trigger our neat handcrafted confetti!
      triggerConfetti();
    }

    // Medal unlock check
    let unlocked = [...currentChild.unlockedMedals];
    const totalDone = updatedChallenges.length;
    
    if (totalDone >= 1 && !unlocked.includes('medal-1')) {
      unlocked.push('medal-1'); // Unlocks "Pequeno Discípulo"
    }
    if (totalDone >= 3 && !unlocked.includes('medal-3')) {
      unlocked.push('medal-3'); // Unlocks "Coração Bondoso"
    }

    const updatedChild: ChildProfile = {
      ...currentChild,
      completedChallenges: updatedChallenges,
      unlockedMedals: unlocked,
      points: Math.max(0, currentChild.points + pointsMod),
      level: Math.floor(Math.max(0, currentChild.points + pointsMod) / 100) + 1
    };
    
    onUpdateChild(updatedChild);
  };

  const handleCreateCustomPrayer = async () => {
    if (isGeneratingPrayer) return;
    setIsGeneratingPrayer(true);

    try {
      // 1. Fetch predefined prayers of the selected category from Firestore
      let prayersPool: Omit<Prayer, 'id'>[] = [];
      try {
        const q = query(
          collection(db, 'predefined_prayers'),
          where('category', '==', selectedCategory)
        );
        const snap = await getDocs(q);
        snap.forEach(docSnap => {
          prayersPool.push(docSnap.data() as Omit<Prayer, 'id'>);
        });
      } catch (err) {
        console.warn("Firestore predefined_prayers query failed, falling back to local pool:", err);
      }

      // If Firestore query came up empty due to latency or offline, fall back to our local constant pool
      if (prayersPool.length === 0) {
        prayersPool = PRE_GENERATED_PRAYERS[selectedCategory] || [];
      }

      if (prayersPool.length === 0) {
        throw new Error("Nenhuma oração encontrada para esta categoria.");
      }

      // 2. Filter out prayers whose title matches existing customPrayers or base standard PRAYERS
      const existingTitles = new Set([
        ...PRAYERS.filter(p => p.category === selectedCategory).map(p => p.title.toLowerCase()),
        ...(customPrayers[selectedCategory] || []).map(p => p.title.toLowerCase())
      ]);

      let chosenPrayer = prayersPool.find(p => !existingTitles.has(p.title.toLowerCase()));

      // If all 20 have already been unlocked, pick a random one from the pool
      if (!chosenPrayer) {
        const randIdx = Math.floor(Math.random() * prayersPool.length);
        chosenPrayer = prayersPool[randIdx];
      }

      // 3. Customize name placeholder: Replace {childName} or {child_name} with current child's actual name
      const customText = chosenPrayer.text.replace(/\{childName\}/g, currentChild.name)
                                         .replace(/\{child_name\}/g, currentChild.name);

      const newPrayer: Prayer = {
        id: `custom-p-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        category: selectedCategory,
        title: chosenPrayer.title + ' ✨',
        text: customText,
        audioUrl: chosenPrayer.audioUrl || ''
      };

      const updatedCustom = {
        ...customPrayers,
        [selectedCategory]: [...(customPrayers[selectedCategory] || []), newPrayer]
      };

      setCustomPrayers(updatedCustom);

      // Save to localStorage
      try {
        localStorage.setItem(`custom_prayers_${childId}`, JSON.stringify(updatedCustom));
      } catch (storageErr) {
        console.error("Error saving custom prayers to localStorage:", storageErr);
      }

      // Save to Firestore under the child's subcollection
      try {
        await addCustomPrayerToCloud(childId, newPrayer);
      } catch (cloudErr) {
        console.error("Error saving custom prayer to Firestore:", cloudErr);
      }

      // Calculate index pointing to the new prayer immediately to showcase it!
      const baseCount = PRAYERS.filter(p => p.category === selectedCategory).length;
      const previousCustomCount = (customPrayers[selectedCategory] || []).length;
      const newIndexValue = baseCount + previousCustomCount;

      setCurrentPrayerIndices(prev => ({
        ...prev,
        [selectedCategory]: newIndexValue
      }));

      // Celebrate with a gorgeous slice of confetti!
      triggerConfetti();

    } catch (e) {
      console.error("Erro ao carregar ou criar oração especial:", e);
    } finally {
      setIsGeneratingPrayer(false);
    }
  };

  const handleCreateCustomMission = async () => {
    if (isGeneratingMission) return;
    setIsGeneratingMission(true);

    try {
      const response = await fetch("/api/gemini/generate-challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childName: currentChild.name,
          childAge: currentChild.age || 6,
          virtueId: selectedVirtue
        })
      });

      if (!response.ok) {
        throw new Error("Falha ao gerar missão com IA");
      }

      const data = await response.json();
      if (data && data.description) {
        const newMission = {
          id: `custom-m-${Date.now()}`,
          virtueId: selectedVirtue,
          title: data.title || 'Missão Especial de Luz ✨',
          description: data.description,
          points: Math.floor(Math.random() * 15) + 35 // 35 to 50 points
        };

        const updatedMissions = {
          ...customMissions,
          [selectedVirtue]: [...(customMissions[selectedVirtue] || []), newMission]
        };

        setCustomMissions(updatedMissions);

        // Save to localStorage
        try {
          localStorage.setItem(`custom_missions_${childId}`, JSON.stringify(updatedMissions));
        } catch (storageErr) {
          console.error("Error saving custom missions to localStorage:", storageErr);
        }

        // Calculate index pointing to the new mission immediately to showcase it!
        const baseCount = PRESET_MISSIONS[selectedVirtue] ? 1 : 0;
        const previousCustomCount = (customMissions[selectedVirtue] || []).length;
        const newIndexValue = baseCount + previousCustomCount;

        setCurrentMissionIndices(prev => ({
          ...prev,
          [selectedVirtue]: newIndexValue
        }));

        // Celebrate with a gorgeous slice of confetti!
        triggerConfetti();
      }
    } catch (e) {
      console.error("Erro ao gerar missão com Gemini:", e);
    } finally {
      setIsGeneratingMission(false);
    }
  };

  const activeDevotional = DEVOTIONALS.find(d => d.isToday) || DEVOTIONALS[0];
  const categoryPrayers = [
    ...PRAYERS.filter(p => p.category === selectedCategory),
    ...(customPrayers[selectedCategory] || [])
  ];
  const activeIndex = currentPrayerIndices[selectedCategory] || 0;
  const activePrayer = categoryPrayers[activeIndex] || categoryPrayers[0];

  // Selected virtue daily missions selectors
  const activeVirtueId = selectedVirtue || 'bondade';
  const getVirtueMissionsList = (virtueId: string) => {
    const base = PRESET_MISSIONS[virtueId] ? [PRESET_MISSIONS[virtueId]] : [];
    const customs = customMissions[virtueId] || [];
    return [...base, ...customs];
  };
  const categoryMissions = getVirtueMissionsList(activeVirtueId);
  const activeMissionIndex = currentMissionIndices[activeVirtueId] || 0;
  const activeMission = categoryMissions[activeMissionIndex] || categoryMissions[0];

  return (
    <div className="w-full flex-1" id="daily-spiritual-panel">
      
      {/* Handcrafted Confetti Render Overlay */}
      {confettiSplashes.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden flex items-center justify-center">
          {confettiSplashes.map(splash => (
            <motion.div
              key={splash.id}
              initial={{ x: 0, y: 150, scale: 0.2, opacity: 1 }}
              animate={{ 
                x: splash.x, 
                y: splash.y, 
                scale: splash.scale,
                opacity: 0,
                rotate: Math.random() * 720
              }}
              transition={{ duration: 2.2, ease: "easeOut" }}
              className="absolute w-5 h-5 rounded-full flex items-center justify-center"
              style={{ backgroundColor: splash.color }}
            >
              {showHeartMessage ? (
                <Heart className="w-3.5 h-3.5 text-white fill-current" />
              ) : (
                <Star className="w-3.5 h-3.5 text-white fill-current" />
              )}
            </motion.div>
          ))}
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [1, 1.2, 1], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2 }}
            className={`bg-white/95 px-6 py-4 rounded-3xl border shadow-2xl relative ${
              showHeartMessage ? 'border-rose-200' : 'border-purple-200'
            }`}
          >
            {showHeartMessage ? (
              <div className="text-center">
                <h4 className="text-xl font-serif text-slate-850 flex items-center gap-2 justify-center">
                  ❤️ Amamos essa Oração!
                </h4>
                <p className="text-xs text-rose-500 font-bold mt-1">Oração guardadinha e curtida com muito carinho!</p>
              </div>
            ) : (
              <div className="text-center">
                <h4 className="text-xl font-serif text-slate-800 flex items-center gap-2 justify-center">
                  🎉 Parabéns, {currentChild.name}! 🌟
                </h4>
                <p className="text-xs text-purple-600 font-bold mt-1">Sua boa ação brilhou no céu!</p>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* 1. DEVOCIONAL DIÁRIO INFANTIL */}
      {activeTab === 'devocional' && (
        <div className="space-y-6 max-w-3xl mx-auto" id="devotional-view">
          
          <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl border border-purple-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sun className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-semibold text-purple-650">A Pílula de Amor de Hoje</span>
            </div>
            <span className="text-xs bg-white text-slate-500 border border-slate-100 px-3 py-1 rounded-full">{activeDevotional.duration} mins de sabedoria</span>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md space-y-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-serif text-slate-800 leading-tight">{activeDevotional.title}</h3>
              <p className="text-slate-500 text-sm mt-1">Um áudio rápido para educar, divertir e fortalecer o coraçãozinho</p>
            </div>

            {/* Narrated audio widget */}
            <CommonAudioPlayer 
              audioUrl={activeDevotional.audioUrl} 
              title={activeDevotional.title}
              durationText={activeDevotional.duration}
              subtitle="Ensinamento moral e amigável sobre cooperar"
            />

            {/* Story copy transcription */}
            <div className="border-t border-slate-100 pt-5">
              <p className="text-slate-700 leading-relaxed font-serif text-base whitespace-pre-line">
                {activeDevotional.text}
              </p>
            </div>

            {/* Mother and kid application action card */}
            <div className="p-5 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-3">
              <div className="flex gap-2">
                <span className="text-2xl">🌱</span>
                <div>
                  <h4 className="font-serif text-slate-800 font-bold">Aplicação Prática do Dia</h4>
                  <p className="text-sm text-slate-600 mt-1">{activeDevotional.practicalApplication}</p>
                </div>
              </div>

              {/* Action completion trigger */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setDevotionalChecklist(prev => ({ ...prev, [activeDevotional.id]: !prev[activeDevotional.id] }))}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    devotionalChecklist[activeDevotional.id]
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white text-purple-600 border border-purple-250 hover:border-purple-600'
                  }`}
                  id="btn-complete-devotional-practice"
                >
                  <CheckCircle className="w-4 h-4 fill-current" />
                  {devotionalChecklist[activeDevotional.id] ? 'Praticamos juntos ontem/hoje! 🎉' : 'Marcar como Feito em Família!'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. ORAÇÃO GUIADA */}
      {activeTab === 'oracao' && (
        <div className="space-y-6 animate-fade-in" id="guided-prayers-view">
          
          {/* PARENT-CHILD PRAYER INSPIRED BANNER (MATCHING THE STORIES CARD DESIGN) */}
          <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 p-6 md:p-8 rounded-3xl text-white shadow-xl shadow-indigo-100/40 relative overflow-hidden" id="guided-prayers-parent-banner">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -mr-20 -mt-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-xl -ml-20 -mb-20 pointer-events-none"></div>
            
            <div className="space-y-3 relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md">
                <Heart className="w-3.5 h-3.5 text-pink-300 animate-pulse fill-pink-300" />
                <span>Momento de Oração em Família</span>
              </div>
              <h1 className="text-2xl md:text-3.5xl font-serif font-black tracking-tight leading-tight">
                Conecte o Coraçãozinho do seu Pequeno com o Criador
              </h1>
              <p className="text-white/85 text-sm font-sans font-medium leading-relaxed">
                Mamãe, guie o coraçãozinho de <strong className="text-yellow-300 font-bold">{currentChild.name}</strong> a conversar com o Papai do Céu hoje. Orar juntos cultiva paz profunda, estabelece sementes eternas de fé e gera laços inquebráveis de amor.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 max-w-4xl mx-auto items-stretch pt-2">
            
            {/* Star cloud categories bar */}
            <div className="w-full md:w-1/3 flex md:flex-col flex-wrap gap-3">
              {[
                { 
                  id: 'manha', 
                  label: '☀️ Manhã Feliz', 
                  activeColor: 'bg-gradient-to-r from-amber-500 to-yellow-500 border-amber-500 text-white shadow-md shadow-amber-200/40 hover:brightness-105 scale-[1.02]', 
                  inactiveColor: 'bg-amber-50/60 hover:bg-amber-100 border-amber-200 text-amber-900 hover:scale-[1.01]' 
                },
                { 
                  id: 'refeicoes', 
                  label: '🍞 Refeições', 
                  activeColor: 'bg-gradient-to-r from-orange-500 to-amber-600 border-orange-500 text-white shadow-md shadow-orange-200/40 hover:brightness-105 scale-[1.02]', 
                  inactiveColor: 'bg-orange-50/60 hover:bg-orange-100 border-orange-200 text-orange-950 hover:scale-[1.01]' 
                },
                { 
                  id: 'escola', 
                  label: '⛵ Descobridores', 
                  activeColor: 'bg-gradient-to-r from-sky-500 to-blue-600 border-sky-500 text-white shadow-md shadow-blue-200/40 hover:brightness-105 scale-[1.02]', 
                  inactiveColor: 'bg-sky-50/60 hover:bg-sky-100 border-sky-200 text-sky-950 hover:scale-[1.01]' 
                },
                { 
                  id: 'gratidao', 
                  label: '❤️ Gratidão', 
                  activeColor: 'bg-gradient-to-r from-rose-500 to-pink-600 border-rose-500 text-white shadow-md shadow-rose-200/40 hover:brightness-105 scale-[1.02]', 
                  inactiveColor: 'bg-rose-50/60 hover:bg-rose-100 border-rose-200 text-rose-950 hover:scale-[1.01]' 
                },
                { 
                  id: 'medo', 
                  label: '🛡️ Sem Medo', 
                  activeColor: 'bg-gradient-to-r from-indigo-500 to-violet-600 border-indigo-500 text-white shadow-md shadow-indigo-200/40 hover:brightness-105 scale-[1.02]', 
                  inactiveColor: 'bg-indigo-50/60 hover:bg-indigo-100 border-indigo-200 text-indigo-950 hover:scale-[1.01]' 
                },
                { 
                  id: 'dormir', 
                  label: '🌙 Hora de Dormir', 
                  activeColor: 'bg-gradient-to-r from-purple-600 via-indigo-650 to-indigo-850 border-purple-600 text-white shadow-md shadow-purple-200/40 hover:brightness-105 scale-[1.02]', 
                  inactiveColor: 'bg-purple-50/60 hover:bg-purple-100 border-purple-200 text-purple-950 hover:scale-[1.01]' 
                }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-5 py-3.5 rounded-2xl font-black text-sm border transition-all cursor-pointer ${
                    selectedCategory === cat.id ? cat.activeColor : cat.inactiveColor
                  }`}
                  id={`btn-prayer-cat-${cat.id}`}
                >
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            {/* Selected prayer board */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                {activePrayer && (
                  <motion.div
                    key={activePrayer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`rounded-3xl p-6 border h-full flex flex-col justify-between shadow-md relative ${
                      selectedCategory === 'dormir'
                        ? 'bg-gradient-to-b from-slate-900 to-indigo-950 text-white border-slate-800'
                        : 'bg-white text-slate-800 border-slate-100'
                    }`}
                    id={`prayer-box-${activePrayer.id}`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${
                          selectedCategory === 'dormir' ? 'bg-indigo-900 text-indigo-200' : 'bg-purple-50 text-purple-600'
                        }`}>
                          Orações Espirituais • {getCategoryDetails(activePrayer.category).label}
                        </span>
                        
                        <div className="flex items-center gap-2">
                          {/* Night sleep auxiliary ambient controller */}
                          {selectedCategory === 'dormir' && (
                            <button
                              onClick={() => setAmbientSound(!ambientSound)}
                              className="flex items-center gap-1 text-xs text-indigo-200 bg-indigo-900/50 hover:bg-indigo-900 px-3 py-1 rounded-full transition-all cursor-pointer"
                              id="btn-toggle-sleep-sounds"
                            >
                              {ambientSound ? <Volume2 className="w-3.5 h-3.5 text-yellow-400" /> : <VolumeX className="w-3.5 h-3.5" />}
                              <span>Sons da Natureza: {ambientSound ? 'LIGADO' : 'DESLIGADO'}</span>
                            </button>
                          )}

                          {/* HEART LIKE BUTTON WITH ANIMATIONS */}
                          <button
                            onClick={() => handleLikePrayer(activePrayer.id, activePrayer)}
                            className={`p-2 w-10 h-10 rounded-full border transition-all duration-300 transform active:scale-90 hover:scale-110 cursor-pointer flex items-center justify-center ${
                              likedPrayers[activePrayer.id]
                                ? selectedCategory === 'dormir'
                                  ? 'bg-rose-950/50 border-rose-750 text-rose-400 shadow-lg shadow-rose-950/30'
                                  : 'bg-rose-50 border-rose-200 text-rose-600 shadow-md shadow-rose-100/60 ring-2 ring-rose-100'
                                : selectedCategory === 'dormir'
                                  ? 'bg-indigo-950/40 border-indigo-900 text-indigo-300 hover:text-rose-400 hover:bg-indigo-900/40'
                                  : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-rose-600 hover:bg-rose-50/50 hover:border-rose-100'
                            }`}
                            title={likedPrayers[activePrayer.id] ? "Remover dos favoritos" : "Salvar nos favoritos"}
                            id={`btn-like-prayer-${activePrayer.id}`}
                          >
                            <Heart 
                              className={`w-5 h-5 transition-transform duration-300 ${
                                likedPrayers[activePrayer.id] 
                                  ? 'fill-rose-500 text-rose-500 scale-110' 
                                  : 'text-current'
                              }`} 
                            />
                          </button>
                        </div>
                      </div>

                      <h4 className={`text-2xl font-serif leading-tight ${selectedCategory === 'dormir' ? 'text-indigo-100' : 'text-slate-800'}`}>
                        {activePrayer.title}
                      </h4>

                      {/* Player removed by request */}

                      {/* Prayer text readout */}
                      <div className={`text-center font-serif text-lg leading-relaxed italic border-t pt-5 px-3 whitespace-pre-line ${
                        selectedCategory === 'dormir' ? 'border-indigo-900 text-indigo-150' : 'border-slate-100 text-slate-600'
                      }`}>
                        "{activePrayer.text}"
                      </div>

                      {/* Date details & Navigation Actions area */}
                      <div className={`mt-6 pt-4 border-t text-[11px] font-bold font-mono tracking-wider flex flex-col sm:flex-row items-center justify-between gap-4 ${
                        selectedCategory === 'dormir' ? 'border-indigo-900/40 text-indigo-300/80' : 'border-slate-100 text-slate-400/90'
                      }`}>
                        <div className="flex items-center gap-1.5 order-2 sm:order-1">
                          <Sparkles className={`w-3.5 h-3.5 ${selectedCategory === 'dormir' ? 'text-yellow-400' : 'text-purple-500'}`} />
                          <span>{getFormattedDate()}</span>
                        </div>

                        <div className="flex items-center gap-2.5 w-full sm:w-auto order-1 sm:order-2 justify-end">
                          {/* BUTTON 1: VOLTAR */}
                          {activeIndex > 0 && (
                            <button
                              onClick={() => {
                                setCurrentPrayerIndices(prev => ({
                                  ...prev,
                                  [selectedCategory]: Math.max(0, activeIndex - 1)
                                }));
                              }}
                              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[11px] font-extrabold transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
                                selectedCategory === 'dormir'
                                  ? 'bg-indigo-950/40 border-indigo-900 text-indigo-300 hover:text-white hover:bg-indigo-900/50'
                                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                              }`}
                              title="Voltar para a oração anterior"
                              id="btn-prayer-prev"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Voltar</span>
                            </button>
                          )}

                          {/* BUTTON 2: CRIAR NOVA ORAÇÃO WITH AI */}
                          <button
                            onClick={() => handleCreateCustomPrayer()}
                            disabled={isGeneratingPrayer}
                            className={`flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full border text-[11px] font-black transition-all duration-300 hover:scale-103 active:scale-97 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                              selectedCategory === 'dormir'
                                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 border-yellow-500 hover:brightness-110 text-slate-950 shadow-md shadow-yellow-950/30'
                                : 'bg-gradient-to-r from-rose-500 to-pink-600 border-rose-600 hover:brightness-105 text-white shadow-md shadow-rose-250/20'
                            }`}
                            id="btn-create-ai-prayer"
                          >
                            {isGeneratingPrayer ? (
                              <>
                                <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                                <span>Invocando Luz...</span>
                              </>
                            ) : (
                              <>
                                <Wand2 className="w-3.5 h-3.5 animate-pulse" />
                                <span>Criar Nova Oração</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {selectedCategory === 'dormir' && ambientSound && (
                      <motion.div 
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="mt-4 p-2.5 bg-indigo-900/40 rounded-xl text-center text-xs text-yellow-200 font-mono"
                      >
                        🎶 Tocando sons de fundo: Harpa Celestial & Grilos Noturnos (Relaxamento profundo)
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* SEÇÃO DE ORAÇÕES GUARDADAS (BOTTOM BANNER AND LIST) */}
          <div className="pt-8 border-t border-slate-100 max-w-4xl mx-auto" id="saved-prayers-container">
            <div className="flex items-center justify-between mb-5 border-b border-rose-100/50 pb-3">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500 fill-red-500 animate-pulse" />
                <h4 className="text-lg font-serif font-black text-slate-800">
                  Orações Guardadas no Coraçãozinho
                </h4>
              </div>
              <span className="text-xs font-black text-rose-700 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full animate-fade-in">
                {favoritePrayersList.length} {favoritePrayersList.length === 1 ? 'salva' : 'salvas'}
              </span>
            </div>

            {favoritePrayersList.length === 0 ? (
              <div className="text-center py-10 px-6 bg-slate-50 border border-dashed border-slate-200 rounded-3xl animate-fade-in">
                <div className="text-4xl mb-2 select-none">💝</div>
                <p className="text-sm font-black text-slate-700">
                  Nenhuma oração guardada ainda!
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 leading-relaxed">
                  Toque no ícone de coração acima para preencher o bauzinho de orações favoritas de <strong className="text-purple-700 font-bold">{currentChild.name}</strong> e guardá-las com amor!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                {favoritePrayersList.map(prayer => {
                  const cat = getCategoryDetails(prayer.category);
                  return (
                    <motion.div
                      key={prayer.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all relative flex flex-col justify-between"
                      id={`saved-prayer-card-${prayer.id}`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${cat.color} select-none`}>
                            <span>{cat.icon}</span>
                            <span>{cat.label}</span>
                          </span>
                          {confirmDeleteId === prayer.id ? (
                            <div className="flex items-center gap-1.5" id={`confirm-delete-group-${prayer.id}`}>
                              <button
                                onClick={() => {
                                  handleLikePrayer(prayer.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="p-1 px-2 text-white bg-red-500 hover:bg-red-600 rounded-lg transition-all text-xs font-bold cursor-pointer"
                                title="Confirmar exclusão permanentemente"
                                id={`btn-confirm-remove-${prayer.id}`}
                              >
                                Excluir?
                              </button>
                              <button
                                onClick={() => setConfirmDeleteId(null)}
                                className="p-1 px-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all text-xs font-bold cursor-pointer"
                                title="Cancelar exclusão"
                                id={`btn-cancel-remove-${prayer.id}`}
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDeleteId(prayer.id)}
                              className="p-1 px-2.5 text-red-500 hover:bg-red-50 rounded-lg transition-all text-xs font-bold cursor-pointer"
                              title="Remover das favoritas"
                              id={`btn-remove-saved-${prayer.id}`}
                            >
                              <span>Remover</span>
                            </button>
                          )}
                        </div>
                        <h5 className="font-serif font-bold text-slate-800 text-base leading-snug">
                          {prayer.title}
                        </h5>
                        <p className="text-xs text-slate-600 italic leading-relaxed whitespace-pre-line bg-slate-50/50 p-3 rounded-xl border border-slate-50">
                          "{prayer.text}"
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}


      {/* 3. DESAFIO DO DISCÍPULO / MISSÕES DIÁRIAS */}
      {activeTab === 'desafios' && (
        <div className="space-y-6 animate-fade-in" id="disciple-challenges-view">
          
          {/* DAILY MISSIONS BANNER */}
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 p-6 md:p-8 rounded-3xl text-white shadow-xl shadow-teal-100/40 relative overflow-hidden" id="daily-challenges-parent-banner">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -mr-20 -mt-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-xl -ml-20 -mb-20 pointer-events-none"></div>
            
            <div className="space-y-3 relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md">
                <Trophy className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                <span>Missões Diárias de Virtudes</span>
              </div>
              <h1 className="text-2xl md:text-3.5xl font-serif font-black tracking-tight leading-tight">
                Cultive Belas Virtudes com Missões Práticas!
              </h1>
              <p className="text-white/85 text-sm font-sans font-medium leading-relaxed">
                Mamãe, guie o coraçãozinho de <strong className="text-yellow-300 font-bold">{currentChild.name}</strong> a colocar o amor em ação hoje! Escolha uma virtude humana abaixo e use a nossa inteligência para gerar boas missões divertidas e educativas.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 max-w-4xl mx-auto items-stretch pt-2">
            
            {/* 7 Virtues sidebar */}
            <div className="w-full md:w-1/3 flex md:flex-col flex-wrap gap-3">
              {VIRTUES.map(virtue => (
                <button
                  key={virtue.id}
                  onClick={() => setSelectedVirtue(virtue.id)}
                  className={`w-full text-left px-5 py-3.5 rounded-2xl font-black text-sm border transition-all cursor-pointer flex items-center justify-between ${
                    activeVirtueId === virtue.id ? virtue.activeColor : virtue.inactiveColor
                  }`}
                  id={`btn-virtue-${virtue.id}`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-sm">{virtue.icon}</span>
                    <span>{virtue.label}</span>
                  </span>
                  {/* Completeness indicator indicator dots */}
                  {currentChild.completedChallenges.includes(PRESET_MISSIONS[virtue.id]?.id) && (
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Selected active mission card display */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                {activeMission && (
                  <motion.div
                    key={activeMission.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-white text-slate-800 border border-slate-100 rounded-3xl p-6 h-full flex flex-col justify-between shadow-md relative"
                    id={`mission-box-${activeMission.id}`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600">
                          Missão de {VIRTUES.find(v => v.id === activeVirtueId)?.label || 'Virtude'}
                        </span>
                        
                        <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-100 px-3 py-1 rounded-full text-xs font-black">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                          <span>+{activeMission.points} Pontos de Luz</span>
                        </div>
                      </div>

                      <h4 className="text-2xl font-serif leading-tight text-slate-800 mb-4">
                        {activeMission.title}
                      </h4>

                      {/* Display beautiful action/congratulation check or simple description */}
                      {currentChild.completedChallenges.includes(activeMission.id) ? (
                        <div className="my-6 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center space-y-3 animate-fade-in animate-scale-up">
                          <div className="text-4xl">🎉</div>
                          <h5 className="font-serif font-black text-emerald-800 text-lg">Parabéns, {currentChild.name}!</h5>
                          <p className="text-xs text-emerald-600 font-bold">Você completou esta linda tarefa e acumulou {activeMission.points} Pontos de Luz no Céu!</p>
                          <button
                            onClick={() => handleToggleChallenge({ ...activeMission, category: 'ajudar', icon: '✨' })}
                            className="text-[10px] uppercase font-bold tracking-wider text-slate-400 hover:text-red-500 transition-all cursor-pointer pt-2 inline-block"
                            id={`btn-undo-mission-${activeMission.id}`}
                          >
                            Deseja desfazer conclusão?
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          <div className="text-center font-serif text-lg leading-relaxed italic border-t pt-5 px-3 min-h-[100px] flex items-center justify-center text-slate-600 whitespace-pre-line border-slate-100">
                            "{activeMission.description}"
                          </div>

                          {/* LARGE INTERACTIVE BUTTON TO MARK COMPLETED */}
                          <div className="flex justify-center pt-2">
                            <button
                              onClick={() => handleToggleChallenge({ ...activeMission, category: 'ajudar', icon: '✨' })}
                              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-105 active:scale-98 transition-all font-black text-sm cursor-pointer shadow-md shadow-emerald-200/40"
                              id={`btn-complete-mission-${activeMission.id}`}
                            >
                              <CheckCircle className="w-5 h-5 fill-white text-emerald-500" />
                              <span>Marcar como Concluída!</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Date details & Navigation Actions area */}
                      <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] font-bold font-mono tracking-wider flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400/90">
                        <div className="flex items-center gap-1.5 order-2 sm:order-1">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{getFormattedDate()}</span>
                        </div>

                        <div className="flex items-center gap-2.5 w-full sm:w-auto order-1 sm:order-2 justify-end font-mono">
                          {/* BUTTON 1: VOLTAR */}
                          {activeMissionIndex > 0 && (
                            <button
                              onClick={() => {
                                setCurrentMissionIndices(prev => ({
                                  ...prev,
                                  [activeVirtueId]: Math.max(0, activeMissionIndex - 1)
                                }));
                              }}
                              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800 text-[11px] font-extrabold transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                              title="Voltar para a missão anterior"
                              id="btn-mission-prev"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Voltar</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      )}

      {/* 4. SISTEMA DE MEDALHAS CRISTÃS */}
      {activeTab === 'medalhas' && (
        <div className="space-y-6" id="trophy-room-view">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl font-serif text-slate-800">Vitrine de Medalhas Cristãs</h3>
            <p className="text-sm text-slate-500">Troféus digitais colecionáveis que as crianças conquistam ao realizar as missões de amor e ler histórias!</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {MEDALS.map(medal => {
              const unlocked = currentChild.unlockedMedals.includes(medal.id);
              return (
                <div
                  key={medal.id}
                  className={`bg-white rounded-3xl p-5 border shadow-sm flex flex-col justify-between text-center relative overflow-hidden transition-all ${
                    unlocked 
                      ? 'border-amber-200 bg-gradient-to-b from-white to-amber-50/10 hover:shadow-md' 
                      : 'border-slate-100 opacity-60 filter grayscale'
                  }`}
                  id={`medal-badge-${medal.id}`}
                >
                  <div className="flex flex-col items-center gap-3">
                    {/* Badge circle with glows */}
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-inner border-2 ${
                      unlocked
                        ? 'bg-gradient-to-tr ' + medal.color + ' text-white border-white'
                        : 'bg-slate-50 border-slate-200 text-slate-300'
                    }`}>
                      {medal.icon}
                    </div>

                    <h4 className="font-serif text-base font-bold text-slate-800 leading-tight mt-1">{medal.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{medal.description}</p>
                  </div>

                  {unlocked ? (
                    <div className="mt-4 text-[10px] font-bold sans-label text-amber-600 flex items-center gap-1 justify-center bg-amber-50 py-1 rounded-full">
                      <Sparkles className="w-3 h-3" /> Desbloqueado!
                    </div>
                  ) : (
                    <div className="mt-4 text-[10px] text-slate-400 font-mono bg-slate-50 py-1 rounded-full">
                      Bloqueado
                    </div>
                  )}

                  {!unlocked && (
                    <div className="absolute top-2 right-2 text-slate-300">
                      🔒
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
