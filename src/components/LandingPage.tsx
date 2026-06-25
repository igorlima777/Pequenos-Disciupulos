import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';
import { 
  Sparkles, Heart, Star, ShieldCheck, Mail, Lock, User, 
  ArrowRight, Check, Compass, AlertCircle, Quote, AlertTriangle, 
  HelpingHand, Award, Users, BookOpen
} from 'lucide-react';

interface LandingPageProps {
  onGoogleLogin: () => Promise<void>;
  onDemoLogin: () => void;
  onEmailLogin: (e: React.FormEvent) => Promise<void>;
  onEmailRegister: (e: React.FormEvent) => Promise<void>;
  loginLoading: boolean;
  errorMessage: string;
  setErrorMessage: (msg: string) => void;
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  registerName: string;
  setRegisterName: (val: string) => void;
  authMode: 'google' | 'email_login' | 'email_register';
  setAuthMode: (val: 'google' | 'email_login' | 'email_register') => void;
}

export default function LandingPage({
  onGoogleLogin,
  onDemoLogin,
  onEmailLogin,
  onEmailRegister,
  loginLoading,
  errorMessage,
  setErrorMessage,
  email,
  setEmail,
  password,
  setPassword,
  registerName,
  setRegisterName,
  authMode,
  setAuthMode
}: LandingPageProps) {
  // Simulator State
  const [simName, setSimName] = useState('');
  const [simAge, setSimAge] = useState('6');
  const [simTheme, setSimTheme] = useState('gratitude');
  const [simLoading, setSimLoading] = useState(false);
  const [simResponse, setSimResponse] = useState<string | null>(null);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simName.trim()) return;

    setSimLoading(true);
    setSimResponse(null);

    try {
      const res = await fetch('/api/gemini/landing-preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childName: simName,
          childAge: simAge,
          theme: simTheme === 'gratitude' ? 'Agradecer a Deus e ao Criador com serenidade pelo dia' :
                 simTheme === 'kindness' ? 'Compartilhar amor, brinquedos e usar palavras doces e suaves' :
                 simTheme === 'fear' ? 'Ter noites calmas sabendo que Jesus e as estrelas cuidam dele com amor' :
                 'Ajudar os outros, ouvir os pais com carinho e respeitar a criação divina'
        })
      });

      if (res.ok) {
        const data = await res.json();
        setSimResponse(data.message);
      } else {
        setSimResponse('Houve um pequeno sopro estelar e as ondas se moveram. Mas imagine: "Querido(a) ' + simName + ', o Criador plantou uma sementinha brilhante no seu peito para você espalhar sorrisos..."');
      }
    } catch (err) {
      console.error(err);
      setSimResponse('A conexão se dispersou nas constelações temporariamente, mas a mensagem é sempre de puro amor: "Jesus te segura pela mão a cada passo..."');
    } finally {
      setSimLoading(false);
    }
  };

  const themesDescription: Record<string, string> = {
    gratitude: 'Cultivar gratidão pelas pequenas dádivas da vida e da criação.',
    kindness: 'Incentivar palavras gentis, doces e partilhar sem ansiedade.',
    fear: 'Dissipar medos noturnos abraçado na luz do Criador e de Jesus.',
    respect: 'Ajudar em casa e ouvir os pais com respeito e harmonia natural.'
  };

  return (
    <div className="min-h-screen bg-[#fbf9fe] text-slate-800 font-sans selection:bg-purple-100 selection:text-purple-900 overflow-hidden relative">
      {/* 1. LUMINOUS COSMIC BACKGROUND EFFECT */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
        {/* Soft elegant stars */}
        <div className="absolute top-[10%] left-[13%] w-2 h-2 bg-yellow-400 rounded-full animate-ping [animation-duration:5s]"></div>
        <div className="absolute top-[25%] right-[18%] w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse [animation-duration:3s]"></div>
        <div className="absolute top-[48%] left-[7%] w-2 h-2 bg-pink-400 rounded-full animate-pulse [animation-duration:6s]"></div>
        <div className="absolute top-[72%] left-[22%] w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping [animation-duration:7s]"></div>
        <div className="absolute top-[62%] right-[12%] w-2 h-2 bg-amber-400 rounded-full animate-pulse [animation-duration:4s]"></div>
        <div className="absolute top-[88%] left-[4%] w-1.5 h-1.5 bg-purple-300 rounded-full opacity-60"></div>
        
        {/* Luminous colorful radial spots to reflect spiritual light */}
        <div className="absolute top-[-5%] left-[30%] w-[550px] h-[550px] bg-purple-200/40 rounded-full filter blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[20%] right-[-5%] w-[450px] h-[450px] bg-pink-200/35 rounded-full filter blur-[130px] pointer-events-none"></div>
        <div className="absolute top-[40%] left-[-10%] w-[350px] h-[350px] bg-amber-100/30 rounded-full filter blur-[100px] pointer-events-none"></div>
      </div>

      {/* 2. NAVIGATION BAR */}
      <header className="border-b border-purple-100/75 bg-white/70 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 p-1 bg-white border border-purple-100 shadow-sm rounded-2xl flex items-center justify-center text-purple-600">
              <Logo className="w-8 h-8 text-purple-600" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold tracking-tight text-slate-900 block">Pequenos Discípulos</span>
              <span className="text-[10px] uppercase tracking-widest font-mono text-purple-600 font-bold">Espiritualidade e Valores Estelares</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="#simulator" className="hidden md:inline-block text-xs font-semibold text-slate-600 hover:text-purple-700 transition-all">
              Testar Simulador
            </a>
            <a href="#pricing" className="hidden md:inline-block text-xs font-semibold text-slate-600 hover:text-purple-700 transition-all">
              Planos e Caridade
            </a>
            <a 
              href="#login-portal" 
              className="px-4 py-2 bg-purple-50 hover:bg-purple-100/80 border border-purple-200 text-purple-700 font-bold text-xs rounded-full shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              Entrar / Cadastrar
            </a>
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 relative z-10 text-center space-y-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 border border-purple-100 rounded-full text-[11px] text-purple-700 font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin [animation-duration:12s]" />
            Um refúgio de paz espiritual fora de telas ansiosas
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-slate-900 tracking-tight leading-[1.1] md:leading-[1.15]"
          >
            Encante a alma do seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-rose to-amber-500 font-bold">filho</span> com a <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-rose to-amber-500 font-bold">luz do Criador</span> e os ensinamentos de Jesus
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xl mx-auto font-sans"
          >
            Substitua o tempo excessivo de telas por um refúgio de paz e verdadeira conexão com o Criador. Um caminho delicado e afetuoso para acalmar mentes ansiosas, guiando o coração do seu pequeno com orações calmas, histórias sublimes e valores eternos.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="#login-portal" 
              className="w-full sm:w-auto px-8 py-4 bg-rose hover:bg-rose-600 hover:scale-[1.02] active:scale-95 text-white font-bold text-sm rounded-full shadow-lg shadow-rose-250 transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Experimentar 7 dias Grátis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#simulator" 
              className="w-full sm:w-auto px-6 py-4 bg-white border border-purple-200 hover:border-purple-300 hover:bg-purple-50/40 text-purple-700 text-sm font-bold rounded-full transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Compass className="w-4 h-4 text-purple-500 animate-spin [animation-duration:20s]" />
              Ver Teste do Simulador
            </a>
          </motion.div>
        </div>

        {/* Floating universe assets view mock (designed for light theme) */}
        <div className="relative max-w-4xl mx-auto pt-8">
          <div className="absolute inset-0 bg-gradient-to-t from-[#fbf9fe] via-transparent to-transparent z-10 pointer-events-none h-full"></div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="rounded-3xl border border-purple-100/80 overflow-hidden p-3 bg-white shadow-xl shadow-purple-100/50"
          >
            <div className="bg-gradient-to-b from-[#fdfcff] to-[#f6f2fe] rounded-2xl p-6 md:p-10 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-purple-100/70 pb-6 text-left">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-rose uppercase tracking-widest block">Espaço da Criança</span>
                  <h3 className="font-serif text-2xl font-bold text-slate-900">Sementeira Cósmica & Práticas Diárias</h3>
                </div>
                <div className="flex gap-2 text-[10px] font-mono text-purple-700">
                  <span className="bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">🛡️ Seguro de Doutrinas</span>
                  <span className="bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">✨ Base de Fé Saudável</span>
                </div>
              </div>

              {/* Grid of features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                <div className="bg-white border border-purple-100/70 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-300 hover:shadow-md transition-all">
                  <span className="text-3xl block mb-3">🎙️</span>
                  <h4 className="text-sm font-bold text-slate-950 mb-2">Caixinha das Preces (Voz)</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Sua criança grava sentimentos, desabafos ou momentos do dia. O sistema acolhe em áudio e gera respostas afetuosas inspiradas no amor fraternal de Jesus Cristo.
                  </p>
                </div>
                
                <div className="bg-white border border-purple-100/70 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-300 hover:shadow-md transition-all">
                  <span className="text-3xl block mb-3">💬</span>
                  <h4 className="text-sm font-bold text-slate-950 mb-2">Amigos de Luz Estrelares</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Diálogos interativos orientados com personagens históricos gentis como Ester, Daniel e Davi, transmitindo princípios de coragem, cuidado e fé divina.
                  </p>
                </div>

                <div className="bg-white border border-purple-100/70 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-300 hover:shadow-md transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-3xl">🧘</span>
                    <Logo className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-950 mb-2">Minutos de Luar Estelar</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Histórias lúdicas de ninar, orações calmas e ruído ambiente de luar cósmico para desacelerar o corpo e mente à noite, preparando um sono reparador.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. PERSUASIVE CORE BENEFITS & MOTHER EXPERIENCES */}
      <section className="bg-white border-y border-purple-100 py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-[10px] font-bold text-rose uppercase tracking-widest block font-mono">O Toque que seu Lar Precisa</span>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 tracking-tight">O papel do Criador na evolução da infância</h2>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-sans">
              A espiritualidade livre de severidade dogmática, mas abundante na essência pacífica de Jesus, é a maior âncora de segurança que sua criança pode receber para a vida inteira.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Graphics */}
            <div className="space-y-6">
              <div className="bg-purple-50/30 border border-purple-100 p-6 rounded-3xl space-y-4 shadow-sm hover:bg-purple-50/50 transition-all">
                <span className="text-2xl">🌱</span>
                <h4 className="font-serif text-lg text-slate-900 font-bold">O amadurecimento terno do seu filho</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Para acalmar dores, comportamentos desafiadores e estresse. Em vez de sermões pesados, a criança se vê como uma estrelinha que emana luz e espalha sementes de bem sob os olhos ternos do Criador.
                </p>
              </div>

              <div className="bg-purple-50/30 border border-purple-100 p-6 rounded-3xl space-y-4 shadow-sm hover:bg-purple-50/50 transition-all">
                <span className="text-2xl">🧸</span>
                <h4 className="font-serif text-lg text-slate-900 font-bold">A segurança moral e relaxamento noturno</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Agitação na hora de dormir e medos do escuro cessam ao aprender rituais poéticos de repouso, compreendendo que Jesus segura as mãos deles através das constelações de amor eterno.
                </p>
              </div>
            </div>

            {/* Right: Persuasive Letter to Moms */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50/50 border border-purple-200/60 rounded-3xl p-8 space-y-6 text-left relative overflow-hidden shadow-md">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full filter blur-xl pointer-events-none"></div>
              <Quote className="w-10 h-10 text-rose opacity-40 animate-pulse" strokeWidth={1.5} />
              
              <h3 className="font-serif text-2xl text-slate-900 font-bold tracking-tight leading-tight">
                "Não pregamos religiões ou doutrinas de barreiras, mas cultivamos o sopro de vida e inteligência divina no olhar deles."
              </h3>
              
              <p className="text-xs text-slate-700 leading-relaxed">
                Nós entendemos como o mundo moderno está acelerado, cansativo e por vezes frio. Competir com jogos hiper-estimulantes e telas viciantes requer criatividade extraordinária. 
              </p>
              
              <p className="text-xs text-slate-700 leading-relaxed">
                O app <strong>Pequenos Discípulos</strong> abre uma sementeira em seu lar. Atuamos puramente na espiritualidade elevada. Auxiliamos você, mamãe carinhosa, a ser a maior mentora do espírito do seu pequeno através de diálogo de paz, oração e metáforas tocantes.
              </p>

              <div className="flex items-center gap-3.5 pt-4 border-t border-purple-100">
                <div className="w-10 h-10 rounded-full bg-rose/10 border border-rose/20 flex items-center justify-center font-bold text-rose">
                  M
                </div>
                <div>
                  <h5 className="font-bold text-xs text-slate-900">Mães Unidades na Espiritualidade</h5>
                  <span className="text-[10px] text-purple-600 font-mono font-bold">Amparo, Psicologia & Fé Universal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE LIVE EXPERIENTIAL SIMULATOR */}
      <section id="simulator" className="py-20 max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-white border border-purple-100 rounded-3xl p-6 md:p-12 space-y-10 shadow-xl shadow-purple-50/60">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-150 px-3 py-1 rounded-full uppercase tracking-wider inline-block font-mono">
              Teste o Simulador Interativo
            </span>
            <h2 className="text-3xl font-serif text-slate-900 tracking-tight">Crie seu primeiro aprendizado cósmico</h2>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              Diga-nos o nome e idade do seu filho e escolha uma virtude de amor divino. Sintonizaremos uma mensagem espiritual estimulante para você ler para ele ou ela hoje mesmo!
            </p>
          </div>

          <form onSubmit={handleSimulate} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end text-left">
            <div className="md:col-span-4 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 pl-1 block font-sans">Nome do seu Filho(a)</label>
              <input
                type="text"
                value={simName}
                onChange={e => setSimName(e.target.value)}
                placeholder="Ex: Pedro, Melissa..."
                required
                className="w-full rounded-2xl bg-slate-50 border border-purple-100 p-3.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-rose focus:bg-white transition-all shadow-inner"
              />
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 pl-1 block font-sans">Idade em Luz</label>
              <select
                value={simAge}
                onChange={e => setSimAge(e.target.value)}
                className="w-full rounded-2xl bg-slate-50 border border-purple-100 p-3.5 text-xs text-slate-800 focus:outline-none focus:border-rose focus:bg-white transition-all cursor-pointer shadow-inner"
              >
                {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(age => (
                  <option key={age} value={age}>{age} anos</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-5 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 pl-1 block font-sans">Escolher Valor Celestial</label>
              <div className="flex gap-2">
                <select
                  value={simTheme}
                  onChange={e => setSimTheme(e.target.value)}
                  className="flex-1 rounded-2xl bg-slate-50 border border-purple-100 p-3.5 text-xs text-slate-800 focus:outline-none focus:border-rose focus:bg-white transition-all cursor-pointer shadow-inner"
                >
                  <option value="gratitude">Agradecimento e Contentamento</option>
                  <option value="kindness">Gentileza na Partilha</option>
                  <option value="fear">Superação de Temores Noturnos</option>
                  <option value="respect">Respeito e Silêncio Divino</option>
                </select>
                
                <button
                  type="submit"
                  disabled={simLoading || !simName.trim()}
                  className="px-6 py-3.5 bg-rose hover:bg-rose-600 disabled:opacity-50 text-white font-bold text-xs rounded-2xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer h-full"
                >
                  {simLoading ? 'Tecendo...' : 'Criar ✨'}
                </button>
              </div>
            </div>
          </form>

          {/* Result view */}
          <AnimatePresence mode="wait">
            {simResponse && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-purple-50/40 border border-purple-100/85 p-6 rounded-2xl text-left space-y-4 relative overflow-hidden"
              >
                <div className="flex justify-between items-center text-[10px] text-purple-700 border-b border-purple-100 pb-2">
                  <span className="flex items-center gap-1 font-mono font-bold">
                    🚀 CONEXÃO SEMENTEIRA DE {simName ? simName.toUpperCase() : "LUZ"} ({simAge} ANOS)
                  </span>
                  <span className="font-mono bg-purple-100 px-2.5 py-0.5 rounded-full font-bold">
                    Tema: {simTheme === 'gratitude' ? 'Gratidão' : simTheme === 'kindness' ? 'Gentileza' : simTheme === 'fear' ? 'Sono de Paz' : 'Respeito'}
                  </span>
                </div>

                <div className="text-slate-800 text-sm italic font-serif leading-relaxed font-semibold space-y-1 pl-4 border-l-4 border-rose py-1">
                  <p className="whitespace-pre-line text-slate-800 font-serif">"{simResponse}"</p>
                </div>

                <div className="text-[10px] text-slate-500 pl-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <span>Ensinamento pacífico focado nas virtudes de Jesus e no amor do Criador</span>
                  <a href="#login-portal" className="text-xs text-rose font-bold hover:underline flex items-center gap-1">
                    Guardar no baú real do seu filho(a) →
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-[11px] text-center text-slate-550 font-mono tracking-wide leading-relaxed">
            *Nossos algoritmos usam a mais carinhosa inteligência para sintonizar corações. No app, ao se cadastrar, você tem relatórios de sentimentos, gravação e personalização total em banco de dados seguro da sua família.
          </p>
        </div>
      </section>

      {/* 6. TRANSPARENT PRICING & SOCIAL CHARITY GOAL */}
      <section id="pricing" className="py-20 bg-[#f6f2fe] border-t border-purple-100 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-[10px] font-bold text-rose uppercase tracking-widest block font-mono">Assinaturas e Propósito</span>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 tracking-tight">O bem compartilhado com quem mais necessita</h2>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              Ao assinar o Pequenos Discípulos, você acolhe o desenvolvimento espiritual leve do seu filho e ajuda diretamente no amparo a crianças de creches voluntárias e orfanatos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free Trial Panel */}
            <div className="bg-white border border-purple-200/80 rounded-3xl p-8 flex flex-col justify-between hover:border-purple-300 transition-all space-y-8 text-left relative overflow-hidden shadow-sm">
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-widest bg-purple-50 text-purple-700 font-bold border border-purple-100 px-2.5 py-1 rounded-full font-mono inline-block">
                  Período Experimental
                </span>
                <h3 className="font-serif text-2xl text-slate-900 font-bold">7 Dias Gratuitos</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Acesso inicial completo às histórias, diálogos com heróis bíblicos, gravação de oração espontânea e acompanhamento diário com ferramentas básicas.
                </p>

                <div className="border-t border-purple-100 pt-4 space-y-2">
                  {['1 perfil infantil ativo', 'Amigos bíblicos básicos', 'Geração de preces diárias limitada', 'Painel de acompanhamento materno'].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-serif text-3xl font-bold text-slate-900 mb-4">R$ 0,00 <span className="text-xs font-sans font-normal text-slate-500">/ trial de 7 dias</span></p>
                <a 
                  href="#login-portal" 
                  className="block w-full py-3.5 bg-purple-50 hover:bg-purple-100 text-center text-xs font-bold text-purple-700 rounded-full border border-purple-200 transition-all shadow-sm"
                >
                  Experimentar Gratuitamente
                </a>
              </div>
            </div>

            {/* Premium Panel */}
            <div className="bg-white border-2 border-rose rounded-3xl p-8 flex flex-col justify-between hover:scale-[1.01] transition-all space-y-8 text-left relative overflow-hidden shadow-xl shadow-rose-100/50">
              <div className="absolute top-0 right-0 bg-rose text-white text-[9px] font-mono font-bold tracking-widest px-4 py-1 rounded-bl-xl uppercase">
                💖 Impacto Social
              </div>

              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-widest bg-rose-50 text-rose font-bold border border-rose-150 px-2.5 py-1 rounded-full font-mono inline-block">
                  Sementeira Constelação Real
                </span>
                <h3 className="font-serif text-2xl text-slate-900 font-bold">União Solidária</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Acesso ilimitado, respostas rápidas baseadas em inteligência estelar, histórico consolidado persistido eletronicamente e novas frentes pastorais e pedagógicas.
                </p>

                <div className="border-t border-purple-100 pt-4 space-y-2">
                  {['Multi-perfis estendidos (até 3 crianças)', 'Geração cósmica de conselhos ilimitados', 'Chat estelar bíblico completo avançado', 'Relatório pedagógico de sentimentos por e-mail', '🎁 50% revertido diretamente para projetos sociais de caridade'].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-800">
                      <Check className="w-4 h-4 text-rose" />
                      <strong>{feature}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <p className="font-serif text-3xl font-bold text-rose">R$ 49,90 <span className="text-xs font-sans font-normal text-slate-500">/ mensal</span></p>
                  <p className="text-[10.5px] text-purple-900 font-mono mt-1.5 flex items-start gap-1 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
                    💖 <strong>R$ 24,95</strong> de cada assinatura vão diretamente para abrigos e alimentos infantis carentes sob nossa constante prestação de contas!
                  </p>
                </div>
                <a 
                  href="#login-portal" 
                  className="block w-full py-4 bg-rose hover:bg-rose-600 text-center text-xs font-bold text-white rounded-full shadow-lg shadow-rose-250 transition-all cursor-pointer"
                >
                  Cadastrar & Doar Espiritualidade
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HIGH-CONVERTING AUTH PORTAL PANEL */}
      <section id="login-portal" className="py-20 max-w-7xl mx-auto px-6 relative z-10 border-t border-purple-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          {/* Left instructions block */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-[10px] font-bold text-purple-700 uppercase tracking-widest block font-mono">Espaço Seguro</span>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 tracking-tight leading-tight animate-pulse">
              Junte-se à nossa Constelação de Luz
            </h2>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              Sintonize no painel familiar. Seu login é encriptado de ponta a ponta. Todas as orações espontâneas, monitoramento e sentimentos estão sob rigoroso sigilo no banco de dados Firebase Production da sua família do app Pequenos Discípulos.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-rose flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-sm text-slate-900">Segurança de Dados Respeitosa</h5>
                  <p className="text-[11px] text-slate-600 leading-normal">Seus filhos nunca estão expostos. Você controla, ouve tudo e aconselha na paz do Senhor e do Criador.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <HelpingHand className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-sm text-slate-900">Transparência em Filantropia</h5>
                  <p className="text-[11px] text-slate-600 leading-normal">Comprovantes mensais de caridade entregues de forma acessível diretamente no seu e-mail cadastrado.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right actual register block */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-purple-100/90 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl relative">
              <div className="absolute top-2 right-4 text-[9px] font-bold bg-rose/10 text-rose px-2.5 py-0.5 rounded-full animate-pulse">
                Modo Produção Ativo
              </div>
              
              <div className="text-center space-y-1.5">
                <h3 className="font-serif text-xl font-bold text-slate-900">
                  Sintonizar Cadastro
                </h3>
                <p className="text-xs text-slate-500">
                  Acesso rápido e seguro para o seu lar
                </p>
              </div>

              {errorMessage && (
                <div className="text-xs text-rose bg-rose-50/70 border border-rose-100/50 p-3 rounded-xl font-medium text-left flex gap-1.5 items-start">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="space-y-4">
                <div className="p-4 bg-purple-50/40 border border-purple-100 rounded-2xl text-left text-xs text-slate-600 leading-relaxed text-center space-y-1.5 flex flex-col items-center justify-center">
                  <Logo className="w-10 h-10 text-purple-600 mb-1" />
                  <p className="font-bold text-purple-900">Entrar instantaneamente</p>
                  <p className="text-[10px] text-slate-500">Sem senhas adicionais. Autenticação rápida e garantida pelo Google.</p>
                </div>

                <button
                  type="button"
                  onClick={onGoogleLogin}
                  disabled={loginLoading}
                  className="w-full py-3 px-4 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-3 transition-all tracking-wide disabled:opacity-50 cursor-pointer shadow-sm hover:border-purple-300"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.08H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.92l2.85-2.22.81-.6z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.08l3.66 2.84c.87-2.6 3.3-4.54 6.16-4.54z" fill="#EA4335" />
                  </svg>
                  <span>{loginLoading ? 'Conectando ao Google...' : 'Continuar com o Google'}</span>
                </button>

                <button
                  type="button"
                  onClick={onDemoLogin}
                  className="w-full text-xs text-rose font-bold hover:underline block mx-auto py-1 focus:outline-none transition-all cursor-pointer text-center"
                >
                  🔒 Entrar como Visitante (Avaliação Rápida Imediata)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="border-t border-purple-100 bg-[#f8f6fd] py-12 relative z-10 text-center">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-left">
              <div className="w-11 h-11 p-1 bg-white border border-purple-100 shadow-sm rounded-xl flex items-center justify-center text-purple-600">
                <Logo className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <span className="font-serif text-base font-bold text-slate-950 block">Pequenos Discípulos</span>
                <p className="text-[11px] text-slate-500">Cultivando a espiritualidade pura, lúdica e afetuosa.</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 max-w-sm text-center md:text-right leading-relaxed font-sans">
              *Transparência auditada: A doação filantrópica de 50% dos lucros líquidos é entregue de forma semestral aos lares cadastrados e auditores parceiros da comunidade.
            </p>
          </div>

          <div className="border-t border-purple-100/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
            <span>© 2026 Pequenos Discípulos. Atuando com Jesus e o Criador em Amor Celestial.</span>
            <div className="flex gap-4">
              <a href="#simulator" className="hover:text-purple-700">Privacidade</a>
              <a href="#pricing" className="hover:text-purple-700">Termos de Luz</a>
              <a href="#login-portal" className="hover:text-rose">Produção</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
