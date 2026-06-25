import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, CreditCard, Users, ShieldAlert, Heart, Calendar, Plus, Trash2, Edit2, Play, CheckSquare, Sparkles, CheckCircle, Share2, Clipboard, ArrowRight, Lock, Camera, Mic, User, FileText, ShieldCheck } from 'lucide-react';
import { ParentProfile, ChildProfile, Letter } from '../../types';
import { getLetters, markLetterAsRead, saveParent, saveChildren, getChildren } from '../../lib/storage';
import { resizeBase64Image } from '../../lib/imageUtils';

interface ParentAndUtilityProps {
  parent: ParentProfile;
  currentChild: ChildProfile;
  onUpdateParent: (p: ParentProfile) => void;
  onUpdateChild: (child: ChildProfile) => void;
  onSwitchChild: (id: string) => void;
  onDeleteAccount?: () => Promise<void>;
}

export default function ParentAndUtility({ parent, currentChild, onUpdateParent, onUpdateChild, onSwitchChild, onDeleteAccount }: ParentAndUtilityProps) {
  
  // Settings view mode tabs
  const [activeSubTab, setActiveSubTab] = useState<'parental' | 'assinatura' | 'compartilhar' | 'perfis' | 'privacidade' | 'minha_conta' | 'termos' | 'caridade'>('privacidade');
  
  // Sibling Profile Addition state
  const [childrenList, setChildrenList] = useState<ChildProfile[]>(() => getChildren());
  const [isAddingProfile, setIsAddingProfile] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileAge, setNewProfileAge] = useState<number>(4);
  const [newProfileAvatar, setNewProfileAvatar] = useState('👦');
  const [isGeneratingAvatar, setIsGeneratingAvatar] = useState(false);
  const [avatarGenerationStatus, setAvatarGenerationStatus] = useState('');

  // letters tracking
  const [maternalLetters, setMaternalLetters] = useState<Letter[]>(() => getLetters(currentChild.id));
  const [playingLetterId, setPlayingLetterId] = useState<string | null>(null);

  // Account deletion states
  const [deleteStep, setDeleteStep] = useState<0 | 1 | 2>(0);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const reloadLetters = () => {
    setMaternalLetters(getLetters(currentChild.id));
  };

  // Add a child
  const handleCreateChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProfileName.trim()) return;

    setIsGeneratingAvatar(true);
    setAvatarGenerationStatus('Iniciando Inteligência de IA para criar avatar...');

    let avatarToSave = newProfileAvatar;

    // Only run AI generation if they chose the standard child emojis ('👦' or '👧')
    if (newProfileAvatar === '👦' || newProfileAvatar === '👧') {
      try {
        const deducedGender = newProfileAvatar === '👧' ? 'F' : 'M';
        const genderTermPort = deducedGender === 'F' ? 'uma linda menina' : 'um lindo menino';
        
        setAvatarGenerationStatus(`A IA está pintando um desenho especial para ${genderTermPort} de ${newProfileAge} ${newProfileAge === 1 ? 'ano' : 'anos'}...`);
        
        const response = await fetch('/api/gemini/generate-avatar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: newProfileName,
            age: Number(newProfileAge),
            gender: deducedGender
          })
        });
        const data = await response.json();
        if (data.success && data.avatarUrl) {
          avatarToSave = await resizeBase64Image(data.avatarUrl);
        }
      } catch (err) {
        console.error("Erro ao gerar avatar gerido:", err);
      }
    }

    const newChild: ChildProfile = {
      id: 'child-' + Date.now().toString(),
      name: newProfileName,
      age: Number(newProfileAge),
      avatar: avatarToSave,
      points: 0,
      level: 1,
      completedChallenges: [],
      unlockedMedals: [],
      completedStories: [],
      completedBibleChapters: [],
      completedJourneyNodes: []
    };

    const updated = [...childrenList, newChild];
    setChildrenList(updated);
    saveChildren(updated);
    
    // Reset inputs
    setIsGeneratingAvatar(false);
    setAvatarGenerationStatus('');
    setNewProfileName('');
    setIsAddingProfile(false);
    onSwitchChild(newChild.id); // switch to newly created child right away!
  };

  // Delete a sibling
  const handleDeleteChild = (id: string, name: string) => {
    if (childrenList.length <= 1) {
      alert("Você precisa manter ao menos um perfil ativo.");
      return;
    }
    if (confirm(`Tem certeza que gostaria de apagar o perfil de ${name}? Todos os progressos e medalhas serão perdidos.`)) {
      const filtered = childrenList.filter(c => c.id !== id);
      setChildrenList(filtered);
      saveChildren(filtered);
      
      // if we deleted current child, switch to the first remaining
      if (currentChild.id === id) {
        onSwitchChild(filtered[0].id);
      }
    }
  };

  // Simulate subscription change
  const handleToggleTrialStatus = (status: 'active' | 'free_trial' | 'expired') => {
    const updated: ParentProfile = {
      ...parent,
      subscriptionStatus: status,
      // If expired, set trial ends to yesterday
      trialEndsAt: status === 'expired' 
        ? new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
        : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };
    onUpdateParent(updated);
    saveParent(updated);
  };

  const handleMarkAsHeardObj = (id: string) => {
    markLetterAsRead(id);
    setMaternalLetters(prev => prev.map(l => l.id === id ? { ...l, isListenedByParent: true } : l));
  };

  // Clipboard share action simulation
  const [copiedText, setCopiedText] = useState(false);
  const handleCopyCode = () => {
    setCopiedText(true);
    setTimeout(() => {
      setCopiedText(false);
    }, 1500);
  };

  return (
    <div className="w-full bg-white border border-slate-100 shadow-md rounded-3xl p-6" id="parent-admin-dashboard">
      
      {/* Tab select bar */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4 mb-6">
        {[
          { id: 'privacidade', label: 'Privacidade', icon: ShieldAlert },
          { id: 'minha_conta', label: 'Minha Conta', icon: User },
          { id: 'termos', label: 'Termos & Privacidade', icon: FileText },
          { id: 'caridade', label: 'Caridade', icon: Heart }
        ].map(sub => {
          const Icon = sub.icon;
          return (
            <button
              key={sub.id}
              onClick={() => {
                setActiveSubTab(sub.id as any);
                if (sub.id === 'parental') reloadLetters();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-sans flex items-center gap-1.5 transition-all ${
                activeSubTab === sub.id
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
              id={`tab-parent-${sub.id}`}
            >
              <Icon className="w-4 h-4" />
              <span>{sub.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. CONTROLE PARENTAL (Maternal Letter Dashboard) */}
      {activeSubTab === 'parental' && (
        <div className="space-y-6" id="parental-secret-letters">
          <div className="space-y-1">
            <h3 className="text-xl font-serif text-slate-800">Painel de Escuta Secreta do Bebê</h3>
            <p className="text-xs text-slate-400">Aqui, você acessa com exclusividade tudo o que o **{currentChild.name}** manda na Caixinha de Cartinhas. Monitore medos, sonhos e preces de forma acolhedora.</p>
          </div>

          <div className="space-y-4">
            {maternalLetters.length === 0 ? (
              <div className="p-10 text-center text-sm border-2 border-dashed border-slate-200 rounded-3xl text-slate-400">
                🍃 O pequeno {currentChild.name} ainda não enviou cartinhas ou áudios para Jesus. As notas enviadas via caixa postal celestial aparecem instantaneamente aqui.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {maternalLetters.map(letter => (
                  <div
                    key={letter.id}
                    className={`border rounded-2xl p-4 flex flex-col justify-between space-y-3 shadow-inner ${
                      letter.isListenedByParent ? 'bg-slate-50/50 border-slate-100' : 'bg-purple-50/20 border-purple-200'
                    }`}
                    id={`parental-letter-card-${letter.id}`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                        <span className="flex items-center gap-1">🕒 Enviado em: {letter.date}</span>
                        <span className={`font-bold uppercase ${letter.type === 'audio' ? 'text-red-500' : 'text-blue-500'}`}>
                          {letter.type === 'audio' ? '🎙️ Mensagem de Voz' : '✏️ Cartinha Escrita'}
                        </span>
                      </div>

                      {letter.type === 'text' ? (
                        <p className="text-slate-700 text-sm italic font-serif bg-white p-3 rounded-xl border border-slate-50">
                          "{letter.content}"
                        </p>
                      ) : (
                        <div className="p-3 bg-red-50/50 rounded-xl border border-red-50 text-xs text-red-800 flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></span>
                            Gravação de voz: <strong>"{letter.content}"</strong>
                          </span>
                          
                          <button
                            onClick={() => {
                              setPlayingLetterId(playingLetterId === letter.id ? null : letter.id);
                              handleMarkAsHeardObj(letter.id);
                            }}
                            className="bg-red-500 text-white px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm"
                            id="btn-play-secret-voice"
                          >
                            {playingLetterId === letter.id ? '⏸️ Pausar' : '▶️ Ouvir Prece'}
                          </button>
                        </div>
                      )}
                    </div>

                    {playingLetterId === letter.id && (
                      <div className="bg-slate-100 p-2 text-center rounded-xl font-mono text-[10px] text-slate-500">
                        🔊 Reproduzindo áudio confidencial anexado: "Sentimento de paz e preces maternas"
                      </div>
                    )}

                    <div className="flex justify-between items-center text-xs mt-1 border-t pt-2 border-slate-100">
                      <span className="text-slate-400">Formato: Privado da Criança</span>
                      
                      {!letter.isListenedByParent ? (
                        <button
                          onClick={() => handleMarkAsHeardObj(letter.id)}
                          className="text-xs hover:text-purple-600 font-bold text-slate-500"
                          id="btn-mark-letter-read"
                        >
                          Marcar como Lido (Mãe Ciente)
                        </button>
                      ) : (
                        <span className="text-emerald-600 font-bold flex items-center gap-1 text-[11px]">
                          ✅ Ciente ✓
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. GESTÃO DE ASSINATURA & PAYWALL RIGOROSO */}
      {activeSubTab === 'assinatura' && (
        <div className="space-y-6" id="subscription-paywall-manager">
          <div className="space-y-1">
            <h3 className="text-xl font-serif text-slate-800">Assinatura de Amor & Caridade</h3>
            <p className="text-xs text-slate-400">Após 7 dias gratuitos, o portal é protegido por um paywall transparente focado em manter o app ativo e amparar o próximo.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Value card detailing plan */}
            <div className="bg-gradient-to-b from-purple-600 to-indigo-600 text-white rounded-3xl p-6 flex flex-col justify-between space-y-6 shadow-lg shadow-purple-200">
              <div className="space-y-3">
                <span className="text-xs font-mono tracking-widest text-purple-200 font-bold uppercase">PROPOSTA DE VALOR COMPARTILHADO</span>
                <h4 className="text-2xl font-serif leading-tight">Plano Mensal Pequenos Discípulos</h4>
                
                <div className="flex items-baseline gap-1 py-2">
                  <span className="text-3xl font-bold">R$ 49,90</span>
                  <span className="text-xs text-purple-250 font-medium">/ mensalidade</span>
                </div>

                <p className="text-xs leading-relaxed text-purple-100">
                  Transparência absoluta: **50% deste valor (R$ 24,95)** é destinado diretamente para o caixa de amparo social, orfanatos e ações voluntárias de alimentos e roupinhas para famílias e crianças necessitadas.
                </p>
              </div>

              {/* Charity divider receipt breakdown */}
              <div className="bg-white/10 rounded-2xl p-4 border border-white/10 space-y-2 text-xs">
                <strong className="block text-yellow-200 flex items-center gap-1">🌸 Divisão Social da Assinatura:</strong>
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span>Caridade & Auxílio Infantil direct:</span>
                  <span className="font-bold">R$ 24,95 (50%)</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span>Tecnologia, Infraestrutura & Arte:</span>
                  <span className="font-bold">R$ 24,95 (50%)</span>
                </div>
              </div>
            </div>

            {/* Simulated settings controls */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-5 shadow-inner space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="font-sans font-bold text-slate-800 text-sm flex items-center gap-1 text-slate-700">⚙️ Depurador do Teste Gratuito (Paywall)</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Você pode forçar a expiração dos 7 dias para auditar o fluxo e o visual do bloqueio de acesso ao aplicativo no painel do Dashboard!</p>
                
                <div className="bg-white p-3 rounded-2xl border border-slate-100 text-xs flex justify-between items-center">
                  <span>Status Atual da Conta:</span>
                  <span className={`font-bold uppercase ${
                    parent.subscriptionStatus === 'active' ? 'text-emerald-500' :
                    parent.subscriptionStatus === 'free_trial' ? 'text-blue-500' : 'text-purple-600'
                  }`}>
                    {parent.subscriptionStatus === 'active' && 'Conta Ativa Premium'}
                    {parent.subscriptionStatus === 'free_trial' && 'Período de Testes (7 dias)'}
                    {parent.subscriptionStatus === 'expired' && 'Expirado (Bloqueado)'}
                  </span>
                </div>
              </div>

              {/* Sandbox toggle buttons */}
              <div className="space-y-2">
                <button
                  onClick={() => handleToggleTrialStatus('free_trial')}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer ${
                    parent.subscriptionStatus === 'free_trial' 
                      ? 'bg-blue-500 text-white shadow-sm' 
                      : 'bg-white text-slate-600 border hover:bg-slate-100'
                  }`}
                  id="btn-simulate-trial"
                >
                  Modo: Período de Teste Grátis Ativo (7 dias)
                </button>

                <button
                  onClick={() => handleToggleTrialStatus('expired')}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer ${
                    parent.subscriptionStatus === 'expired' 
                      ? 'bg-purple-600 text-white shadow-sm' 
                      : 'bg-white text-slate-600 border hover:bg-slate-100'
                  }`}
                  id="btn-simulate-expire"
                >
                  Expira 7 dias: Forçar Paywall Bloqueado!
                </button>

                <button
                  onClick={() => handleToggleTrialStatus('active')}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer ${
                    parent.subscriptionStatus === 'active' 
                      ? 'bg-emerald-500 text-white shadow-sm' 
                      : 'bg-white text-slate-600 border hover:bg-slate-100'
                  }`}
                  id="btn-simulate-active"
                >
                  Simular Assinatura Paga Pronta (Acesso Total)
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 3. COMPARTILHAMENTO FAMILIAR */}
      {activeSubTab === 'compartilhar' && (
        <div className="space-y-6" id="family-observer-share">
          <div className="space-y-1">
            <h3 className="text-xl font-serif text-slate-800">Compartilhamento Familiar</h3>
            <p className="text-xs text-slate-400">Permita que vovôs, avós, papais ou padrinhos acompanhem as conquistas orais e medalhas em tempo real.</p>
          </div>

          <div className="max-w-xl mx-auto bg-slate-50 border border-slate-100 rounded-3xl p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 text-lg mx-auto">
              <Share2 className="w-5 h-5" />
            </div>

            <h4 className="font-serif text-slate-800 text-lg">Chave de Conexão Familiar Segura</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">Insira essa chave na conta de observador de outros membros da família. Eles terão acesso somente-leitura ao diário e às conquistas desbloqueadas.</p>

            <div className="bg-white px-4 py-3 rounded-2xl border border-slate-200 inline-flex items-center gap-4 text-slate-800 font-mono tracking-wider font-bold">
              <span>{parent.shareCode}</span>
              <button
                onClick={handleCopyCode}
                className="p-1 px-3 text-[10px] rounded-lg bg-slate-105 border hover:bg-slate-100 uppercase font-sans text-purple-600 font-bold flex items-center gap-1 cursor-pointer"
                id="btn-copy-share-code"
              >
                {copiedText ? 'Copiado!' : <><Clipboard className="w-3" /> Copiar</>}
              </button>
            </div>

            <div className="p-3.5 bg-blue-50/50 border border-blue-100 rounded-2xl text-left text-xs text-blue-900 space-y-1">
              <strong className="block mb-1">Como funciona para outros familiares?</strong>
              <p>1. Eles realizam o download e clicam em "Acessar como Observador"</p>
              <p>2. Inserem o código acima <strong>{parent.shareCode}</strong></p>
              <p>3. Conseguem visualizar carinhosamente o progresso, as cartinhas e as medalhas, participando de longe!</p>
            </div>
          </div>
        </div>
      )}

      {/* 4. GERENCIAR PERFIS DE FILHOS */}
      {activeSubTab === 'perfis' && (
        <div className="space-y-6" id="siblings-profile-manager">
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <h3 className="text-xl font-serif text-slate-800">Gerenciar Perfis dos Pequenos</h3>
              <p className="text-xs text-slate-400">Cadastre múltiplos filhos para personalizar a jornada de acordo com a faixa etária.</p>
            </div>

            <button
              onClick={() => setIsAddingProfile(true)}
              className="px-4 py-2 rounded-full bg-purple-600 text-white text-xs font-bold shadow-md shadow-purple-100 flex items-center gap-1 cursor-pointer"
              id="btn-show-add-profile-form"
            >
              <Plus className="w-3.5 h-3.5" /> Adicionar Perfil
            </button>
          </div>

          {/* Sibling card list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {childrenList.map(kid => (
              <div
                key={kid.id}
                className={`border rounded-2xl p-4 flex items-center justify-between shadow-sm ${
                  currentChild.id === kid.id ? 'border-blue-300 bg-blue-50/20' : 'border-slate-100 bg-white'
                }`}
                id={`manage-kid-tab-${kid.id}`}
              >
                <div 
                  className="flex items-center gap-3 cursor-pointer flex-1"
                  onClick={() => onSwitchChild(kid.id)}
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center bg-slate-50 border border-slate-100 text-3xl overflow-hidden shrink-0">
                    {kid.avatar && (kid.avatar.startsWith('data:') || kid.avatar.startsWith('http')) ? (
                      <img src={kid.avatar} alt={kid.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <span className="text-3xl">{kid.avatar}</span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-slate-800 flex items-center gap-1.5">
                      {kid.name}
                      {currentChild.id === kid.id && (
                        <span className="text-[9px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">Ativo</span>
                      )}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{kid.age} anos • Nível {kid.level}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSwitchChild(kid.id)}
                    className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"
                    title="Alternar para este Perfil"
                    id={`btn-manage-switch-kid-${kid.id}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDeleteChild(kid.id, kid.name)}
                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    title="Apagar Perfil"
                    id={`btn-manage-delete-kid-${kid.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Form Modal adding children siblings */}
          {isAddingProfile && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-3xl p-6 border shadow-2xl max-w-sm w-full space-y-4"
              >
                {isGeneratingAvatar ? (
                  <div className="py-10 flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="relative">
                      <div className="w-14 h-14 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin"></div>
                      <span className="absolute inset-0 flex items-center justify-center text-lg animate-bounce">✨</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-serif text-base font-bold text-slate-800">Criando Avatar da IA...</h4>
                      <p className="text-xs text-purple-600 font-bold leading-relaxed animate-pulse">
                        {avatarGenerationStatus}
                      </p>
                      <p className="text-[10px] text-slate-400 max-w-[240px] mx-auto leading-normal">
                        A IA está esculpindo e desenhando um avatar alegre, lúdico e adequado para a idade e gênero do seu filho(a).
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <h4 className="font-serif text-lg text-slate-800">Novo Perfil de Filho</h4>

                    <form onSubmit={handleCreateChild} className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-xs text-slate-500 font-bold">Nome da Criança</label>
                        <input
                          type="text"
                          required
                          value={newProfileName}
                          onChange={e => setNewProfileName(e.target.value)}
                          placeholder="Ex: Lucas, Alice"
                          className="w-full rounded-xl border border-slate-200 p-2 text-sm focus:outline-none focus:border-purple-500"
                          id="ip-add-kid-name"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-slate-500 font-bold">Idade (0 a 15 anos)</label>
                        <input
                          type="number"
                          min={0}
                          max={15}
                          required
                          value={newProfileAge}
                          onChange={e => setNewProfileAge(Math.max(0, Math.min(15, parseInt(e.target.value) || 0)))}
                          className="w-full rounded-xl border border-slate-200 p-2 text-sm focus:outline-none focus:border-purple-500"
                          id="ip-add-kid-age"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-slate-500 font-bold block mb-1">Selecione o Avatar</label>
                        <div className="flex justify-between gap-1 p-2 bg-slate-50 rounded-xl border">
                          {['👦', '👧', '🦁', '🕊️', '🐑', '⭐'].map(emoji => (
                            <button
                              key={emoji}
                              type="button"
                              onClick={() => setNewProfileAvatar(emoji)}
                              className={`w-9 h-9 rounded-full text-lg flex items-center justify-center border transition-all ${
                                newProfileAvatar === emoji ? 'border-purple-600 bg-purple-50' : 'border-transparent bg-white'
                              }`}
                              id={`btn-add-kid-avatar-${emoji}`}
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1">
                          Conselho: Selecionar 👦 ou 👧 ativará a geração automática do Avatar por IA!
                        </p>
                      </div>

                      <div className="flex gap-2 justify-end pt-2 border-t">
                        <button
                          type="button"
                          onClick={() => setIsAddingProfile(false)}
                          className="px-4 py-2 text-xs font-bold text-slate-500 uppercase cursor-pointer"
                          id="btn-cancel-add-profile"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold shadow-md shadow-purple-100 cursor-pointer"
                          id="btn-submit-add-profile"
                        >
                          Criar Perfil!
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          )}

        </div>
      )}

      {/* 5. PRIVACIDADE E PERMISSÕES */}
      {activeSubTab === 'privacidade' && (
        <div className="space-y-6" id="privacy-permissions-panel">
          <div className="space-y-1">
            <h3 className="text-xl font-serif text-slate-800">Controle de Privacidade e Permissões</h3>
            <p className="text-xs text-slate-400">Gerencie as permissões de acesso da câmera e do microfone do dispositivo para as funções interativas de forma transparente e segura.</p>
          </div>

          <div className="space-y-4 max-w-xl">
            {/* Camera permission card */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 shrink-0 border border-teal-100">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-800">Permissão de Câmera</h4>
                  <p className="text-xs text-slate-500 leading-normal mt-0.5">
                    Necessária para capturar fotos e personalizar de forma linda o rosto e avatar das crianças.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={async () => {
                  const currentStatus = !!parent.cameraPermission;
                  let newStatus = !currentStatus;

                  if (newStatus) {
                    try {
                      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                      stream.getTracks().forEach(track => track.stop());
                      newStatus = true;
                    } catch (e) {
                      console.warn("Camera request denied", e);
                      alert("Para ativar, conceda permissão de câmera ao navegador nas configurações da página.");
                      newStatus = false;
                    }
                  }

                  const updatedParent = {
                    ...parent,
                    cameraPermission: newStatus
                  };
                  onUpdateParent(updatedParent);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  parent.cameraPermission 
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                    : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                }`}
                id="btn-toggle-camera-permission"
              >
                {parent.cameraPermission ? '✅ Ativado (Remover)' : 'Permitir Câmera'}
              </button>
            </div>

            {/* Microphone permission card */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0 border border-indigo-100">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-800">Permissão de Microfone</h4>
                  <p className="text-xs text-slate-500 leading-normal mt-0.5">
                    Permite gravar cartinhas na Caixa de Jesus e fazer notas orais no Diário de Gratidão.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={async () => {
                  const currentStatus = !!parent.microphonePermission;
                  let newStatus = !currentStatus;

                  if (newStatus) {
                    try {
                      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                      stream.getTracks().forEach(track => track.stop());
                      newStatus = true;
                    } catch (e) {
                      console.warn("Microphone request denied", e);
                      alert("Para ativar, conceda permissão de microfone ao navegador nas configurações da página.");
                      newStatus = false;
                    }
                  }

                  const updatedParent = {
                    ...parent,
                    microphonePermission: newStatus
                  };
                  onUpdateParent(updatedParent);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  parent.microphonePermission 
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                    : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                }`}
                id="btn-toggle-mic-permission"
              >
                {parent.microphonePermission ? '✅ Ativado (Remover)' : 'Permitir Microfone'}
              </button>
            </div>

            {/* Privacy Shield Policy Note */}
            <div className="p-4 bg-purple-50/40 border border-purple-100 rounded-2xl text-xs text-purple-900 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-purple-850">
                <Lock className="w-4 h-4 text-purple-600" />
                <span>Compromisso Pequenos Discípulos de Privacidade:</span>
              </div>
              <p className="leading-relaxed text-slate-600">
                1. Os logs orais e fotografias são guardados nos servidores do Google Firestore unicamente atrelados à sua conta parental protegida.<br />
                2. Nenhuma gravação de áudio ou foto é compartilhada ou vendida de qualquer maneira fora dos observadores da família de escolha.<br />
                3. Você mantém total controle de desativar estes parâmetros permanentemente a qualquer momento neste painel.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 6. MINHA CONTA */}
      {activeSubTab === 'minha_conta' && (
        <div className="space-y-6" id="my-account-panel">
          <div className="space-y-1">
            <h3 className="text-xl font-serif text-slate-800">Minha Conta</h3>
            <p className="text-xs text-slate-400">Gerencie as informações do seu perfil de responsável e opções de exclusão permanente da conta.</p>
          </div>

          <div className="max-w-xl space-y-6">
            {/* Account Info Card */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4" id="account-info-card">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-800">Informações Básicas</h4>
                  <p className="text-xxs text-slate-400">Seus dados cadastrados</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div>
                  <span className="block text-slate-400 font-medium">Nome do Responsável</span>
                  <span className="block font-bold text-slate-700 mt-0.5">{parent.name || 'Não informado'}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-medium">E-mail Cadastrado</span>
                  <span className="block font-bold text-slate-700 mt-0.5 break-all">{parent.email}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-medium">Conta criada em</span>
                  <span className="block font-bold text-slate-700 mt-0.5">
                    {parent.createdAt ? new Date(parent.createdAt).toLocaleDateString('pt-BR') : 'Não informado'}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-400 font-medium font-sans">Status da Assinatura</span>
                  <span className={`inline-block font-sans font-bold mt-1 px-2 py-0.5 rounded-full text-[10px] ${
                    parent.subscriptionStatus === 'active' 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-amber-100 text-amber-850'
                  }`}>
                    {parent.subscriptionStatus === 'active' ? '✨ Ativa / Premium' : '🎈 Período de Teste Gratuito'}
                  </span>
                </div>
                {parent.whatsapp && (
                  <div className="col-span-1 sm:col-span-2 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/70">
                    <span className="block text-slate-500 font-bold text-xxs font-sans uppercase tracking-wider">WhatsApp Confirmado</span>
                    <span className="block font-bold text-emerald-700 mt-0.5 text-xs font-mono">✅ {parent.whatsapp}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Danger Zone Card */}
            <div className="bg-red-50/50 border border-red-150 rounded-3xl p-6 space-y-4" id="danger-zone-card">
              <div className="flex items-center gap-3 pb-3 border-b border-red-100">
                <div className="w-10 h-10 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 shrink-0">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-red-600">Zona de Perigo</h4>
                  <p className="text-xxs text-red-500 font-medium">Ações irreversíveis para a sua conta e dados</p>
                </div>
              </div>

              {deleteStep === 0 && (
                <div className="space-y-3" id="delete-step-0">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Ao excluir sua conta, todos os perfis dos seus filhos, conquistas, medalhas, áudios e progresso pedagógico do aplicativo serão deletados permanentemente de nossos servidores. Esta ação não poderá ser desfeita.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDeleteStep(1)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                    id="btn-start-delete-account"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Excluir Minha Conta Permanentemente</span>
                  </button>
                </div>
              )}

              {deleteStep === 1 && (
                <div className="space-y-4 bg-white border border-red-100 rounded-2xl p-4 md:p-5" id="delete-step-1">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest block font-mono">Confirmação Passo 1 de 2</span>
                    <h5 className="font-sans font-bold text-xs text-slate-800">⚠️ Tem certeza absoluta que deseja prosseguir?</h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">
                    Todos os registros associados ao seu e-mail <strong>{parent.email}</strong> serão apagados imediatamente de forma irrecuperável. 
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setDeleteStep(2)}
                      className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                      id="btn-confirm-delete-step-1"
                    >
                      Sim, tenho certeza e quero prosseguir
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteStep(0);
                        setDeleteConfirmText('');
                      }}
                      className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      id="btn-cancel-delete-step-1"
                    >
                      Cancelar e Voltar
                    </button>
                  </div>
                </div>
              )}

              {deleteStep === 2 && (
                <div className="space-y-4 bg-white border border-red-200 rounded-2xl p-4 md:p-5" id="delete-step-2">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest block font-mono">Confirmação Passo 2 de 2</span>
                    <h5 className="font-sans font-bold text-xs text-slate-800">🔒 Confirmação de Segurança Adicional</h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">
                    Para confirmar a exclusão e evitar cliques acidentais, digite exatamente a palavra <strong className="text-red-600 bg-red-50/50 px-1.5 py-0.5 rounded border border-red-200 select-all font-mono">EXCLUIR</strong> no campo abaixo:
                  </p>
                  
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={deleteConfirmText}
                      onChange={(e) => setDeleteConfirmText(e.target.value)}
                      placeholder="Digite 'EXCLUIR' para confirmar"
                      className="w-full max-w-xs px-3.5 py-2 rounded-xl text-xs border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/35 focus:border-red-500 uppercase tracking-wide font-mono"
                      id="input-delete-account-confirm"
                    />

                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        type="button"
                        disabled={deleteConfirmText !== 'EXCLUIR' || isDeleting}
                        onClick={async () => {
                          if (deleteConfirmText !== 'EXCLUIR') return;
                          setIsDeleting(true);
                          try {
                            if (onDeleteAccount) {
                              await onDeleteAccount();
                            } else {
                              // Local fallback in case prop wasn't bound
                              localStorage.clear();
                              window.location.reload();
                            }
                          } catch (err) {
                            console.error("Account deletion failed", err);
                          } finally {
                            setIsDeleting(false);
                          }
                        }}
                        className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                          deleteConfirmText === 'EXCLUIR' && !isDeleting
                            ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-100 hover:opacity-95 cursor-pointer'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                        }`}
                        id="btn-confirm-delete-step-2"
                      >
                        {isDeleting ? 'Apagando Conta...' : '⚠️ Excluir Permanentemente Agora'}
                      </button>
                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => {
                          setDeleteStep(0);
                          setDeleteConfirmText('');
                        }}
                        className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                        id="btn-cancel-delete-step-2"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 7. TERMOS & PRIVACIDADE (LGPD AND GOOGLE INFRASTRUCTURE PROTECTION) */}
      {activeSubTab === 'termos' && (
        <div className="space-y-6" id="terms-and-privacy-panel animate-in fade-in-50 duration-200">
          <div className="space-y-1">
            <h3 className="text-xl font-serif text-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-5.5 h-5.5 text-indigo-600" />
              <span>Termos de Uso & Política de Privacidade</span>
            </h3>
            <p className="text-xs text-slate-450 leading-relaxed">
              Consulte como seus dados e os dados de seus filhos são protegidos de acordo com a legislação brasileira (LGPD) e salvaguardados sob a tecnologia corporativa do Google.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Left Column - Legal and Security Badges */}
            <div className="space-y-5 md:col-span-1">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4" id="badge-compliance-card">
                <h4 className="font-sans font-bold text-xs text-slate-700 tracking-wide uppercase">Garantias de Segurança</h4>
                
                <div className="space-y-3.5">
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-slate-800">Conformidade LGPD</span>
                      <p className="text-[10px] text-slate-500 leading-tight">Totalmente adaptado à Lei nº 13.709/2018 para o tratamento de dados de menores.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-slate-800">Infraestrutura Google</span>
                      <p className="text-[10px] text-slate-500 leading-tight">Hospedado no Google Cloud Platform com isolamento em nível de container.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-slate-800">Cuidado Parental</span>
                      <p className="text-[10px] text-slate-500 leading-tight">Acesso estrito e exclusivo aos pais através de chaves de segurança e autenticação.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-450 font-mono">
                  <span>Última atualização:</span>
                  <span className="font-bold">Junho de 2026</span>
                </div>
              </div>

              {/* Extra Security Info card */}
              <div className="bg-gradient-to-tr from-violet-50/40 to-indigo-50/50 border border-indigo-100/50 rounded-2xl p-5 space-y-3">
                <span className="inline-block px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[9px] font-bold uppercase font-mono">Criptografia Ativa</span>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Todos os dados de progresso pedagógico e histórias são transmitidos sob protocolo de segurança <strong>TLS 1.3</strong> com criptografia de ponta a ponta em repouso nos discos do Google Firebase.
                </p>
              </div>
            </div>

            {/* Right/Main Column - Document Text */}
            <div className="md:col-span-2 bg-slate-50/40 border border-slate-100 rounded-3xl p-6 md:p-8 space-y-6 max-h-[550px] overflow-y-auto font-sans" id="legal-terms-scroller">
              
              <div className="space-y-2">
                <span className="text-[9px] font-bold text-indigo-650 bg-indigo-50 px-2 py-0.5 rounded-md uppercase tracking-wider font-mono">Documentação de Governança de Dados</span>
                <h4 className="text-base font-bold text-slate-800 font-serif">Termos de Compromisso e Tratamento de Dados do "Pequenos Discípulos"</h4>
              </div>

              <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
                
                {/* Section 1 */}
                <div className="space-y-1.5 pb-3 border-b border-slate-100/60">
                  <h5 className="font-bold text-slate-850 text-xs">1. Base Legal e Consentimento Parental (LGPD - Art. 14)</h5>
                  <p>
                    Em estrita observância ao <strong>Artigo 14 da Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</strong>, que regula especificamente o tratamento de dados pessoais de crianças e adolescentes, declaramos que o aplicativo <strong>Pequenos Discípulos</strong> realiza toda a coleta e processamento de informações voltadas ao menor mediante o consentimento livre, específico e explicitado do responsável legal.
                  </p>
                  <p className="pl-3 border-l-2 border-indigo-400 text-slate-500 italic">
                    "O tratamento de dados pessoais de crianças deverá ser realizado com o consentimento específico e em destaque dado por pelo menos um dos pais ou pelo responsável legal." (LGPD Art. 14, § 1º)
                  </p>
                </div>

                {/* Section 2 */}
                <div className="space-y-1.5 pb-3 border-b border-slate-100/60">
                  <h5 className="font-bold text-slate-850 text-xs">2. Armazenamento Seguro sob Infraestrutura Google Cloud</h5>
                  <p>
                    O ecossistema do <strong>Pequenos Discípulos</strong> é fundamentado na infraestrutura de nuvem líder de mercado: a **Google Cloud Platform (GCP)**. Nenhuma informação é guardada de forma insegura:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-550">
                    <li><strong>Google Cloud Firebase Firestore:</strong> Nosso banco de dados principal de alta performance protege todas as informações estruturadas de medalhas, trilhas bíblicas e checklists através de isolated Firestore Security Rules orientadas a proprietários.</li>
                    <li><strong>Google Cloud Storage:</strong> Áudios gravados na Caixa de Jesus e fotos das crianças para avatares são enviados para buckets isolados com criptografia padrão <strong>AES-256</strong>.</li>
                    <li><strong>Google Cloud Run:</strong> Toda a lógica transacional é executada em contêineres privados gerenciados pelo Google, impedindo invasões laterais e assegurando alta disponibilidade e isolamento.</li>
                  </ul>
                </div>

                {/* Section 3 */}
                <div className="space-y-1.5 pb-3 border-b border-slate-100/60">
                  <h5 className="font-bold text-slate-850 text-xs">3. Diretrizes de Coleta e Finalidade</h5>
                  <p>
                    Coletamos dados estritamente relevantes para potencializar a educação cristã das crianças:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-550">
                    <li><strong>Dados do Responsável:</strong> Nome completo, e-mail de autenticação e telefone de contato (WhatsApp). Utilizados para as comunicações de cobrança, boletins de trilhas completadas e suporte personalizado.</li>
                    <li><strong>Dados das Crianças:</strong> Nome/apelido fictício opcional, idade e avatares visuais. Utilizados exclusivamente para personalizar a faixa etária do Quiz Bíblico e gerar um visual gamificado interativo.</li>
                    <li><strong>Áudios e Mídias (Câmera e Microfone):</strong> Usados em tempo real de forma opcional para que a criança grave as orações da "Caixa de Jesus" ou tire fotos de perfil. O responsável possui o controle a qualquer momento para desativar as permissões de acesso ao hardware do dispositivo.</li>
                  </ul>
                </div>

                {/* Section 4 */}
                <div className="space-y-1.5 pb-3 border-b border-slate-100/60">
                  <h5 className="font-bold text-slate-850 text-xs">4.Direitos do Usuário (Artigo 18 da LGPD)</h5>
                  <p>
                    Você, como detentor dos dados e responsável legal, retém os direitos absolutos previstos no <strong>Artigo 18 da LGPD</strong>:
                  </p>
                  <ul className="list-decimal pl-5 space-y-1 mt-1 text-slate-550">
                    <li><strong>Confirmação e Acesso:</strong> Verificar a existência de tratamento e acessar os relatórios a qualquer momento.</li>
                    <li><strong>Correção:</strong> Editar dados de perfil incompletos ou inexatos através da seção "Minha Conta".</li>
                    <li><strong>Eliminação e Portabilidade:</strong> Eliminar integralmente os dados pessoais tratados. O Pequenos Discípulos viabiliza isso através do botão de exclusão permanente em dois fatores nesta ferramenta de configurações.</li>
                  </ul>
                </div>

                {/* Section 5 */}
                <div className="space-y-1.5 shadow-inner p-3.5 bg-indigo-50/20 border border-indigo-100/30 rounded-xl">
                  <p className="font-semibold text-slate-800 text-[11px] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Compromisso e Transparência Pequenos Discípulos</span>
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-normal">
                    Reafirmamos o compromisso de que os Pequenos Discípulos <strong>NUNCA comercializam ou vendem inteligência, registros cadastrais, fotos ou áudios gravados pelas crianças</strong> a quaisquer agências de publicidade ou terceiros. Nosso principal propósito é estritamente de acompanhamento familiar, espiritual e pedagógico cristão seguro.
                  </p>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* 8. CARIDADE & COMPROMISSO SOCIAL COOPERATIVO DE 50% */}
      {activeSubTab === 'caridade' && (
        <div className="space-y-8 animate-in fade-in-50 duration-200 max-w-3xl mx-auto py-2 px-1" id="charity-social-impact-panel">
          
          {/* Header row */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-50 text-rose-550 shadow-sm border border-rose-100 mb-1">
              <Heart className="w-6 h-6 text-rose-500 animate-pulse" />
            </div>
            <h3 className="text-2xl font-serif text-slate-800 font-extrabold tracking-tight">
              Compromisso Pequenos Discípulos de Caridade
            </h3>
            <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">
              Acreditamos que a fé se manifesta em ações de amor. Descubra como cada assinatura ampara e transforma a realidade de crianças em situação de vulnerabilidade extrema com total clareza e transparência.
            </p>
          </div>

          {/* Social Split Visual Impact Flow - Beautiful Desktop & Mobile Responsive Flow */}
          <div className="bg-white rounded-3xl border border-rose-100/80 shadow-lg shadow-rose-50/40 p-6 md:p-8 space-y-6 relative overflow-hidden" id="charity-main-flow-card">
            
            {/* Top Glow bar */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-600 animate-pulse"></div>

            <div className="text-center space-y-1">
              <span className="text-[10px] font-mono font-extrabold tracking-widest text-rose-600 uppercase bg-rose-50 px-3 py-1 rounded-full inline-block">
                Ação Social Transparente de Fé
              </span>
              <h4 className="font-serif text-lg md:text-xl font-extrabold text-slate-850 pt-1">
                De onde vem e para onde vai o carinho?
              </h4>
            </div>

            {/* Split Flow Container */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 bg-slate-50/50 rounded-2xl p-5 md:p-6 border border-slate-100 relative">
              
              {/* Box 1: Plan Value */}
              <div className="w-full md:w-[42%] text-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2 flex flex-col items-center justify-center">
                <span className="text-2xl">⭐</span>
                <span className="text-[11px] font-sans font-extrabold text-slate-500 uppercase tracking-widest">Plano Mensal Premium</span>
                <p className="font-mono text-2xl font-bold text-slate-850">R$ 49,90</p>
                <p className="text-[10px] text-slate-400">Investimento total no crescimento espiritual do seu pequeno</p>
              </div>

              {/* Connector: Arrow / Indicator */}
              <div className="flex flex-col items-center justify-center gap-1 shrink-0 z-10 w-full md:w-auto">
                <div className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-rose-500 text-white font-bold text-sm shadow-md animate-bounce">
                  🎁
                </div>
                <div className="bg-gradient-to-r from-rose-500 to-indigo-600 text-white text-[9px] font-bold font-sans uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm text-center">
                  50% Destinado a Caridade
                </div>
                <div className="h-4 w-0.5 bg-gradient-to-b from-rose-450 to-indigo-500 md:hidden animate-pulse"></div>
              </div>

              {/* Box 2: Donation Value */}
              <div className="w-full md:w-[42%] text-center p-4 bg-white rounded-2xl border border-indigo-100 shadow-md space-y-2 flex flex-col items-center justify-center">
                <span className="text-2xl animate-pulse">🍼</span>
                <span className="text-[11px] font-sans font-extrabold text-indigo-650 uppercase tracking-widest">Meta de Caridade Convertida</span>
                <p className="font-mono text-2xl font-extrabold text-indigo-700">R$ 24,95</p>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Convertidos diretamente para nutrição, roupas, leites especiais e amparo de menores em vulnerabilidade crítica.
                </p>
              </div>

            </div>

            {/* Quote Block inside Card */}
            <div className="pt-4 border-t border-slate-100 text-center max-w-xl mx-auto">
              <p className="text-xs text-slate-600 italic font-serif leading-relaxed">
                "Dai e ser-vos-á dado; boa medida, recalcada, sacudida e transbordante."
              </p>
              <strong className="block text-[11px] text-slate-500 font-sans mt-1.5 uppercase tracking-wider">— Evangelho de Lucas 6:38</strong>
            </div>

          </div>



        </div>
      )}

    </div>
  );
}
