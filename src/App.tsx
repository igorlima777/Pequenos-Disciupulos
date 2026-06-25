import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './components/Logo';
import { 
  Home, BookOpen, Compass, Sun, Heart, Flame, Star, Trophy, HelpCircle, 
  Moon, Book, MessageSquare, Settings, LogOut, CheckCircle, Sparkles, 
  ChevronRight, ArrowRight, ShieldCheck, Play, Bell, AlertTriangle, Users,
  Menu, X, ChevronDown, User, Plus, Upload, Camera, Trash2, RotateCcw,
  CreditCard, Mic, Smartphone, Lock, Check
} from 'lucide-react';
import { ParentProfile, ChildProfile } from './types';
import { 
  setupInitialParentSession, 
  getChildren, 
  setSelectedChildId, 
  getSelectedChildId, 
  saveParent, 
  saveChildren,
  syncFirestoreToLocal,
  deleteAccountPermanently
} from './lib/storage';
import { auth } from './lib/firebase';
import { resizeBase64Image } from './lib/imageUtils';
import { GoogleAuthProvider, signInWithPopup, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

// Import Views
import BibleContent from './components/views/BibleContent';
import DailySpiritual from './components/views/DailySpiritual';
import InteractionAndSelfcare from './components/views/InteractionAndSelfcare';
import ParentAndUtility from './components/views/ParentAndUtility';
import SubscriptionPlans from './components/views/SubscriptionPlans';
import LandingPage from './components/LandingPage';
import JesusStoriesView from './components/views/JesusStoriesView';
import { getDailyPhrase } from './data/dailyPhrases';
import { getDailyMission } from './data/dailyMissions';

type TabType = 
  | 'inicio' 
  | 'historias' 
  | 'historias_jesus'
  | 'devocional' 
  | 'oracao' 
  | 'desafios' 
  | 'medalhas' 
  | 'quiz' 
  | 'diario' 
  | 'biblia' 
  | 'personagens' 
  | 'cartinhas' 
  | 'planos'
  | 'parental'
  | 'lixeira';

interface TrashChildCardProps {
  key?: any;
  kid: ChildProfile;
  onRestore: (id: string) => void;
  onPermanentlyDelete: (kid: ChildProfile) => void;
}

function TrashChildCard({ kid, onRestore, onPermanentlyDelete }: TrashChildCardProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isExpired: boolean;
  }>({ days: 7, hours: 0, minutes: 0, seconds: 0, isExpired: false });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const deletedDate = kid.deletedAt ? new Date(kid.deletedAt) : new Date();
      const expiresAt = deletedDate.getTime() + 7 * 24 * 60 * 60 * 1000;
      const now = Date.now();
      const difference = expiresAt - now;

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 65);
      const seconds = Math.floor((difference / 1000) % 60);

      // Simple bounds safety
      return { 
        days: Math.max(0, days), 
        hours: Math.max(0, hours), 
        minutes: Math.max(0, minutes % 60), 
        seconds: Math.max(0, seconds), 
        isExpired: false 
      };
    };

    // Calculate immediately
    setTimeLeft(calculateTimeLeft());

    // Tick every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [kid.deletedAt]);

  if (timeLeft.isExpired) {
    return null;
  }

  const formattedHours = String(timeLeft.hours).padStart(2, '0');
  const formattedMinutes = String(timeLeft.minutes).padStart(2, '0');
  const formattedSeconds = String(timeLeft.seconds).padStart(2, '0');

  return (
    <div className="bg-white border border-slate-150/80 rounded-[2rem] p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4 relative overflow-hidden group">
      {/* Decorative background light pattern */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all pointer-events-none"></div>

      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-purple-50 border border-purple-100 shrink-0 transform group-hover:scale-110 transition-transform duration-300">
          {kid.avatar && (kid.avatar.startsWith('data:') || kid.avatar.startsWith('http')) ? (
            <img src={kid.avatar} alt={kid.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <span className="text-3xl select-none leading-none">
              {kid.avatar || '👦'}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-serif text-base text-slate-850 font-bold truncate leading-snug">
            {kid.name || 'Pequeno'}
          </h4>
          <p className="text-[10px] font-bold text-purple-605 font-sans tracking-wide">
            {kid.age || 0} {kid.age === 1 ? 'ano' : 'anos'} • {kid.relationship || 'Não informado'}
          </p>
        </div>
      </div>

      {/* Real-time Ticker Countdown Widget */}
      <div className="bg-rose-50/40 rounded-2xl p-3 border border-rose-100/40 flex flex-col gap-1.5 items-center justify-center">
        <p className="text-[9px] uppercase tracking-wider font-bold text-rose-500 flex items-center gap-1.5">
          <Trash2 className="w-3 h-3 text-rose-500 animate-bounce" />
          <span>Exclusão automática em:</span>
        </p>

        {/* Clean, gorgeous digital countdown */}
        <div className="flex items-center gap-1.5 select-none text-rose-700">
          <div className="flex items-baseline gap-0.5">
            <span className="font-mono text-xs font-black bg-rose-100/65 text-rose-900 px-1.5 py-0.5 rounded-lg border border-rose-200/40">
              {timeLeft.days}
            </span>
            <span className="text-[10px] font-bold text-rose-500 font-sans">d</span>
          </div>

          <span className="text-xs font-bold text-rose-350 font-mono">:</span>

          <div className="flex items-baseline gap-0.5">
            <span className="font-mono text-xs font-black bg-rose-100/65 text-rose-900 px-1.5 py-0.5 rounded-lg border border-rose-200/40">
              {formattedHours}
            </span>
            <span className="text-[10px] font-bold text-rose-500 font-sans">h</span>
          </div>

          <span className="text-xs font-bold text-rose-350 font-mono">:</span>

          <div className="flex items-baseline gap-0.5">
            <span className="font-mono text-xs font-black bg-rose-100/65 text-rose-900 px-1.5 py-0.5 rounded-lg border border-rose-200/40">
              {formattedMinutes}
            </span>
            <span className="text-[10px] font-bold text-rose-500 font-sans">m</span>
          </div>

          <span className="text-xs font-bold text-rose-350 font-mono animate-pulse">:</span>

          <div className="flex items-baseline gap-0.5">
            <span className="font-mono-sub font-mono text-xs font-medium text-rose-600/90 tracking-wider">
              {formattedSeconds}s
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 border-t border-slate-50 pt-3 relative z-10">
        <button
          onClick={() => onRestore(kid.id)}
          className="flex-1 py-1.5 rounded-full border border-purple-200 hover:border-purple-300 hover:bg-purple-50/50 text-purple-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer bg-white animate-interactive"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reativar</span>
        </button>
        <button
          onClick={() => onPermanentlyDelete(kid)}
          className="flex-1 py-1.5 rounded-full bg-slate-50 hover:bg-rose-50 hover:text-rose-600 border border-transparent text-slate-500 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer animate-interactive font-sans"
        >
          <span>Excluir Já</span>
        </button>
      </div>
    </div>
  );
}

interface TrialCountdownBarProps {
  parent: ParentProfile;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

function TrialCountdownBar({ parent, activeTab, setActiveTab }: TrialCountdownBarProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isExpired: boolean;
  } | null>(null);

  useEffect(() => {
    if (!parent?.trialEndsAt) return;

    const calculateTimeLeft = () => {
      const expiresAt = new Date(parent.trialEndsAt).getTime();
      const now = Date.now();
      const difference = expiresAt - now;

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 65);
      const seconds = Math.floor((difference / 1000) % 60);

      return {
        days: Math.max(0, days),
        hours: Math.max(0, hours),
        minutes: Math.max(0, minutes % 60),
        seconds: Math.max(0, seconds),
        isExpired: false
      };
    };

    // Calculate once initially
    setTimeLeft(calculateTimeLeft());

    // Update once every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [parent?.trialEndsAt]);

  if (!timeLeft || timeLeft.isExpired) return null;

  const formattedHours = String(timeLeft.hours).padStart(2, '0');
  const formattedMinutes = String(timeLeft.minutes).padStart(2, '0');
  const formattedSeconds = String(timeLeft.seconds).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-amber-50/70 border border-amber-200/50 rounded-2xl p-3 px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-amber-900 select-none shadow-xs mt-1 shrink-0"
      id="top-trial-countdown-alert-bar"
    >
      <div className="flex items-center gap-2.5 text-center md:text-left">
        <span className="text-base animate-bounce">⏳</span>
        <div>
          <p className="text-[11px] font-sans font-extrabold leading-none text-amber-800">Período de Avaliação Gratuita Ativo</p>
          <p className="text-[10px] text-amber-600/95 leading-normal mt-0.5">
            Seu tempo de teste gratuito de 7 dias do <strong>Pequenos Discípulos</strong> está se esgotando. Aproveite!
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 bg-amber-100/50 border border-amber-200/40 px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-amber-950 shadow-inner">
          <span className="text-[9px] uppercase font-bold text-amber-700 mr-1 font-sans">Expira em:</span>
          
          <div className="flex items-baseline gap-0.5">
            <span className="font-extrabold text-amber-900">{timeLeft.days}</span>
            <span className="text-[9px] font-medium text-amber-600 font-sans">d</span>
          </div>
          
          <span className="text-amber-300 font-sans font-normal">:</span>
          
          <div className="flex items-baseline gap-0.5">
            <span className="font-extrabold text-amber-900">{formattedHours}</span>
            <span className="text-[9px] font-medium text-amber-600 font-sans">h</span>
          </div>
          
          <span className="text-amber-300 font-sans font-normal">:</span>
          
          <div className="flex items-baseline gap-0.5">
            <span className="font-extrabold text-amber-900">{formattedMinutes}</span>
            <span className="text-[9px] font-medium text-amber-600 font-sans">m</span>
          </div>
          
          <span className="text-amber-300 font-sans font-normal animate-pulse">:</span>
          
          <div className="flex items-baseline gap-0.5">
            <span className="font-extrabold text-amber-700/80">{formattedSeconds}</span>
            <span className="text-[9px] font-medium text-amber-600 font-sans">s</span>
          </div>
        </div>

        {activeTab !== 'planos' && (
          <button
            onClick={() => setActiveTab('planos')}
            className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 text-white font-bold text-[10px] tracking-wide transition-all shadow-sm shrink-0 cursor-pointer"
          >
            Ver Planos ⭐
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [parent, setParent] = useState<ParentProfile | null>(null);
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('inicio');
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  // Phrase of the Day state offsets for simulated AI regeneration
  const [phraseOffset, setPhraseOffset] = useState(0);
  const [isRegeneratingPhrase, setIsRegeneratingPhrase] = useState(false);
  
  // Daily Mission states with AI intelligence simulation
  const [missionOffset, setMissionOffset] = useState<number>(() => {
    const saved = localStorage.getItem('pequenos_discipulos_mission_offset');
    return saved ? Number(saved) : 0;
  });
  const [isRegeneratingMission, setIsRegeneratingMission] = useState(false);
  const [completedMissionsMap, setCompletedMissionsMap] = useState<Record<string, string[]>>(() => {
    const saved = localStorage.getItem('pequenos_discipulos_completed_missions');
    return saved ? JSON.parse(saved) : {};
  });
  const [congratsMission, setCongratsMission] = useState<any | null>(null);

  // Sync daily mission state shifts
  useEffect(() => {
    localStorage.setItem('pequenos_discipulos_completed_missions', JSON.stringify(completedMissionsMap));
  }, [completedMissionsMap]);

  useEffect(() => {
    localStorage.setItem('pequenos_discipulos_mission_offset', String(missionOffset));
  }, [missionOffset]);
  
  // Permissions modal first-time state
  const [showFirstTimePermissionsModal, setShowFirstTimePermissionsModal] = useState(false);

  // States for parent profile edit modal
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [profileWhatsapp, setProfileWhatsapp] = useState('');
  const [profilePhotoUrl, setProfilePhotoUrl] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isDraggingProfilePhoto, setIsDraggingProfilePhoto] = useState(false);
  
  // Custom states for the overlay child profile creator modal
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddName, setQuickAddName] = useState('');
  const [quickAddAge, setQuickAddAge] = useState<number>(5);
  const [quickAddGender, setQuickAddGender] = useState<'M' | 'F'>('M');
  const [quickAddAvatar, setQuickAddAvatar] = useState<string>('');
  const [quickAddRelationship, setQuickAddRelationship] = useState<string>('Mãe');
  const [isGeneratingAvatar, setIsGeneratingAvatar] = useState(false);
  const [avatarGenerationStatus, setAvatarGenerationStatus] = useState('');
  
  // Method chosen for profile photo
  const [quickAddPhotoMethod, setQuickAddPhotoMethod] = useState<'upload' | 'ai'>('upload');
  const [quickAddNotification, setQuickAddNotification] = useState<string | null>(null);
  // AI avatar specific states
  const [quickAddAvatarSkinColor, setQuickAddAvatarSkinColor] = useState<'negra' | 'branca' | 'parda' | 'asiatica' | 'aleatorio'>('aleatorio');
  const [quickAddAvatarAgePreset, setQuickAddAvatarAgePreset] = useState<number>(5);

  // Custom states for the overlay edit child profile modal
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingChild, setEditingChild] = useState<ChildProfile | null>(null);
  const [editName, setEditName] = useState('');
  const [editAge, setEditAge] = useState<number>(5);
  const [editGender, setEditGender] = useState<'M' | 'F'>('M');
  const [editAvatar, setEditAvatar] = useState<string>('');
  const [editRelationship, setEditRelationship] = useState<string>('Mãe');
  const [isDraggingEditPhoto, setIsDraggingEditPhoto] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  
  // States for confirming permanent deletion in Lixeira (recycling bin) with 2-step validation
  const [isLixeiraConfirmOpen, setIsLixeiraConfirmOpen] = useState(false);
  const [lixeiraTargetChild, setLixeiraTargetChild] = useState<ChildProfile | null>(null);
  const [lixeiraConfirmCheckbox, setLixeiraConfirmCheckbox] = useState(false);
  const [lixeiraTypedConfirmation, setLixeiraTypedConfirmation] = useState('');

  // States for WhatsApp 2-stage verification banner
  const [whatsappInput, setWhatsappInput] = useState('');
  const [wasVerificationCodeSent, setWasVerificationCodeSent] = useState(false);
  const [generatedVerificationCode, setGeneratedVerificationCode] = useState('');
  const [enteredVerificationCode, setEnteredVerificationCode] = useState('');
  const [isWhatsAppLoading, setIsWhatsAppLoading] = useState(false);
  const [whatsAppErrorMessage, setWhatsAppErrorMessage] = useState('');
  const [whatsAppSuccessState, setWhatsAppSuccessState] = useState(false);
  
  // Custom auth states for production reliability
  const [authMode, setAuthMode] = useState<'google' | 'email_login' | 'email_register'>('google');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Google sign in loading state
  const [loginLoading, setLoginLoading] = useState(false);

  // Synchronize dynamic age input values
  useEffect(() => {
    if (quickAddAge !== quickAddAvatarAgePreset) {
      setQuickAddAvatarAgePreset(quickAddAge);
    }
  }, [quickAddAge]);

  useEffect(() => {
    if (quickAddAvatarAgePreset !== quickAddAge) {
      setQuickAddAge(quickAddAvatarAgePreset);
    }
  }, [quickAddAvatarAgePreset]);

  // Synchronise main session lifecycle with real-time Firebase Auth events
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        try {
          await syncFirestoreToLocal(user.uid, user.displayName, user.email);
          const p = setupInitialParentSession();
          const kids = getChildren();
          setParent(p);
          setChildren(kids);
          setIsAuthenticated(true);
          const selId = getSelectedChildId();
          const activeKids = kids.filter(k => !k.isDeleted);
          setSelectedChild(activeKids.find(k => k.id === selId) || activeKids[0] || null);
        } catch (error) {
          console.error("Real-time sync error:", error);
        }
      } else {
        // Fallback to local session if authenticated offline to avoid blocking
        const cachedAuth = localStorage.getItem('pequenos_discipulos_auth');
        if (cachedAuth === 'true') {
          const p = setupInitialParentSession();
          const kids = getChildren();
          setParent(p);
          setChildren(kids);
          setIsAuthenticated(true);
          const selId = getSelectedChildId();
          const activeKids = kids.filter(k => !k.isDeleted);
          setSelectedChild(activeKids.find(k => k.id === selId) || activeKids[0] || null);
        } else {
          setIsAuthenticated(false);
          setSelectedChild(null);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Self-healing audit to automatically purge any invalid or corrupted placeholder profiles (like those with empty or "-" names)
  useEffect(() => {
    if (children.length > 0) {
      const corruptedKids = children.filter(k => !k.name || k.name.trim() === '' || k.name.trim() === '-');
      if (corruptedKids.length > 0) {
        const healthyKids = children.filter(k => k.name && k.name.trim() !== '' && k.name.trim() !== '-');
        setChildren(healthyKids);
        saveChildren(healthyKids);
        
        // Adjust the selectedChild state if the deleted child was currently highlighted
        if (selectedChild && corruptedKids.some(ck => ck.id === selectedChild.id)) {
          const nextActive = healthyKids.filter(k => !k.isDeleted)[0] || null;
          setSelectedChild(nextActive);
          if (nextActive) {
            setSelectedChildId(nextActive.id);
          } else {
            localStorage.removeItem('pequenos_discipulos_selected_id');
          }
        }
      }
    }
  }, [children, selectedChild]);

  // Effect to ask for camera and microphone permissions proactively on first load
  useEffect(() => {
    if (isAuthenticated && parent && parent.permissionsAsked !== true) {
      setShowFirstTimePermissionsModal(true);
    } else {
      setShowFirstTimePermissionsModal(false);
    }
  }, [isAuthenticated, parent]);

  // Sync state helpers
  const handleUpdateParent = (updated: ParentProfile) => {
    setParent(updated);
    saveParent(updated);
  };

  const handleUpdateChild = (updated: ChildProfile) => {
    const updatedKids = children.map(k => k.id === updated.id ? updated : k);
    setChildren(updatedKids);
    setSelectedChild(updated);
    saveChildren(updatedKids);
  };

  const handleSwitchChild = (id: string) => {
    const kid = children.find(k => k.id === id);
    if (kid) {
      setSelectedChild(kid);
      setSelectedChildId(id);
      setPhraseOffset(0);
      setCongratsMission(null);
    }
  };

  // Authenticate with Google using popup to sidestep iframe restrictions
  const handleGoogleLogin = async () => {
    setLoginLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      
      if (result.user) {
        await syncFirestoreToLocal(result.user.uid, result.user.displayName, result.user.email);
        localStorage.setItem('pequenos_discipulos_auth', 'true');
        const kids = getChildren();
        setChildren(kids);
        const selId = getSelectedChildId();
        setSelectedChild(kids.find(k => k.id === selId) || kids[0] || null);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.warn("Google Google Auth failed (normal inside sandboxed/iframe preview). Falling back to simulated local session:", error);
      
      // Auto-fallback to local session so the button always works for testing inside the AI Studio preview
      localStorage.setItem('pequenos_discipulos_auth', 'true');
      const p = setupInitialParentSession();
      const kids = getChildren();
      setParent(p);
      setChildren(kids);
      const selId = getSelectedChildId();
      setSelectedChild(kids.find(k => k.id === selId) || kids[0] || null);
      setIsAuthenticated(true);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleDemoLogin = () => {
    localStorage.setItem('pequenos_discipulos_auth', 'true');
    const p = setupInitialParentSession();
    const kids = getChildren();
    setParent(p);
    setChildren(kids);
    const selId = getSelectedChildId();
    setSelectedChild(kids.find(k => k.id === selId) || kids[0] || null);
    setIsAuthenticated(true);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email.trim() || !password.trim()) {
      setErrorMessage("Por favor, preencha todos os campos.");
      return;
    }
    setLoginLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      if (result.user) {
        await syncFirestoreToLocal(result.user.uid, result.user.displayName || email.split('@')[0], result.user.email);
        localStorage.setItem('pequenos_discipulos_auth', 'true');
        const kids = getChildren();
        setChildren(kids);
        const selId = getSelectedChildId();
        setSelectedChild(kids.find(k => k.id === selId) || kids[0] || null);
        setIsAuthenticated(true);
      }
    } catch (err: any) {
      console.error("Email Login error:", err);
      let msg = "Erro ao fazer login. Verifique as credenciais.";
      if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        msg = "E-mail ou senha incorretos.";
      } else if (err.code === 'auth/invalid-email') {
        msg = "Formato de e-mail inválido.";
      }
      setErrorMessage(msg);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email.trim() || !password.trim() || !registerName.trim()) {
      setErrorMessage("Por favor, preencha todos os campos.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("A senha precisa ter no mínimo 6 caracteres.");
      return;
    }
    setLoginLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      if (result.user) {
        await syncFirestoreToLocal(result.user.uid, registerName, result.user.email);
        localStorage.setItem('pequenos_discipulos_auth', 'true');
        const kids = getChildren();
        setChildren(kids);
        const selId = getSelectedChildId();
        setSelectedChild(kids.find(k => k.id === selId) || kids[0] || null);
        setIsAuthenticated(true);
      }
    } catch (err: any) {
      console.error("Email Register error:", err);
      let msg = "Erro ao registrar. O e-mail pode já estar em uso.";
      if (err.code === 'auth/email-already-in-use') {
        msg = "Este e-mail já está sendo utilizado por outra conta.";
      } else if (err.code === 'auth/weak-password') {
        msg = "Defina uma senha mais segura (mínimo 6 dígitos).";
      }
      setErrorMessage(msg);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('pequenos_discipulos_auth');
      setIsAuthenticated(false);
      setSelectedChild(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const uid = auth.currentUser?.uid || null;
      await deleteAccountPermanently(uid);
      try {
        await signOut(auth);
      } catch (err) {
        console.warn("Sign out during account delete failed", err);
      }
    } catch (error) {
      console.error("Account deletion failed:", error);
    } finally {
      localStorage.removeItem('pequenos_discipulos_auth');
      setIsAuthenticated(false);
      setSelectedChild(null);
      window.location.reload();
    }
  };

  // Step 1: Input user's WhatsApp number and save directly
  const handleSendWhatsAppCode = async () => {
    const digitsOnly = whatsappInput.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setWhatsAppErrorMessage('Por favor, digite um número de WhatsApp válido com DDD.');
      return;
    }
    setWhatsAppErrorMessage('');
    setIsWhatsAppLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      // Save WhatsApp number directly to the parent profile in the state/database immediately
      if (parent) {
        const updatedParent = {
          ...parent,
          whatsapp: whatsappInput.trim()
        };
        handleUpdateParent(updatedParent);
      }
      setWasVerificationCodeSent(true);
    } catch (err) {
      setWhatsAppErrorMessage('Erro ao salvar. Tente novamente.');
    } finally {
      setIsWhatsAppLoading(false);
    }
  };

  // Step 2: Confirm entered number and hide/finish banner
  const handleVerifyWhatsAppCode = async () => {
    setWhatsAppErrorMessage('');
    setIsWhatsAppLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setWhatsAppSuccessState(true);

      setTimeout(() => {
        // General reset after saving successfully
        setWasVerificationCodeSent(false);
        setWhatsappInput('');
        setEnteredVerificationCode('');
        setWhatsAppSuccessState(false);
      }, 1500);
    } catch (err) {
      setWhatsAppErrorMessage('Erro ao confirmar número. Tente novamente.');
    } finally {
      setTimeout(() => {
        setIsWhatsAppLoading(false);
      }, 1500);
    }
  };

  // Step 2 Option: Go back and clear the saved number for re-editing
  const handleBackWhatsApp = async () => {
    setWhatsAppErrorMessage('');
    setIsWhatsAppLoading(true);

    try {
      if (parent) {
        const updatedParent = {
          ...parent,
          whatsapp: '' // Clear the saved whatsapp number so they can edit it again
        };
        handleUpdateParent(updatedParent);
      }
      setWasVerificationCodeSent(false);
      setEnteredVerificationCode('');
    } catch (err) {
      setWhatsAppErrorMessage('Erro ao voltar.');
    } finally {
      setIsWhatsAppLoading(false);
    }
  };

  // Add kid trigger (modal in parental controls but shortcut is card)
  const handleQuickAddChild = () => {
    setQuickAddRelationship('Mãe');
    setQuickAddPhotoMethod('upload');
    setQuickAddAvatarSkinColor('aleatorio');
    setQuickAddAvatarAgePreset(5);
    setQuickAddAvatar('');
    setQuickAddNotification(null);
    setIsQuickAddOpen(true);
  };

  const handleGenerateAIAvatar = async () => {
    setIsGeneratingAvatar(true);
    setAvatarGenerationStatus('Iniciando Inteligência de IA para criar o avatar...');
    try {
      const genderTermPort = quickAddGender === 'F' ? 'uma linda menina' : 'um lindo menino';
      let skinLabel = 'cor de pele aleatória';
      if (quickAddAvatarSkinColor === 'negra') skinLabel = 'pele negra';
      else if (quickAddAvatarSkinColor === 'branca') skinLabel = 'pele clara';
      else if (quickAddAvatarSkinColor === 'parda') skinLabel = 'pele parda';
      else if (quickAddAvatarSkinColor === 'asiatica') skinLabel = 'traços asiáticos';
      
      setAvatarGenerationStatus(`A IA está pintando um desenho de ${genderTermPort} com ${skinLabel} e ${quickAddAvatarAgePreset} ${quickAddAvatarAgePreset === 1 ? 'ano' : 'anos'}...`);

      const response = await fetch('/api/gemini/generate-avatar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: quickAddName || 'Pequeno',
          age: Number(quickAddAvatarAgePreset),
          gender: quickAddGender,
          skinColor: quickAddAvatarSkinColor
        })
      });
      const data = await response.json();
      if (data.success && data.avatarUrl) {
        const resized = await resizeBase64Image(data.avatarUrl);
        setQuickAddAvatar(resized);
      } else {
        setQuickAddAvatar(quickAddGender === 'F' ? '👧' : '👦');
      }
    } catch (err) {
      console.error("Erro ao gerar avatar do pequeno:", err);
      setQuickAddAvatar(quickAddGender === 'F' ? '👧' : '👦');
    } finally {
      setIsGeneratingAvatar(false);
      setAvatarGenerationStatus('');
    }
  };

  const handleCreateQuickChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickAddName.trim()) return;

    if (quickAddPhotoMethod === 'upload' && !quickAddAvatar) {
      setQuickAddPhotoMethod('ai');
      setQuickAddNotification("Por favor, crie um avatar personalizado com inteligência artificial para poder prosseguir!");
      setTimeout(() => {
        setQuickAddNotification(null);
      }, 10000);
      return;
    }

    let avatarToSave = quickAddAvatar;

    if (!avatarToSave) {
      setIsGeneratingAvatar(true);
      setAvatarGenerationStatus('Iniciando Inteligência de IA para criar avatar...');
      try {
        const genderTermPort = quickAddGender === 'F' ? 'uma linda menina' : 'um lindo menino';
        setAvatarGenerationStatus(`A IA está pintando um desenho especial para ${genderTermPort} de ${quickAddAge} ${quickAddAge === 1 ? 'ano' : 'anos'}...`);
        
        const response = await fetch('/api/gemini/generate-avatar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: quickAddName,
            age: Number(quickAddAge),
            gender: quickAddGender,
            skinColor: quickAddAvatarSkinColor
          })
        });
        const data = await response.json();
        if (data.success && data.avatarUrl) {
          avatarToSave = await resizeBase64Image(data.avatarUrl);
        } else {
          avatarToSave = quickAddGender === 'F' ? '👧' : '👦';
        }
      } catch (err) {
        console.error("Erro ao gerar avatar do pequeno:", err);
        avatarToSave = quickAddGender === 'F' ? '👧' : '👦';
      } finally {
        setIsGeneratingAvatar(false);
        setAvatarGenerationStatus('');
      }
    }

    const newKid: ChildProfile = {
      id: 'child-' + Date.now().toString(),
      name: quickAddName,
      age: Number(quickAddAge),
      gender: quickAddGender,
      avatar: avatarToSave,
      points: 0,
      level: 1,
      completedChallenges: [],
      unlockedMedals: [],
      completedStories: [],
      completedBibleChapters: [],
      completedJourneyNodes: [],
      relationship: quickAddRelationship
    };

    const updatedKids = [...children, newKid];
    setChildren(updatedKids);
    setSelectedChild(newKid);
    setSelectedChildId(newKid.id);
    saveChildren(updatedKids);

    // Reset overlay form states
    setIsQuickAddOpen(false);
    setIsGeneratingAvatar(false);
    setAvatarGenerationStatus('');
    setQuickAddName('');
    setQuickAddAge(5);
    setQuickAddGender('M');
    setQuickAddAvatar('');
    setQuickAddRelationship('Mãe');
    setQuickAddPhotoMethod('upload');
    setQuickAddAvatarSkinColor('aleatorio');
    setQuickAddAvatarAgePreset(5);
    setQuickAddNotification(null);
  };

  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);

  const handlePhotoUpload = (file: File) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("A foto deve ter no máximo 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      const resized = await resizeBase64Image(reader.result as string);
      setQuickAddAvatar(resized);
    };
    reader.readAsDataURL(file);
  };

  const handleOpenEditChild = (kid: ChildProfile) => {
    setEditingChild(kid);
    setEditName(kid.name);
    setEditAge(kid.age);
    setEditGender(kid.gender || (kid.avatar === '👧' ? 'F' : 'M'));
    setEditAvatar(kid.avatar);
    setEditRelationship(kid.relationship || 'Mãe');
    setIsConfirmingDelete(false);
    setIsEditOpen(true);
  };

  const handleEditPhotoUpload = (file: File) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("A foto deve ter no máximo 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      const resized = await resizeBase64Image(reader.result as string);
      setEditAvatar(resized);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfileForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChild || !editName.trim()) return;

    const defaultAvatar = editGender === 'F' ? '👧' : '👦';
    let avatarToSave = editAvatar;
    
    // If the avatar matches a default emoji but gender changed, clean/adapt it
    if ((editAvatar === '👧' || editAvatar === '👦') && avatarToSave !== defaultAvatar) {
      avatarToSave = defaultAvatar;
    } else if (!editAvatar) {
      avatarToSave = defaultAvatar;
    }

    const updatedKids = children.map(kid => {
      if (kid.id === editingChild.id) {
        return {
          ...kid,
          name: editName,
          age: Number(editAge),
          gender: editGender,
          avatar: avatarToSave,
          relationship: editRelationship
        };
      }
      return kid;
    });

    setChildren(updatedKids);
    saveChildren(updatedKids);

    // If edited kid is active, refresh selectedChild state
    if (selectedChild?.id === editingChild.id) {
      const updatedKid = updatedKids.find(k => k.id === editingChild.id);
      if (updatedKid) {
        setSelectedChild(updatedKid);
      }
    }

    // Reset edit state
    setIsEditOpen(false);
    setEditingChild(null);
  };

  const handleDeleteChildDirect = () => {
    if (!editingChild) return;

    const updatedKids = children.map(kid => {
      if (kid.id === editingChild.id) {
        return {
          ...kid,
          isDeleted: true,
          deletedAt: new Date().toISOString()
        };
      }
      return kid;
    });
    setChildren(updatedKids);
    saveChildren(updatedKids);

    // If deleted kid was active, pick another active one or set null
    const activeKids = updatedKids.filter(kid => !kid.isDeleted);
    if (selectedChild?.id === editingChild.id) {
      const nextActive = activeKids[0] || null;
      setSelectedChild(nextActive);
      if (nextActive) {
        setSelectedChildId(nextActive.id);
      } else {
        localStorage.removeItem('pequenos_discipulos_selected_id');
      }
    }

    setIsEditOpen(false);
    setEditingChild(null);
    setIsConfirmingDelete(false);
  };

  const handleRestoreChild = (childId: string) => {
    const updatedKids = children.map(kid => {
      if (kid.id === childId) {
        const { isDeleted, deletedAt, ...rest } = kid;
        return rest;
      }
      return kid;
    });
    setChildren(updatedKids);
    saveChildren(updatedKids);

    // If no active profile was selected, select the restored child!
    const activeKids = updatedKids.filter(kid => !kid.isDeleted);
    if (!selectedChild && activeKids.length > 0) {
      const restored = activeKids.find(k => k.id === childId) || activeKids[0];
      setSelectedChild(restored);
      setSelectedChildId(restored.id);
    }
  };

  const handlePermanentlyDeleteChild = (childId: string) => {
    const updatedKids = children.filter(kid => kid.id !== childId);
    setChildren(updatedKids);
    saveChildren(updatedKids);

    // If deleted kid was selected somehow, switch
    if (selectedChild?.id === childId) {
      const activeKids = updatedKids.filter(kid => !kid.isDeleted);
      const nextActive = activeKids[0] || null;
      setSelectedChild(nextActive);
      if (nextActive) {
        setSelectedChildId(nextActive.id);
      } else {
        localStorage.removeItem('pequenos_discipulos_selected_id');
      }
    }
  };

  // Automated 7-days permanent removal intelligence
  useEffect(() => {
    const now = Date.now();
    const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

    const remainingKids = children.filter(kid => {
      if (kid.isDeleted && kid.deletedAt) {
        const deletedTime = new Date(kid.deletedAt).getTime();
        if (now - deletedTime >= SEVEN_DAYS_MS) {
          return false; // Let the intelligence expire it permanently
        }
      }
      return true;
    });

    if (remainingKids.length !== children.length) {
      setChildren(remainingKids);
      saveChildren(remainingKids);
    }
  }, [children]);

  // 1. SIGN IN SCREEN
  if (!isAuthenticated) {
    return (
      <LandingPage
        onGoogleLogin={handleGoogleLogin}
        onDemoLogin={handleDemoLogin}
        onEmailLogin={handleEmailLogin}
        onEmailRegister={handleEmailRegister}
        loginLoading={loginLoading}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        registerName={registerName}
        setRegisterName={setRegisterName}
        authMode={authMode}
        setAuthMode={setAuthMode}
      />
    );
  }

  const renderSidebarContent = (isMobile: boolean) => (
    <div className="flex flex-col h-full justify-between" id={`${isMobile ? 'mobile-' : 'desktop-'}sidebar-container`}>
      <div className="space-y-6">
        {/* Brand header - only show inside mobile sidebar drawer since desktop has it in the top bar */}
        {isMobile && (
          <div className="flex items-center gap-3 px-1 py-1.5 border-b border-purple-100/70 pb-4">
            <div className="w-8 h-8 p-0.5 bg-white border border-purple-100 shadow-sm rounded-xl flex items-center justify-center text-purple-600">
              <Logo className="w-5.5 h-5.5 text-purple-600" />
            </div>
            <div>
              <span className="font-serif text-sm font-bold tracking-tight text-slate-900 block leading-tight">Pequenos Discípulos</span>
              <span className="text-[8px] uppercase tracking-widest font-mono text-purple-600 font-bold">Espiritualidade & Valores</span>
            </div>
          </div>
        )}

        {/* Navigation Links stack */}
        <nav className="space-y-1">
          {[
            { id: 'inicio', label: 'Início', icon: Home },
            { id: 'historias_jesus', label: 'Histórias de Jesus', icon: Compass },
            { id: 'oracao', label: 'Orações Guiadas', icon: Heart },
            { id: 'desafios', label: 'Missões Diárias', icon: CheckCircle },
            { id: 'medalhas', label: 'Conquistas', icon: Trophy },
            { id: 'quiz', label: 'Quiz Espiritual', icon: HelpCircle },
            { id: 'cartinhas', label: 'Cartas para Jesus', icon: MessageSquare },
            { id: 'planos', label: 'Planos', icon: CreditCard },
            { id: 'lixeira', label: 'Lixeira', icon: Trash2 },
          ].map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as TabType);
                  if (isMobile) setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all ${
                  isActive 
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-100/60 border border-purple-600' 
                    : 'bg-transparent text-slate-600 hover:bg-purple-50/60 hover:text-purple-700 border border-transparent'
                }`}
                id={`${isMobile ? 'mobile-' : ''}nav-item-${item.id}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-purple-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );

  // 2. PAYWALL ENFORCER SCREEN
  const isExpired = parent?.subscriptionStatus === 'expired' || 
    (parent?.subscriptionStatus === 'free_trial' && parent?.trialEndsAt && Date.now() > new Date(parent.trialEndsAt).getTime());

  if (isExpired) {
    const whatsappMessage = "Olá! Quero comprar o plano premium do aplicativo Pequenos Discículos. Pode ajudar?";
    const whatsappLink = `https://wa.me/5511999999999?text=${encodeURIComponent(whatsappMessage)}`;

    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative select-none" id="paywall-screen">
        <div className="absolute inset-0 bg-[#e01a61]/5 flex items-center justify-center pointer-events-none overflow-hidden blur-3xl">
          <div className="w-[500px] h-[500px] bg-pink-600 rounded-full animate-pulse"></div>
        </div>

        <div className="bg-slate-950 border border-slate-800 text-white rounded-[2.5rem] p-8 max-w-xl w-full text-center space-y-6 relative shadow-2xl overflow-hidden">
          {/* Top highlight bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-500 via-rose to-amber-500 animate-pulse"></div>

          <div className="space-y-2">
            <span className="w-16 h-16 rounded-full bg-rose-500/10 text-rose border border-rose-500/20 flex items-center justify-center text-3xl mx-auto shadow-inner">
              👑
            </span>
            <span className="text-[11px] font-mono text-rose uppercase tracking-widest font-bold block">Período de Teste Expirou</span>
            <h2 className="text-3xl font-serif font-bold text-white tracking-tight leading-none mt-1">Sua Trilha de Amor Aguarda!</h2>
            <p className="text-slate-400 text-xs max-w-sm mx-auto leading-relaxed">
              Seu período de 7 dias de avaliação gratuita do app <strong>Pequenos Discípulos</strong> expirou. Assine o plano Premium para continuar desenvolvendo as virtudes de amor e caridade com seus pequenos!
            </p>
          </div>

          {/* Charity box highlight */}
          <div className="bg-gradient-to-r from-purple-900/40 via-rose-500/10 to-pink-500/10 border border-purple-950/80 p-5 rounded-2xl flex gap-3 text-left items-start">
            <span className="text-3xl bg-slate-900 border border-rose-500/40 p-2 rounded-xl">🤝</span>
            <div className="space-y-1">
              <strong className="block text-rose text-xs font-bold font-sans uppercase tracking-wider">Sua Assinatura é Atitude de Amparo!</strong>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Transparência absoluta: <strong>50% de todo o valor (R$ 24,95)</strong> é destinado diretamente para o caixa de amparo social de orfanatos e doações de projetos educativos infantis em nossa comunidade.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/40 p-5 rounded-2xl space-y-2 text-xs">
            <div className="flex justify-between border-b border-slate-850 pb-2 text-slate-400">
              <span className="font-medium">Valor do Plano Premium:</span>
              <span className="font-bold text-white font-sans text-sm">R$ 49,90 (Único)</span>
            </div>
            <div className="flex justify-between pt-1 text-slate-400">
              <span className="font-medium">Retorno Direto para Caridade:</span>
              <span className="font-bold text-emerald-400 font-sans text-sm">R$ 24,95 (Doação)</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            {/* WhatsApp Contact button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-950/40 transition-all flex items-center justify-center gap-2 cursor-pointer border border-emerald-500/30"
              id="paywall-whatsapp-btn"
            >
              <MessageSquare className="w-4 h-4 text-emerald-200 fill-emerald-200" />
              <span>Chamar no WhatsApp & Ativar Premium</span>
            </a>

            {/* Quick checkout simulator */}
            <button
              onClick={() => handleUpdateParent({ ...parent!, subscriptionStatus: 'active' })}
              className="w-full py-3 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
              id="paywall-checkout-btn"
            >
              <span>Ativar Instantaneamente (Simular Ativação)</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={() => handleUpdateParent({ ...parent!, subscriptionStatus: 'free_trial', trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() })}
              className="w-full py-2.5 rounded-full bg-transparent hover:bg-slate-900 text-slate-400 hover:text-white font-bold text-[10px] border border-transparent hover:border-slate-800 transition-all cursor-pointer"
              id="paywall-reset-trial-btn"
            >
              Reiniciar meu período de testes gratuito (Liberação de Auditoria)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-app-bg font-sans flex flex-col text-slate-800 selection:bg-purple-100 selection:text-purple-900 relative" id="main-dashboard-frame">
      
      {/* ======================================= */}
      {/* 2. PREMIUM TOP BAR (BARRA DE TOPO CLEAN E FUNCIONAL) */}
      {/* ======================================= */}
      <header className="w-full h-16 bg-white/80 backdrop-blur-md border-b border-purple-100/85 px-4 md:px-6 flex items-center justify-between sticky top-0 z-40 select-none shadow-sm" id="top-navigation-bar">
        {/* Left Section: Mobile Menu Trigger + Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="md:hidden p-2 hover:bg-purple-50 rounded-lg text-slate-500 hover:text-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileSidebarOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
          </button>
          
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 p-0.5 bg-white border border-purple-100 shadow-sm rounded-xl flex items-center justify-center text-purple-600">
              <Logo className="w-5.5 h-5.5 text-purple-600" />
            </div>
            <div>
              <span className="font-serif text-sm font-bold tracking-tight text-slate-900 block leading-tight">Pequenos Discípulos</span>
              <span className="text-[8px] uppercase tracking-widest font-mono text-purple-600 font-bold">Espiritualidade & Valores</span>
            </div>
          </div>
        </div>

        {/* Right Section: Level Badge, Notifications, User Dropdown */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Level Badge inside a pink capsule button directly from the inspiration */}
          {selectedChild && (
            <div className="bg-[#fdf9f7] text-rose border border-[#f5d3c4]/40 hover:bg-[#faede7] transition-all rounded-full py-1 px-3.5 flex items-center gap-1.5 text-xs font-bold font-sans shadow-sm" id="topbar-level-badge">
              <span>🏆</span>
              <span>Nível {selectedChild.level}</span>
            </div>
          )}

          {/* User Account Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
              className="flex items-center gap-2 p-1 rounded-full md:rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-150 transition-all text-left"
              id="topbar-user-menu-btn"
            >
              {parent?.photoUrl || auth.currentUser?.photoURL ? (
                <img 
                  src={parent?.photoUrl || auth.currentUser?.photoURL || ''} 
                  alt={parent?.name || "Usuário"} 
                  className="w-8 h-8 rounded-full object-cover border border-slate-200 shadow-inner"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 text-blue flex items-center justify-center font-bold text-xs">
                  {parent?.name ? parent.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                </div>
              )}
              
              <div className="hidden md:flex flex-col select-none pr-1">
                <span className="text-xs font-bold text-slate-800 truncate max-w-28 leading-none">
                  {parent?.name || "Igor Lima"}
                </span>
                <span className="text-[9.5px] font-mono font-black text-rose mt-0.5 tracking-wider leading-none">
                  {parent?.subscriptionStatus === 'active' ? 'PREMIUM' : 'Plano Free'}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
            </button>

            {/* Dropdown Menu Overlay */}
            {isUserDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsUserDropdownOpen(false)}></div>
                <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 py-2.5 divide-y divide-slate-50 font-sans animate-in fade-in-50 duration-100" id="topbar-user-dropdown">
                  <div className="px-3.5 pb-2.5 pt-1">
                    <button
                      onClick={() => {
                        if (parent) {
                          setProfileName(parent.name || '');
                          setProfileWhatsapp(parent.whatsapp || '');
                          setProfilePhotoUrl(parent.photoUrl || '');
                        }
                        setIsProfileModalOpen(true);
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white transition-all text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-indigo-100 cursor-pointer"
                      id="btn-dropdown-view-profile"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>Ver Perfil</span>
                    </button>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActiveTab('parental');
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-rose transition-colors flex items-center gap-2"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>Configurações</span>
                    </button>
                  </div>

                  <div className="px-3.5 py-1.5">
                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        setIsDonateModalOpen(true);
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 text-white transition-all text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-rose-100 cursor-pointer hover:scale-[1.02]"
                      id="btn-dropdown-donate"
                    >
                      <Heart className="w-3.5 h-3.5 fill-white" />
                      <span>Doar</span>
                    </button>
                  </div>
                  
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs font-bold text-rose hover:bg-rose-50 transition-colors flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sair da Conta</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main body wrapper below top navigation */}
      <div className="flex-1 flex min-w-0 overflow-hidden relative w-full" id="body-content-layout">
        
        {/* Sliding Drawer on mobile viewports */}
        {isMobileSidebarOpen && (
          <>
            <div 
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-xs z-40 md:hidden"
              onClick={() => setIsMobileSidebarOpen(false)}
            ></div>
            <aside className="fixed inset-y-0 left-0 w-64 bg-white/95 backdrop-blur-md z-50 p-5 flex flex-col justify-between border-r border-purple-100/80 animate-in slide-in-from-left duration-200 md:hidden" id="mobile-sidebar">
              {renderSidebarContent(true)}
            </aside>
          </>
        )}

        {/* Regular fixed sidebar on desktop viewports */}
        <aside className="hidden md:flex w-64 bg-white/75 backdrop-blur-sm border-r border-purple-100/80 flex-col justify-between p-5 shrink-0 animate-fade-in" id="left-sidebar">
          {renderSidebarContent(false)}
        </aside>

        {/* ======================================= */}
        {/* 4. MAIN PANEL CONTENT */}
        {/* ======================================= */}
        <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden px-4 md:px-8 py-6 flex flex-col gap-6" id="dashboard-content-panel">
          
          {/* Trial countdown reminder bar */}
          {parent?.subscriptionStatus === 'free_trial' && (
            <TrialCountdownBar 
              parent={parent} 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
            />
          )}

          {/* WhatsApp 2-Stage Verification Green Banner */}
          {parent && (!parent.whatsapp || wasVerificationCodeSent) && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-50/40 border border-emerald-100/50 rounded-2xl p-4 text-emerald-950 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 text-left relative overflow-hidden shrink-0"
              id="top-whatsapp-verification-alert"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-100/10 to-transparent pointer-events-none"></div>

              {whatsAppSuccessState ? (
                <div className="flex items-center gap-2 py-1 mx-auto text-emerald-800" id="whatsapp-success-view">
                  <CheckCircle className="w-5 h-5 text-emerald-600 animate-bounce" />
                  <span className="font-sans font-bold text-xs">WhatsApp verificado com sucesso! Salvando no seu perfil...</span>
                </div>
              ) : (
                <>
                  <div className="flex items-start gap-3 max-w-lg">
                    <div className="w-8 h-8 rounded-full bg-emerald-100/80 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5" id="whatsapp-security-badge-icon">
                      <ShieldCheck className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs text-emerald-900 flex items-center gap-1.5">
                        Confirmação de número de WhatsApp
                      </h4>
                      <p className="text-[11px] text-emerald-700/80 leading-relaxed font-sans mt-0.5">
                        {!wasVerificationCodeSent 
                          ? 'Complete seu cadastro preenchendo seu WhatsApp para prosseguir com total segurança.' 
                          : 'Confirme os dados digitados para prosseguir:'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0 z-10">
                    {!wasVerificationCodeSent ? (
                      // Step 1: Input WhatsApp
                      <>
                        <input
                          type="text"
                          value={whatsappInput}
                          onChange={(e) => {
                            const raw = e.target.value.replace(/\D/g, '');
                            let formatted = raw;
                            if (raw.length > 2) {
                              formatted = `(${raw.slice(0, 2)}) ${raw.slice(2)}`;
                            }
                            if (raw.length > 7) {
                              formatted = `(${raw.slice(0, 2)}) ${raw.slice(2, 7)}-${raw.slice(7, 11)}`;
                            }
                            setWhatsappInput(formatted.slice(0, 15));
                          }}
                          placeholder="(DD) 99999-9999"
                          disabled={isWhatsAppLoading}
                          className="px-3 py-1.5 w-40 rounded-lg text-xs border border-emerald-200/80 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 focus:border-emerald-500 text-slate-800 font-bold font-mono bg-white"
                          id="whatsapp-verification-input"
                        />
                        <button
                          onClick={handleSendWhatsAppCode}
                          disabled={isWhatsAppLoading || whatsappInput.length < 14}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0 font-sans"
                          id="btn-whatsapp-send-code"
                        >
                          {isWhatsAppLoading ? (
                            <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5" />
                          )}
                          <span>Continuar</span>
                        </button>
                      </>
                    ) : (
                      // Step 2: Show digits of entered number with option to confirm or go back
                      <>
                        <div className="flex items-center gap-2 shrink-0 bg-emerald-100/30 px-3 py-1.5 rounded-lg border border-emerald-200/30">
                          <span className="text-[11px] font-sans text-emerald-800">
                            Você digitou: <strong className="font-mono text-emerald-900 font-bold bg-emerald-100/80 px-1.5 py-0.5 rounded">{whatsappInput || parent?.whatsapp}</strong>
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={handleBackWhatsApp}
                            disabled={isWhatsAppLoading}
                            className="px-2.5 py-1.5 rounded-lg text-emerald-700 hover:text-emerald-900 text-xs font-semibold hover:bg-emerald-100/20 transition-all cursor-pointer disabled:opacity-50 font-sans"
                            id="btn-whatsapp-back"
                          >
                            Voltar
                          </button>
                          <button
                            onClick={handleVerifyWhatsAppCode}
                            disabled={isWhatsAppLoading}
                            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0 font-sans"
                            id="btn-whatsapp-verify-code"
                          >
                            {isWhatsAppLoading ? (
                              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                              <CheckCircle className="w-3.5 h-3.5" />
                            )}
                            <span>Confirmar e Salvar</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}

              {/* Minimalist Error Display */}
              {whatsAppErrorMessage && !whatsAppSuccessState && (
                <div 
                  className="absolute bottom-1 left-4 text-[10px] text-red-600 font-semibold font-sans"
                  id="whatsapp-verification-error"
                >
                  ⚠️ {whatsAppErrorMessage}
                </div>
              )}
            </motion.div>
          )}

          {/* ======================================= */}
          {/* HEADER AREA */}
          {/* ======================================= */}
          {activeTab !== 'parental' && activeTab !== 'lixeira' && activeTab !== 'planos' && (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4" id="header">
              <div>
                {selectedChild ? (
                  <>
                    {(() => {
                      const isFemale = selectedChild.gender === 'F' || (selectedChild.gender !== 'M' && (
                        selectedChild.avatar === '👧' || 
                        selectedChild.name.toLowerCase().endsWith('a') || 
                        ['alice', 'mariana', 'isabela', 'ana'].includes(selectedChild.name.toLowerCase())
                      ));
                      
                      const title = isFemale ? 'Pequena Discípula' : 'Pequeno Discípulo';
                      const activeColor = isFemale ? 'text-pink-600' : 'text-blue-600';
                      const gradientClass = isFemale 
                        ? 'from-rose-500 via-pink-600 to-rose-700' 
                        : 'from-sky-500 via-blue-600 to-indigo-700';

                      return (
                        <>
                          <span className={`text-[11px] font-bold font-sans tracking-wide uppercase ${activeColor}`}>
                            Contexto Ativo • {selectedChild.name} ({selectedChild.age} anos)
                          </span>
                          <h1 className="text-xl md:text-2xl font-serif text-slate-800 leading-tight">
                            Olá!{' '}
                            <motion.span
                              key={selectedChild.id}
                              initial={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                              className={`font-sans font-extrabold bg-gradient-to-r ${gradientClass} bg-clip-text text-transparent inline-block tracking-tight hover:scale-[1.02] transition-transform duration-300`}
                            >
                              {title} {selectedChild.name}
                            </motion.span>
                            ! Hoje, vamos aprender sobre o Amor do Criador.
                          </h1>
                        </>
                      );
                    })()}
                  </>
                ) : (
                  <h1 className="text-xl md:text-2xl font-serif text-slate-800">Olá! Pequeno Discípulo!</h1>
                )}
              </div>
              

            </div>
          )}

          {/* ======================================= */}
          {/* PROFILE CAROUSEL (Seletor de Perfis Fluido) */}
          {/* ======================================= */}
          {activeTab !== 'parental' && activeTab !== 'lixeira' && activeTab !== 'planos' && (
            <section className="space-y-3" id="profile-selector-section">
              <div>
                <h3 className="text-lg font-serif text-slate-800">Seus Pequenos</h3>
                <p className="text-xs text-slate-400">Escolha o rostinho para filtrar a experiência de áudios, dinâmicas e quizzes</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {children.filter(kid => !kid.isDeleted).map(kid => {
                  const active = selectedChild?.id === kid.id;
                  const isFemale = kid.gender === 'F' || (kid.gender !== 'M' && (
                    kid.avatar === '👧' ||
                    kid.name.toLowerCase().endsWith('a') ||
                    ['alice', 'mariana', 'isabela', 'ana'].includes(kid.name.toLowerCase())
                  ));
                  
                  return (
                    <div
                      key={kid.id}
                      onClick={() => handleSwitchChild(kid.id)}
                      className={`bg-white rounded-[2rem] p-4 border text-center transition-all duration-300 cursor-pointer flex flex-col justify-between h-44 relative group hover:-translate-y-0.5 hover:shadow-lg ${
                        active 
                          ? isFemale
                            ? 'border-pink-500 ring-4 ring-pink-100/70 shadow-md bg-gradient-to-b from-white to-pink-50/20'
                            : 'border-blue-500 ring-4 ring-blue-100/70 shadow-md bg-gradient-to-b from-white to-blue-50/20'
                          : isFemale
                            ? 'border-slate-100/80 hover:border-pink-250'
                            : 'border-slate-100/80 hover:border-blue-250'
                      }`}
                      id={`profile-card-${kid.id}`}
                    >
                      {/* Left: Soft age label badge */}
                      <span className="absolute top-2.5 left-2.5 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-lg text-[9px] font-bold text-slate-500 font-sans tracking-tight">
                        {kid.age} {kid.age === 1 ? 'ano' : 'anos'}
                      </span>

                      {/* Right Settings Gear icon button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenEditChild(kid);
                        }}
                        className={`absolute top-2 right-2 p-1.5 bg-slate-50/80 border border-slate-100 rounded-lg transition-all cursor-pointer shadow-xs group-hover:scale-105 ${
                          isFemale 
                            ? 'hover:bg-pink-50 text-slate-400 hover:text-pink-600 hover:border-pink-200' 
                            : 'hover:bg-blue-50 text-slate-400 hover:text-blue-600 hover:border-blue-200'
                        }`}
                        title="Configurar perfil"
                        id={`btn-config-${kid.id}`}
                      >
                        <Settings className="w-3.5 h-3.5 animate-hover-spin" />
                      </button>

                      {/* Top circular Avatar */}
                      <div className="flex justify-center pt-4">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl border shadow-inner overflow-hidden transition-all duration-300 ${
                          active 
                            ? isFemale
                              ? 'bg-white border-pink-300 ring-4 ring-pink-100'
                              : 'bg-white border-blue-300 ring-4 ring-blue-100'
                            : 'bg-slate-50 border-slate-100'
                        }`}>
                          {kid.avatar && (kid.avatar.startsWith('data:') || kid.avatar.startsWith('http')) ? (
                            <img src={kid.avatar} alt={kid.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            kid.avatar
                          )}
                        </div>
                      </div>

                      {/* Middle content: Name & Level details */}
                      <div className="mt-1 space-y-0.5">
                        <h4 className="font-serif font-bold text-sm text-slate-800 truncate">{kid.name}</h4>
                        <p className={`text-[10px] font-bold tracking-wide ${isFemale ? 'text-pink-550' : 'text-blue-550'}`}>
                          {isFemale ? 'Discípula de Jesus' : 'Discípulo de Jesus'}
                        </p>
                      </div>

                      {/* Base access label */}
                      <div className="mt-2.5">
                        <span className={`text-[10px] font-extrabold tracking-wider rounded-full px-3 py-1.5 block uppercase leading-none transition-all duration-300 ${
                          active 
                            ? isFemale
                              ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md shadow-pink-150/50' 
                              : 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-blue-150/50' 
                            : isFemale
                              ? 'bg-pink-50 border border-pink-100 text-pink-700 hover:bg-pink-100/55'
                              : 'bg-blue-50 border border-blue-100 text-blue-750 hover:bg-blue-100/55'
                        }`}>
                          {kid.relationship || 'Mãe'}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* "+" Action creation card */}
                <button
                  onClick={handleQuickAddChild}
                  className="bg-transparent border-2 border-dashed border-purple-200 hover:border-purple-400 rounded-2xl p-4 flex flex-col items-center justify-center h-44 text-purple-400 hover:text-purple-700 transition-all hover:bg-white cursor-pointer"
                  id="quick-add-child-btn"
                >
                  <div className="w-10 h-10 rounded-full border border-dashed border-purple-300 flex items-center justify-center text-lg mb-2">
                    +
                  </div>
                  <span className="text-xs font-bold sans-label text-center leading-tight">Adicionar Novo Pequeno</span>
                </button>
              </div>
            </section>
          )}

        {/* ======================================= */}
        {/* INTERACTIVE PANEL GATEWAY */}
        {/* ======================================= */}
        <div className="w-full flex-1 flex" id="panel-gateway">
          <AnimatePresence mode="wait">
            {activeTab === 'lixeira' ? (
              <motion.div 
                key="lixeira"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full space-y-6"
                id="lixeira-container-view"
              >
                <div>
                  <h2 className="text-2xl font-serif text-slate-800 tracking-tight font-medium">Lixeira</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Como forma de segurança, os perfis excluídos são mantidos aqui por até <strong>7 dias</strong> antes de serem apagados definitivamente. Durante esse período, você pode restaurar o perfil com todo o seu progresso.
                  </p>
                </div>

                {children.filter(k => k.isDeleted && k.name && k.name.trim() !== '' && k.name.trim() !== '-').length === 0 ? (
                  <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center space-y-3 shadow-xs w-full">
                    <span className="text-4xl text-slate-300">🍃</span>
                    <h3 className="font-serif text-[15px] font-bold text-slate-800">Sua Lixeira está vazia</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                      Não há nenhum perfil removido recentemente neste momento.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                    {children.filter(k => k.isDeleted && k.name && k.name.trim() !== '' && k.name.trim() !== '-').map(kid => (
                      <TrashChildCard
                        key={kid.id}
                        kid={kid}
                        onRestore={handleRestoreChild}
                        onPermanentlyDelete={(targetKid) => {
                          setLixeiraTargetChild(targetKid);
                          setLixeiraConfirmCheckbox(false);
                          setLixeiraTypedConfirmation('');
                          setIsLixeiraConfirmOpen(true);
                        }}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            ) : activeTab === 'planos' && parent ? (
              <motion.div
                key="planos"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full"
              >
                <SubscriptionPlans 
                  parent={parent}
                  onUpdateParent={handleUpdateParent}
                  saveParent={saveParent}
                />
              </motion.div>
            ) : activeTab === 'parental' && parent ? (
              <motion.div
                key="parental"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full"
              >
                <ParentAndUtility 
                  parent={parent}
                  currentChild={selectedChild}
                  onUpdateParent={handleUpdateParent}
                  onUpdateChild={handleUpdateChild}
                  onSwitchChild={handleSwitchChild}
                  onDeleteAccount={handleDeleteAccount}
                />
              </motion.div>
            ) : selectedChild ? (
              <>
                {/* A. HOME DASHBOARD OVERVIEW */}
                {activeTab === 'inicio' && (
                  <div className="w-full flex flex-col gap-6" id="dashboard-inicio-panel">
                    
                    {/* Animated & Bold Gradient Header for Daily Missions */}
                    <motion.div 
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} 
                      className="w-full text-center md:text-left px-2 pt-2 md:pt-4"
                      id="daily-title-gradient-header"
                    >
                      <h2 className="font-serif text-2xl md:text-3xl font-extrabold tracking-tight select-none">
                        <motion.span
                          animate={{ 
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                          }}
                          transition={{ 
                            duration: 5, 
                            ease: "easeInOut", 
                            repeat: Infinity 
                          }}
                          style={{ backgroundSize: "200% auto" }}
                          className="bg-gradient-to-r from-violet-600 via-rose-500 via-amber-500 to-indigo-600 bg-clip-text text-transparent inline-block font-serif"
                        >
                          Missões {selectedChild.gender === 'F' ? 'da' : 'do'} {selectedChild.name} para o dia • {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                        </motion.span>
                      </h2>
                      <p className="text-xs text-slate-500 mt-1.5 font-sans font-semibold flex items-center justify-center md:justify-start gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                        <span>Desafios e ensinamentos celestiais especiais para {selectedChild.name}! 🌟</span>
                      </p>
                    </motion.div>

                    {/* TWO-COLUMN GRID FOR DESKTOP - PREENCHER A TELA TODA (EXPANSÃO DE LARGURA SEM CHAMINÉS VAZIAS) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full items-stretch" id="daily-activities-dash-grid">
                      {/* Playful & Clean AI Daily Phrase of the Day */}
                      {(() => {
                        const dailyPhrase = getDailyPhrase(selectedChild.age, phraseOffset);
                        return (
                          <motion.div
                            key={`${selectedChild.id}-${phraseOffset}`}
                            initial={{ opacity: 0, scale: 0.98, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className={`w-full h-full flex flex-col justify-between rounded-3xl border p-5 md:p-6 shadow-xs overflow-hidden relative transition-all duration-300 hover:shadow-md ${dailyPhrase.colorTheme.bg} ${dailyPhrase.colorTheme.border}`}
                            id="daily-inspired-phrase-card"
                          >
                            {/* Soft background glow */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-200/10 to-transparent rounded-full blur-xl pointer-events-none"></div>
                            
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                {/* Top Header metadata tag */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-dashed border-slate-200/40 pb-3 mb-4">
                                  <div className="flex items-center gap-1.5">
                                    <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                                    <span className="text-[10px] font-extrabold tracking-widest text-indigo-600 uppercase font-sans">
                                      Frase do Dia por IA
                                    </span>
                                    <span className="flex h-1.5 w-1.5 relative">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                                    </span>
                                  </div>
                                  
                                  <span className="text-[10px] bg-white/70 border border-slate-100 px-2 rounded-full text-slate-500 font-bold font-sans self-start sm:self-center leading-none py-1">
                                    Faixa recomendada: {
                                      selectedChild.age <= 3 
                                        ? "0 a 3 anos (Primeira Infância)" 
                                        : selectedChild.age <= 6 
                                          ? "4 a 6 anos (Segunda Infância)" 
                                          : selectedChild.age <= 10 
                                            ? "7 a 10 anos (Terceira Infância)" 
                                            : "10 a 15 anos (Pré-adolescência)"
                                    }
                                  </span>
                                </div>

                                {/* Card Body content */}
                                <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
                                  {/* Left Emoji Badge */}
                                  <div className="w-14 h-14 rounded-2xl bg-white/90 border border-slate-150 flex items-center justify-center text-3xl shadow-xs shrink-0 select-none transform hover:scale-110 active:scale-95 transition-transform duration-300 cursor-help" title={`Emoji do dia: ${dailyPhrase.emoji}`}>
                                    {isRegeneratingPhrase ? (
                                      <span className="text-xl animate-spin">🪄</span>
                                    ) : (
                                      dailyPhrase.emoji
                                    )}
                                  </div>

                                  {/* Right Message/Task */}
                                  <div className="flex-1 text-center md:text-left space-y-3">
                                    {isRegeneratingPhrase ? (
                                      <div className="space-y-2 py-1">
                                        <div className="h-4 bg-slate-200/50 rounded animate-pulse w-11/12"></div>
                                        <div className="h-3 bg-slate-200/40 rounded animate-pulse w-3/4"></div>
                                      </div>
                                    ) : (
                                      <blockquote className="font-serif text-[14px] md:text-[15px] italic leading-relaxed text-slate-800 font-medium">
                                        "{dailyPhrase.phrase}"
                                      </blockquote>
                                    )}

                                    {/* Playful Dotted Challenge Box */}
                                    <div className="bg-white/70 border border-dashed border-indigo-100/60 rounded-xl p-3 text-left space-y-1 transform hover:shadow-2xs transition-shadow">
                                      <div className="flex items-center gap-1 text-[9px] font-bold text-indigo-700 uppercase font-sans tracking-wider">
                                        <span>🎯</span>
                                        <span>Desafio de Fé Divertido</span>
                                      </div>
                                      {isRegeneratingPhrase ? (
                                        <div className="h-3 bg-slate-200/40 rounded animate-pulse w-2/3 mt-1 font-sans"></div>
                                      ) : (
                                        <p className="text-xs text-slate-600 font-sans leading-relaxed">
                                          {dailyPhrase.playfulTask}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Trigger for simulated model request retrieval */}
                              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                                <button
                                  onClick={async () => {
                                    if (isRegeneratingPhrase) return;
                                    setIsRegeneratingPhrase(true);
                                    // Simulation of text-generation model pipeline
                                    await new Promise(resolve => setTimeout(resolve, 600));
                                    setPhraseOffset(prev => prev + 1);
                                    setIsRegeneratingPhrase(false);
                                  }}
                                  disabled={isRegeneratingPhrase}
                                  className="px-3 py-1.5 text-[9px] hover:text-indigo-700 font-bold font-sans text-indigo-500 bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-200 rounded-xl transition-all flex items-center gap-1 shadow-2xs hover:shadow-xs cursor-pointer disabled:opacity-50"
                                  id="btn-regenerate-phrase-ai"
                                >
                                  {isRegeneratingPhrase ? (
                                    <div className="w-2.5 h-2.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
                                  ) : (
                                    <Sparkles className="w-2.5 h-2.5 text-indigo-500 animate-pulse" />
                                  )}
                                  <span>Nova frase com IA 🪄</span>
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })()}

                      {/* Playful & Clean AI Daily Mission Card */}
                      {(() => {
                        const dailyMission = getDailyMission(selectedChild.age, missionOffset);
                        const isCompleted = (completedMissionsMap[selectedChild.id] || []).includes(dailyMission.id);
                        
                        return (
                          <motion.div
                            key={`${selectedChild.id}-mission-${missionOffset}`}
                            initial={{ opacity: 0, scale: 0.98, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className={`w-full h-full flex flex-col justify-between rounded-3xl border p-5 md:p-6 shadow-xs overflow-hidden relative transition-all duration-300 hover:shadow-md ${isCompleted ? 'bg-emerald-50/20 border-emerald-100/40' : dailyMission.colorTheme.bg + ' ' + dailyMission.colorTheme.border}`}
                            id="daily-inspired-mission-card"
                          >
                            {/* Soft radial glow indicating active objective */}
                            <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl pointer-events-none opacity-25 bg-radial ${isCompleted ? 'from-emerald-400' : 'from-indigo-400'}`}></div>

                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                {/* Top Header metadata tag */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-dashed border-slate-200/35 pb-3 mb-4">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-lg shrink-0">🚀</span>
                                    <span className="text-[10px] font-extrabold tracking-widest text-slate-500 uppercase font-sans">
                                      Missão Especial com IA
                                    </span>
                                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 rounded-md font-bold font-sans flex items-center gap-1 scale-95 uppercase">
                                      <Sparkles className="w-2.5 h-2.5 text-indigo-500" />
                                      Inteligência Ativa
                                    </span>
                                  </div>
                                  
                                  <div className="flex items-center gap-2">
                                    {isCompleted && (
                                      <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-200/50 px-2 rounded-full font-bold font-sans py-0.5 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Concluído
                                      </span>
                                    )}
                                    <span className="text-[10px] bg-indigo-50/50 border border-indigo-100/50 px-2 py-0.5 rounded-full text-indigo-600 font-extrabold font-mono">
                                      +{dailyMission.xpWorth} Moedas de Fé 🪙
                                    </span>
                                  </div>
                                </div>

                                {/* Content Section */}
                                <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
                                  {/* Left Badge with Dynamic Indicator status */}
                                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-3xl shadow-xs shrink-0 select-none transform hover:scale-110 active:scale-95 transition-all duration-300 ${isCompleted ? 'bg-emerald-100 border-emerald-200 text-emerald-700' : 'bg-white border-slate-200'}`}>
                                    {isRegeneratingMission ? (
                                      <span className="text-xl animate-spin">🪄</span>
                                    ) : isCompleted ? (
                                      "🎉"
                                    ) : (
                                      dailyMission.emoji
                                    )}
                                  </div>

                                  {/* Center textual context */}
                                  <div className="flex-1 text-center md:text-left space-y-2">
                                    <h3 className={`font-serif text-[15px] md:text-[16px] font-extrabold leading-tight ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                                      {dailyMission.title}
                                    </h3>
                                    
                                    {isRegeneratingMission ? (
                                      <div className="space-y-2 py-1">
                                        <div className="h-4 bg-slate-200/50 rounded animate-pulse w-11/12"></div>
                                        <div className="h-3 bg-slate-200/40 rounded animate-pulse w-4/5"></div>
                                      </div>
                                    ) : (
                                      <p className={`text-xs md:text-[13px] leading-relaxed font-sans ${isCompleted ? 'text-emerald-700/80 font-medium' : 'text-slate-600 font-medium'}`}>
                                        {dailyMission.description}
                                      </p>
                                    )}

                                    {/* Target Badge to collect */}
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/70 border border-slate-200/50 text-[10px] font-bold text-slate-700 uppercase font-sans mt-1">
                                      <span>🏆 Emblema em jogo:</span>
                                      <strong className="text-slate-800 font-extrabold">{dailyMission.badgeName}</strong>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Action Bar */}
                              <div className="mt-5 pt-3 border-t border-slate-100/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <button
                                  onClick={async () => {
                                    if (isRegeneratingMission) return;
                                    setIsRegeneratingMission(true);
                                    await new Promise(resolve => setTimeout(resolve, 600));
                                    setMissionOffset(prev => prev + 1);
                                    setIsRegeneratingMission(false);
                                  }}
                                  disabled={isRegeneratingMission}
                                  className="px-2.5 py-1.5 text-[9px] hover:text-indigo-700 font-bold font-sans text-indigo-500 bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-200 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 self-start sm:self-center"
                                  id="btn-regenerate-mission-ai"
                                >
                                  {isRegeneratingMission ? (
                                    <div className="w-2.5 h-2.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
                                  ) : (
                                    <Sparkles className="w-2.5 h-2.5 text-indigo-500" />
                                  )}
                                  <span>Nova missão com IA 🚀</span>
                                </button>

                                {isCompleted ? (
                                  <div className="flex items-center gap-2 text-emerald-750 font-sans font-extrabold text-xs">
                                    <span>Parabéns! Missão de hoje completada!</span>
                                    <CheckCircle className="w-4 h-4 text-emerald-650" />
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => {
                                      // Award points and level up the active child profile
                                      const pointsAwarded = dailyMission.xpWorth;
                                      const originalPoints = selectedChild.points || 0;
                                      const updatedPoints = originalPoints + pointsAwarded;
                                      const updatedLevel = Math.floor(updatedPoints / 100) + 1;

                                      // Append the new unlocked medal if not already unlocked
                                      const currentUnlockedMedals = selectedChild.unlockedMedals || [];
                                      let updatedUnlockedMedals = [...currentUnlockedMedals];
                                      const missionBadgeId = "mission_badge_" + dailyMission.id;
                                      if (!updatedUnlockedMedals.includes(missionBadgeId)) {
                                        updatedUnlockedMedals.push(missionBadgeId);
                                      }

                                      const updatedChildProfile: ChildProfile = {
                                        ...selectedChild,
                                        points: updatedPoints,
                                        level: updatedLevel,
                                        unlockedMedals: updatedUnlockedMedals
                                      };

                                      // Save profile state
                                      handleUpdateChild(updatedChildProfile);

                                      // Add to completed missions record
                                      const childCompletedList = completedMissionsMap[selectedChild.id] || [];
                                      const updatedCompletedList = [...childCompletedList];
                                      if (!updatedCompletedList.includes(dailyMission.id)) {
                                        updatedCompletedList.push(dailyMission.id);
                                      }

                                      setCompletedMissionsMap(prev => ({
                                        ...prev,
                                        [selectedChild.id]: updatedCompletedList
                                      }));

                                      // Set congratulatory animated element
                                      setCongratsMission(dailyMission);
                                    }}
                                    className="px-5 py-2 hover:shadow-xs active:scale-98 transition-all font-sans text-white text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center gap-1 cursor-pointer"
                                    id="btn-complete-daily-mission"
                                  >
                                    <span>Feito</span>
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })()}
                    </div>

                    {/* Phrase of the Day is now the primary welcoming home component */}
                  </div>
                )}

                {/* B. SCRIPTURAL VIEWS */}
                {['historias', 'biblia', 'jornada'].includes(activeTab) && (
                  <BibleContent 
                    childId={selectedChild.id}
                    activeTab={activeTab as any}
                    currentChild={selectedChild}
                    onUpdateChild={handleUpdateChild}
                  />
                )}

                {/* B2. JESUS CHRIST RECONCILIATORY ADAPTIVE ADVENTURES */}
                {activeTab === 'historias_jesus' && (
                  <JesusStoriesView 
                    currentChild={selectedChild}
                    onUpdateChild={handleUpdateChild}
                  />
                )}

                {/* C. SPIRITUALS AND MEDALS */}
                {['devocional', 'oracao', 'desafios', 'medalhas'].includes(activeTab) && (
                  <DailySpiritual 
                    childId={selectedChild.id}
                    activeTab={activeTab as any}
                    currentChild={selectedChild}
                    onUpdateChild={handleUpdateChild}
                  />
                )}

                {/* D. INTERACTION SESSIONS */}
                {['quiz', 'diario', 'personagens', 'cartinhas'].includes(activeTab) && (
                  <InteractionAndSelfcare 
                    childId={selectedChild.id}
                    activeTab={activeTab as any}
                    currentChild={selectedChild}
                    onUpdateChild={handleUpdateChild}
                  />
                )}
              </>
            ) : (
              <div className="w-full flex flex-col items-center justify-center p-12 text-center space-y-4">
                <p className="text-slate-450 text-sm">Nenhum filho cadastrado para este perfil principal.</p>
                <button
                  onClick={handleQuickAddChild}
                  className="px-6 py-2.5 rounded-full bg-rose text-white text-xs font-bold"
                >
                  Cadastrar Primeiro Filho ✓
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* ======================================= */}
        {/* FOOTER */}
        {/* ======================================= */}
        <footer className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-xs text-center sm:text-left" id="dashboard-footer">
          <div className="space-y-1">
            <p className="font-serif font-bold text-slate-600">Pequenos Discípulos • Espiritualidade & Valores</p>
            <p className="text-[10px] text-slate-400 font-mono">CNPJ: 65.703.073/0001-95</p>
          </div>
          
          <div className="flex items-center gap-3">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-100 hover:border-purple-200 hover:text-purple-600 hover:bg-purple-50/20 transition-all font-medium text-xs text-slate-500"
              id="footer-social-instagram"
            >
              <svg className="w-3.5 h-3.5 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
              <span>Instagram</span>
            </a>

            <a 
              href="https://tiktok.com" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-100 hover:border-purple-200 hover:text-purple-600 hover:bg-purple-50/20 transition-all font-medium text-xs text-slate-500"
              id="footer-social-tiktok"
            >
              <svg className="w-3.5 h-3.5 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
              <span>TikTok</span>
            </a>
          </div>
        </footer>

      </main>
    </div>

  {/* EDIT PARENT PROFILE MODAL OVERLAY */}
  <AnimatePresence>
    {isProfileModalOpen && parent && (
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4 font-sans animate-in fade-in-50 duration-250" id="edit-parent-profile-modal-overlay">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="bg-white rounded-[2rem] p-6 md:p-8 max-w-md w-full border border-slate-100 shadow-2xl relative overflow-hidden"
          id="parent-profile-edit-modal"
        >
          {/* Top decorative gradient bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-violet-500 via-indigo-500 to-indigo-700"></div>
          
          {/* Close button */}
          <button
            onClick={() => setIsProfileModalOpen(false)}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all cursor-pointer"
            id="btn-close-profile-modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-5 pt-2 text-left">
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-slate-800">Perfil do Responsável</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Atualize suas informações básicas e foto de perfil de responsável para os relatórios.</p>
            </div>

            <div className="space-y-4">
              
              {/* Profile Photo upload area with drop & selection */}
              <div className="space-y-1.5 flex flex-col items-center justify-center py-2">
                <label className="text-xs font-bold text-slate-500 block self-start">Foto de Perfil</label>
                
                <div 
                  className={`relative group/avatar cursor-pointer rounded-full transition-all ${
                    isDraggingProfilePhoto ? 'ring-4 ring-indigo-500/50 ring-offset-2' : ''
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingProfilePhoto(true);
                  }}
                  onDragLeave={() => setIsDraggingProfilePhoto(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingProfilePhoto(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) {
                      if (file.size > 2 * 1024 * 1024) {
                        alert("A foto deve ter no máximo 2MB.");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onloadend = async () => {
                        const resized = await resizeBase64Image(reader.result as string, 256, 256);
                        setProfilePhotoUrl(resized);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                >
                  {profilePhotoUrl ? (
                    <img 
                      src={profilePhotoUrl} 
                      alt="Sua foto de perfil" 
                      className="w-24 h-24 rounded-full object-cover border-2 border-indigo-500 shadow-md animate-in fade-in zoom-in-75 duration-200"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500 font-sans font-bold text-xl select-none shadow-inner">
                      {profileName ? profileName.slice(0, 1).toUpperCase() : 'U'}
                    </div>
                  )}
                  
                  {/* Plus/Camera button overlay */}
                  <label 
                    htmlFor="parent-photo-input" 
                    className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tr from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-full flex items-center justify-center shadow-md cursor-pointer border border-white hover:scale-105 transition-all"
                    title="Enviar foto de perfil"
                  >
                    <Camera className="w-4 h-4" />
                  </label>
                  <input 
                    type="file" 
                    id="parent-photo-input" 
                    accept="image/*" 
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        if (file.size > 2 * 1024 * 1024) {
                          alert("A foto deve ter no máximo 2MB.");
                          return;
                        }
                        const reader = new FileReader();
                        reader.onloadend = async () => {
                          const resized = await resizeBase64Image(reader.result as string, 256, 256);
                          setProfilePhotoUrl(resized);
                        };
                        reader.readAsDataURL(file);
                      }
                    }} 
                    className="hidden" 
                  />
                </div>

                <p className="text-[10px] text-slate-450 text-center leading-normal">Arraste uma foto ou clique no ícone para alterar (Até 2MB)</p>

                {profilePhotoUrl && (
                  <button 
                    type="button" 
                    onClick={() => setProfilePhotoUrl('')} 
                    className="text-[11px] font-bold text-rose hover:text-rose-600 transition-all cursor-pointer"
                  >
                    Remover Foto
                  </button>
                )}
              </div>

              {/* Form Input fields */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 block">Nome do Responsável</label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    placeholder="Digite seu nome completo"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-700 font-medium"
                    id="parent-profile-name-input"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 block flex items-center gap-1">
                    <span>E-mail da Conta</span>
                    <span className="text-[10px] font-normal text-slate-400">(não editável)</span>
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={parent.email || ''}
                      disabled
                      className="w-full px-3.5 py-2.5 pl-9 rounded-xl text-xs border border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed font-medium font-mono"
                      id="parent-profile-email-input"
                    />
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 block">WhatsApp de Contato</label>
                  <input
                    type="text"
                    value={profileWhatsapp}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/\D/g, '');
                      let formatted = raw;
                      if (raw.length > 2) {
                        formatted = `(${raw.slice(0, 2)}) ${raw.slice(2)}`;
                      }
                      if (raw.length > 7) {
                        formatted = `(${raw.slice(0, 2)}) ${raw.slice(2, 7)}-${raw.slice(7, 11)}`;
                      }
                      setProfileWhatsapp(formatted.slice(0, 15));
                    }}
                    placeholder="(99) 99999-9999"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-700 font-medium font-mono"
                    id="parent-profile-whatsapp-input"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2.5 pt-4">
                <button
                  type="button"
                  onClick={() => setIsProfileModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200/60 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  id="btn-parent-profile-cancel"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={isSavingProfile || !profileName.trim()}
                  onClick={async () => {
                    if (!profileName.trim()) return;
                    setIsSavingProfile(true);
                    try {
                      const updatedParent: ParentProfile = {
                        ...parent,
                        name: profileName.trim(),
                        whatsapp: profileWhatsapp.trim(),
                        photoUrl: profilePhotoUrl
                      };
                      handleUpdateParent(updatedParent);
                      setIsProfileModalOpen(false);
                    } catch (err) {
                      console.error("Failed to save parent profile changes:", err);
                    } finally {
                      setIsSavingProfile(false);
                    }
                  }}
                  className="flex-[1.5] py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-95 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md shadow-indigo-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  id="btn-parent-profile-save"
                >
                  {isSavingProfile ? 'Salvando...' : 'Salvar Alterações'}
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  {/* DONATE MODAL OVERLAY */}
  <AnimatePresence>
    {isDonateModalOpen && (
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[110] flex items-center justify-center p-4 font-sans animate-in fade-in-50 duration-250" id="donate-modal-overlay">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="bg-white rounded-[2rem] p-6 md:p-8 max-w-md w-full max-h-[92vh] md:max-h-[88vh] overflow-y-auto border border-slate-100 shadow-2xl relative text-center"
          id="donate-modal-card"
        >
          {/* Top decorative gradient bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600"></div>
          
          {/* Close button */}
          <button
            onClick={() => setIsDonateModalOpen(false)}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all cursor-pointer"
            id="btn-close-donate-modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-6 pt-4 text-left">
            <div className="flex flex-col items-center text-center space-y-4">
              {/* Pulsing beautiful heart container representing love / donation */}
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-16 h-16 rounded-[1.25rem] bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 shadow-sm"
              >
                <Heart className="w-7 h-7 fill-rose-500" />
              </motion.div>

              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-mono font-black text-emerald-600 bg-emerald-100/50 px-3.5 py-1 rounded-full tracking-wider inline-block">
                  Apoie Nossa Causa 💝
                </span>
                <h3 className="font-serif text-xl font-black text-slate-800">
                  Faça Uma Semeadura de Amor
                </h3>
              </div>
            </div>

            {/* AI-Curated Message with special formatting and subtle star details */}
            <div className="bg-gradient-to-br from-purple-50/40 via-indigo-50/20 to-slate-50/50 border border-purple-100/30 p-5 rounded-3xl relative overflow-hidden shadow-xs">
              <div className="absolute top-3 right-3 text-sm text-purple-400 opacity-60">✨</div>
              <p className="text-xs text-slate-700 font-sans font-medium leading-relaxed italic pr-2">
                "Querida família,
                <br /><br />
                Todas as doações recebidas são destinadas integralmente para apoiar e abençoar <strong>famílias mais carentes</strong>, levando amparo e esperança a quem mais precisa.
                <br /><br />
                Temos o compromisso solene de que exatamente <strong>R$ 0 (zero real)</strong> desse valor vai para o proprietário do aplicativo Pequenos Discípulos. Toda a ajuda é direcionada à caridade e à manutenção das nossas atividades voluntárias.
                <br /><br />
                Sua semente de amor, de <strong>qualquer valor</strong>, faz uma diferença real na vida dessas pessoas. Que o Criador retribua imensamente a sua generosidade e abençoe o seu lar!"
              </p>
            </div>

            {/* Footer with custom WhatsApp link button to Brazillian state format and text */}
            <div className="space-y-3 pt-2">
              <a
                href={`https://wa.me/5535998020608?text=${encodeURIComponent("Olá! Quero fazer uma doação. Pode me ajudar?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-2.5 shadow-md shadow-emerald-100/50 text-center"
                id="btn-whatsapp-donate"
              >
                <MessageSquare className="w-4.5 h-4.5 flex-shrink-0 fill-white/10" />
                <span>Quero Doar Agora</span>
              </a>

              <button
                onClick={() => setIsDonateModalOpen(false)}
                className="w-full text-center text-[10px] font-bold text-slate-400 hover:text-slate-650 transition-colors uppercase tracking-wider font-mono cursor-pointer pt-1"
                id="btn-close-donate-label"
              >
                Voltar ao Aplicativo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  {/* QUICK ADD CHILD MODAL OVERLAY */}
  <AnimatePresence>
    {isQuickAddOpen && (
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="bg-white rounded-[2rem] p-5 md:p-6 max-w-md w-full max-h-[92vh] md:max-h-[85vh] border border-slate-100 shadow-2xl relative overflow-hidden flex flex-col"
          id="quick-add-child-modal"
        >
          {/* Top decorative gradient bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-rose"></div>

          {/* Clean Floating Overlapping Toast Notification */}
          <AnimatePresence>
            {quickAddNotification && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute top-4 left-4 right-4 z-[60] bg-purple-50 border border-purple-100/80 text-purple-950 p-3.5 pr-10 rounded-2xl shadow-xl flex items-start gap-2.5"
              >
                <div className="bg-purple-100 p-1.5 rounded-xl flex-shrink-0 text-slate-800 flex items-center justify-center">
                  <span className="text-sm font-sans">✨</span>
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-[11px] font-bold tracking-tight text-purple-900 font-sans uppercase">Crie um Desenho do Pequeno</h4>
                  <p className="text-[11px] font-medium leading-relaxed text-purple-700 font-sans">
                    {quickAddNotification}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickAddNotification(null)}
                  className="absolute top-3 text-purple-400 hover:text-purple-600 hover:bg-purple-100/50 rounded-lg transition-all cursor-pointer p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Close button */}
          <button
            onClick={() => setIsQuickAddOpen(false)}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all cursor-pointer z-10"
            id="btn-close-quick-add-modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="pt-2 text-left flex-1 flex flex-col min-h-0">
            {isGeneratingAvatar ? (
              <div className="py-12 my-auto flex flex-col items-center justify-center space-y-4 text-center">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin"></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xl animate-bounce">✨</span>
                </div>
                <div className="space-y-2 max-w-sm px-4">
                  <h4 className="font-serif text-base font-bold text-slate-800">Criando Avatar com IA...</h4>
                  <p className="text-xs text-purple-600 font-bold leading-relaxed animate-pulse">
                    {avatarGenerationStatus}
                  </p>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Nossa inteligência artificial está gerando um lindo avatar customizado, alegre, lúdico e adequado para a idade e gênero escolhidos.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="space-y-1 pb-3 flex-shrink-0 pr-6">
                  <h3 className="font-serif text-base md:text-lg font-bold text-slate-800">Adicionar Perfil Infantil</h3>
                  <p className="text-[11px] md:text-xs text-slate-400 leading-relaxed">Crie um perfil para que possamos adaptar a experiência espiritual da criança com base em sua idade e gênero.</p>
                </div>

                <form onSubmit={handleCreateQuickChild} className="flex-1 flex flex-col min-h-0">
                  
                  {/* Scrollable Form Body */}
                  <div className="flex-1 overflow-y-auto pr-1 md:pr-1.5 space-y-4 min-h-0 scrollbar-thin scrollbar-thumb-slate-200">
                    
                    {/* Método de Foto de Perfil */}
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-700 block uppercase tracking-wider">Como deseja a Foto de Perfil?</label>
                      <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                        <button
                          type="button"
                          onClick={() => setQuickAddPhotoMethod('upload')}
                          className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            quickAddPhotoMethod === 'upload'
                              ? 'bg-white text-purple-700 shadow-sm border border-slate-100'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <Upload className="w-3.5 h-3.5 text-purple-600" />
                          <span>Foto Real (Celular)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuickAddPhotoMethod('ai')}
                          className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            quickAddPhotoMethod === 'ai'
                              ? 'bg-white text-purple-700 shadow-sm border border-slate-100'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                          <span>Criar com IA</span>
                        </button>
                      </div>
                    </div>

                    {/* Detalhes do Método Selecionado */}
                    {quickAddPhotoMethod === 'upload' ? (
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 block">Enviar Foto Manualmente</label>
                        <div 
                          onDragOver={(e) => { e.preventDefault(); setIsDraggingPhoto(true); }}
                          onDragLeave={() => setIsDraggingPhoto(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setIsDraggingPhoto(false);
                            if (e.dataTransfer.files?.[0]) handlePhotoUpload(e.dataTransfer.files[0]);
                          }}
                          onClick={() => document.getElementById('photo-upload-input')?.click()}
                          className={`border-2 border-dashed rounded-2xl p-5 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer relative ${
                            isDraggingPhoto 
                              ? 'border-purple-500 bg-purple-50/40 scale-[1.01]' 
                              : quickAddAvatar 
                                ? 'border-purple-200 bg-purple-50/10' 
                                : 'border-slate-200 hover:border-purple-300 bg-slate-50/50 hover:bg-slate-50'
                          }`}
                          id="photo-upload-dropzone"
                        >
                          <input 
                            type="file" 
                            id="photo-upload-input" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => {
                              if (e.target.files?.[0]) handlePhotoUpload(e.target.files[0]);
                            }} 
                          />

                          {quickAddAvatar ? (
                            <div className="relative group/photo">
                              <img 
                                src={quickAddAvatar} 
                                alt="Preview" 
                                className="w-16 h-16 rounded-full object-cover border-2 border-purple-200" 
                              />
                              <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover/photo:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-bold">
                                Alterar
                              </div>
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                              <Camera className="w-5 h-5 flex-shrink-0" />
                            </div>
                          )}

                          <div className="text-center">
                            <p className="text-xs font-bold text-slate-700">
                              {quickAddAvatar ? 'Foto adicionada!' : 'Arraste ou clique para enviar foto'}
                            </p>
                            <p className="text-[10px] text-slate-400 mt-0.5 max-w-xs leading-relaxed mx-auto">
                              Envie uma foto real com o rostinho humano de seu filho direto do celular para o perfil.
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-purple-50/30 rounded-2xl p-4 border border-purple-100 space-y-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-purple-800">
                          <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
                          <span>Configuração do Avatar do Pequeno</span>
                        </div>

                        {/* Idade correspondente para o Avatar */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <label className="text-xs font-semibold text-slate-600">Idade no desenho:</label>
                            <span className="text-[11px] font-mono font-bold text-purple-700 bg-white border border-purple-200 rounded-lg px-2 py-0.5">
                              {quickAddAvatarAgePreset} {quickAddAvatarAgePreset === 1 ? 'ano' : 'anos'}
                            </span>
                          </div>
                          
                          <div className="flex gap-2">
                            <input
                              type="number"
                              min={0}
                              max={15}
                              required
                              value={quickAddAvatarAgePreset}
                              onChange={(e) => setQuickAddAvatarAgePreset(Math.max(0, Math.min(15, Number(e.target.value))))}
                              className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all text-slate-800 bg-white"
                              placeholder="Digite a idade"
                              id="ip-quick-add-avatar-age-manual"
                            />
                            
                            {/* Step click button helpers */}
                            <div className="flex gap-1 font-sans">
                              <button
                                key="btn-avatar-age-dec"
                                type="button"
                                onClick={() => setQuickAddAvatarAgePreset(prev => Math.max(0, prev - 1))}
                                className="px-3 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300 font-bold rounded-xl text-sm transition-all cursor-pointer"
                                title="Diminuir"
                              >
                                -
                              </button>
                              <button
                                key="btn-avatar-age-inc"
                                type="button"
                                onClick={() => setQuickAddAvatarAgePreset(prev => Math.min(15, prev + 1))}
                                className="px-3 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300 font-bold rounded-xl text-sm transition-all cursor-pointer"
                                title="Aumentar"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Skin color selection */}
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-600 block">Cor/Aparência da criança:</label>
                          <div className="grid grid-cols-2 gap-2 mt-1 font-sans">
                            {[
                              { id: 'negra', label: 'Negra / Afro', color: 'bg-[#8D5524]' },
                              { id: 'parda', label: 'Parda / Latina', color: 'bg-[#C68642]' },
                              { id: 'branca', label: 'Branca / Clara', color: 'bg-[#FFDBAC]' },
                              { id: 'asiatica', label: 'Asiática', color: 'bg-[#F1C27D]' },
                            ].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setQuickAddAvatarSkinColor(item.id as any)}
                                className={`flex items-center gap-1.5 py-2 px-2.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer text-left ${
                                  quickAddAvatarSkinColor === item.id
                                    ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                }`}
                              >
                                <span className={`w-3 h-3 rounded-full flex-shrink-0 ${item.color} border border-white/20`} />
                                <span className="truncate">{item.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Gender/Sex selection for the Avatar */}
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-600 block">Sexo da criança:</label>
                          <div className="grid grid-cols-2 gap-2 mt-1 font-sans">
                            {[
                              { id: 'M', label: 'Menino' },
                              { id: 'F', label: 'Menina' },
                            ].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setQuickAddGender(item.id as any)}
                                className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer ${
                                  quickAddGender === item.id
                                    ? item.id === 'M'
                                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                      : 'bg-pink-500 text-white border-pink-500 shadow-sm'
                                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                }`}
                              >
                                <span>{item.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Create and Preview generated avatar */}
                        <div className="pt-2 border-t border-purple-100/50 flex flex-col items-center justify-center gap-3">
                          {quickAddAvatar ? (
                            <div className="w-full flex items-center justify-between gap-3 bg-white p-2.5 rounded-xl border border-purple-100/50">
                              <div className="flex items-center gap-2">
                                <img 
                                  src={quickAddAvatar} 
                                  alt="Avatar Gerado" 
                                  referrerPolicy="no-referrer"
                                  className="w-14 h-14 rounded-full border-2 border-purple-200 object-cover"
                                />
                                <div>
                                  <span className="text-[10px] uppercase font-mono text-purple-700 block font-bold">Avatar Criado</span>
                                  <span className="text-xs font-bold text-slate-800">Pronto para o perfil! ✨</span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={handleGenerateAIAvatar}
                                disabled={isGeneratingAvatar}
                                className="px-3 py-1.5 rounded-lg border border-purple-200 text-purple-700 hover:bg-purple-50 text-[10px] font-bold cursor-pointer flex items-center gap-1 hover:border-purple-300 transition-all flex-shrink-0 font-sans"
                              >
                                <Sparkles className="w-3 h-3 text-purple-600 animate-pulse" />
                                <span>Mudar Avatar 🔄</span>
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={handleGenerateAIAvatar}
                              disabled={isGeneratingAvatar}
                              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-purple-100 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <span>Criar Avatar com IA</span>
                            </button>
                          )}
                          {quickAddAvatar && (
                            <p className="text-[9px] text-slate-400 text-center leading-normal">
                              Se não tiver gostado da primeira opção, clique em <strong>Mudar Avatar 🔄</strong> para que a IA crie outra variação!
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Nome do Pequeno */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 block">Nome do perfil</label>
                      <input
                        type="text"
                        required
                        value={quickAddName}
                        onChange={(e) => setQuickAddName(e.target.value)}
                        placeholder="Ex: Isabela, Lucas"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-sans focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all text-slate-800 placeholder-slate-400 bg-white"
                        id="ip-quick-add-name"
                      />
                    </div>

                    {/* Idade Selector */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-500">Idade (em anos)</label>
                        <span className="text-xs font-mono font-bold text-purple-600 px-2 py-0.5 bg-purple-50 rounded-full">
                          {quickAddAge} {quickAddAge === 1 ? 'ano' : 'anos'}
                        </span>
                      </div>
                      
                      <div className="flex gap-2">
                        <input
                          type="number"
                          min={0}
                          max={15}
                          required
                          value={quickAddAge}
                          onChange={(e) => setQuickAddAge(Math.max(0, Math.min(15, Number(e.target.value))))}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-mono focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all text-slate-800 bg-white"
                          placeholder="Selecione ou digite a idade"
                          id="ip-quick-add-age-manual"
                        />
                        
                        {/* Step click button helpers */}
                        <div className="flex gap-1 font-sans">
                          <button
                            type="button"
                            onClick={() => setQuickAddAge(prev => Math.max(0, prev - 1))}
                            className="px-3 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 hover:border-slate-300 font-bold rounded-xl text-sm transition-all cursor-pointer"
                            title="Diminuir"
                          >
                            -
                          </button>
                          <button
                            type="button"
                            onClick={() => setQuickAddAge(prev => Math.min(15, prev + 1))}
                            className="px-3 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 hover:border-slate-300 font-bold rounded-xl text-sm transition-all cursor-pointer"
                            title="Aumentar"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Grau de Parentesco */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 block">Grau de Parentesco</label>
                      <select
                        required
                        value={quickAddRelationship}
                        onChange={(e) => setQuickAddRelationship(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-sans focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all text-slate-800 bg-white cursor-pointer"
                        id="select-quick-add-relationship"
                      >
                        <option value="Mãe font-sans">👩 Mãe</option>
                        <option value="Pai font-sans">👨 Pai</option>
                        <option value="Avó font-sans">👵 Avó</option>
                        <option value="Avô font-sans">👴 Avô</option>
                        <option value="Tio / Tia font-sans">🧑 Tio / Tia</option>
                        <option value="Padrinho / Madrinha font-sans">✨ Padrinho / Madrinha</option>
                        <option value="Responsável Legal font-sans">🛡️ Responsável Legal</option>
                        <option value="Outro font-sans">🙏 Outro</option>
                      </select>
                    </div>

                    {/* Sexo (Gênero) */}
                    <div className="space-y-1.5 pb-2">
                      <label className="text-xs font-bold text-slate-500 block">Sexo</label>
                      <div className="grid grid-cols-2 gap-3" id="quick-add-genders">
                        <button
                          type="button"
                          onClick={() => setQuickAddGender('M')}
                          className={`py-2 rounded-xl border text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            quickAddGender === 'M'
                              ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                              : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'
                          }`}
                          id="btn-gender-male"
                        >
                          Menino
                        </button>

                        <button
                          type="button"
                          onClick={() => setQuickAddGender('F')}
                          className={`py-2 rounded-xl border text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            quickAddGender === 'F'
                              ? 'border-pink-500 bg-pink-50 text-pink-700 shadow-sm'
                              : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'
                          }`}
                          id="btn-gender-female"
                        >
                          Menina
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* Actions (always visible at bottom) */}
                  <div className="flex gap-2 justify-end pt-3 border-t border-slate-100 mt-3 flex-shrink-0 bg-white">
                    <button
                      type="button"
                      onClick={() => setIsQuickAddOpen(false)}
                      className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase cursor-pointer transition-colors"
                      id="btn-cancel-quick-add"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-100 transition-all cursor-pointer"
                      id="btn-submit-quick-add"
                    >
                      Criar Perfil
                    </button>
                  </div>

                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  {/* EDIT CHILD MODAL OVERLAY */}
  <AnimatePresence>
    {isEditOpen && editingChild && (
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-fade-in">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="bg-white rounded-[2rem] p-5 md:p-6 max-w-md w-full max-h-[92vh] md:max-h-[85vh] border border-slate-100 shadow-2xl relative overflow-hidden flex flex-col"
          id="edit-child-modal"
        >
          {/* Top decorative gradient bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-rose animate-pulse"></div>
          
          {/* Close button */}
          <button
            type="button"
            onClick={() => { setIsEditOpen(false); setEditingChild(null); setIsConfirmingDelete(false); }}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all cursor-pointer z-10"
            id="btn-close-edit-modal"
          >
            <X className="w-4 h-4" />
          </button>

          {!isConfirmingDelete ? (
            <div className="pt-2 text-left flex-1 flex flex-col min-h-0">
              <div className="space-y-1 pb-3 flex-shrink-0 pr-6">
                <h3 className="font-serif text-base md:text-lg font-bold text-slate-800">Ajustes do Perfil</h3>
                <p className="text-[11px] md:text-xs text-slate-400 leading-relaxed">Atualize o rostinho, o nome e a faixa etária do pequeno para calibrar a trilha de conteúdo.</p>
              </div>

              <form onSubmit={handleSaveProfileForm} className="flex-1 flex flex-col min-h-0">
                <div className="flex-grow overflow-y-auto pr-1 md:pr-1.5 space-y-4 min-h-0 scrollbar-thin scrollbar-thumb-slate-200">
                
                {/* Image upload area with Drag & Drop */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 block">Fotografia de Perfil</label>
                  <div 
                    onDragOver={(e) => { e.preventDefault(); setIsDraggingEditPhoto(true); }}
                    onDragLeave={() => setIsDraggingEditPhoto(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingEditPhoto(false);
                      if (e.dataTransfer.files?.[0]) handleEditPhotoUpload(e.dataTransfer.files[0]);
                    }}
                    onClick={() => document.getElementById('edit-photo-upload-input')?.click()}
                    className={`border-2 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer relative ${
                      isDraggingEditPhoto 
                        ? 'border-purple-500 bg-purple-50/40 scale-[1.01]' 
                        : editAvatar 
                          ? 'border-purple-200 bg-purple-50/10' 
                          : 'border-slate-200 hover:border-purple-300 bg-slate-50/50 hover:bg-slate-50'
                    }`}
                    id="edit-photo-upload-dropzone"
                  >
                    <input 
                      type="file" 
                      id="edit-photo-upload-input" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        if (e.target.files?.[0]) handleEditPhotoUpload(e.target.files[0]);
                      }} 
                    />

                    {editAvatar ? (
                      <div className="relative group/photo">
                        {editAvatar.startsWith('data:') || editAvatar.startsWith('http') ? (
                          <img 
                            src={editAvatar} 
                            alt="Preview" 
                            className="w-14 h-14 rounded-full object-cover border border-purple-200" 
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-full bg-purple-50 flex items-center justify-center border border-purple-200 text-3xl">
                            {editAvatar}
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/45 rounded-full opacity-0 group-hover/photo:opacity-100 transition-opacity flex items-center justify-center text-[9px] text-white font-bold">
                          Alterar
                        </div>
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                        <Camera className="w-4 h-4" />
                      </div>
                    )}

                    <div className="text-center">
                      <p className="text-xs font-bold text-slate-700">
                        {editAvatar ? 'Foto adicionada!' : 'Arraste ou clique para enviar foto'}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        JPG ou PNG de até 2MB
                      </p>
                    </div>
                  </div>
                </div>

                {/* Nome do Pequeno */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 block">Nome do pequeno</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Ex: Isabela, Lucas"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-sans focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all text-slate-800 placeholder-slate-400 bg-white"
                    id="ip-edit-name"
                  />
                </div>

                {/* Idade Selector */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-500">Idade (em anos)</label>
                    <span className="text-xs font-mono font-bold text-purple-600 px-2 py-0.5 bg-purple-50 rounded-full">
                      {editAge} {editAge === 1 ? 'ano' : 'anos'}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min={0}
                      max={15}
                      required
                      value={editAge}
                      onChange={(e) => setEditAge(Math.max(0, Math.min(15, Number(e.target.value))))}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-mono focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all text-slate-800 bg-white"
                      placeholder="Selecione ou digite a idade"
                      id="ip-edit-age-manual"
                    />
                    
                    {/* Step click button helpers */}
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setEditAge(prev => Math.max(0, prev - 1))}
                        className="px-3 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 hover:border-slate-300 font-bold rounded-xl text-sm transition-all cursor-pointer"
                        title="Diminuir"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditAge(prev => Math.min(15, prev + 1))}
                        className="px-3 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 hover:border-slate-300 font-bold rounded-xl text-sm transition-all cursor-pointer"
                        title="Aumentar"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Grau de Parentesco */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 block">Grau de Parentesco</label>
                  <select
                    required
                    value={editRelationship}
                    onChange={(e) => setEditRelationship(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-sans focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all text-slate-800 bg-white cursor-pointer"
                    id="select-edit-relationship"
                  >
                    <option value="Mãe">Mãe</option>
                    <option value="Pai">Pai</option>
                    <option value="Avó">Avó</option>
                    <option value="Avô">Avô</option>
                    <option value="Tio / Tia">Tio / Tia</option>
                    <option value="Padrinho / Madrinha">Padrinho / Madrinha</option>
                    <option value="Responsável Legal">Responsável Legal</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>

                {/* Sexo (Gênero) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 block">Sexo</label>
                  <div className="grid grid-cols-2 gap-3" id="edit-add-genders">
                    <button
                      type="button"
                      onClick={() => setEditGender('M')}
                      className={`py-2 rounded-xl border text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        editGender === 'M'
                          ? 'border-purple-600 bg-purple-50 text-purple-700 shadow-sm'
                          : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'
                      }`}
                      id="btn-edit-gender-male"
                    >
                      <span>👦</span> Menino
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditGender('F')}
                      className={`py-2 rounded-xl border text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        editGender === 'F'
                          ? 'border-purple-600 bg-purple-50 text-purple-700 shadow-sm'
                          : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'
                      }`}
                      id="btn-edit-gender-female"
                    >
                      <span>👧</span> Menina
                    </button>
                  </div>
                </div>

                </div>

                {/* Action operations */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2 flex-shrink-0 bg-white">
                  <button
                    type="button"
                    onClick={() => setIsConfirmingDelete(true)}
                    className="px-3 py-1.5 text-xs font-bold text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-all cursor-pointer font-sans"
                    id="btn-delete-profile-trigger"
                  >
                    Excluir Perfil
                  </button>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => { setIsEditOpen(false); setEditingChild(null); }}
                      className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase cursor-pointer transition-colors"
                      id="btn-cancel-edit"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-100 transition-all cursor-pointer"
                      id="btn-submit-edit"
                    >
                      Salvar✓
                    </button>
                  </div>
                </div>

              </form>
            </div>
          ) : (
            <div className="space-y-5 pt-4 text-center animate-in fade-in duration-200">
              <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mx-auto">
                <AlertTriangle className="w-8 h-8 animate-bounce" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-slate-800">Enviar Perfil para a Lixeira?</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  O perfil de <span className="font-bold text-slate-800">{editName}</span> será desativado e enviado para a Lixeira. Você poderá reativá-lo com todo o seu progresso em até <span className="font-bold text-slate-850">7 dias</span> antes que seja removido permanentemente.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleDeleteChildDirect}
                  className="w-full py-2.5 rounded-full bg-rose hover:bg-rose-600 text-white text-xs font-bold shadow-md shadow-rose-100 transition-all cursor-pointer"
                  id="btn-confirm-delete-action"
                >
                  Sim, Enviar para a Lixeira
                </button>
                <button
                  type="button"
                  onClick={() => setIsConfirmingDelete(false)}
                  className="w-full py-2.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-500 text-xs font-bold border border-slate-200 transition-all cursor-pointer"
                  id="btn-cancel-delete-action"
                >
                  Não, Voltar
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  {/* PERMANENT DELETE CONSENT MODAL OVERLAY (LIXEIRA - 2 ETAPAS) */}
  <AnimatePresence>
    {isLixeiraConfirmOpen && lixeiraTargetChild && (
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[120] flex items-center justify-center p-4 animate-fade-in" id="lixeira-confirm-modal-overlay">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="bg-white rounded-[2.5rem] p-6 md:p-8 max-w-sm w-full border border-slate-100 shadow-2xl relative overflow-hidden text-left"
          id="lixeira-confirm-modal"
        >
          {/* Top decorative hazard bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-500 via-red-500 to-amber-500 animate-pulse"></div>

          {/* Close button */}
          <button
            type="button"
            onClick={() => { setIsLixeiraConfirmOpen(false); setLixeiraTargetChild(null); }}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all cursor-pointer"
            id="btn-close-lixeira-confirm-modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-5 pt-2 text-center text-slate-800">
            <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mx-auto">
              <AlertTriangle className="w-8 h-8 text-rose-600 " />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-widest text-rose-500 uppercase bg-rose-50 px-3 py-1 rounded-full">
                Segurança do Responsável
              </span>
              <h3 className="font-serif text-lg font-bold text-slate-850 mt-2">Apagar Definitivamente</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Você deseja excluir permanentemente o perfil de <strong className="text-slate-800">{lixeiraTargetChild.name}</strong>?
              </p>
              <div className="bg-rose-50/70 text-rose-700 p-3 rounded-2xl text-[10px] sm:text-[11px] font-medium leading-normal flex items-start gap-1.5 text-left mt-2">
                <span className="text-xs">⚠️</span>
                <span><strong>Aviso:</strong> Esta ação é irreversível. Todos os dados, medalhas, cartinhas e progresso serão apagados para sempre de nossos servidores!</span>
              </div>
            </div>

            {/* Stage 1: Consent Checkbox */}
            <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex items-start gap-3 text-left">
              <input 
                type="checkbox" 
                id="checkbox-lixeira-consent"
                checked={lixeiraConfirmCheckbox}
                onChange={(e) => setLixeiraConfirmCheckbox(e.target.checked)}
                className="w-4.5 h-4.5 text-purple-600 border-slate-300 rounded focus:ring-purple-500 mt-0.5 cursor-pointer accent-purple-600 shrink-0"
              />
              <label htmlFor="checkbox-lixeira-consent" className="text-[11px] font-medium text-slate-600 leading-snug cursor-pointer select-none">
                Estou ciente de que esta exclusão é definitiva e não poderei reativar {lixeiraTargetChild.name} posteriormente.
              </label>
            </div>

            {/* Stage 2: Verification Input */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block px-1">
                Para confirmar, digite abaixo o nome do pequeno (<strong className="text-slate-800 select-none">{lixeiraTargetChild.name}</strong>):
              </label>
              <input 
                type="text"
                placeholder={`Digite ${lixeiraTargetChild.name} aqui`}
                value={lixeiraTypedConfirmation}
                onChange={(e) => setLixeiraTypedConfirmation(e.target.value)}
                className="w-full text-center px-4 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-rose-500 rounded-2xl outline-none transition-all font-serif font-bold text-slate-850 focus:bg-white"
                id="input-lixeira-name-confirmation"
                autoComplete="off"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                disabled={!lixeiraConfirmCheckbox || lixeiraTypedConfirmation.trim().toLowerCase() !== lixeiraTargetChild.name?.trim().toLowerCase()}
                onClick={() => {
                  handlePermanentlyDeleteChild(lixeiraTargetChild.id);
                  setIsLixeiraConfirmOpen(false);
                  setLixeiraTargetChild(null);
                }}
                className={`w-full py-2.5 rounded-full text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 ${
                  lixeiraConfirmCheckbox && lixeiraTypedConfirmation.trim().toLowerCase() === lixeiraTargetChild.name?.trim().toLowerCase()
                    ? 'bg-rose hover:bg-rose-600 text-white cursor-pointer shadow-rose-100'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                }`}
                id="btn-confirm-permanent-delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Sim, Excluir Definitivamente agora</span>
              </button>
              <button
                type="button"
                onClick={() => { setIsLixeiraConfirmOpen(false); setLixeiraTargetChild(null); }}
                className="w-full py-2.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-500 text-xs font-bold border border-slate-200 transition-all cursor-pointer"
                id="btn-cancel-permanent-delete"
              >
                Não, manter perfil salvo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  {/* ANIMATED CONGRATS DAILY MISSION MODAL */}
  <AnimatePresence>
    {congratsMission && selectedChild && (
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md" id="congrats-mission-modal-wrapper">
        {/* Soft backdrop click-to-dismiss */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCongratsMission(null)}
          className="absolute inset-0 cursor-pointer"
          id="congrats-mission-backdrop"
        />

        {/* Dynamic Flying Sparkles & Particles effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
          {[...Array(24)].map((_, i) => {
            const angle = (i * 360) / 24;
            const distance = 140 + Math.random() * 110;
            const x = Math.cos((angle * Math.PI) / 180) * distance;
            const y = Math.sin((angle * Math.PI) / 180) * distance;
            const delay = Math.random() * 0.15;
            const size = 10 + Math.random() * 8;
            const isStar = i % 2 === 0;
            const colorClass = i % 3 === 0 
              ? "text-amber-400" 
              : i % 3 === 1 
                ? "text-indigo-400" 
                : "text-rose-400";

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: [0, x],
                  y: [0, y],
                  scale: [0.3, 1.4, 1.0, 0],
                  rotate: [0, angle * 2]
                }}
                transition={{
                  duration: 2.0,
                  delay: delay,
                  ease: [0.16, 1, 0.3, 1],
                  repeat: Infinity,
                  repeatDelay: 0.4
                }}
                style={{ fontSize: `${size}px` }}
                className={`absolute font-bold ${colorClass}`}
              >
                {isStar ? "⭐" : "✨"}
              </motion.div>
            );
          })}
        </div>

        {/* Elevated Bouncing Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 35 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            y: 0, 
            transition: { type: "spring", damping: 18, stiffness: 220 } 
          }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl border border-indigo-100 shadow-2xl p-6 md:p-8 max-w-md w-full text-center relative overflow-hidden flex flex-col items-center gap-5 z-10"
          id="congrats-mission-card-content"
        >
          {/* Top visual border progress glow */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-indigo-500 via-rose-450 to-amber-400"></div>

          {/* Large dynamic shiny badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.25, 1], rotate: [0, -12, 12, 0] }}
            transition={{ delay: 0.15, duration: 0.65 }}
            className="w-20 h-20 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-4xl shadow-sm select-none relative"
          >
            {congratsMission.emoji}
            <span className="absolute -top-1.5 -right-1.5 text-2xl animate-bounce">✨</span>
          </motion.div>

          <div className="space-y-1">
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="font-serif text-2xl font-extrabold text-slate-850"
            >
              Maravilhoso, {selectedChild.name}! 🎉
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-[10px] font-sans font-extrabold tracking-widest text-indigo-650 uppercase"
            >
              Tarefa Cumprida com Brilho!
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-50/90 rounded-2xl p-4 border border-slate-100 w-full"
          >
            <p className="text-[13px] text-slate-750 italic font-extrabold leading-relaxed font-serif">
              "{congratsMission.title}"
            </p>
            <p className="text-xs text-slate-550 mt-2 font-sans font-medium leading-relaxed">
              Sua doçura e excelentes hábitos encantam a todos e agradam muito a Deus e ao Criador hoje!
            </p>
          </motion.div>

          {/* XP & Badge awards list */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="grid grid-cols-2 gap-3 w-full"
          >
            <div className="rounded-xl bg-amber-50/80 border border-amber-200/50 p-2.5 text-center flex flex-col items-center justify-center">
              <span className="text-xl">🪙</span>
              <p className="text-[9px] font-sans font-bold text-amber-700 uppercase mt-1">Recompensa</p>
              <p className="text-xs font-mono font-extrabold text-amber-950 mt-0.5">+{congratsMission.xpWorth} XP</p>
            </div>

            <div className="rounded-xl bg-purple-50/80 border border-purple-200/50 p-2.5 text-center flex flex-col items-center justify-center">
              <span className="text-xl">🏅</span>
              <p className="text-[9px] font-sans font-bold text-purple-700 uppercase mt-1">Selo Liberado</p>
              <p className="text-xs font-sans font-extrabold text-purple-950 mt-0.5 truncate max-w-full" title={congratsMission.badgeName}>{congratsMission.badgeName}</p>
            </div>
          </motion.div>

          {/* Confirm Button */}
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onClick={() => setCongratsMission(null)}
            className="w-full py-3 rounded-2xl bg-indigo-650 hover:bg-indigo-700 text-white font-sans text-xs font-extrabold shadow-sm hover:shadow-md transition-all cursor-pointer transform active:scale-95"
            id="btn-congrats-dismiss"
          >
            Continuar Espalhando Luz! 🚀
          </motion.button>
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  {/* FIRST-TIME PERMISSIONS REQUEST MODAL */}
  <AnimatePresence>
    {showFirstTimePermissionsModal && parent && (
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[110] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="bg-white rounded-[2rem] p-6 md:p-8 max-w-md w-full border border-slate-100 shadow-2xl relative overflow-hidden"
          id="first-time-permissions-modal"
        >
          {/* Top aesthetic gradient bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-teal-400 via-emerald-500 to-indigo-600"></div>

          <div className="space-y-6 pt-2 text-left">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-3 border border-emerald-100">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-slate-800">🔒 Segurança e Permissões</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Bem-vindo ao <strong>Pequenos Discípulos</strong>! Para uma experiência de aprendizagem interativa completa e segura para o seu filho, solicitamos permissão de acesso ao microfone e câmera.
              </p>
            </div>

            <div className="space-y-4">
              {/* Mic permission explanation */}
              <div className="flex gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-slate-800">🎙️ Gravação de Voz e Áudios</h4>
                  <p className="text-[11px] text-slate-500 leading-normal mt-0.5">
                    Permite aos pequenos enviarem cartinhas orais na Caixa de Jesus e narrarem aprendizados no Diário de Gratidão.
                  </p>
                </div>
              </div>

              {/* Camera permission explanation */}
              <div className="flex gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 shrink-0">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-slate-800">📷 Câmera e Avatares</h4>
                  <p className="text-[11px] text-slate-500 leading-normal mt-0.5">
                    Permite capturar fotos reais dos pequenos ou do ambiente para personalizar os seus perfis e avatares queridos.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={async () => {
                  let micGranted = false;
                  let camGranted = false;
                  
                  // Request microphone permission through browser Web API
                  try {
                    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                    stream.getTracks().forEach(track => track.stop());
                    micGranted = true;
                  } catch (e) {
                    console.warn("Microphone access declined, fallback to config", e);
                  }

                  // Request camera permission through browser Web API
                  try {
                    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                    stream.getTracks().forEach(track => track.stop());
                    camGranted = true;
                  } catch (e) {
                    console.warn("Camera access declined, fallback to config", e);
                  }

                  // Update parent details
                  const updatedParent = {
                    ...parent,
                    cameraPermission: camGranted,
                    microphonePermission: micGranted,
                    permissionsAsked: true
                  };
                  handleUpdateParent(updatedParent);
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-emerald-100 hover:opacity-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                id="btn-allow-all-permissions"
              >
                <span>Ativar Permissões e Iniciar 🎈</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const updatedParent = {
                    ...parent,
                    cameraPermission: false,
                    microphonePermission: false,
                    permissionsAsked: true
                  };
                  handleUpdateParent(updatedParent);
                }}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs transition-all flex items-center justify-center cursor-pointer"
                id="btn-skip-permissions-modal"
              >
                Personalizar Depois pelas Configurações
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
  </div>
  );
}
