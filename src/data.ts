import { 
  Story, 
  Devotional, 
  Prayer, 
  Challenge, 
  Medal, 
  QuizQuestion, 
  Character, 
  BibleChapter, 
  JourneyNode 
} from './types';

export const STORIES: Story[] = [
  {
    id: 'story-1',
    title: 'O Pastorzinho e a Ovelha Estrela',
    ageGroup: '0-3',
    summary: 'Uma história fofa sobre carinho, cuidado e como cada um de nós é incrivelmente especial para o Papai do Céu.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    illustration: '🐑',
    content: 'Era uma vez um pastorzinho muito bondoso que cuidava de um grupo de ovelhas macias como algodão. Ele conhecia cada uma pelo nome! Havia uma ovelhinha muito pequenina e curiosa chamada Estrela. Certo dia, ao ver uma borboleta brilhante, Estrela se afastou do grupo e acabou se perdendo atrás de um arbusto de flores.\n\nQuando o pastorzinho contou as ovelhas e percebeu que Estrela não estava lá, ele não hesitou. Ele não ficou bravo. Com muito amor no coração, ele procurou por toda parte, embaixo das árvores e perto do riacho, chamando carinhosamente: "Estrela! Onde você está, minha pequenina?"\n\nAo ouvir a voz doce de seu pastor, Estrela deu um alegre "Bééé!". O pastorzinho correu, pegou-a delicadamente no colo com todo o carinho do mundo e a trouxe de volta em segurança. Jesus nos conta isso para mostrar que o Criador nos conhece pelo nome, cuida de nós a cada segundo, e nos ama imensamente. Nós nunca estamos solos!'
  },
  {
    id: 'story-2',
    title: 'A Festa dos Cinco Pãezinhos de Amor',
    ageGroup: '4-6',
    summary: 'Jesus ensina aos seus amigos que compartilhar o pouco que temos com alegria multiplica a felicidade de todos.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    illustration: '🍞',
    content: 'Muitas pessoas caminharam para ouvir os ensinamentos de Jesus em uma colina verdinha perto do lago. Elas estavam tão concentradas ouvindo falar sobre bondade e amor que o sol começou a se pôr e a barriguinha de todos começou a roncar de fome! Mas não havia mercado por perto.\n\nJesus olhou para seus amigos e perguntou: "Como podemos alimentar todas essas pessoas?". Um menininho que estava ali perto, ouvindo tudo atento, puxou a manga de Pedro e disse: "Olha, eu tenho uma cestinha com 5 pãezinhos de cevada e 2 peixinhos. Eu posso dividir com vocês!".\n\nJesus sorriu com aquele gesto tão sincero. Ele pegou os pãezinhos, olhou para o céu, agradeceu ao Criador pelo alimento e começou a reparti-los. E algo maravilhoso aconteceu: quanto mais ele dividia, mais pães e peixes apareciam na cesta! Todos comeram até ficar satisfeitos, e ainda sobraram doze cestos cheios!\n\nEssa história nos ensina que o pouco que compartilamos com um coração puro e generoso se transforma em uma grande benção. Quando dividimos nossos brinquedos, nosso lanche ou nosso carinho, a alegria sempre se multiplica no mundo inteiro!'
  },
  {
    id: 'story-3',
    title: 'O Amigo do Caminho (O Bom Samaritano)',
    ageGroup: '7-10',
    summary: 'Um lindo ensinamento sobre o verdadeiro significado de ser um próximo amoroso e agir com compaixão pura.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    illustration: '❤️',
    content: 'Certo dia, um homem estava viajando por uma estrada de terra cheia de pedras quando foi surpreendido por pessoas malvadas. Elas pegaram suas coisas, machucaram-no e o deixaram caído à beira do caminho, muito fraco para conseguir se levantar.\n\nPouco depois, passou por ali um homem muito importante que trabalhava no templo. Ele viu o homem machucado, mas fingiu que não viu, atravessou a rua e continuou seu caminho rápido. Depois, passou outro homem estudioso, olhou, balançou a cabeça e também seguiu adiante sem ajudar.\n\nPor fim, veio um Samaritano — uma pessoa que vinha de uma terra diferente e de quem os outros não costumavam gostar. Mas, ao ver o viajante ferido, o coração do Samaritano se encheu de compaixão pura. Ele desceu de seu animalzinho, limpou as feridas do homem com todo cuidado, cobriu-o com seu próprio manto, colocou-o em seu transporte e o levou para uma hospedaria segura, pagando todas as despesas do seu próprio bolso.\n\nJesus perguntou: "Qual desses três foi o verdadeiro amigo do homem ferido?". Seus amigos responderam: "Aquele que teve misericórdia dele". E Jesus disse: "Vá e faça você o mesmo". Esse ensino nos mostra que o amor não tem fronteiras. Nosso próximo é qualquer pessoa que precise de ajuda, não importa de onde venha ou como seja!'
  },
  {
    id: 'story-4',
    title: 'A Parábola dos Talentos e o Propósito',
    ageGroup: '10-15',
    summary: 'Uma reflexão inspiradora sobre desenvolver nossa própria vocação, liderança de paz e compartilhar nossos dons especiais para fazer o bem.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    illustration: '🌟',
    content: 'Jesus contou aos seus seguidores uma história profunda sobre responsabilidade, propósito e a coragem de desenvolver nossos melhores dons. Um homem de grande generosidade fez uma viagem para uma terra distante. Antes de partir, reuniu seus colaboradores e confiou a eles seus recursos, dando "talentos" (que eram moedas de grande valor) para darem continuidade ao seu trabalho. A cada um ele deu segundo a sua capacidade: para o primeiro, deu cinco talentos; para o segundo, dois; e, para o terceiro, um.\n\nO primeiro colaborador agiu com iniciativa e entusiasmo. Utilizou seus talentos para construir, cooperar, criar novos projetos e, assim, multiplicou seus cinco talentos por mais cinco. O segundo fez o mesmo, agindo com criatividade e serviço contínuo, multiplicando seus dois por mais dois. Ambos agiram com confiança, movidos pela paz e sabendo que cooperar gera frutos.\n\nNo entanto, o terceiro colaborador, tomado pela hesitação e pelo receio de errar, escondeu seu único talento na terra, sem colocá-lo para circular ou ajudar a comunidade. Quando o líder retornou, conversou com eles. Agradeceu profundamente àqueles que impulsionaram seus dons com generosidade e integridade, dizendo: "Excelente! Você foi fiel no pouco, agora o guiarei a novos e maiores horizontes. Entre na alegria do seu Mestre!". E para o terceiro, de forma honesta e amigável, ensinou que guardar os próprios talentos por medo impede nossa própria evolução espiritual e social.\n\nEsta parábola, dedicada aos jovens discípulos de 10 a 15 anos, nos convida a descobrir quais são nossas próprias vocações especiais: pode ser a escuta ativa, o dom da ciência, a arte, falar palavras sábias de conselho, a amizade integradora ou o ato de pacificar ambientes. Não enterre seu talento por medo de errar ou de ser julgado. Desenvolva-os com coragem, use-os a favor de quem precisa e lidere pelo bom exemplo!'
  }
];

export const DEVOTIONALS: Devotional[] = [
  {
    id: 'dev-1',
    title: 'O Guardião do Sorriso e do Bom Dia',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: '2:15',
    practicalApplication: 'Hoje, logo que acordar ou ver alguém em casa, olhe nos olhos dessa pessoa, dê o seu sorriso mais brilhante e diga: "Bom dia! É muito bom ter você aqui!". Faça um carinho em alguém que você ama sem que ela espere.',
    text: 'Olá, pequeno iluminado! Você sabia que seu sorriso é como uma chavinha mágica que consegue abrir os corações e iluminar o dia das pessoas? Jesus ensinou que devemos amar os outros assim como queremos ser amados. Quando começamos o dia espalhando palavras gentis e alegres, nós agimos como pequenos ajudantes do Criador na Terra. Um simples "Bom dia!" sincero ou um abraço apertado pode mudar completamente o dia de alguém que está triste ou preocupado. Vamos ser colecionadores de sorrisos hoje?',
    isToday: true
  },
  {
    id: 'dev-2',
    title: 'Palavras que Abraçam (Por favor e Obrigado)',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: '2:40',
    practicalApplication: 'Durante todo o dia de hoje, preste atenção dobrada e use as palavras "Por favor", "Muito obrigado" e "Desculpe" com um tom de voz suave e carinhoso para com sua mãe, irmãos ou amigos.',
    text: 'Olá! Hoje vamos falar sobre superpoderes! Sim, você tem superpoderes na sua voz! Palavras de gentileza têm o poder de curar corações e desfazer desentendimentos. Jesus sempre falava com doçura e escutava a todos com profunda atenção. Dizer "por favor" demonstra respeito pela outra pessoa, e dizer "obrigado" é o ato mais bonito de gratidão. Quando cometemos um erro (o que é normal, pois estamos aprendendo), dizer um "me desculpa" sincero reconstrói qualquer ponte quebrada no amor de Deus. Use seus superpoderes hoje!',
    isToday: false
  }
];

export const PRAYERS: Prayer[] = [
  {
    id: 'prayer-1',
    category: 'manha',
    title: 'Abençoando o Novo Dia',
    text: 'Querido Criador de amor, obrigado por este lindo sol e pelo ar que eu respiro. Abençoe meus olhinhos para que vejam o bem, minhas bochechas para que sorriam, e minhas mãozinhas para que ajudem a todos. Que Jesus guie meus passos hoje no caminho da paz e da amizade. Amém!',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3'
  },
  {
    id: 'prayer-2',
    category: 'refeicoes',
    title: 'Gratidão pelo Papaizinho (Alimento)',
    text: 'Obrigado, Papai do Céu, por este alimento gostoso que está na minha mesa. Abençoe as mãos que prepararam esta comida com tanto carinho. Pedimos também que nunca falte o pãozinho de amor na mesa de nenhuma criança do mundo inteiro. Obrigado por tanto cuidar de nós! Amém.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3'
  },
  {
    id: 'prayer-3',
    category: 'escola',
    title: 'Amigo das Descobertas (Escola e Brincadeiras)',
    text: 'Querido Amigo Jesus, hoje vou estudar e brincar! Dê-me inteligência para aprender coisas novas e muita paciência para compartilhar meus brinquedos. Que eu seja um bom amigo para todos na escola, acolhendo quem estiver sozinho e espalhando alegria na hora do recreio. Amém!',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'
  },
  {
    id: 'prayer-4',
    category: 'gratidao',
    title: 'Meu Coração Muito Feliz',
    text: 'Senhor da Vida, hoje meu coração quer apenas cantar de felicidade e dizer obrigado! Obrigado pela minha mamãe que cuida de mim, pela minha casinha quentinha, pela saúde e por cada risada que dei hoje. Ter a sua presença no meu coração é meu maior tesouro! Amém!',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3'
  },
  {
    id: 'prayer-5',
    category: 'medo',
    title: 'Escudo Protetor contra o Medo',
    text: 'Quando a noite chegar e eu sentir um pouquinho de medo ou preocupação, eu me lembro de que o Teu amor me envolve como um cobertor quentinho e forte. Tu és o meu escudo e meu protetor. Nada pode me afastar da Tua luz. Respiro fundo e sinto sua paz me acalmar por inteiro. Amém!',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3'
  },
  {
    id: 'prayer-6',
    category: 'dormir',
    title: 'Soninho do Anjo da Guarda',
    text: 'Querido Deus de paz, o dia terminou e eu vou descansar minha cabecinha. Entrego meu corpinho para um sono tranquilo e meus pensamentos para lindos sonhos de amor. Que os anjos guardem o meu quarto e protejam toda a minha família durante toda esta noite estrelada. Amém!',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    bgSound: 'Harpa Celestial e Grilos Noturnos'
  }
];

export const CHALLENGES: Challenge[] = [
  {
    id: 'chall-1',
    title: 'Ajudante Super Secreto',
    description: 'Faça uma boa ação surpresa em casa (como guardar seus brinquedos ou dobrar uma roupinha) sem que ninguém veja!',
    points: 30,
    category: 'ajudar',
    icon: '🧹'
  },
  {
    id: 'chall-2',
    title: 'Compartilhando o Tesouro',
    description: 'Escolha um brinquedo ou jogo que você gosta muito e convide sua mãe ou um amiguinho para brincar com você hoje dividindo tudo!',
    points: 35,
    category: 'compartilhar',
    icon: '🧸'
  },
  {
    id: 'chall-3',
    title: 'Abraço Reparador (Sinal de Paz)',
    description: 'Lembre-se de alguém com quem você teve algum desentendimento ou chateação e dê um abraço carinhoso dizendo "somos amigos!".',
    points: 40,
    category: 'perdoar',
    icon: '🤗'
  },
  {
    id: 'chall-4',
    title: 'Caderno do Sorriso',
    description: 'Aponte com seu dedinho três motivos muito especiais pelos quais você quer agradecer a Deus e conte para quem você ama.',
    points: 25,
    category: 'agradecer',
    icon: '📝'
  }
];

export const MEDALS: Medal[] = [
  {
    id: 'medal-1',
    title: 'Pequeno Discípulo',
    description: 'Desbloqueado ao completar seus primeiros 3 desafios diários de amor prático.',
    icon: '👑',
    color: 'from-amber-400 to-yellow-500'
  },
  {
    id: 'medal-2',
    title: 'Amigo de Jesus',
    description: 'Concedido após mergulhar e ouvir 5 belas histórias ou capítulos bíblicos adaptados.',
    icon: '🤝',
    color: 'from-blue-400 to-indigo-500'
  },
  {
    id: 'medal-3',
    title: 'Coração Bondoso',
    description: 'Praticou a empatia e o perdão sincero em casa, fortalecendo os laços familiares.',
    icon: '💖',
    color: 'from-rose-400 to-pink-500'
  },
  {
    id: 'medal-4',
    title: 'Pequeno Missionário',
    description: 'Ajudou e espalhou ações voluntárias de caridade e suporte ao próximo com alegria.',
    icon: '🕊️',
    color: 'from-teal-400 to-emerald-500'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'quiz-1',
    ageGroup: '0-3',
    difficulty: 'facil',
    category: 'jesus',
    question: 'Quem é o pastorzinho amoroso que cuida muito bem e resgata as ovelhas perdidas?',
    options: ['O Lobo Mau', 'Jesus, o Bom Pastor', 'O passarinho'],
    correctIndex: 1,
    illustration: '🐑',
    explanation: 'Jesus é o nosso Bom Pastor! Ele cuida de cada um de nós com todo amor do mundo e nunca nos deixa solos. Lembre-se, errar faz parte de aprender, e Jesus sempre nos acolhe de braços abertos! Vamos continuar tentando? 🌟'
  },
  {
    id: 'quiz-2',
    ageGroup: '0-3',
    difficulty: 'medio',
    category: 'jesus',
    question: 'O que o menininho ofereceu em sua cestinha que Jesus abençoou e se multiplicou para alimentar todos?',
    options: ['Pãezinhos e peixes', 'Pirulitos e balas', 'Areia da praia'],
    correctIndex: 0,
    illustration: '🍞',
    explanation: 'Isso mesmo! O garotinho dividiu seus 5 pãezinhos e 2 peixinhos, e Jesus fez um milagre lindo para alimentar as pessoas. Compartilhar enche o coração de alegria! Se você errou, não tem problema, errar faz parte da caminhada e agora você aprendeu algo lindo! ✨'
  },
  {
    id: 'quiz-1-diff',
    ageGroup: '0-3',
    difficulty: 'dificil',
    category: 'criador',
    question: 'Como se chama o barco gigante cheio de casais de animaizinhos felizes do vovô Noé?',
    options: ['Arco-Íris Celeste', 'A grande Arca de Noé', 'O Trenzinho da Alegria'],
    correctIndex: 1,
    illustration: '⛵',
    explanation: 'Parabéns pela tentativa! A Arca de Noé foi o barco que Deus pediu para proteger todas as famílias e bichinhos da Terra. Cada erro nos ensina uma história linda de proteção e amor. Continue brilhando no quiz! 🤗'
  },
  {
    id: 'quiz-3',
    ageGroup: '4-6',
    difficulty: 'facil',
    category: 'valores',
    question: 'Como podemos brilhar a nossa luzinha de amor e bondade no dia a dia com a família?',
    options: [
      'Ajudando com um sorriso e compartilhando os nossos brinquedos',
      'Ficando bravo e de braços cruzados',
      'Fazendo pirraça na hora de guardar as coisas'
    ],
    correctIndex: 0,
    illustration: '❤️',
    explanation: 'Brilhar a nossa luz é sobre pequenos gestos de carinho, como ajudar o papai e a mamãe e dividir nossos brinquedos com um sorriso! Errar nos ajuda a entender como agir melhor. Você é muito capaz, continue tentando! 🌱'
  },
  {
    id: 'quiz-4',
    ageGroup: '4-6',
    difficulty: 'medio',
    category: 'valores',
    question: 'Qual atitude fofa e cheia de paciência nos ajuda a consertar as coisas após um desentendimento?',
    options: [
      'Pegar os brinquedos e esconder',
      'Pedir desculpas sinceramente e dar um abraço de paz',
      'Falar num tom de voz alto e zangado'
    ],
    correctIndex: 1,
    illustration: '🤗',
    explanation: 'Isso! Um pedido sincero de desculpas e um abraço bem fofinho tem o poder mágico de consertar qualquer desentendimento. Errar é natural de quem está crescendo, vamos aprender com isso e prosseguir felizes! ☀️'
  },
  {
    id: 'quiz-2-diff',
    ageGroup: '4-6',
    difficulty: 'dificil',
    category: 'valores',
    question: 'Jesus disse que somos o sal da terra e a luz do mundo. O que significa "ser a luz do mundo" para os outros?',
    options: [
      'Brilhar muito amor nas atitudes diárias, ajudando todos com carinho',
      'Acender uma lâmpada ou lanterna bem forte quando ficar no escuro',
      'Ficar calado no canto sem mostrar bondade a ninguém'
    ],
    correctIndex: 0,
    illustration: '✨',
    explanation: 'Ser a luz do mundo significa iluminar a vida das pessoas com bondade, sorrisos e ações gentis! Não fique triste se errou essa pergunta difícil; tentar e aprender é a forma como nos tornamos grandes discípulos de luz! 💖'
  },
  {
    id: 'quiz-5',
    ageGroup: '7-10',
    difficulty: 'facil',
    category: 'valores',
    question: 'No ensinamento do Bom Samaritano, o que significa de verdade amar e ser um "próximo" de alguém?',
    options: [
      'Morar na casa imediatamente ao lado e não brincar junto',
      'Ajudar quem estiver em desamparo com compaixão pura, sem distinção de raça ou origem',
      'Apenas falar palavras bonitas sem tomar nenhuma atitude prática'
    ],
    correctIndex: 1,
    illustration: '❤️',
    explanation: 'O Bom Samaritano nos ensina a olhar com compaixão e ajudar quem precisa, mostrando verdadeiro amor na prática. Errar faz parte da nossa vida e nos dá a chance de fixar ensinamentos ricos. Continue fazendo o bem! 🕊️'
  },
  {
    id: 'quiz-6',
    ageGroup: '7-10',
    difficulty: 'medio',
    category: 'valores',
    question: 'O que diz a famosa "Regra de Ouro" ensinada por Jesus Cristo no Sermão da Colina?',
    options: [
      'Fazer o bem apenas aos amigos que dão presentes para nós',
      'Tratar todas as pessoas exatamente do mesmo modo que gostaríamos de ser tratados',
      'Acumular mais moedas virtuais que os outros participantes'
    ],
    correctIndex: 1,
    illustration: '👑',
    explanation: 'A Regra de Ouro diz para plantarmos nos outros as sementes de carinho e respeito que queremos colher em nós mesmos! Não desanime com o resultado, todo grande mestre também já errou muito no início do aprendizado! 🌟'
  },
  {
    id: 'quiz-3-diff',
    ageGroup: '7-10',
    difficulty: 'dificil',
    category: 'jesus',
    question: 'Quantos discípulos Jesus escolheu de forma especial para caminhar de perto com Ele e espalhar as mensagens de união?',
    options: ['12 discípulos', '7 discípulos', '40 discípulos'],
    correctIndex: 0,
    illustration: '👥',
    explanation: 'Jesus chamou 12 amigos sinceros para serem Seus apóstolos e pregarem o Evangelho de paz pela Terra. Se você se equivocou nessa, lembre-se que os próprios discípulos cometiam erros e continuaram perseverando com Jesus! Siga em frente! 🙌'
  },
  {
    id: 'quiz-7',
    ageGroup: '10-15',
    difficulty: 'facil',
    category: 'valores',
    question: 'Conforme a Parábola dos Talentos, como jovens discípulos aplicam seus melhores talentos e vocações?',
    options: [
      'Escondendo as próprias qualidades por vergonha ou medo da opinião alheia',
      'Desenvolvendo seus dons com iniciativa para servir ao próximo e liderar positivamente',
      'Apenas buscando vantagem pessoal nas atividades do dia a dia'
    ],
    correctIndex: 1,
    illustration: '🌟',
    explanation: 'Deus colocou sementes especiais de talentos em nós para que possamos fazê-las render frutos de amor, liderança e serviço comunitário! Cometer falhas serve para nos ensinar a ter resiliência e amadurecer. Continue com garra! 💡'
  },
  {
    id: 'quiz-8',
    ageGroup: '10-15',
    difficulty: 'medio',
    category: 'valores',
    question: 'O que significa possuir discernimento ético e integridade na pré-adolescência?',
    options: [
      'Seguir cegamente as pressões de grupo sem refletir sobre certo e errado',
      'Pesquisar e escolher o caminho da verdade, justiça e pacificação mesmo quando é mais desafiador',
      'Esperar que os pais tomem todas as decisões e atitudes por você'
    ],
    correctIndex: 1,
    illustration: '💡',
    explanation: 'Ter integridade é seguir os princípios de amor e justiça guiados pela palavra de Deus, sendo honesto mesmo quando ninguém estiver observando. Errar em testes é excelente para recalibrar nossa tomada de decisão! Você vai longe! 🌈'
  },
  {
    id: 'quiz-4-diff',
    ageGroup: '10-15',
    difficulty: 'dificil',
    category: 'valores',
    question: 'Na conhecida carta escrita pelo apóstolo Paulo aos Coríntios, qual é definida como a maior virtude de todas?',
    options: [
      'O Amor (ou Caridade), que nunca falha e tudo suporta',
      'A sabedoria técnica e a inteligência lógica',
      'A força física necessária para vencer grandes obstáculos'
    ],
    correctIndex: 0,
    illustration: '💖',
    explanation: 'Sem Amor nada faria sentido! O amor é o alicerce paciente e bondoso de todas as nossas virtudes éticas e espirituosas. Na vida escolar e espiritual, errar nos torna mais humildes e decididos. Continue jogando! 🌷'
  }
];

export const CHARACTERS: Character[] = [
  {
    id: 'char-1',
    name: 'Maria, a Mãe Amorosa',
    role: 'Exemplo de Carinho e Proteção',
    funFact: 'Maria adorava olhar as estrelas e cantar canções de ninar suaves para o bebê Jesus descansar tranquilo.',
    shortStory: 'Maria era uma jovem cheia de luz que sempre respondia aos desafios da vida com um generoso "Sim!" do fundo da alma. Ela ensinou Jesus a dar seus primeiros passos, a falar com doçura e a olhar para todas as criações do Criador com profundo amor e respeito maternal.',
    offlineActivity: 'Atividade em Família: Faça um lindo desenho de agradecimento e dê um super abraço apertado na sua mamãe ou em quem cuida de você com muito amor!',
    illustration: '🌺'
  },
  {
    id: 'char-2',
    name: 'Pedro, o Pescador Corajoso',
    role: 'Líder dos Amigos de Jesus',
    funFact: 'Pedro trabalhava em um grande barco no mar e sabia nadar incrivelmente rápido como um peixinho!',
    shortStory: 'Pedro era um homem de ação e de coração sincero que pescava no lago da Galileia. Quando conheceu Jesus, ele decidiu se tornar um "pescador de corações", viajando por muitas terras para contar sobre as lições de bondade, superando seus medos para defender a verdade.',
    offlineActivity: 'Atividade em Família: Com a ajuda da mamãe, faça um barquinho de dobradura de papel e coloque-o para flutuar em uma bacia com água!',
    illustration: '⛵'
  },
  {
    id: 'char-3',
    name: 'Lázaro, o Amigo Fiel',
    role: 'Símbolo da Força da Amizade',
    funFact: 'Lázaro tinha duas irmãs maravilhosas chamadas Marta e Maria que adoravam preparar bolos de figo para Jesus.',
    shortStory: 'Lázaro morava em uma pequena vila de Betânia e compartilhava uma amizade profunda e leal com Jesus. Ele nos ensina que manter os amigos verdadeiros por perto nos dá força e resiliência, e que o amor de Jesus é forte o suficiente para superar qualquer tristeza profunda.',
    offlineActivity: 'Atividade em Família: Ligue ou envie um recado de áudio fofo para um amigo querido dizendo o quanto você gosta da companhia dele!',
    illustration: '🌿'
  }
];

export const BIBLE_CHAPTERS: BibleChapter[] = [
  {
    id: 'chap-1',
    chapterNum: 1,
    title: 'A Regra de Ouro (O Sermão da Colina)',
    content: 'Jesus subiu em um monte coberto de flores douradas, sentou-se com as crianças e ensinou as lições mais doces. Ele abriu os braços e disse: "Tratem todas as pessoas do mesmo jeitinho que vocês gostariam de ser tratados. Se vocês querem receber carinho, dêem carinho. Se querem ser perdoados, perdoem também. É assim que o amor se espalha!". Ele também explicou que somos como pequenas luzinhas que brilham na noite, clareando o caminho para todos verem.',
    ethicalLesson: 'O amor é uma via de mão dupla. Fazer o bem aos outros é a forma mais bonita de demonstrar nossa ligação direta com a Fonte Divina de Amor.'
  },
  {
    id: 'chap-2',
    chapterNum: 2,
    title: 'Crescendo com Sabedoria e Gentileza',
    content: 'Quando Jesus era uma criança como você, ele morava na graciosa Nazaré com seus pais, Maria e José. Ele não tinha superpoderes barulhentos; seu poder era a escuta e cooperação. Ele ajudava seu pai na oficina de madeira, guardava seus brinquedos, respeitava as orientações da sua mamãe e brincava alegremente com as outras crianças. A Bíblia nos conta de forma singela que ele crescia em tamanho, inteligência e graça diante do Criador e de todos as pessoas ao seu redor.',
    ethicalLesson: 'Ser obediente, útil e amável em nosso lar é a nossa primeira e mais importante missão espiritual de amor.'
  }
];

export const JOURNEY_NODES: JourneyNode[] = [
  {
    id: 'node-1',
    title: 'Estrela de Belém',
    description: 'Jesus nasce em uma humilde manjedoura, envolto pelo carinho dos animais de estrela brilhante.',
    ethicalLesson: 'A verdadeira grandeza nasce na simplicidade e na humildade de coração.',
    order: 1,
    ageRecommendation: '0-10 anos'
  },
  {
    id: 'node-2',
    title: 'O Aprendiz de Nazaré',
    description: 'Jesus cresce respeitando e auxiliando sua família com alegria sincera.',
    ethicalLesson: 'Aprender e colaborar em casa enche a alma de sabedoria e luz.',
    order: 2,
    ageRecommendation: '0-10 anos'
  },
  {
    id: 'node-3',
    title: 'O Sermão do Monte',
    description: 'O Mestre sobe na colina florida e ensina a Regra de Ouro para todas as famílias do plano.',
    ethicalLesson: 'Faça aos outros o que você gostaria que fizessem com você.',
    order: 3,
    ageRecommendation: '3-10 anos'
  },
  {
    id: 'node-4',
    title: 'A Multiplicação dos Pães',
    description: 'Jesus ensina que compartilhar nosso alimento e amor gera milagres de fartura.',
    ethicalLesson: 'Dividir o nosso pão e brinquedos traz a verdadeira felicidade.',
    order: 4,
    ageRecommendation: '0-10 anos'
  },
  {
    id: 'node-5',
    title: 'Acolhendo as Crianças',
    description: 'Jesus protege e abraça as crianças dizendo: "Deixem as criancinhas virem a mim!".',
    ethicalLesson: 'A pureza e inocência das crianças guardam as chaves mais divinas.',
    order: 5,
    ageRecommendation: '0-10 anos'
  }
];
