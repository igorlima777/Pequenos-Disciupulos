import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// --- OFFLINE ROBUST RETRY FALLBACK GENERATORS OR UTILITIES ---

function getCelestialMailboxFallback(name: string, age: number, letterContent: string): string {
  const normalizedContent = (letterContent || "").toLowerCase();
  let advice = "Jesus ouve cada batidinha do seu coração maravilhoso. Ele te ama infinitamente e quer que você saiba que está sempre guardadinho em Seus braços de luz!";
  
  if (normalizedContent.includes("medo") || normalizedContent.includes("escuro") || normalizedContent.includes("triste")) {
    advice = "Não tenha medo, pequeno herói! Jesus é a luz que brilha no escuro, aquecendo você como um cobertor bem fofinho. Quando sentir medo, feche os olhos e respire fundo sabendo que Ele e os Seus anjinhos da guarda estão sempre com você.";
  } else if (normalizedContent.includes("briga") || normalizedContent.includes("desculpas") || normalizedContent.includes("perdoar") || normalizedContent.includes("raiva")) {
    advice = "Dividir o amor e perdoar os amiguinhos ou irmãos é um superpoder de luz! Jesus se alegra tanto quando fazemos as pazes com um lindo abraço de urso. Cultive o perdão e o carinho hoje!";
  } else if (normalizedContent.includes("obrigado") || normalizedContent.includes("agradecer") || normalizedContent.includes("lindo")) {
    advice = "A gratidão é a flor mais bonita do jardim do coração! Que lindo ver você agradecendo pelo céu, pela família e pelas pequenas coisas. Deus sorri de alegria ao ver seu coraçãozinho tão grato!";
  } else if (normalizedContent.includes("escola") || normalizedContent.includes("prova") || normalizedContent.includes("amigo")) {
    advice = "Ir para a escola e aprender coisas novas é uma grande aventura abençoada! Jesus quer que você seja um bom amigo para todos, compartilhando seus brinquedos e espalhando sorrisos doces na sala de aula.";
  }

  return `Querido(a) ${name || "pequeno(a)"},\n\n` +
         `${advice}\n\n` +
         `Continue orando e espalhando a sua preciosa luzinha!\n\n` +
         `Com todo o amor de Jesus, seu Bom Pastor 🌟`;
}

function getBibleChatFallback(characterName: string, childName: string, childAge: number, message: string): string {
  const normChar = (characterName || "").toLowerCase();
  
  if (normChar.includes("noé") || normChar.includes("noe")) {
    return `Olá, ${childName || "querido(a)"}! Eu sou o Noé! Na arca gigante, os leões, girafas e coelhinhos aprenderam a conviver com muita paz e cuidado. Deus me ensinou que o cuidado com todos os animais é uma linda missão de amor. O temporal passou e Deus nos deu o lindo arco-íris! Você cuida bem da natureza? 🦒🌿`;
  }
  if (normChar.includes("davi") || normChar.includes("david")) {
    return `Olá, ${childName || "amiguinho(a)"}! Eu sou o Davi! Quando enfrentei desafios gigantes, não precisei de espadas pesadas, pois confiei de todo o coração no Criador. Deus me deu coragem para cantar lindas melodias na harpa e proteger minhas ovelhinhas. Lembre-se: com fé no coração, você é mais forte do que imagina! 👑✨`;
  }
  if (normChar.includes("ester") || normChar.includes("esther")) {
    return `Querido(a) ${childName || "amiguinho(a)"}, o meu nome é Ester! Como rainha, precisei de muita fé e coragem para proteger a todos do meu povo. Deus me mostrou que não importa o quão pequeno sejamos, nossa voz e nosso amor de verdade podem transformar o mundo e espalhar paz! Brilhe sempre a sua luz! 🌸👑`;
  }
  if (normChar.includes("daniel")) {
    return `Olá, ${childName || "pequena ovelhinha"}. Eu sou o Daniel! Sabia que quando estive na cova dos leões, orei de coração e os anjinhos de Deus acalmaram todos eles? Ter confiança no Criador nos enche de paz e afasta qualquer medo. Você é muito protegido por Deus! 🦁🛡️`;
  }
  
  return `Olá, de perto ${childName || "amiguinho(a)"}! Eu sou ${characterName}, seu amigo da Bíblia! Que alegria conversar com você de ${childAge || 6} anos. Quero te dizer que Deus está cuidando do seu caminho com muito amor e carinho todos os dias. Seja sempre bondoso e alegre! 🌟🙌`;
}

function getLandingPreviewFallback(childName: string, childAge: number, theme: string): string {
  return `Querida mamãe, leia com carinho para o(a) fofo(a) ${childName || "Lucas"}:\n\n` +
         `Olhe para o lindo céu estrelado que o Criador pintou com carinho! Cada estrelinha piscando é como um beijo de luz de Jesus dizendo que você é extremamente amado e protegido. O seu coraçãozinho é uma semente estelar feita para brilhar bondade e paz no mundo inteiro! Que possamos caminhar juntos sobre o tema das virtudes (${theme}) hoje!`;
}

function getOfflinePrayerFallback(childName: string, childAge: number, category: string): any {
  const prayers: Record<string, { title: string; text: string }> = {
    manha: {
      title: "☀️ Oração do Amanhecer Feliz",
      text: `Bom dia, Papai do Céu de amor!
Agradeço pela noite de sono fofa e pelo sol que me vem acordar.
Abençoe o meu dia, minhas brincadeiras e meu caminhar.
Ajude-me a espalhar sorrisos doces e carinhos com todos que encontrar.
Amém!`
    },
    refeicoes: {
      title: "🍞 Gratidão pelo Alimento Sagrado",
      text: `Querido Jesus, bom e doce pastor,
Obrigado por este alimento gostoso preparado com amor na nossa mesa.
Abençoe quem o preparou e nos dê sempre união, saúde e pureza.
Que nunca falte o pãozinho na mesa de nenhuma criancinha.
Amém!`
    },
    escola: {
      title: "✏️ Oração do Pequeno Descobridor",
      text: `Senhor Deus, meu grande protetor,
Vou para a escola aprender coisas lindas e jogar bola com valor.
Dê-me inteligência, paciência com os amigos e alegria sincera.
Que minha professora sinta o carinho de Deus em cada gesto que eu fizer.
Amém!`
    },
    gratidao: {
      title: "💖 Florzinha de Gratidão",
      text: `Papai do Céu, hoje meu coração só quer agradecer!
Obrigado pela minha linda e protetora família, pela minha casinha quentinha e aconchegante.
Obrigado pelos brinquedos, pelos amigos e pela saúde contagiante.
Eu sou muito feliz por ter o Teu amor guiando a minha vida a todo instante.
Amém!`
    },
    medo: {
      title: "🛡️ Oração da Coragem Iluminada",
      text: `Querido Jesus, protetor e guardião,
Quando o escuro chegar ou o medo tentar apertar o meu coração,
Lembro que Tua luz brilha mais forte que qualquer tempestade e trovão.
Teu amor me cobre como um cobertor quentinho e afasta toda solidão.
Estou seguro em Tuas mãos de paz.
Amém!`
    },
    dormir: {
      title: "💤 Bons Sonhos com o Anjinho",
      text: `Anjinho da Guarda, meu fofo conselheiro,
Guarde o meu corpinho que vai descansar, proteja meu sono a noite inteira por inteiro.
Leve embora toda canseira e me traga sonhos de luz e de flores raras.
Abençoe a minha família e nos acorde com a alegria do sol formoso.
Amém!`
    }
  };

  const selected = prayers[category] || prayers.gratidao;
  return {
    title: selected.title,
    text: selected.text.replace(/{childName}/g, childName || "Ana")
  };
}

function getOfflineChallengeFallback(childName: string, childAge: number, virtueId: string): any {
  const challenges: Record<string, { title: string; description: string }> = {
    bondade: {
      title: "🎁 Operação Guarda-Brinquedos Feliz",
      description: `Hoje seu desafio de luz é ajudar os seus papais! Guarde todos os seus brinquedinhos na caixa cantando uma música alegre, e depois faça um lindo desenho colorido com um coração bem grande para entregar a um familiar com um super abraço!`
    },
    gratidao: {
      title: "🕵️ Detetive do Super Obrigado",
      description: `Sua missão especial de hoje é encontrar 3 coisas na sua casa pelas quais você é muito grato(a) (pode ser sua cama fofa, sua fruta preferida e sua família!) e dizer um obrigado bem alto e alegre olhando para o céu!`
    },
    respeito: {
      title: "👂 Ouvidos de Super-Herói Obediente",
      description: `Hoje, faça um jogo divertido de ouvir com super atenção: quando seus pais falarem ou derem uma instrução com carinho, responda imediatamente com um belo sorriso e diga: "Sim, capitão!" ou "Vou fazer com amor!"`
    },
    paciencia: {
      title: "🧘 Respiração da Nuvem de Algodão",
      description: `Sempre que tiver que esperar a sua vez (como para brincar ou comer) ou quando sentir um pouquinho de chateação, respire fundo 3 vezes imaginando que está soprando uma nuvem fofinha de algodão pelo quarto. Sinta a paz voltar!`
    },
    amizade: {
      title: "🧁 Mensageiro da Partilha e Afeto",
      description: `Hoje, ofereça dividir um lanche saudável, um brinquedo querido ou seu melhor lápis de cor de forma espontânea com um amigo na escola ou com alguém em casa, ensinando que partilhar é multiplicar sorrisos!`
    },
    humildade: {
      title: "🕊️ Ponte do Abraço de Paz Sincero",
      description: `Se houver algum momento de desentendimento com irmão ou amiguinho, seja o herói que pede desculpas de forma doce e oferece um belo e apertado 'abraço de urso' para selar a amizade novamente na luz!`
    },
    coragem: {
      title: "🦁 Desafio do Leãozinho Corajoso",
      description: "Na hora de deitar ou quando estiver diante de algo novo que te dê um friozinho na barriga, erga os bracinhos, respire fundo com coragem e repita baixinho: \"O Senhor é o meu pastor, nada temerei!\". Você é muito protegido!"
    }
  };

  const selected = challenges[virtueId] || challenges.bondade;
  return {
    title: selected.title,
    description: selected.description.replace(/{childName}/g, childName || "Ana")
  };
}

// 1. API: Response from Celestial Mailbox (Jesus/pastoral response to Child Letter)
app.post("/api/gemini/letter-response", (req, res) => {
  const { name, age, letterContent } = req.body;

  if (!letterContent) {
    return res.status(400).json({ error: "O conteúdo da cartinha é obrigatório." });
  }

  const replyText = getCelestialMailboxFallback(name, age, letterContent);
  return res.json({ reply: replyText });
});

// 2. API: Bible Character Chat (Conversation with Biblical Superheroes like Esther, David, Noah, Daniel)
app.post("/api/gemini/bible-chat", (req, res) => {
  const { characterName, childName, childAge, message } = req.body;

  if (!characterName || !message) {
    return res.status(400).json({ error: "Personagem e mensagem são obrigatórios." });
  }

  const replyText = getBibleChatFallback(characterName, childName, childAge, message);
  return res.json({ reply: replyText });
});

// 3. API: Landing Page Live Simulation: "Mensagem Cósmica do Criador" for the child
app.post("/api/gemini/landing-preview", (req, res) => {
  const { childName, childAge, theme } = req.body;

  if (!childName || !theme) {
    return res.status(400).json({ error: "Nome e tema são obrigatórios." });
  }

  const replyText = getLandingPreviewFallback(childName, childAge, theme);
  return res.json({ message: replyText });
});

// 5. API: AI Guided Prayer Generation based on child's name, age and selected category
app.post("/api/gemini/generate-prayer", (req, res) => {
  const { childName, childAge, category } = req.body;

  if (!category) {
    return res.status(400).json({ error: "A categoria é obrigatória." });
  }

  const offlinePrayer = getOfflinePrayerFallback(childName, childAge, category);
  return res.json(offlinePrayer);
});

// 5b. API: AI Guided Challenge/Mission Generation based on child's name, age and selected virtue
app.post("/api/gemini/generate-challenge", (req, res) => {
  const { childName, childAge, virtueId } = req.body;

  if (!virtueId) {
    return res.status(400).json({ error: "A virtude é obrigatória." });
  }

  const offlineChallenge = getOfflineChallengeFallback(childName, childAge, virtueId);
  return res.json(offlineChallenge);
});

// Fallback seeds database for robust offline operations when Gemini is experiencing high demand (503)
interface FallbackQuestionSeed {
  question: string;
  options: string[];
  correctIndex: number;
  illustration: string;
  explanation: string;
}

const OFFLINE_QUIZ_SEEDS: Record<string, FallbackQuestionSeed[]> = {
  '0-3-jesus-facil': [
    {
      question: "Quem é o pastorzinho amoroso que cuida muito bem e resgata as ovelhas perdidas com carinho?",
      options: ["O lobo do mato", "Jesus, o Bom Pastor", "O passarinho azul"],
      correctIndex: 1,
      illustration: "🐑",
      explanation: "Jesus é o nosso fofo Bom Pastor! Ele cuida de cada um de nós com todo amor do mundo e nunca nos deixa sozinhos. Lembre-se, errar faz parte de aprender, e Jesus sempre nos acolhe de braços abertos! 🌟"
    }
  ],
  '0-3-jesus-medio': [
    {
      question: "Jesus abençoou os alimentos na cestinha do menininho amado. O que tinha lá para alimentar a todos?",
      options: ["Balas e pirulitos", "Pãezinhos e peixinhos fofos", "Flores do campo"],
      correctIndex: 1,
      illustration: "🍞",
      explanation: "Isso mesmo! O garotinho dividiu seus 5 pãezinhos e 2 peixinhos, e Jesus multiplicou os alimentos com muito amor! Compartilhar traz muita alegria ao coração! ✨"
    }
  ],
  '0-3-jesus-dificil': [
    {
      question: "Qual era a profissão tão bonita que Jesus realizava junto com Seu papai da terra, o José?",
      options: ["Pescador do mar grande", "Carpinteiro (trabalhava construindo coisas de madeira)", "Pintor de quadros coloridos"],
      correctIndex: 1,
      illustration: "🔨",
      explanation: "Jesus ajudava no trabalho de carpinteiro, construindo coisas lindas de madeira! Ele amava ajudar Sua família com muito carinho e obediência. ☀️"
    }
  ],
  '0-3-criador-facil': [
    {
      question: "Quem criou o lindo céu azul, o sol amofofado e as flores para podermos brincar felizes?",
      options: ["Papai do Céu (Deus)", "O vento bem forte", "A chuva gelada"],
      correctIndex: 0,
      illustration: "🌸",
      explanation: "Deus criou todo o nosso lindo planeta com muito amor para nos ver felizes e saudáveis! Cada detalhe da natureza é um abraço do Criador! 🌱"
    }
  ],
  '0-3-criador-medio': [
    {
      question: "O que o fofo vovô Noé construiu para proteger todos os animaizinhos do grande temporal?",
      options: ["Um castelo de areia fofa", "Uma grande Arca (barco gigante)", "Uma casinha de papel"],
      correctIndex: 1,
      illustration: "⛵",
      explanation: "Noé construiu uma arca gigante para abrigar e cuidar de todos os animaizinhos terrestres e aves. Deus amou a obediência e cuidado de Noé! 🤗"
    }
  ],
  '0-3-criador-dificil': [
    {
      question: "Deus colocou um desenho lindo e colorido no céu após a chuva para mostrar Sua amizade com a gente. O que é?",
      options: ["Uma nuvem escura", "O lindo Arco-Íris", "Um balão de festa"],
      correctIndex: 1,
      illustration: "🌈",
      explanation: "O Arco-Íris é a linda aliança de amizade e amor sem fim de Deus com todos os seres vivos! Sempre que vê-lo, lembre-se do carinho de Deus! ✨"
    }
  ],
  '4-6-jesus-facil': [
    {
      question: "Quando as criancinhas queriam brincar perto de Jesus, o que Ele disse aos Seus amigos apóstolos?",
      options: ["Mandou as crianças fazerem silêncio", "Disse: Deixai vir a mim as criancinhas", "Pediu para irem embora"],
      correctIndex: 1,
      illustration: "👶",
      explanation: "Jesus ama muito a pureza e alegria das crianças! Ele disse para nunca proibirem as crianças de irem até Ele, pois delas é o Reino do Céu! 💕"
    }
  ],
  '4-6-jesus-medio': [
    {
      question: "Para quem Jesus estendeu a mão com amor para ajudar a caminhar sobre a água no mar?",
      options: ["Para o seu amigo Pedro", "Para um lindo tubarão bonzinho", "Para o capitão do barquinho"],
      correctIndex: 0,
      illustration: "🌊",
      explanation: "Pedro ficou com um pouquinho de medo de afundar, mas Jesus estendeu as mãos e o lembrou de ter fé! Com Jesus ao lado, nossos medos vão embora! 🙌"
    }
  ],
  '4-6-jesus-dificil': [
    {
      question: "Como se chama a linda oração que Jesus nos ensinou para falar de pertinho com Deus Pai com todo carinho?",
      options: ["Oração do Anjo da Guarda especial", "O fofo Pai Nosso", "Canto dos passarinhos de manhã"],
      correctIndex: 1,
      illustration: "✨",
      explanation: "O Pai Nosso é a oração perfeita que Jesus nos ensinou para conversar de pertinho com Deus, pedindo proteção e agradecendo pelo pão de cada dia! 🕊️"
    }
  ],
  '4-6-valores-facil': [
    {
      question: "{childName}, como podemos fazer para brilhar a nossa luzinha interior na nossa casinha e com a nossa família?",
      options: ["Ajudando a guardar os brinquedos e dividindo com amor", "Fazendo cara de bravo e chorando alto", "Escondendo os sapatos de todos"],
      correctIndex: 0,
      illustration: "❤️",
      explanation: "Brilhar a luz significa espalhar bondade! Ajudar em pequenas coisas em casa acende um calorzinho de alegria no coração de todos! 🌱"
    }
  ],
  '4-6-valores-medio': [
    {
      question: "Qual dessas atitudes fofas ajuda a consertar a amizade após um pequeno desentendimento na brincadeira?",
      options: ["Ficar emburrado de braços cruzados", "Pedir desculpas com carinho sincero e dar um belo abraço", "Gritar bem alto"],
      correctIndex: 1,
      illustration: "🤗",
      explanation: "Saber pedir perdão e oferecer um belo abraço é um superpoder que desfaz qualquer tristeza e fortalece nossas amizades! ☀️"
    }
  ],
  '4-6-valores-dificil': [
    {
      question: "Jesus ensinou que devemos tratar os outros exatamente como gostaríamos de ser tratados. Esse ensinamento é conhecido como:",
      options: ["A Regra de Ouro", "O Jogo de Quem Ganha", "A Lei do Mais Forte"],
      correctIndex: 0,
      illustration: "👑",
      explanation: "A Regra de Ouro é plantar amor, respeito e alegria nos outros se é isso que queremos receber de volta para nossas vidas! 💖"
    }
  ],
  '7-10-jesus-facil': [
    {
      question: "Quem foi o primo de Jesus que o batizou com água cristalina no Rio Jordão?",
      options: ["Mateus, o cobrador", "João Batista, o fiel pregador", "Simão Pedro, o pescador"],
      correctIndex: 1,
      illustration: "🏞️",
      explanation: "João Batista era um homem muito dedicado e humilde que preparou o caminho para a vinda de Jesus pelas cidades! 🌟"
    }
  ],
  '7-10-jesus-medio': [
    {
      question: "Qual foi o primeiro milagre de Jesus feito com muito cuidado e amor durante um casamento em Caná?",
      options: ["Curar o resfriado do noivo", "Transformar água pura em um vinho saboroso e excelente", "Criar flores gigantes coloridas"],
      correctIndex: 1,
      illustration: "🍷",
      explanation: "Maria, mãe de Jesus, percebeu que precisavam de ajuda com a celebração e Jesus, de forma generosa, fez Seu primeiro milagre de transformação! 🍇"
    }
  ],
  '7-10-jesus-dificil': [
    {
      question: "Quantos amigos especiais Jesus escolheu como apóstolos de perto para espalhar Suas sementes de paz pela Terra?",
      options: ["12 apóstolos leais", "3 reis magos do oriente", "7 protetores do templo"],
      correctIndex: 0,
      illustration: "👥",
      explanation: "Jesus dedicou tempo reunindo 12 amigos sinceros de diferentes caminhos de vida para compartilhar com Ele a missão sagrada de amar e perdoar! 🙌"
    }
  ],
  '7-10-valores-facil': [
    {
      question: "Na parábola de Jesus, quem demonstrou compaixão real ao viajante caído ajudando a limpar suas feridas na estrada?",
      options: ["Um guarda distraído", "O Bom Samaritano dedicado", "O homem apressado que desviou do caminho"],
      correctIndex: 1,
      illustration: "🩹",
      explanation: "O Bom Samaritano nos ensina que o amor ao próximo não tem divisões e se depara em ações concretas de bondade e amizade! 💖"
    }
  ],
  '7-10-valores-medio': [
    {
      question: "Quando alguém faz algo que nos deixa chateados, qual conselho precioso sobre perdão Jesus compartilhou?",
      options: ["Ignorar a pessoa para sempre", "Perdoar não apenas sete vezes, mas setenta vezes sete vezes", "Ficar reclamando com os vizinhos"],
      correctIndex: 1,
      illustration: "🕊️",
      explanation: "Setenta vezes sete significa que o nosso perdão deve ser ilimitado! Guardar mágoas pesa no coração, perdoar nos deixa leves e alegres! ☁️"
    }
  ],
  '7-10-valores-dificil': [
    {
      question: "Quais são as grandes atitudes espirituais descritas na Bíblia como os preciosos 'Frutos do Espírito'?",
      options: ["Amor, alegria, paz, paciência, amabilidade, bondade, fidelidade, mansidão e autocontrole", "Tesouros de ouro, joias raras e prestígio elevado", "Competição, esperteza, vaidade pessoal e força bruta"],
      correctIndex: 0,
      illustration: "🍒",
      explanation: "Os Frutos do Espírito representam as virtudes mais generosas que cultivamos na prece e na amizade com Deus, nos tornando espelhos de Sua bondade! 🌳"
    }
  ],
  '10-15-jesus-facil': [
    {
      question: "Qual era a profissão de Simão Pedro e André antes de se tornarem 'pescadores de homens' a convite de Jesus?",
      options: ["Cobradore de impostos em Cafarnaum", "Pescadores profissionais de peixes na Galileia", "Escultores de barro e pedra de argila"],
      correctIndex: 1,
      illustration: "⛵",
      explanation: "Eles lançavam redes no Mar da Galileia. Jesus os chamou para lançar redes de compaixão e acolhimento para resgatar os corações famintos! 🌊"
    }
  ],
  '10-15-jesus-medio': [
    {
      question: "Em qual de Suas pregações mais celebres Jesus proclamou as fofas bem-aventuranças e a sabedoria da Regra de Ouro?",
      options: ["As margens dos templos romanos", "No icônico Sermão da Montanha", "Em um palácio real na Mesopotâmia"],
      correctIndex: 1,
      illustration: "⛰️",
      explanation: "O Sermão da Montanha é um manual completo de felicidade e ética cristã, ensinando a paz, a pureza, a generosidade e a integridade com os outros! 📖"
    }
  ],
  '10-15-jesus-dificil': [
    {
      question: "{childName}, no evangelho de João, qual é o novo mandamento de amor definitivo deixado solenemente por Jesus?",
      options: ["Que vistam túnicas douradas especiais", "Que se amem uns aos outros assim como Ele nos amou", "Que disputem quem é o maior entre as cidades"],
      correctIndex: 1,
      illustration: "❤️",
      explanation: "O amor recíproco e sincero é a principal insígnia de identificação de um verdadeiro discípulo de Jesus no dia a dia. 🕊️"
    }
  ],
  '10-15-criador-facil': [
    {
      question: "Em qual passagem inspiradora da Bíblia Sagrada é contada a história de Deus criando os detalhes do cosmos com profundo cuidado?",
      options: ["No Livro de Apocalipse", "No Livro de Gênesis", "Nas epístolas especiais aos Gálatas"],
      correctIndex: 1,
      illustration: "🌍",
      explanation: "O Gênesis é o livro das nossas sagradas origens, demonstrando que Deus organizou o universo com sabedoria, harmonia, propósito e afeto! 🌌"
    }
  ],
  '10-15-criador-medio': [
    {
      question: "Quem foi o jovem rei pastor de coração humilde que dedilhava harpa e venceu o gigante Golias com fé inabalável em Deus?",
      options: ["O imperador Salomão", "O corajoso Davi", "O profeta Daniel"],
      correctIndex: 1,
      illustration: "👑",
      explanation: "Davi não confiou em escudos blindados ou espadas pesadas; ele venceu com fé no Criador, sabendo que Deus apoia quem protege a verdade! 🏹"
    }
  ],
  '10-15-criador-dificil': [
    {
      question: "Na bela história de Moisés, o que Deus usou para se manifestar solenemente no Monte Horebe que ardia em fogo sem se queimar?",
      options: ["Uma carruagem dourada de cavalos brilhantes", "Uma sarça ardente (pequeno arbusto que brilhava com fogo)", "Uma nuvem de chuva torrencial"],
      correctIndex: 1,
      illustration: "🔥",
      explanation: "A sarça ardente simbolizou a presença viva do Criador acionando o coração de Moisés para libertar as pessoas e promover a justiça! 📜"
    }
  ]
};

function getOfflineQuizFallback(ageGroup: string, cat: string, diff: string, childName: string): any {
  const targetKey = `${ageGroup}-${cat}-${diff}`;
  
  // Try exact key matching "ageGroup-category-difficulty"
  let list = OFFLINE_QUIZ_SEEDS[targetKey];
  
  // Wildcard fallback 1: matches with the same category and difficulty for any age group
  if (!list || list.length === 0) {
    const matchingKeys = Object.keys(OFFLINE_QUIZ_SEEDS).filter(k => k.endsWith(`-${cat}-${diff}`));
    if (matchingKeys.length > 0) {
      list = OFFLINE_QUIZ_SEEDS[matchingKeys[0]];
    }
  }

  // Wildcard fallback 2: matches with the same category
  if (!list || list.length === 0) {
    const matchingKeys = Object.keys(OFFLINE_QUIZ_SEEDS).filter(k => k.includes(`-${cat}-`));
    if (matchingKeys.length > 0) {
      list = OFFLINE_QUIZ_SEEDS[matchingKeys[0]];
    }
  }

  // Absolute default fallback seeds
  const defaultSeeds = [
    {
      question: "Deus criou o lindo céu, o sol quentinho e as flores coloridas com muito amor para nós. Quem é o nosso bondoso Criador?",
      options: ["O vento forte", "Papai do Céu (Deus)", "A chuva fininha"],
      correctIndex: 1,
      illustration: "🌸",
      explanation: "Papai do Céu criou todo o nosso lindo planeta com muito carinho para sermos felizes! Errar faz parte, o importante é sorrir e seguir em frente aprendendo! 🌱"
    }
  ];

  const seed = (list && list.length > 0) ? list[Math.floor(Math.random() * list.length)] : defaultSeeds[0];

  // Dynamic customization and personalization replacing template name
  const formattedQuestion = seed.question.replace(/{childName}/g, childName || "Ana");
  const formattedExplanation = seed.explanation.replace(/{childName}/g, childName || "Ana");

  return {
    id: `quiz-offline-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    ageGroup,
    difficulty: diff,
    category: cat,
    question: formattedQuestion,
    options: seed.options,
    correctIndex: seed.correctIndex,
    illustration: seed.illustration,
    explanation: formattedExplanation
  };
}

// 5c. API: AI quiz question generation (life of Jesus, Creator, Values) of matching age category & difficulty
app.post("/api/gemini/generate-quiz", (req, res) => {
  const { childName, childAge, difficulty, category } = req.body;

  const age = Number(childAge) || 5;
  const diff = difficulty || 'facil';
  const cat = category || 'jesus';
  
  // Map age to age-bracket string
  const ageGroup = age <= 3 ? '0-3' : age <= 6 ? '4-6' : age <= 10 ? '7-10' : '10-15';

  const quiz = getOfflineQuizFallback(ageGroup, cat, diff, childName);
  return res.json(quiz);
});

// 4. API: AI Avatar Generation based on kid's age and gender using circular vector SVG matching age, gender and skin color
app.post("/api/gemini/generate-avatar", (req, res) => {
  const kidAge = Number(req.body.age) || 5;
  const kidGender = req.body.gender === 'F' ? 'F' : 'M';
  const skinColor = req.body.skinColor || 'aleatorio';
  
  const bgColor = kidGender === 'F' ? '#FDF2F8' : '#EFF6FF'; // pink-50 or blue-50
  const strokeColor = kidGender === 'F' ? '#DB2777' : '#2563EB'; // pink-600 or blue-600
  
  let characterEmoji = '👦';
  if (kidGender === 'F') {
    if (kidAge <= 2) {
      if (skinColor === 'negra') characterEmoji = '👶🏾';
      else if (skinColor === 'parda') characterEmoji = '👶🏽';
      else if (skinColor === 'branca') characterEmoji = '👶🏻';
      else if (skinColor === 'asiatica') characterEmoji = '👶🏻';
      else characterEmoji = '👶';
    } else if (kidAge <= 11) {
      if (skinColor === 'negra') characterEmoji = '👧🏾';
      else if (skinColor === 'parda') characterEmoji = '👧🏽';
      else if (skinColor === 'branca') characterEmoji = '👧🏻';
      else if (skinColor === 'asiatica') characterEmoji = '👧🏻';
      else characterEmoji = '👧';
    } else {
      if (skinColor === 'negra') characterEmoji = '👩🏾';
      else if (skinColor === 'parda') characterEmoji = '👩🏽';
      else if (skinColor === 'branca') characterEmoji = '👩🏻';
      else if (skinColor === 'asiatica') characterEmoji = '👩🏻';
      else characterEmoji = '👩';
    }
  } else {
    if (kidAge <= 2) {
      if (skinColor === 'negra') characterEmoji = '👶🏾';
      else if (skinColor === 'parda') characterEmoji = '👶🏽';
      else if (skinColor === 'branca') characterEmoji = '👶🏻';
      else if (skinColor === 'asiatica') characterEmoji = '👶🏻';
      else characterEmoji = '👶';
    } else if (kidAge <= 11) {
      if (skinColor === 'negra') characterEmoji = '👦🏾';
      else if (skinColor === 'parda') characterEmoji = '👦🏽';
      else if (skinColor === 'branca') characterEmoji = '👦🏻';
      else if (skinColor === 'asiatica') characterEmoji = '👦🏻';
      else characterEmoji = '👦';
    } else {
      if (skinColor === 'negra') characterEmoji = '🧑🏾';
      else if (skinColor === 'parda') characterEmoji = '🧑🏽';
      else if (skinColor === 'branca') characterEmoji = '🧑🏻';
      else if (skinColor === 'asiatica') characterEmoji = '🧑🏻';
      else characterEmoji = '🧑';
    }
  }

  const svgStr = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
      <defs>
        <radialGradient id="grad-${kidGender}-${kidAge}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="${bgColor}"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#grad-${kidGender}-${kidAge})" stroke="${strokeColor}" stroke-width="2.5" />
      <text x="50" y="54" font-family="system-ui, -apple-system, sans-serif" font-size="42" text-anchor="middle" dominant-baseline="middle">${characterEmoji}</text>
      <circle cx="50" cy="50" r="40" fill="none" stroke="${strokeColor}22" stroke-width="1.5" stroke-dasharray="3 3"/>
    </svg>
  `.trim();
  
  const base64Svg = Buffer.from(svgStr).toString('base64');
  const fallbackUrl = `data:image/svg+xml;base64,${base64Svg}`;

  res.json({ success: true, avatarUrl: fallbackUrl, source: "vector" });
});

// Vite development / production middleware
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
