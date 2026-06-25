export interface PhraseItem {
  id: string;
  emoji: string;
  phrase: string;
  playfulTask: string;
  colorTheme: {
    bg: string;
    border: string;
    text: string;
    accent: string;
  };
}

const phrases0to3: PhraseItem[] = [
  {
    id: "03-1",
    emoji: "⭐",
    phrase: "Deus ama você do tamanho de todas as estrelinhas do céu juntas! Dê um sorriso bem lindo hoje!",
    playfulTask: "Mande um beijinho soprando para o céu para agradecer ao Papai do Céu!",
    colorTheme: { bg: "bg-amber-50/50", border: "border-amber-100", text: "text-amber-950", accent: "text-amber-500" }
  },
  {
    id: "03-2",
    emoji: "🌸",
    phrase: "Você é uma florzinha muito cheirosa e especial no lindo jardim do Criador!",
    playfulTask: "Cheire uma flor real ou faça de conta que está cheirando uma bem perfumada!",
    colorTheme: { bg: "bg-rose-50/50", border: "border-rose-100", text: "text-rose-950", accent: "text-rose-500" }
  },
  {
    id: "03-3",
    emoji: "🍃",
    phrase: "O ventinho suave que passa na sua bochecha é como se fosse um carinho bem de leve do Papai do Céu!",
    playfulTask: "Assopre bem forte como o vento: Fuuuu, e sinta a brisa!",
    colorTheme: { bg: "bg-emerald-50/50", border: "border-emerald-100", text: "text-emerald-950", accent: "text-emerald-500" }
  },
  {
    id: "03-4",
    emoji: "🐥",
    phrase: "Deus cuida de você com ainda mais dedicação do que cuida dos passarinhos que cantam de manhã!",
    playfulTask: "Bata as mãozinhas suavemente imitando as asinhas de um passarinho bem alegre!",
    colorTheme: { bg: "bg-yellow-50/50", border: "border-yellow-105", text: "text-yellow-950", accent: "text-yellow-500" }
  },
  {
    id: "03-5",
    emoji: "🤗",
    phrase: "O Papai do Céu preparou um mar de amor para embalar o seu dia e lhe dar muita vidinha alegre!",
    playfulTask: "Dê um abraço bem gostoso na mamãe ou no papai agora mesmo!",
    colorTheme: { bg: "bg-sky-50/50", border: "border-sky-100", text: "text-sky-950", accent: "text-sky-500" }
  },
  {
    id: "03-6",
    emoji: "🧸",
    phrase: "Seus olhinhos, mãozinhas e pezinhos foram desenhados com o maior carinho do mundo pelo Criador!",
    playfulTask: "Olhe para as suas mãozinhas, mexa os dedinhos e diga: Obrigado Papai do Céu!",
    colorTheme: { bg: "bg-violet-50/50", border: "border-violet-100", text: "text-violet-950", accent: "text-violet-500" }
  },
  {
    id: "03-7",
    emoji: "🐬",
    phrase: "O amor de Deus é tão grande e profundo quanto as águas azuis que envolvem o nosso planeta!",
    playfulTask: "Faça movimentos de ondinha com as mãos e imagine-se nadando num mar de paz!",
    colorTheme: { bg: "bg-blue-50/50", border: "border-blue-100", text: "text-blue-900", accent: "text-blue-500" }
  }
];

const phrases4to6: PhraseItem[] = [
  {
    id: "46-1",
    emoji: "🎨",
    phrase: "O Criador pintou o céu de azul e os campos de verde só para você brincar em paz. Qual a sua cor favorita hoje?",
    playfulTask: "Desenhe um sol bem feliz em um papel e escreva a primeira letra do seu nome no meio!",
    colorTheme: { bg: "bg-purple-50/40", border: "border-purple-100/60", text: "text-purple-950", accent: "text-purple-600" }
  },
  {
    id: "46-2",
    emoji: "🐝",
    phrase: "Cada pequena abelhinha trabalha ajudando a natureza. Você também pode ajudar hoje com um lindo sorriso!",
    playfulTask: "Arrume um brinquedo que ficou fora do lugar com um sorriso no rosto de super-ajudante!",
    colorTheme: { bg: "bg-indigo-50/40", border: "border-indigo-100/60", text: "text-indigo-950", accent: "text-indigo-600" }
  },
  {
    id: "46-3",
    emoji: "🕊️",
    phrase: "Deus colocou uma paz tão suave no seu coraçãozinho! Deixe-a voar livre fazendo o bem!",
    playfulTask: "Feche os olhos, respire fundo 3 vezes e sinta o carinho de Deus acalmando o seu dia.",
    colorTheme: { bg: "bg-teal-50/40", border: "border-teal-100/60", text: "text-teal-900", accent: "text-teal-600" }
  },
  {
    id: "46-4",
    emoji: "☀️",
    phrase: "Você é como um raio de sol quentinho que alegra o dia de todos ao seu redor!",
    playfulTask: "Diga um 'Muito obrigado!' bem animado e amável para quem fizer o seu almoço ou lanchinho hoje!",
    colorTheme: { bg: "bg-amber-50/40", border: "border-amber-100/60", text: "text-amber-950", accent: "text-amber-600" }
  },
  {
    id: "46-5",
    emoji: "🎈",
    phrase: "Jesus ama ver você sorrindo e brincando. O riso é a nossa forma de celebrar a vida que Ele nos deu!",
    playfulTask: "Dê um pulinho bem alto e comemore: sou muito especial para Jesus!",
    colorTheme: { bg: "bg-pink-50/40", border: "border-pink-100/60", text: "text-pink-950", accent: "text-pink-600" }
  },
  {
    id: "46-6",
    emoji: "🌱",
    phrase: "Uma palavra boa é como uma sementinha preciosa. Diga algo bonito e veja a amizade florescer hoje!",
    playfulTask: "Encontre alguém na sua casa e diga: 'Eu amo você, você é muito especial!'",
    colorTheme: { bg: "bg-emerald-50/40", border: "border-emerald-100/60", text: "text-emerald-950", accent: "text-emerald-600" }
  },
  {
    id: "46-7",
    emoji: "💡",
    phrase: "Você é uma luzinha inteligente no mundo! Quando você obedece e ajuda, o dia de todos fica mais brilhante.",
    playfulTask: "Faça um favor surpresa para o papai ou para a mamãe hoje sem eles precisarem pedir!",
    colorTheme: { bg: "bg-rose-50/40", border: "border-rose-100/60", text: "text-rose-950", accent: "text-rose-600" }
  }
];

const phrases7to10: PhraseItem[] = [
  {
    id: "710-1",
    emoji: "🎯",
    phrase: "Cada boa escolha que você faz hoje fortalece o seu coração e prepara caminhos maravilhosos guiados pela fé!",
    playfulTask: "Escolha falar palavras positivas e gentis o dia todo, incentivando todos que conversarem com você.",
    colorTheme: { bg: "bg-indigo-50/40", border: "border-indigo-150/50", text: "text-indigo-950", accent: "text-indigo-600" }
  },
  {
    id: "710-2",
    emoji: "🛡️",
    phrase: "Ter fé não significa não ter medos, mas sim saber que o Criador é infinitamente maior e está ao seu lado para lhe dar coragem!",
    playfulTask: "Pense em algo que te deixa com insegurança e faça uma mini oração no coração pedindo força e paz.",
    colorTheme: { bg: "bg-slate-50/70", border: "border-slate-200/50", text: "text-slate-800", accent: "text-slate-600" }
  },
  {
    id: "710-3",
    emoji: "🌟",
    phrase: "Você foi feito para brilhar e fazer a diferença. Seus talentos únicos foram colocados em você com um propósito lindo!",
    playfulTask: "Escreva em um rascunho de papel três qualidades suas (ex: sou alegre, criativo e bom amigo) e agradeça a Deus por elas.",
    colorTheme: { bg: "bg-amber-50/45", border: "border-amber-200/40", text: "text-amber-950", accent: "text-amber-600" }
  },
  {
    id: "710-4",
    emoji: "⚓",
    phrase: "A esperança no Criador funciona como uma âncora firme para nossa vida, nos mantendo seguros mesmo durantes os dias difíceis.",
    playfulTask: "Respire devagar por 10 segundos focado em pensamentos reconfortantes de paz e gratidão.",
    colorTheme: { bg: "bg-sky-50/40", border: "border-sky-150/45", text: "text-sky-950", accent: "text-sky-600" }
  },
  {
    id: "710-5",
    emoji: "🌈",
    phrase: "Perdoar e relevar pequenas bobagens deixa nosso espírito incrivelmente leve, trazendo o colorido da paz de volta ao dia.",
    playfulTask: "Se chateou com algum amigo ou irmão hoje? Decida sorrir e estender a mão com paz e amor.",
    colorTheme: { bg: "bg-violet-50/40", border: "border-violet-150/45", text: "text-violet-950", accent: "text-violet-600" }
  },
  {
    id: "710-6",
    emoji: "🐾",
    phrase: "Grandes discípulos começam realizando pequenas atitudes de amor e carinho no dia a dia. Tudo coopera para o bem!",
    playfulTask: "Ofereça para carregar algo, abrir uma porta ou ajudar em uma tarefa doméstica com muito capricho.",
    colorTheme: { bg: "bg-emerald-50/40", border: "border-emerald-150/45", text: "text-emerald-950", accent: "text-emerald-600" }
  },
  {
    id: "710-7",
    emoji: "💎",
    phrase: "A sabedoria é mais valiosa do que pedras preciosas. Estudar, escutar seus pais e ler a Palavra te tornam rico em virtude!",
    playfulTask: "Pergunte hoje a um responsável por que agir com honestidade e verdade é tão bonito para o coração de Jesus.",
    colorTheme: { bg: "bg-fuchsia-50/40", border: "border-fuchsia-150/45", text: "text-fuchsia-950", accent: "text-fuchsia-600" }
  }
];

export function getDailyPhrase(age: number, offset: number = 0): PhraseItem {
  // Determine age group
  let collection = phrases4to6;
  if (age <= 3) {
    collection = phrases0to3;
  } else if (age >= 7) {
    collection = phrases7to10;
  }

  // Generate deterministic day index based on the current date
  const today = new Date();
  const dayOfYear = today.getDate() + today.getMonth() * 31;
  const index = (dayOfYear + offset) % collection.length;

  return collection[index];
}
