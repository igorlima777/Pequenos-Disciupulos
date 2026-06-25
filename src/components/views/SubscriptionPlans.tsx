import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Check, Heart, ShieldCheck, HelpCircle, Gift, 
  Landmark, CreditCard, ChevronRight, Coins, Smile, Award 
} from 'lucide-react';
import { ParentProfile } from '../../types';

interface SubscriptionPlansProps {
  parent: ParentProfile;
  onUpdateParent: (updated: ParentProfile) => void;
  saveParent: (updated: ParentProfile) => void;
}

export default function SubscriptionPlans({ parent, onUpdateParent, saveParent }: SubscriptionPlansProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'pix' | 'card' | 'boleto'>('pix');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<'free' | 'premium' | null>(null);
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);
  const [successPlanName, setSuccessPlanName] = useState('');
  const [highlightPremium, setHighlightPremium] = useState(false);

  // Values for charity simulation
  const [showFaq, setShowFaq] = useState<number | null>(null);

  const handleSelectPlan = (plan: 'free' | 'premium') => {
    setCheckoutPlan(plan);
    setIsCheckoutOpen(true);
  };

  const handleConfirmPurchase = () => {
    if (!checkoutPlan) return;

    let updatedParent: ParentProfile;

    if (checkoutPlan === 'free') {
      updatedParent = {
        ...parent,
        subscriptionStatus: 'free_trial',
        trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      };
      setSuccessPlanName('Plano Gratuito (7 dias de teste)');
    } else {
      updatedParent = {
        ...parent,
        subscriptionStatus: 'active',
        // keep old trial time or set free trial to active
      };
      setSuccessPlanName('Plano Premium Vitalício / Mensal');
    }

    onUpdateParent(updatedParent);
    saveParent(updatedParent);
    setIsCheckoutOpen(false);
    
    // Trigger celebration snackbar
    setShowSuccessNotification(true);
    setTimeout(() => {
      setShowSuccessNotification(false);
    }, 5000);
  };

  const faqData = [
    {
      q: "Como funciona a doação de 50% para a caridade?",
      a: "De forma transparente e auditada, metade de cada pagamento do Plano Premium (R$ 24,95 de R$ 49,90) é transferida diretamente para instituições parceiras de acolhimento social, orfanatos e projetos educativos infantis em nossa comunidade. Você recebe informativos de impacto social em seu email cadastrado!"
    },
    {
      q: "O Plano Premium é pagamento único ou mensalidade?",
      a: "Nesta simulação estrutural de checkout, após realizar o pagamento único de R$ 49,90, seu acesso Premium é liberado imediatamente de maneira permanente, garantindo acesso completo a todos os áudios devocionais, histórias, atividades e medalhas para todos os filhos."
    },
    {
      q: "O que acontece ao final dos 7 dias gratuitos do Plano Free?",
      a: "O aplicativo exibirá educadamente uma tela de finalização de testes (Paywall Secundário). Você poderá assinar o Plano Premium a qualquer momento para reativar todos os perfis e carregar o progresso salvo anteriormente sem perda de metas!"
    },
    {
      q: "Posso gerenciar mais de um filho no mesmo plano?",
      a: "Sim! Não há limite de perfis ativos ou cadastrados na plataforma. Tanto o período gratuito quanto o acesso Premium estendem-se a toda a sua família sob a mesma conta parental."
    }
  ];

  return (
    <div className="w-full space-y-8 animate-fade-in" id="subscription-plans-container">
      {/* 1. TRANSPARENCY & IMPACT COMPONENT */}
      <div className="max-w-4xl mx-auto bg-gradient-to-br from-emerald-50/70 to-teal-50/90 border border-emerald-100/80 rounded-[2.5rem] p-6 md:p-8">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            <span>Transparência Real de Amparo às Crianças</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-slate-800">Seu plano Premium alimenta e educa!</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ao assinar o Plano Premium para seu pequeno, você está doando espontaneamente <strong>50% (R$ 24,95)</strong> do valor de cadastro. Nós reinvestimos este valor integralmente em materiais didáticos bíblicos, cestas básicas de nutrição e apoio socioeducativo a orfanatos apoiados por nossa rede.
          </p>
        </div>
      </div>

      {/* 2. PLANS PRICING GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
        
        {/* CARD 1: FREE TRIAL */}
        <div className="bg-white border border-slate-150 rounded-[2.5rem] p-6 md:p-8 shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative group overflow-hidden">
          {parent.subscriptionStatus === 'free_trial' && (
            <div className="absolute top-4 right-4 bg-blue-100 text-blue-700 font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-blue-200 select-none">
              Plano de Teste Ativo
            </div>
          )}

          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-3xl">🌱</span>
              <h3 className="text-xl font-serif font-bold text-slate-850">Plano Free Trial</h3>
              <p className="text-xs text-slate-400">Excelente para experimentar a rotina de amor e preces da nossa plataforma em família.</p>
            </div>

            <div className="flex items-baseline gap-1.5 py-4 border-y border-slate-50">
              <span className="text-3xl font-bold font-sans text-slate-800">Grátis</span>
              <span className="text-xs text-slate-400 font-bold font-sans">/ 7 dias completos</span>
            </div>

            {/* List features */}
            <ul className="space-y-3.5">
              {[
                "Acesso a todas as Histórias Bíblicas",
                "Devocionais diários de boas ações",
                "Cadastrar múltiplos perfis de filhos",
                "Cartinhas digitais para Jesus inclusas",
                "Acompanhamento da Vitrine de Medalhas",
                "Sem cobrança automática prévia"
              ].map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-600">
                  <div className="w-4.5 h-4.5 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shrink-0">
                    <Check className="w-3 h-3 text-slate-400 font-bold" />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8">
            <button
              onClick={() => {
                if (parent.subscriptionStatus === 'free_trial') {
                  setHighlightPremium(true);
                  const premiumBtn = document.getElementById('btn-select-premium-plan');
                  if (premiumBtn) {
                    premiumBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                  setTimeout(() => setHighlightPremium(false), 2000);
                } else {
                  handleSelectPlan('free');
                }
              }}
              className={`w-full py-3.5 rounded-full font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2.5 cursor-pointer ${
                parent.subscriptionStatus === 'free_trial'
                  ? 'bg-slate-100 text-slate-500 shadow-none border border-slate-200 hover:bg-slate-200'
                  : 'bg-slate-800 hover:bg-slate-900 text-white shadow-slate-100'
              }`}
              id="btn-select-free-trial"
            >
              <span>{parent.subscriptionStatus === 'free_trial' ? 'Você está com Plano Free ativo' : 'Ativar 7 Dias de Testes'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CARD 2: PREMIUM LIFE-IMPACT */}
        <motion.div
          animate={highlightPremium ? {
            scale: [1, 1.05, 0.98, 1.03, 1],
            rotate: [0, 1.5, -1.5, 1.5, 0],
            boxShadow: [
              "0px 20px 25px -5px rgba(147, 51, 234, 0.1)",
              "0px 25px 35px -5px rgba(147, 51, 234, 0.35)",
              "0px 20px 25px -5px rgba(147, 51, 234, 0.1)"
            ]
          } : {}}
          transition={{ duration: 1, ease: "easeInOut" }}
          className={`bg-white border-2 rounded-[2.5rem] p-6 md:p-8 flex flex-col justify-between relative group overflow-hidden transition-all ${
            highlightPremium ? 'border-purple-600 ring-4 ring-purple-500/20' : 'border-purple-500/80'
          } shadow-xl hover:shadow-2xl`}
        >
          
          {/* Top highlight bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-500 via-rose-500 to-amber-500 animate-pulse"></div>

          <div className="absolute top-4 right-4 bg-gradient-to-r from-rose to-purple-600 text-white font-bold text-[10px] uppercase tracking-widest px-3.5 py-1 rounded-full shadow-sm select-none">
            Mais Recomendado ❤️
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-4xl">👑</span>
              <h3 className="text-xl font-serif font-bold text-slate-850 flex items-center gap-2">
                <span>Plano Premium</span>
                <Sparkles className="w-4.5 h-4.5 text-amber-400 animate-bounce" />
              </h3>
              <p className="text-xs text-slate-500">Desenvolvimento de virtudes sem barreiras ajudando de verdade causas de caridade infantil.</p>
            </div>

            <div className="py-4 border-y border-purple-50/60">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black font-sans text-purple-900">R$ 49,90</span>
                <span className="text-xs text-slate-400 font-bold font-sans">pagamento único</span>
              </div>
              <div className="bg-emerald-50 text-emerald-700/90 text-[10px] font-bold py-1.5 px-3 rounded-xl mt-2 inline-flex items-center gap-1.5 border border-emerald-100 select-none">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
                <span>R$ 24,95 revertidos para Amparo Social das Crianças</span>
              </div>
            </div>

            {/* List features with highlighted premium ticks */}
            <ul className="space-y-3.5">
              {[
                "Acesso Total e ilimitado de onde quiser",
                "Áudios musicais de meditação e prece",
                "Apoio a projetos sociais (Doação de 50%)",
                "Selo exclusivo de Colaborador Premium no Perfil",
                "Desbloqueio de todas as Figurinhas Colecionáveis",
                "Mural e Histórico de Cartinhas salvo para sempre",
                "Suporte prioritário e novidades exclusivas"
              ].map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-700">
                  <div className="w-4.5 h-4.5 rounded-full bg-purple-50 flex items-center justify-center border border-purple-100 shrink-0">
                    <Check className="w-3 h-3 text-purple-600 font-bold" />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8">
            <a
              href={`https://wa.me/5535998020608?text=${encodeURIComponent("Olá! Quero comprar o plano premium do aplicativo Pequenos Discículos. Pode me ajudar?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all shadow-md hover:shadow-lg shadow-purple-100 flex items-center justify-center gap-2.5 cursor-pointer"
              id="btn-select-premium-plan"
            >
              <span>Ativar Plano Premium</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </a>
          </div>
        </motion.div>

      </div>

      {/* 4. FAQ / DOUBTS ACORDION */}
      <div className="max-w-2xl mx-auto space-y-4" id="plans-faq-stack">
        <h4 className="text-center font-serif text-lg text-slate-800 font-bold">Dúvidas Frequentes sobre Planos</h4>
        <div className="space-y-2.5">
          {faqData.map((faq, idx) => {
            const isOpen = showFaq === idx;
            return (
              <div 
                key={idx} 
                className="bg-white border border-slate-150/70 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setShowFaq(isOpen ? null : idx)}
                  className="w-full py-4 px-5 text-left flex justify-between items-center text-xs font-bold text-slate-705 text-slate-800 hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <span className="pr-4">{faq.q}</span>
                  <span className="text-purple-600 text-sm font-bold">{isOpen ? '−' : '+'}</span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-50"
                    >
                      <p className="p-5 text-xs text-slate-500 leading-relaxed bg-slate-50/50">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. GORGEOUS SUCCESS POPUP NOTIFICATION (AUTO-DISMISS) */}
      <AnimatePresence>
        {showSuccessNotification && (
          <div className="fixed bottom-6 right-6 z-[130] max-w-sm w-full animate-interactive pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white rounded-3xl p-5 shadow-2xl border border-purple-700 flex gap-4 items-start"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-amber-300 transform scale-110 shrink-0">
                ✨
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-sm font-bold text-white block">Acesso Liberado!</h4>
                <p className="text-[11px] text-purple-200 leading-snug">
                  Seu perfil foi atualizado com sucesso para o <strong>{successPlanName}</strong>! Aproveite todo o conteúdo com os pequenos.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. IMMERSIVE BILLING SIMULATION DIALOG OVERLAY */}
      <AnimatePresence>
        {isCheckoutOpen && checkoutPlan && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[120] flex items-center justify-center p-4 animate-fade-in" id="checkout-modal-overlay">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              className="bg-white rounded-[2.5rem] p-6 md:p-8 max-w-md w-full border border-slate-100 shadow-2xl relative overflow-hidden text-left"
              id="checkout-modal"
            >
              {/* Header colored decoration */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-500 to-rose-500"></div>

              <div className="space-y-6 pt-2 select-none">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                    Garantia de Segurança SSL Simulado
                  </span>
                  <h3 className="font-serif text-lg font-bold text-slate-850 mt-2">Finalizar ativação de cadastro</h3>
                  <p className="text-xs text-slate-400">Você escolheu o {checkoutPlan === 'free' ? 'Plano de Testes Free Trial' : 'Plano Premium de Amor à Infância'}.</p>
                </div>

                {checkoutPlan === 'premium' ? (
                  <div className="space-y-4">
                    {/* Price highlighting */}
                    <div className="bg-purple-50 border border-purple-100 p-4 rounded-3xl flex justify-between items-center">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-purple-700">Acesso Premium</span>
                        <h4 className="font-sans text-lg font-black text-purple-900">R$ 49,90</h4>
                      </div>
                      <div className="text-right text-[10px] text-indigo-700/80 font-bold bg-white px-3 py-1.5 rounded-xl border border-purple-200/50">
                        🎁 R$ 24,95 Caridade
                      </div>
                    </div>

                    {/* Choose Payment Method */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block px-1">Selecione o método de simulação:</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'pix', label: '⚡ Pix', desc: 'Ativação Rápida' },
                          { id: 'card', label: '💳 Cartão', desc: 'Crédito' },
                          { id: 'boleto', label: '📄 boleto', desc: 'Até 2 dias' },
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelectedPaymentMethod(m.id as any)}
                            className={`p-3 rounded-2xl text-center border transition-all cursor-pointer ${
                              selectedPaymentMethod === m.id
                                ? 'border-purple-600 bg-purple-50/50 text-purple-900 shadow-sm'
                                : 'border-slate-100 bg-slate-50 text-slate-650 hover:bg-slate-100 text-slate-500'
                            }`}
                          >
                            <span className="block font-bold text-xs">{m.label}</span>
                            <span className="block text-[8px] text-slate-400 mt-0.5">{m.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Payment interactive display */}
                    <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 text-center space-y-3">
                      {selectedPaymentMethod === 'pix' && (
                        <div className="space-y-2 flex flex-col items-center">
                          <span className="text-2xl">📱</span>
                          <span className="text-[11px] font-sans font-bold text-slate-700">QR Code Pix Simulado pronto!</span>
                          <div className="w-32 h-32 bg-slate-200 border border-slate-300 flex items-center justify-center rounded-xl relative select-none">
                            <div className="absolute inset-2 border-2 border-slate-400 border-dashed rounded-lg flex items-center justify-center text-slate-400 font-mono text-[9px] p-2 leading-tight">
                              Código QR Pix Gerado pelo Applet
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-400">Ativa instantaneamente após a simulação de confirmação!</span>
                        </div>
                      )}

                      {selectedPaymentMethod === 'card' && (
                        <div className="space-y-2 text-left">
                          <label className="text-[9px] font-bold text-slate-450 block uppercase">Dados de pagamento e simulação:</label>
                          <div className="space-y-1.5">
                            <input 
                              type="text" 
                              placeholder="4500 •••• •••• 1234" 
                              disabled 
                              className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl outline-none font-mono text-slate-600"
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <input 
                                type="text" 
                                placeholder="12/29" 
                                disabled 
                                className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl outline-none font-mono text-slate-600"
                              />
                              <input 
                                type="text" 
                                placeholder="CVV ***" 
                                disabled 
                                className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl outline-none font-mono text-slate-600"
                              />
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-450 block leading-snug mt-1">✓ Sandbox ativo de testes. Os dados inseridos acima são apenas uma máscara mock do sistema.</span>
                        </div>
                      )}

                      {selectedPaymentMethod === 'boleto' && (
                        <div className="space-y-1.5 text-center flex flex-col items-center py-2">
                          <span className="text-2xl">📄</span>
                          <span className="text-[11px] font-sans font-bold text-slate-700">Boleto Bancário Simulado</span>
                          <p className="text-[10px] text-slate-400 px-4 leading-relaxed">O código de barras fictício foi gerado. Você pode confirmar clicando no botão abaixo.</p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-105 p-4 rounded-3xl">
                      <span className="text-[10px] font-bold uppercase text-blue-700">Free Trial 7 Dias</span>
                      <h4 className="font-sans text-lg font-black text-blue-900">R$ 0,00</h4>
                      <p className="text-[10px] text-slate-500 mt-1">Desbloqueio de teste temporário sem obrigação de cartão ou Pix.</p>
                    </div>
                  </div>
                )}

                {/* Confirm / Cancel Actions */}
                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => { setIsCheckoutOpen(false); setCheckoutPlan(null); }}
                    className="flex-1 py-3 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-500 text-xs font-bold border border-slate-200 transition-all cursor-pointer text-center"
                  >
                    Voltar
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmPurchase}
                    className="flex-1 py-3 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md cursor-pointer text-center"
                    id="btn-confirm-checkout-simulate"
                  >
                    Confirmar e Ativar ✓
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
