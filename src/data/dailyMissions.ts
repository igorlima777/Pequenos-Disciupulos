export interface MissionItem {
  id: string;
  emoji: string;
  title: string;
  description: string;
  xpWorth: number;
  badgeName: string;
  colorTheme: {
    bg: string;
    border: string;
    text: string;
    accent: string;
    badgeBg: string;
  };
}

const missions0to3: MissionItem[] = [
  {
    id: "m03-1",
    emoji: "🧸",
    title: "Missão Guardião dos Brinquedos",
    description: "Guardar pelo menos um brinquedo macio na caixa junto com o papai ou a mamãe agradecendo pela diversão do dia!",
    xpWorth: 15,
    badgeName: "Ajudante Mirim",
    colorTheme: { bg: "bg-amber-50/30", border: "border-amber-100/50", text: "text-slate-800", accent: "text-amber-600", badgeBg: "bg-amber-100/60 text-amber-800" }
  },
  {
    id: "m03-2",
    emoji: "💧",
    title: "Missão Plantinha Feliz",
    description: "Acompanhar um adulto para regar uma florzinha ou plantinha com muito carinho de pertinho!",
    xpWorth: 20,
    badgeName: "Amigo da Natureza",
    colorTheme: { bg: "bg-emerald-50/30", border: "border-emerald-100/50", text: "text-slate-800", accent: "text-emerald-600", badgeBg: "bg-emerald-100/60 text-emerald-800" }
  },
  {
    id: "m03-3",
    emoji: "🧼",
    title: "Missão Bolhinhas de Amor",
    description: "Lavar as mãozinhas cantando uma musiquinha feliz de gratidão ao Criador pelas nossas mãos saudosas!",
    xpWorth: 15,
    badgeName: "Mãos Limpinhas",
    colorTheme: { bg: "bg-sky-50/30", border: "border-sky-100/50", text: "text-slate-800", accent: "text-sky-600", badgeBg: "bg-sky-100/60 text-sky-850" }
  },
  {
    id: "m03-4",
    emoji: "🐦",
    title: "Missão Imitador Alegre",
    description: "Imitar o som de um passarinho bem animado no jardim para espalhar alegria em toda a sua casa!",
    xpWorth: 10,
    badgeName: "Voz Radiante",
    colorTheme: { bg: "bg-indigo-50/30", border: "border-indigo-100/50", text: "text-slate-800", accent: "text-indigo-600", badgeBg: "bg-indigo-100/60 text-indigo-850" }
  },
  {
    id: "m03-5",
    emoji: "🥑",
    title: "Missão Papinha da Gratidão",
    description: "Mastigar a comidinha bem devagar e fazer um gesto de joinha para agradecer pela nutrição do seu corpo!",
    xpWorth: 15,
    badgeName: "Super Nutrido",
    colorTheme: { bg: "bg-rose-50/30", border: "border-rose-100/50", text: "text-slate-800", accent: "text-rose-600", badgeBg: "bg-rose-100/60 text-rose-800" }
  },
  {
    id: "m03-6",
    emoji: "💤",
    title: "Missão Beijinho da Soneca",
    description: "Dar um abraço suave e um beijo de boa noite nas bochechas de quem cuida de você com tanto amor!",
    xpWorth: 20,
    badgeName: "Coração Doce",
    colorTheme: { bg: "bg-violet-50/30", border: "border-violet-100/50", text: "text-slate-800", accent: "text-violet-600", badgeBg: "bg-violet-100/60 text-violet-850" }
  }
];

const missions4to6: MissionItem[] = [
  {
    id: "m46-1",
    emoji: "☀️",
    title: "Missão Sorriso Contagiante",
    description: "Dar bom dia ou boa tarde com um sorriso bem gigante para a primeira pessoa que você encontrar hoje!",
    xpWorth: 25,
    badgeName: "Luz do Lar",
    colorTheme: { bg: "bg-amber-50/40", border: "border-amber-100/65", text: "text-slate-800", accent: "text-amber-600", badgeBg: "bg-amber-100 text-amber-800" }
  },
  {
    id: "m46-2",
    emoji: "🧸",
    title: "Missão Organizador da Paz",
    description: "Guardar todos os seus sapatos e brinquedos usados hoje, deixando o seu quarto lindo e organizado em 2 minutos!",
    xpWorth: 30,
    badgeName: "Mestre da Ordem",
    colorTheme: { bg: "bg-purple-50/40", border: "border-purple-100/65", text: "text-slate-800", accent: "text-purple-600", badgeBg: "bg-purple-100 text-purple-800" }
  },
  {
    id: "m46-3",
    emoji: "🥤",
    title: "Missão Campeão da Saciedade",
    description: "Oferecer um copo de água fresquinha para sua mamãe ou papai no momento em que eles estiverem descansando!",
    xpWorth: 35,
    badgeName: "Servidor Gentil",
    colorTheme: { bg: "bg-sky-50/40", border: "border-sky-100/65", text: "text-slate-800", accent: "text-sky-600", badgeBg: "bg-sky-100 text-sky-850" }
  },
  {
    id: "m46-4",
    emoji: "🐱",
    title: "Missão Amigo dos Bichinhos",
    description: "Se tiver pet, faça carinho e verifique a água. Se não tiver, desenhe um gatinho orando de gratidão e bem fofo!",
    xpWorth: 25,
    badgeName: "Protetor Animada",
    colorTheme: { bg: "bg-teal-50/40", border: "border-teal-100/65", text: "text-slate-800", accent: "text-teal-600", badgeBg: "bg-teal-100 text-teal-850" }
  },
  {
    id: "m46-5",
    emoji: "🍿",
    title: "Missão Compartilhar é Amar",
    description: "Dividir o seu lanchinho ou um brinquedo favorito com um irmão ou com um amigo da maneira mais doce!",
    xpWorth: 30,
    badgeName: "Coração Generoso",
    colorTheme: { bg: "bg-rose-50/40", border: "border-rose-100/65", text: "text-slate-800", accent: "text-rose-600", badgeBg: "bg-rose-100 text-rose-800" }
  },
  {
    id: "m46-6",
    emoji: "🌱",
    title: "Missão Defensor Ecológico",
    description: "Recolher qualquer papelzinho de lixo que ver no chão e colocar na lixeira certa para preservar a Terra do Criador!",
    xpWorth: 25,
    badgeName: "Eco Guardião",
    colorTheme: { bg: "bg-emerald-50/40", border: "border-emerald-100/65", text: "text-slate-800", accent: "text-emerald-700", badgeBg: "bg-emerald-100 text-emerald-850" }
  }
];

const missions7to10: MissionItem[] = [
  {
    id: "h710-1",
    emoji: "📖",
    title: "Missão Pequeno Teólogo",
    description: "Ler com muita atenção uma passagem bíblica curta hoje, e contar aos seus pais qual lição você guardou no peito!",
    xpWorth: 40,
    badgeName: "Sábio Aprendiz",
    colorTheme: { bg: "bg-indigo-50/40", border: "border-indigo-150/50", text: "text-slate-800", accent: "text-indigo-600", badgeBg: "bg-indigo-100 text-indigo-850" }
  },
  {
    id: "h710-2",
    emoji: "🧹",
    title: "Missão Herói Doméstico",
    description: "Arrumar inteiramente a sua própria cama logo ao acordar ou colaborar diretamente lavando e guardando o seu próprio pratinho!",
    xpWorth: 50,
    badgeName: "Coração Maduro",
    colorTheme: { bg: "bg-teal-50/40", border: "border-teal-150/50", text: "text-slate-800", accent: "text-teal-700", badgeBg: "bg-teal-100 text-teal-850" }
  },
  {
    id: "h710-3",
    emoji: "✉️",
    title: "Missão Bilhete de Luz",
    description: "Escrever uma cartinha física surpresa de gratidão com elogios sinceros e deixar escondido embaixo do travesseiro de seus pais!",
    xpWorth: 45,
    badgeName: "Semeador da Fé",
    colorTheme: { bg: "bg-rose-50/40", border: "border-rose-150/50", text: "text-slate-800", accent: "text-rose-600", badgeBg: "bg-rose-100 text-rose-800" }
  },
  {
    id: "h710-4",
    emoji: "🔇",
    title: "Missão Minuto do Silêncio Espiritual",
    description: "Passar 5 minutos inteiramente sem eletrônicos, telas ou barulho, dedicando esse tempo para falar com o Criador no coração.",
    xpWorth: 40,
    badgeName: "Paz Profunda",
    colorTheme: { bg: "bg-slate-50/80", border: "border-slate-200/60", text: "text-slate-800", accent: "text-slate-600", badgeBg: "bg-slate-100 text-slate-800" }
  },
  {
    id: "h710-5",
    emoji: "🗣️",
    title: "Missão Conselheiro da Harmonia",
    description: "Se um amigo ou familiar ficar bravo ou impaciente hoje, ofereça uma palavra mansa de calma para trazer doçura ao ambiente.",
    xpWorth: 45,
    badgeName: "Pacifista Ativo",
    colorTheme: { bg: "bg-violet-50/40", border: "border-violet-150/50", text: "text-slate-800", accent: "text-violet-600", badgeBg: "bg-violet-100 text-violet-850" }
  },
  {
    id: "h710-6",
    emoji: "🍎",
    title: "Missão Prato de Virtude",
    description: "Comer uma fruta saudável ou verdura que você geralmente não come, agradecendo a Deus pela enorme fartura alimentar!",
    xpWorth: 35,
    badgeName: "Saúde com Graça",
    colorTheme: { bg: "bg-emerald-50/40", border: "border-emerald-150/50", text: "text-slate-800", accent: "text-emerald-700", badgeBg: "bg-emerald-100 text-emerald-850" }
  }
];

export function getDailyMission(age: number, offset: number = 0): MissionItem {
  let collection = missions4to6;
  if (age <= 3) {
    collection = missions0to3;
  } else if (age >= 7) {
    collection = missions7to10;
  }

  const today = new Date();
  const dayOfYear = today.getDate() + today.getMonth() * 31;
  const index = (dayOfYear + offset) % collection.length;

  return collection[index];
}
