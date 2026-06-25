import { AgeGroup } from '../types';

export interface JesusStory {
  id: string;
  title: string;
  category: 'Milagre' | 'Parábola' | 'Ensinamento' | 'Vida de Jesus';
  illustration: string;
  summary: string;
  bibleReference: string;
  content: {
    '0-3': string;
    '4-6': string;
    '7-10': string;
    '10-15': string;
  };
}

export const JESUS_STORIES: JesusStory[] = [
  {
    id: 'js-1',
    title: 'O Nascimento de Jesus',
    category: 'Vida de Jesus',
    illustration: '👶',
    summary: 'O nascimento humilde e lindo do Menino Jesus em uma manjedoura quente.',
    bibleReference: 'Lucas 2:1-20',
    content: {
      '0-3': 'Olha só! Um lindo bebezinho nasceu! É o Menino Jesus. Ele dorme no colinho da mamãe Maria. Os animaizinhos da fazenda fazem "muuu" e "bééé" bem baixinho para não acordar o bebê. O Papai do Céu mandou Jesus porque ama muito você! Durma com as bênçãos do céu.',
      '4-6': 'Maria e José viajaram para uma cidadezinha chamada Belém. Como todas as portinhas estavam fechadas, eles dormiram no estábulo dos animaizinhos. Foi lá que o bebê Jesus nasceu, no meio da palha quentinha! Anjos cantaram no céu: "Glória nas alturas!". Jesus veio para ser o nosso melhor amigo e nos ensinar o amor.',
      '7-10': 'Em uma noite estrelada em Belém, Maria deu à luz ao Menino Jesus e o deitou com carinho em uma manjedoura de palha. Pastores de ovelhas receberam a gloriosa notícia de anjos luminosos e correram para ver o Salvador. O Criador escolheu um lugar simples e humilde para nos mostrar que o verdadeiro valor de uma pessoa não está na riqueza material, mas na pureza e no amor do coração.',
      '10-15': 'A história do nascimento de Jesus em Belém desafia as convenções do poder temporal. Nascido na obscuridade de um estábulo doméstico, longe de palácios reais, Jesus revela um Deus que escolhe a vulnerabilidade e a simplicidade para se aproximar da humanidade. Os pastores — marginalizados na época — foram os primeiros convidados à celebração da paz global. Esse evento nos ensina que liderar com propósito de verdade começa na humildade.'
    }
  },
  {
    id: 'js-2',
    title: 'A Estrela do Oriente e os Reis Magos',
    category: 'Vida de Jesus',
    illustration: '🌟',
    summary: 'Três sábios do Oriente seguem uma grande estrela brilhante para encontrar o bebê real.',
    bibleReference: 'Mateus 2:1-12',
    content: {
      '0-3': 'Veja no céu! Uma estrela bem grande e brilhante! Pisca-pisca! Três reis seguiram a luzinha para dar presentes para o bebê Jesus. Jesus brilha como essa estrelinha no seu coração.',
      '4-6': 'Três homens muito sábios, os Reis Magos, viram uma estrela especial brilhando forte no céu. Eles sabiam que ela mostrava onde estava o Menino Jesus! Eles viajaram de longe e trouxeram presentes lindos: ouro, incenso e mirra. Quando dividimos nossas coisinhas, imitamos esse carinho de dar presentes.',
      '7-10': 'Guiados por uma estrela misteriosa no Oriente, os Reis Magos (Gaspar, Melchior e Baltasar) viajaram por desertos para render homenagem ao recém-nascido Jesus. Eles trouxeram presentes cheios de significado: ouro para um rei, incenso para a comunhão divina, e mirra para o acolhimento humano. Essa jornada nos ensina a persistir em busca da sabedoria superior e a compartilhar nossos melhores talentos e recursos.',
      '10-15': 'A visita dos Magos do Oriente simboliza a universalidade da mensagem de Jesus Cristo, superando barreiras culturais, nacionais e religiosas. Ao seguirem a estrela, os intelectuais da época reconheceram que a sabedoria divina fala de muitas maneiras ao coração humano. Os presentes que entregaram nos inspiram a pôr nossas capacidades intelectuais e posses a serviço da paz e do bem comum.'
    }
  },
  {
    id: 'js-3',
    title: 'Jesus aos 12 anos no Templo',
    category: 'Vida de Jesus',
    illustration: '⛪',
    summary: 'O jovem Jesus dialoga com sabedoria profunda com os grandes sábios em Jerusalém.',
    bibleReference: 'Lucas 2:41-52',
    content: {
      '0-3': 'Jesus era um garotinho como você! Ele gostava de ouvir histórias e conversar com os amigos sobre o Papai do Céu. Ele sorria muito e respeitava seus pais.',
      '4-6': 'Quando Jesus tinha 12 anos, ele foi com sua família para um templo lindo. Seus pais o acharam conversando com os professores mais velhos sobre o Criador de forma muito inteligente! Jesus adorava aprender. Estudar e escutar as pessoas nos ajuda a crescer felizes e cheios de Deus.',
      '7-10': 'Durante a festa da Páscoa em Jerusalém, o jovem Jesus acabou se distanciando de seus pais. Maria e José o procuraram angustiados e o encontraram três dias depois no Templo, sentado entre os doutores da Lei, ouvindo-os e fazendo perguntas inteligentes que impressionavam a todos. Jesus respondeu que devia cuidar "das coisas de Seu Pai". Isso nos motiva a buscar conhecimento acadêmico e espiritual desde cedo.',
      '10-15': 'Aos 12 anos, transição para a maturidade judaica, Jesus demonstrou uma clara percepção de sua vocação existencial e discernimento próprio na "Casa do Pai". O diálogo equilibrado que estabeleceu de igual para igual com os acadêmicos e teólogos de sua época ensina que a juventude é um tempo precioso de reflexão crítica, busca por sabedoria interior e consolidação de valores espirituais autênticos.'
    }
  },
  {
    id: 'js-4',
    title: 'O Batismo de Jesus por João',
    category: 'Vida de Jesus',
    illustration: '💧',
    summary: 'Jesus é batizado nas águas do Rio Jordão e uma pomba branca desce do céu.',
    bibleReference: 'Mateus 3:13-17',
    content: {
      '0-3': 'A água é clarinha e fresca! João Batista colocou água na cabeça de Jesus para mostrar o amor puro de Deus. Uma pombinha branca veio do céu. Que lindo!',
      '4-6': 'Jesus entrou na água do Rio Jordão junto com seu primo João. Quando ele saiu da água, o céu se abriu e uma pomba branca e macia desceu pertinho dele. Uma voz doce disse: "Esse é o meu Filho querido!". A água nos ajuda a ficar limpinhos e nos lembra que somos filhos muito amados do Criador.',
      '7-10': 'No Rio Jordão, João Batista batizava as pessoas para arrependimento e renovação. Mesmo limpo de qualquer erro, Jesus fez questão de ser batizado por João para cumprir a justiça e a união comunitária. Ao sair das águas, o Espírito Santo desceu sob a forma de uma pomba branca, inaugurando sua missão de paz. Esse gesto nos chama a renovar o compromisso de viver com propósitos transparentes e fraternos.',
      '10-15': 'O batismo de Jesus no Jordão representa a sua plena identificação com a humanidade em sua jornada de busca e purificação. O início público do ministério de Jesus com esse sacramento comunitário nos inspira a assumir compromissos éticos formais em nossos grupos de convivência. É uma afirmação clara de aliança, transparência interior e prontidão de liderar a partir do exemplo pessoal.'
    }
  },
  {
    id: 'js-5',
    title: 'A Tentação no Deserto',
    category: 'Vida de Jesus',
    illustration: '🏜️',
    summary: 'Jesus escolhe o caminho do bem e resiste às tentações mentais no deserto deserto.',
    bibleReference: 'Mateus 4:1-11',
    content: {
      '0-3': 'Jesus é forte! No deserto bem quente, ele escolheu fazer sempre o bem e amar as pessoas. Quando tiver medo ou ficar bravo, pense em Jesus e fique em paz.',
      '4-6': 'Jesus passou 40 dias no deserto refletindo e orando. Algumas ideias ruins surgiram na mente dele para fazê-lo desistir de ser bom, mas Jesus foi forte e disse "não!". Ele preferiu usar seu coração para ajudar os outros, e não a si mesmo. Nós também podemos respirar fundo e escolher fazer o bem hoje!',
      '7-10': 'Antes de começar seu trabalho público, Jesus foi ao deserto jejuar. Longe dos holofotes, ele enfrentou tentações que testavam seu caráter e poder: transformar pedras em pão pela vaidade, usar o orgulho para obter prestígio ou buscar poder sobre todos à força. Respondendo com palavras das Escrituras, Jesus ensinou que devemos alimentar nossa alma com a verdade e não ser egoístas.',
      '10-15': 'A tentação no deserto simboliza os perigos do autoengano ao longo da nossa formação moral. Jesus é testado naqueles pontos que costumam corromper líderes: o consumismo excessivo (pão), o exibicionismo egocêntrico (desafiar as leis físicas por vaidade) e o controle autoritário sobre os outros. Resistir a esses apelos mostra que a verdadeira maturidade consiste no autodomínio, na integridade espiritual e na recusa por atalhos éticos.'
    }
  },
  {
    id: 'js-6',
    title: 'O Chamado dos Primeiros Discípulos',
    category: 'Vida de Jesus',
    illustration: '🎣',
    summary: 'Jesus convida pescadores comuns para trabalhar em equipe semeando a paz pelo mundo.',
    bibleReference: 'Mateus 4:18-22',
    content: {
      '0-3': 'Vamos pescar? Com as mãos, bate palmas! Jesus fez amigos pescadores e disse: "Venham comigo plantar flores de amor!". Todos sorriram muito e andaram juntos.',
      '4-6': 'Jesus estava andando e viu homens pescando num barco. Ele os chamou para trabalhar em equipe e serem "pescadores de gente", ou seja, ensinar as pessoas a se amarem e perdoarem. Eles deixaram as redes e aceitaram o convite. Juntos, somos mais fortes para ajudar a nossa comunidade!',
      '7-10': 'À beira do Mar da Galileia, Jesus encontrou Pedro, André, Tiago e João consertando suas redes de pesca. Ele fez um convite revolucionário: "Acompanhem-me, e ajudarei vocês a pescarem corações de pessoas!". Formando uma rede de discipulado baseada na confiança mútua, esses trabalhadores comuns revolucionaram o mundo. Isso nos ensina o extraordinário poder do trabalho em equipe direcionado para a paz.',
      '10-15': 'Ao escolher trabalhadores braçais e comuns como primeiros discípulos, Jesus inverteu a lógica de sua época, na qual apenas a elite acadêmica era admitida para o aprendizado espiritual profundo. Ele convida o ser humano a transformar sua ocupação mundana em um canal de propósito sublime. Cooperar na edificação de um mundo pacífico exige de nós disposição de aprender em comunidade e criar laços profundos de solidariedade.'
    }
  },
  {
    id: 'js-7',
    title: 'O Primeiro Milagre: Bodas de Caná',
    category: 'Milagre',
    illustration: '🍇',
    summary: 'Jesus atende ao pedido de sua mãe Maria e transforma água em um vinho delicioso de celebração.',
    bibleReference: 'João 2:1-11',
    content: {
      '0-3': 'O suquinho acabou, mas Jesus colocou água em vasos e virou o suquinho de uva mais gostoso! Viva! Jesus traz alegria e paz para a nossa casinha!',
      '4-6': 'Jesus e Maria foram a um casamento festivo, mas o suco especial de uva acabou antes do tempo. Jesus ouviu sua mamãe com respeito e encheu potes de água simples, transformando-os em uma bebida deliciosa! Todos festejaram felizes. Jesus ama festas em família e quer que o nosso lar viva em constante alegria.',
      '7-10': 'Durante a festa de um casamento em Caná da Galileia, faltou vinho, um símbolo clássico da alegria de viver na época. Maria pediu ajuda de Jesus, que orientou os servos a encherem grandes talhas com água purificadora. Milagrosamente, a água transformou-se no melhor vinho da celebração. Esse sinal nos ensina que a presença de Jesus transforma situações de escassez em abundância interior e fortalece a harmonia familiar.',
      '10-15': 'O primeiro milagre de Jesus, ocorrido em uma descontraída festa de casamento e mediado pela intercessão empática de Maria, valida a importância do companheirismo e das conexões afetuosas da juventude. Ao converter água simples no melhor produto da videira, Jesus revela que sua missão não é reprimir o prazer e as celebrações saudáveis da vida, mas de transfigurá-las em fontes de comunhão verdadeira e gratidão espiritual.'
    }
  },
  {
    id: 'js-8',
    title: 'O Sermão da Montanha',
    category: 'Ensinamento',
    illustration: '⛰️',
    summary: 'Do alto da colina, Jesus deita orientações lindas sobre bem-aventuranças e perdão.',
    bibleReference: 'Mateus 5:1-12',
    content: {
      '0-3': 'Suba comigo no morro! O vento faz soprar o cabelinho ... "Bshhh". Jesus sentou na grama verde e disse: "Bem-aventurados os pacíficos. Sejam bem bonzinhos, o Papai do Céu ama vocês!".',
      '4-6': 'Jesus subiu uma colina bem verde, sentou na grama macia e ensinou coisas lindas aos seus amigos. Ele disse que as pessoas gentis, pacíficas e consoladoras são muito felizes e queridas por Deus! Ele nos pede para não brigar e perdoar sempre. Quando somos carinhosos, ajudamos o mundo a ficar cheio de flores de paz.',
      '7-10': 'No Sermão da Montanha, a maior palestra sobre ética de todos os tempos, Jesus apresentou as Bem-aventuranças. Ele declarou felizes aqueles que trabalham ativamente pela paz, os que consolam os tristes, os humildes e os misericordiosos. Ele inverteu os padrões de sucesso do mundo egoísta e colocou no topo as atitudes pacíficas e de integridade com o próximo.',
      '10-15': 'O Sermão da Montanha constitui o núcleo ético e filosófico dos ensinamentos de Jesus Cristo. Distanciando-se do legalismo cego, Ele propõe um estilo de vida caracterizado pela transparência absoluta dos sentimentos, amor radical aos adversários ("orem pelos que perseguem vocês") e uma atitude não violenta de resistência ativa. É o guia perfeito para construir a maturidade emocional, rejeitar o ódio e liderar pela paz cósmica.'
    }
  },
  {
    id: 'js-9',
    title: 'A Regra de Ouro',
    category: 'Ensinamento',
    illustration: '👑',
    summary: 'Trate os outros exatamente da maneira como você gostaria de ser tratado.',
    bibleReference: 'Mateus 7:12',
    content: {
      '0-3': 'Abrace seu amiguinho com amor! Dê um brinquedo fofo com carinho. Jesus ensina: "Seja muito bonzinho e faça cosquinhas de alegria no seu irmão!". No final, dê uma gargalhada!',
      '4-6': 'Jesus ensinou uma regrinha mágica de ouro para evitar qualquer briguinha: "Faça para os outros exatamente aquilo que você gostaria que fizessem com você!". Se você quer receber carinho, dê carinho de presente para as pessoas! Assim, todos vivem com o coração quentinho.',
      '7-10': 'Jesus ensinou a famosa "Regra de Ouro": "Tratem os outros da mesma forma que vocês querem ser tratados". Essa pérola simples e profunda serve como um espelho de conduta imediato. Se desejamos empatia, respeito e ser perdoados, devemos exercitar esses valores ativamente nas rodas de amizade na escola, na rua e no convívio familiar diário.',
      '10-15': 'A Regra de Ouro formulada por Jesus é amplamente reconhecida como a síntese suprema de reciprocidade moral comum a todas as grandes filosofias e tradições éticas da história humana. Exige que descentralizemos o nosso próprio "eu" (egocentrismo) para aprender a nos colocar no lugar das outras pessoas. Adotá-la como pilar no dia a dia fortalece a inteligência social e combate o bullying escolar.'
    }
  },
  {
    id: 'js-10',
    title: 'A Oração do Pai Nosso',
    category: 'Ensinamento',
    illustration: '🙏',
    summary: 'Jesus ensina seus discípulos a conversar com o Criador através de uma oração cheia de confiança.',
    bibleReference: 'Mateus 6:9-13',
    content: {
      '0-3': 'Junte as mãozinhas e olhe para o céu. "Papai do Céu, guarde o meu soninho, abençoe a mamãe, o papai e traga pãozinho gostoso. Amém!". Sinta o vento do amor de Deus te abençoar.',
      '4-6': 'Jesus ensinou uma prece muito querida chamada Pai Nosso. Nela, nós agradecemos ao Criador que mora no céu, pedimos proteção para o nosso dia, alimento fresquinho e paz nas nossas atitudes. Ele nos pede para perdoar quem nos chateou, sabendo que também somos amados. Falar com Deus traz calma para noites de sono serenas.',
      '7-10': 'Ao ver Jesus orando com tranquilidade, seus discípulos pediram: "Mestre, ensina-nos a orar!". Ele deitou a oração do "Pai Nosso", ensinando que não precisamos de discursos rebuscados para falar com o Criador. Pedimos apenas o pão de sustento cotidiano, o perdão de nossos erros diários à medida que também perdoamos quem nos machucou, e força para recusar opções egoístas.',
      '10-15': 'A oração modelo do Pai Nosso é um manifesto de intimidade espiritual profunda e responsabilidade social mútua. Ao dizer "Pai Nosso" (e não apenas "meu"), Jesus nos une como uma grande família universal sem distinção de raça ou nacionalidade. O clamor por pão suficiente e reconciliação imediata com o próximo desafia o jovem contemporâneo a viver com consumo responsável, empatia, espírito compassivo e fraternidade global.'
    }
  },
  {
    id: 'js-11',
    title: 'O Amigo do Telhado',
    category: 'Milagre',
    illustration: '🏠',
    summary: 'Quatro amigos superando obstáculos para ajudar um jovem paralítico a encontrar Jesus.',
    bibleReference: 'Marcos 2:1-12',
    content: {
      '0-3': 'Olha aqueles amigos carregando um amigo doente! Eles subiram no telhado! "Trec-trec!" e desceram o amiguinho até Jesus. Jesus sorriu com amor e disse: "Você está forte, pode andar!".',
      '4-6': 'Havia um homem que não conseguia mexer as perninhas para andar. Como a casa onde Jesus estava tinha muita gente na porta, seus quatro amigos subiram as escadas, criaram uma portinha no telhado e desceram a caminha dele amarrada por cordas! Jesus ficou tão feliz com a união e carinho deles que curou o homem! Que maravilha ser um bom amigo!',
      '7-10': 'Um paralítico precisava encontrar Jesus em Cafarnaum, mas a multidão impenetrável impedia a aproximação. Mostrando coragem e superação criativa, seus quatro fiéis amigos subiram no telhado da casa, removeram algumas telhas de argila e o baixaram em sua maca diretamente em frente ao Salvador. Ao ver essa maravilhosa fé coletiva, Jesus curou e reabilitou o homem. Isso nos mostra que a verdadeira amizade supera barreiras.',
      '10-15': 'A audaciosa ação do grupo de Cafarnaum ilustra uma belíssima verdade sobre a amizade integradora e a solidariedade: às vezes, precisamos apoiar e "carregar a maca" uns dos outros nos dias mais cinzentos da vida. A aprovação sincera de Jesus ao esforço obstinado daquele coletivo ressalta que a cooperação ativa em favor dos necessitados remove as telhas do preconceito, restaurando a dignidade física, mental e comunitária de quem precisa.'
    }
  },
  {
    id: 'js-12',
    title: 'A Acalmação da Tempestade',
    category: 'Milagre',
    illustration: '⛵',
    summary: 'Jesus acalma o vento furioso e as ondas do mar agitado com sua voz de paz.',
    bibleReference: 'Marcos 4:35-41',
    content: {
      '0-3': 'O vento faz "vushhh"! O barquinho balança suavemente na água... Mas Jesus está dormindo quentinho com a cabeça numa almofada. Ele acorda e sussurra: "Silêncio, mar". E tudo fica calminho, calminho.',
      '4-6': 'Jesus e seus amigos estavam em um barquinho de madeira quando começou um vento forte e ondas gigantes cobriram o barco! Todos ficaram assustados, mas Jesus estava deitado em paz, dormindo calmo. Os amigos o acordaram assustados, e ele esticou os braços e ordenou à tempestade: "Acalme-se, fique em silêncio!". Imediatamente, o mar e o vento ficaram tranquilos. Com Jesus do nosso lado, o medo desaparece.',
      '7-10': 'Enquanto navegavam no Mar da Galileia, uma forte tempestade com rajadas de vento surpreendeu os discípulos de Jesus, que temeram que o barco afundasse. Despertando o Mestre com clamores, Jesus levantou-se e repreendeu o vento e as ondas de forma firme: "Aquietem-se!". Fez-se imediata e imensa calmaria. Essa passagem nos educa a acalmar os sentimentos de ansiedade e focar na fé quando enfrentamos temporais em nossa mente.',
      '10-15': 'A narrativa da tempestade acalmada evoca as turbulências emocionais — lutos, pressões sociais, incertezas escolares e dilemas formativos — comuns na transição para a adolescência. Jesus desafia a nossa tendência de desesperar sob forte pressão exterior. O convite é cultivar um porto seguro espiritual interno, uma serenidade capaz de sobrepujar barulhos e tormentas externas, restaurando nosso equilíbrio mental e coragem inabalável.'
    }
  },
  {
    id: 'js-13',
    title: 'O Cego de Jericó',
    category: 'Milagre',
    illustration: '👁️',
    summary: 'Bartimeu clama com coragem por compaixão e recupera a visão pela força de sua determinação.',
    bibleReference: 'Marcos 10:46-52',
    content: {
      '0-3': 'Sinta o calorzinho do sol! Bartimeu não conseguia enxergar as cores bonitas. Ele pediu ajuda e Jesus limpou os olhinhos dele! Ele viu os passarinhos, as flores amarelas e a carinha sorridente de Jesus e chorou de alegria.',
      '4-6': 'Um homem chamado Bartimeu morava pertinho do caminho. Sendo ceguinho, ele não conseguia ver as borboletas e as cores do dia. Ao ouvir que Jesus estava passando, ele gritou com esperança: "Jesus, ajude-me!". Mesmo quando as pessoas mandaram ele calar a boca, ele gritou mais forte. Jesus o chamou por perto e disse: "Você é muito corajoso e sua fé te curou!". Bartimeu voltou a ver as maravilhas do mundo!',
      '7-10': 'Batimeu, um mendigo que vivia cego às margens da movimentada estrada de Jericó, ao saber da aproximação de Jesus, começou a clamar em alto tom por socorro. Ignorando as intimidações repressores da multidão cética, persistiu na oração com coragem de leão. Jesus parou todo o cortejo para atendê-lo e escutou o seu sincero pedido: "Mestre, eu quero voltar a enxergar!". Ele foi curado no mesmo instante. Esse exemplo nos incentiva a perseverar em nossos propósitos dignos.',
      '10-15': 'A cura de Bartimeu aborda conceitos profundos de autoafirmação e protagonismo social na adolescência. Bartimeu não se deixou calar pelo clamor limitador das pessoas ao redor e ousou pedir socorro com determinação inabalável. Jesus, ao perguntar "O que você quer que eu te faça?", devolve ao indivíduo marginalizado o poder de sua própria escolha pessoal e de sua reinserção ativa na vida comunitária de Jericó.'
    }
  },
  {
    id: 'js-14',
    title: 'A Cura do Centurião',
    category: 'Milagre',
    illustration: '🛡️',
    summary: 'O respeito, empatia e fé de um respeitável capitão romano trazem bem-estar e saúde ao seu assistente.',
    bibleReference: 'Mateus 8:5-13',
    content: {
      '0-3': 'Um soldadinho humilde pediu: "Não precisa ir à minha casa, apenas fale uma palavrinha e meu amigo vai melhorar". E Jesus abençoou de longe com muito carinho. Durma seguro, Deus cuida de você de perto e de longe!',
      '4-6': 'Um centurião — que era o líder de um grupo grande de soldados — foi até Jesus pedir ajuda para curar o seu melhor ajudante que estava doente e acamado. O chefe romano disse: "Eu sei que o senhor tem um poder de amor gigante de Deus. Apenas diga uma palavra de longe que ele ficará bom!". Jesus sorriu alegre com tamanha confiança e o ajudante melhorou na mesma hora.',
      '7-10': 'Em Cafarnaum, um centurião romano (um militar estrangeiro) demonstrou notável empatia ao suplicar a Jesus pela cura de seu servo paralítico. Quando Jesus se propôs a ir até sua habitação, o centurião retrucou sentindo-se indigno de recebê-lo e declarou: "Mestre, basta uma única palavra Sua e meu servo se curará!". Jesus elogiou publicamente sua fé sem fronteiras. Aprendemos o valor da humildade diante da sabedoria superior.',
      '10-15': 'A atitude do soldado imperial romano, que cruzou fronteiras de nacionalidade e status para interceder por seu humilde subordinado doente, serve como um poderoso contraexemplo contra a arrogância e o despotismo militar de sua época. Mostra que o verdadeiro respeito, a integridade moral e a empatia não se provam pela força bruta ou autoritarismo das armas, mas sim pela compaixão profunda com os frágeis e vulneráveis.'
    }
  },
  {
    id: 'js-15',
    title: 'Jesus caminha sobre as águas',
    category: 'Milagre',
    illustration: '🌊',
    summary: 'Jesus caminha sobre ondas instáveis e estende a mão para segurar Pedro quando ele treme de medo.',
    bibleReference: 'Mateus 14:22-33',
    content: {
      '0-3': 'Dá um abraço quentinho! O mar fez barulho forte, mas Jesus veio andando sobre a água com calma para segurar as mãos dos seus amiguinhos. Ele é o seu abrigo protetor.',
      '4-6': 'Em uma noite muito escura, os amigos de Jesus estavam em um barquinho balançando bastante nas ondas de vento forte. De repente, eles viram Jesus vindo de longe, andando com os pés por cima das águas agitadas! No início, eles pensaram que era um fantasma, mas Jesus falou doce: "Coragem! Sou eu, fiquem em paz!". Pedro tentou andar no mar, fraquejou de susto, mas Jesus segurou sua mão firme com amor.',
      '7-10': 'Os discípulos enfrentavam ventos contrários no Mar da Galileia na calada da noite. Subitamente, avistaram Jesus caminhando serenamente sobre as ondas da água profunda. Pedro ousou ir ao encontro dEle andando sobre a superfície instável, mas ao olhar os ventos fortes e se encher de dúvidas espirituais e medo, começou a afundar no lodo. Imediatamente Jesus estendeu o braço forte, resgatou-o e disse: "Por que você duvidou?". Aprendemos a manter o foco no amor divino nos dias instáveis.',
      '10-15': 'Caminhar calmamente sobre ondas tempestuosas evoca as pressões de instabilidade geracional comuns aos jovens estudantes. Quando as ondas da autoimagem frágil, as cobranças excessivas e o desânimo conspiram para nos arrastar para baixo, nossa tendência humana é vacilar. Jesus estendendo a mão para erguer Pedro no instante do receio ilustra que não há julgamento ou reprovação em nossas fraquezas, mas sim acolhimento compassivo e imediata proteção de paz.'
    }
  },
  {
    id: 'js-16',
    title: 'A Parábola da Ovelha Perdida',
    category: 'Parábola',
    illustration: '🐑',
    summary: 'O pastorzinho bom deixa noventa e nove ovelhinhas seguras para procurar a pequenina perdida na mata.',
    bibleReference: 'Lucas 15:3-7',
    content: {
      '0-3': '"Bééé!" Feche os olhinhos com sono doce... Uma ovelhinha se perdeu da fazenda, mas o Pastor fofo andou bastante e a achou. Ele a pegou no colo com muito carinho sob as estrelas cintilantes.',
      '4-6': 'Um pastorzinho de coração generoso tinha cem ovelhas macias. Certo dia, ao contar as ovelhas, ele percebeu que uma ovelhinha curiosa tinha se perdido na floresta escura dos lobos. Com muito amor, ele deixou as noventa e nove seguras no curral e procurou a perdida até achá-la. Ele a colocou nos ombros com um sorrisão de alegria e fez uma festa em casa! Jesus cuida muito bem de você!',
      '7-10': 'Jesus ensinou a Parábola da Ovelha Perdida para explicar que cada ser humano tem um valor imensurável para o Pai do Céu. Um bom pastor possui cem ovelhas e percebe a perda de uma única. Ele se esforça em buscá-la nos vales e matas até resgatá-la em segurança de perigos. Essa parábola nos mostra que ninguém é insignificante no reino do bem ou deve ser esquecido e deixado de lado na escola ou na vizinhança.',
      '10-15': 'Esta famosa metáfora da reconciliação confronta o individualismo cínico que descarta minorias no dia a dia societário. O Pastor empenhado que divide as atenções e se mobiliza para restabelecer a integridade de um único indivíduo perdido ensina que uma verdadeira comunidade compassiva e de liderança ativa só se prova acolhedora pelas políticas de atenção cuidadosa aos mais indefesos e isolados do convívio fraterno.'
    }
  },
  {
    id: 'js-17',
    title: 'A Parábola do Filho Pródigo',
    category: 'Parábola',
    illustration: '👋',
    summary: 'Um filho arrependido de escolhas infelizes retorna para casa e ganha o abraço mais acolhedor do pai.',
    bibleReference: 'Lucas 15:11-32',
    content: {
      '0-3': 'O papai abriu os braços bem grandes e deu o maior abraço carinhoso do mundo! "Que bom que você voltou, meu filho!". O amor do Papai do Céu perdoa todos os nossos desentendimentos pequenos com paz plena.',
      '4-6': 'Um rapaz pediu suas economias, viajou para longe e gastou tudo de forma egoísta, ficando com muita fome no campo. Triste, ele resolveu voltar para a casa do seu pai e pedir desculpas sinceras. Quando o pai o viu chegando de longe, correu feliz da vida, abriu os braços, beijou-o com amor e deu uma festa de boas-vindas para celebrar o perdão!',
      '7-10': 'Esta parábola nos conta de um jovem que quis pegar sua herança e viajou de forma inconsequente, desperdiçando sua vida em más companhias até perder tudo nas mãos dos outros. Diante da extrema necessidade, ele se arrependeu e voltou humilde para o lar paterno. O pai carinhoso o avistou ao longe no horizonte, correu feliz ao seu encontro, acolheu-o com grande afeto de perdão e não cobrou de seus erros. Aprendemos o valor infinito do amor familiar e da reconciliação.',
      '10-15': 'A Parábola do Filho Pródigo oferece um rico mapa psicológico sobre escolhas autônomas na juventude, responsabilidade pessoal subsequente e o poder terapêutico do profundo perdão parental. O perdão gratuito do pai restaura instantaneamente a dignidade pessoal do errante que "caiu em si". Ensina que errar faz parte da maturidade humana, mas que o retorno a valores éticos, integridade espiritual e paz familiar é a maior atitude de inteligência que um jovem pode tomar.'
    }
  },
  {
    id: 'js-18',
    title: 'A Parábola do Bom Samaritano',
    category: 'Parábola',
    illustration: '❤️',
    summary: 'Um herói inesperado cuida de um machucado com carinho após outros passarem reto.',
    bibleReference: 'Lucas 10:25-37',
    content: {
      '0-3': 'Você quer consertar o dodói? Vamos colocar um curativo bem carinhoso com as pontinhas dos dedinhos ... "Plic". O bom Samaritano limpou a ferida e foi um amiguinho maravilhoso.',
      '4-6': 'Havia um homem deitado na beira da estrada de terra, machucado e triste. Pessoas importantes passaram por perto com pressa e não pararam. Mas um viajante estrangeiro de bom coração passou, limpou os joelhos machucados dele e o levou para a hospedaria para se curar. Jesus quer que nós sejamos muito amáveis ajudando todo mundo.',
      '7-10': 'Um viajante foi ferido e assaltado no caminho. Um sacerdote de renome e depois um levita instruído passaram de largo pela vítima agonizante por comodismo. Por fim, veio um Samaritano — cuja comunidade era incompreendida na época. Enchendo-se de compaixão sincera, ele interrompeu seu plano de viagem, tratou os ferimentos do homem com óleo e asseio e garantiu sua estadia na hospedaria. O verdadeiro amigo ajuda quem precisa, sem distinções na escola de onde viemos.',
      '10-15': 'A Parábola do Bom Samaritano reconfigura em termos práticos a indagação fundamental de convivência ética: "Quem é o meu irmão?". Jesus responde que o irmão próximo não se define por laços sanguíneos, afinidades ideológicas, dogmas de templos ou pilar social, mas sim pela ação concreta de descer e socorrer o sofrimento alheio. O Samaritano assume as despesas do ferido, estimulando nosso altruísmo e voluntariado ativo na comunidade.'
    }
  },
  {
    id: 'js-19',
    title: 'A Parábola do Semeador',
    category: 'Parábola',
    illustration: '🌱',
    summary: 'A sementinha cai na terra fofa e cresce forte, cheia de amor, carinho e folhas verdes de bons frutos.',
    bibleReference: 'Mateus 13:1-23',
    content: {
      '0-3': 'Sopre a sementinha com os lábios... "Fuuu". Ela caiu na terra molhadinha da chuva, e nasceu uma árvore linda e cheia de melancias bem doces! Jesus cuida da sua vidinha para você crescer forte e sorridente.',
      '4-6': 'Um bom semeador saiu para jogar sementinhas de flores no campo. Algumas caíram em lugares com pedrinhas e sol forte e secaram rápido. Mas outras caíram em terra bem fofa, preta e receberam água gostosa da chuva, crescendo lindas até dar lindos frutos! O ensinamento de Jesus é a semente, e o nosso coração é a terra. Sejamos uma terra fofinha e carinhosa para dar muitas alegrias aos outros.',
      '7-10': 'Na Parábola do Semeador, as sementes que caem pelo caminho representam as mensagens fúteis que se apagam na cabeça e não ajudam a crescer. Sementes em terrenos pedregosos ou espinhos simbolizam sentimentos transitórios e egoístas desprovidos de raízes morais sólidas. Já a terra boa fofa e cheia de nutrientes representa corações puros e dispostos a ouvir conselhos e dar lindos frutos de bondade.',
      '10-15': 'O Semeador enfoca as condições fundamentais para que as ideias de progresso moral criem raízes profundas em nossa personalidade. O jovem contemporâneo é bombardeado por milhares de dados visuais rápidos criados por mídias. Filtrar essas distrações (espinhos) para permitir que a semente dos valores transcendentais — autodomínio, integridade e solidariedade voluntária — crie raízes em uma terra fecunda de reflexão e análise racional evita que as pressões superficiais arranquem os maiores potenciais de nossa vida.'
    }
  },
  {
    id: 'js-20',
    title: 'A Parábola do Grão de Mostarda',
    category: 'Parábola',
    illustration: '🌳',
    summary: 'A menor sementinha do campo cresce pacientemente até virar o maior abrigo protetor dos passarinhos.',
    bibleReference: 'Mateus 13:31-32',
    content: {
      '0-3': 'Faça uma sementinha pequenina com as pontas dos seus dedinhos... Agora levante os braços de leve! Que linda folhinha verde cresceu em você! Você vai crescer grande e espalhar amor por toda parte.',
      '4-6': 'Jesus contou que o Amor do Pai é como o grão de mostarda, que é uma sementinha bem pequena que cabe na ponta do dedo mindinho. Mas quando a terra fofa a acolhe bem, ela cresce devagarinho, transformando-se em uma árvore gigante bem verdinha, cheia de galhos fortes onde passarinhos coloridos cantam e dormem seguros na sombra com felicidade.',
      '7-10': 'Jesus ensinou que pequenas ações de ajuda de carinho diário podem se transformar em grandes propósitos consoladores para muitas pessoas ao final. É como a minúscula semente de mostarda que cresce paciente e firme até se projetar como a maior planta hortaliça do jardim do campo, virando lar para os pássaros do céu. Um "bom dia" de paz ou uma atitude simples pode salvar a semana triste de um amigo.',
      '10-15': 'A Parábola do Grão de Mostarda nos convida a respeitar as fases de desenvolvimento paulatino de processos complexos: de projetos comunitários escolares à nossa própria sabedoria integral na vida. Não desvalorize o seu humilde começo, as suas primeiras orações tímidas ou pequenas mudanças em busca de ser mais manso e educado. A paciência em acumular pequenos progressos éticos constantes é o que edifica uma presença reconfortante na sociedade.'
    }
  },
  {
    id: 'js-21',
    title: 'A Luz que Brilha',
    category: 'Ensinamento',
    illustration: '🕯️',
    summary: 'A sua luzinha de compaixão e amor deve brilhar sobre toda a casinha.',
    bibleReference: 'Lucas 8:16-18',
    content: {
      '0-3': 'A sutil luzinha pisca no escuro! Faça "puxhh" e sinta o quentinho... Brilha a sua luz com carinho, não esconda debaixo da mesa! Brilha, brilha estrelinha no coração.',
      '4-6': 'Ninguém acende uma vela bem bonita e luminosa para escondê-la em uma caixa escura de sapatos embaixo da cama! Pelo contrário, colocamos ela em cima da mesa para clarear toda a sala escura e abençoar a todos. Jesus diz que o nosso sorriso fofo, nossas palavrinhas doces e abraços são essa luz! Ajude a sua casinha a brilhar luz de felicidade hoje!',
      '7-10': 'Jesus ensinou: "Vocês são a luz do mundo. Uma cidade construída sobre uma montanha iluminada não pode ser escondida". Ele estimula os jovens discípulos a não esconder as próprias virtudes cristãs por vergonha ou medo do julgamento dos outros nas redes. Nossa boa educação e solidariedade servem para iluminar ambientes e encorajar as outras pessoas a também serem amáveis.',
      '10-15': 'A metáfora da candeia no candelabro propõe que assumamos nossa identidade ética e liderança servidora de forma pública e transparente. Viver com valores na adolescência exige persistência e coragem intelectual para agir em conformidade com o que é justo, correto e pacificador. Quando atuamos com transparência e acolhimento altruísta, a nossa luz pessoal se projeta, debelando as trevas e influenciando o meio social em que convivemos.'
    }
  },
  {
    id: 'js-22',
    title: 'Os Dez Leprosos',
    category: 'Milagre',
    illustration: '🙌',
    summary: 'Apenas um dos dez limpos de lepra retorna feliz para abraçar e agradecer a Jesus de coração.',
    bibleReference: 'Lucas 17:11-19',
    content: {
      '0-3': 'Olhe para as suas mãozinhas limpas e fofas! Bata palmas de gratidão e diga bem alto: "Papai do Céu, muito obrigado pela minha saúde e vida!". Jesus ama corações que agradecem.',
      '4-6': 'Dez homens estavam com feridas na pele chamadas lepra e pediram socorro para Jesus. Ele os abençoou e, no caminho, eles ficaram totalmente curados com a pele limpinha de bebês! Mas apenas um deles — um estrangeiro bondoso — voltou correndo muito feliz da vida para sorrir, abraçar as pernas de Jesus e dizer "Muito Obrigado!". Ser grato enche o nosso peito de doçura.',
      '7-10': 'Ao caminhar em direção a Jerusalém, dez leprosos mantiveram-se a distância prudencial e imploraram: "Jesus, Mestre, tem misericórdia de nós!". Orientados a se apresentar aos sacerdotes locais, todos foram limpos no caminho. Surpreendentemente, apenas um deles retornou glorificando a Deus em voz alta para curvar-se e agradecer a Jesus de coração. A gratidão é o reflexo mais autêntico de uma mente educada e pura.',
      '10-15': 'A narrativa dos dez leprosos aborda a diferença de percepção psicológica entre quem recebe uma benção e apenas consome o benefício egoisticamente, e quem desenvolve a fina sensibilidade da gratidão genuína. A cura dos dez foi física, mas a reabilitação integral de quem voltou para agradecer foi no espírito e na fé. Reconhecer os favores recebidos e verbalizar o respeito de agradecimento a professores, pais e amigos enobrece o caráter moral do jovem.'
    }
  },
  {
    id: 'js-23',
    title: 'Jesus e Zaqueu',
    category: 'Vida de Jesus',
    illustration: '🌳',
    summary: 'Um pequeno cobrador de impostos sobe em uma árvore e tem sua vida transformada com o abraço e visita de Jesus.',
    bibleReference: 'Lucas 19:1-10',
    content: {
      '0-3': 'Suba comigo no galho da árvore imaginária! "Climb, climb!". Olhe de cima... "Ali está Jesus!". Jesus olhou com carinho e disse: "Zaqueu, desse daí que eu preciso te dar um abraço amigo hoje!". Como é doce ter Jesus pertinho.',
      '4-6': 'Zaqueu era um homem muito baixinho que trabalhava pegando dinheiro das pessoas de forma egoísta, por isso quase ninguém gostava dele na cidade. Para conseguir enxergar Jesus de longe, ele subiu nos galhos de uma grande figueira à beira do caminho. Jesus passou, parou e sorriu olhando para cima: "Zaqueu, desça daí que hoje vou na sua casa!". Zaqueu desceu feliz e aprendeu a partilhar tudo com alegria!',
      '7-10': 'Zaqueu, o rico chefe dos cobradores de impostos de Jericó, sobe na copa de uma árvore chamada sicômoro para romper com sua baixa estatura física e enxergar Jesus. Surpreendendo a cidade judiciosa, Jesus o chama pelo nome e se convida para a sua residência. Acolhido por esse amor sem pré-condições morais, Zaqueu restitui quatro vezes mais o que extorquiu e entrega metade de seus bens aos necessitados. O amor incondicional tem o poder supremo de reabilitar os marginalizados.',
      '10-15': 'O encontro transformador de Jesus com Zaqueu em Jericó descontrói o moralismo excludente de sua época que preferia humilhar os pecadores públicos em vez de acolhê-los. Ao escolher almoçar com Zaqueu, Jesus usa o poder curativo do afeto integrador prático em lugar dos discursos de censura. Essa inteligência nos incentiva a integrar colegas escolares vítimas de isolamento nas redes sociais e a promover pontes de fraternidade ativa em vez de isolamento culposo.'
    }
  },
  {
    id: 'js-24',
    title: 'A Multiplicação dos Pães',
    category: 'Milagre',
    illustration: '🍞',
    summary: 'O desprendimento generoso de um menino ao dividir cinco pãezinhos alimenta uma multidão imensa.',
    bibleReference: 'João 6:1-14',
    content: {
      '0-3': 'Cinco pãezinhos na mãozinha... E dois peixinhos em água fresca... "Splix splax!". Agora divida com o amiguinho! Que milagre lindo, Jesus encheu cestas de pão delicioso para alimentar todas as barriguinhas famintas.',
      '4-6': 'Muitas pessoas estavam ouvindo Jesus com atenção até escurecer e suas barriguinhas começaram a roncar de fome alta! Mas não havia comida fácil. Um menininho muito generoso puxou a manga de Pedro e disse: "Olha, eu tenho uma cestinha com 5 pãezinhos de cevada e 2 peixinhos, posso dividir com vocês!". Jesus agradeceu ao céu, abençoou o lanche e multiplicou até que todos comessem felizes e ainda sobrassem 12 cestos!',
      '7-10': 'Jesus viu que mais de cinco mil pessoas estavam exaustas e com fome ao fim do dia em campo aberto. O obstáculo financeiro e de recursos era enorme. Mas um jovem entregou voluntariamente todo o seu lanche: cinco pães de cevada duros e dois pequenos peixinhos. Jesus deu graças e mandou repartir as porções na grama. Quanto mais os pedaços eram partilhados, mais se multiplicavam em abundância comunitária. Esse ato nos ensina a nunca descuidar do valor dos nossos humildes gestos de caridade.',
      '10-15': 'O milagre da multiplicação de pães e peixes põe no centro o papel ativo da generosidade altruísta e sustentável na resolução de crises sociais comuns. Jesus recusa o acúmulo individualista de comida e o egoísmo. O milagre é ativado pela singela entrega incondicional do jovem anônimo de Jericó. Compartilhar nossos privilégios escolares, tempo livre voluntário e recursos para amparar caritativamente o próximo ativa redes criadoras de abundância que combatem as dores do mundo.'
    }
  },
  {
    id: 'js-25',
    title: 'Como o Vento Assopra',
    category: 'Ensinamento',
    illustration: '🌃',
    summary: 'Jesus ensina Nicodemos à noite que o Amor do Espírito Santo reconstrói nossos caminhos como o vento.',
    bibleReference: 'João 3:1-21',
    content: {
      '0-3': 'Sinta o ventinho suave na carinha... "Shhhh". Feche os olhinhos de leve... O amor de Deus é como o vento: a gente não vê com os olhinhos, mas sente ele acariciar o coraçãozinho mole e quentinho. Durma seguro.',
      '4-6': 'Nicodemos foi falar com Jesus em uma noite cheia de estrelas para fazer perguntas. Jesus ensinou que o Espírito de Deus é como um vento suave que a gente não vê onde começa ou termina, mas escuta o som agradável e sente o frescor no rosto. Do mesmo modo, o amor limpa nosso coração, fazendo a gente renascer como um bebê feliz de paz pura!',
      '7-10': 'Zeloso das aparências, o sábio Nicodemos procurou Jesus altas horas da noite para conversar em segredo. Jesus deitou a maior revelação bíblica de afeição universal: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito para que todos sejam libertos de dores e tenham vida eterna". Ele ensinou que o amor de Deus renova a nossa vida como um novo nascimento pelo sopro purificador do vento.',
      '10-15': 'A conversa noturna com Nicodemos enfoca o conceito filosófico do "novo nascimento" como metanoia espiritual profunda. Jesus demonstra que sistemas formais e religiosos externos não valem de nada sem uma reestruturação íntima dos sentimentos. O sopro do vento espiritual representa a plena liberdade que rege a consciência de quem abraça a verdade sincera, convidando os jovens a não se conformar com as regras artificiais das ideologias vazias.'
    }
  },
  {
    id: 'js-26',
    title: 'Jesus e a Mulher no Poço',
    category: 'Vida de Jesus',
    illustration: '🏺',
    summary: 'Encontro respeitoso de reconciliação que oferece água de vida eterna a quem se sente cansado.',
    bibleReference: 'João 4:1-42',
    content: {
      '0-3': 'Beber a aguinha fresca purificadora... "Glub glub". Jesus deita água pura e doce no seu coraçãozinho para você nunca ter sede de amor ou ficar com calor no dia a dia com a família.',
      '4-6': 'Jesus estava muito cansado caminhando e sentou à beira de um poço fundo de pedra. Uma mulher samaricana veio buscar água em um grande vaso de barro. Jesus, sem ligar para rivalidades velhas de países, pediu água com muita educação e conversou com carinho sobre o amor eterno. Ela ficou tão feliz que correu chamando os vizinhos para conhecer o maior amigo que já conheceu!',
      '7-10': 'Ao caminhar por Samaria, Jesus sentou cansado perto do Poço de Jacó e pediu água a uma mulher samaritana de forma humilde. Ele superou o enorme preconceito social da época em que judeus e samaritanos não se cumprimentavam por rivalidades políticas antigas. Jesus ofereceu a "água viva" — que traz paz, verdade e felicidade que nunca secam no coração. Esse encontro nos ensina o respeito nas nossas amizades cotidianas com colegas que vêm de outros lugares.',
      '10-15': 'O diálogo à beira do Poço de Jacó ilustra que a compaixão e o respeito devem sempre preceder barreiras religiosas ou territoriais artificiais impostas por grupos. Jesus descarta as muralhas da hostilidade ao acolher e valorizar a dignidade da Samaritana marginalizada. Oferecer a "água da vida" foca sobre as necessidades reais do espírito humano, mostrando que a verdadeira fé e adoração ao Criador se provam na solidariedade e amor em espírito e em ações.'
    }
  },
  {
    id: 'js-27',
    title: 'Jesus abençoa as crianças',
    category: 'Vida de Jesus',
    illustration: '👧',
    summary: 'Jesus acolhe as crianças e diz que o Reino do Céu pertence às mentes puras de pureza.',
    bibleReference: 'Mateus 19:13-15',
    content: {
      '0-3': 'Bate palminhas de alegria! Jesus sorri muito, estende as mãos, passa o dedinho no seu cabelinho com carinho e diz: "Deixem as criancinhas virem a mim rindo!". Você é a maior joia preciosa e pura de Deus.',
      '4-6': 'Algumas mamães e papais trouxeram seus filhinhos para ganhar um abraço de luz de Jesus. Mas os discípulos, pensando que Jesus estava cansado e ocupado com tarefas sérias de gente grande, tentaram afastar os pequenos. Quando Jesus viu, ficou bravo com os discípulos e disse: "Deixem vir a mim os pequenos, não impeçam! O Reino do Criador pertence às mentes puras como eles!" e Jesus os abraçou com as maiores gargalhadas!',
      '7-10': 'Adultos da época achavam que crianças não podiam participar de conversas importantes sobre espiritualidade ou ciência espiritual. Jesus desfez esse erro com afeto incondicional ao repreender os discípulos com firmeza. Ele as acolheu nos braços de luz, colocou as mãos com doçura sobre suas cabeças de pureza, decretando que a pureza de sentimentos, a humildade e a espontaneidade de vocês são a única porta de entrada para a sabedoria divina no planeta.',
      '10-15': 'A acolhida afetuosa de Jesus às crianças é uma lição profunda de inclusão humana e igualdade social. Ele inverte as prioridades burocráticas de seus discípulos que valorizavam apenas posses e poder político mundano. Ao apresentar a infância espiritualizada como o padrão supremo do Reino do Criador, Jesus desafia o orgulho intelectual, o egocentrismo acadêmico e as estruturas sociais segregadoras, exaltando a sinceridade moral de vocês acima de qualquer convenção do ego.'
    }
  },
  {
    id: 'js-28',
    title: 'A Casa na Rocha',
    category: 'Ensinamento',
    illustration: '🪨',
    summary: 'Construa sua fundação sobre o firme alicerce de valores eternos e resiliência moral.',
    bibleReference: 'Mateus 7:24-27',
    content: {
      '0-3': 'A chuva fez barulho forte "Splash!", o vento "Vush!". Mas a sua casinha está firme em cima de uma pedra firme e forte! Você está seguro, o Papai do Céu protege a sua vida.',
      '4-6': 'Jesus contou que o jovem sensato constrói sua casinha em cima de uma grande e forte rocha de pedra. Quando a chuva cai forte e as águas do rio batem, a casinha resiste e não cai! Mas quem não escuta conselhos e constrói a casinha na areia mole da praia vê tudo desabar na primeira ventania. Escutar o papai, a mamãe e ser carinhoso é o alicerce sólido da nossa rocha diária!',
      '7-10': 'Jesus ensinou que ouvir suas lições de compaixão e colocá-las em prática no dia a dia é como edificar a própria existência em base sólida de rocha impermeável. Tempestades de dificuldades ou provocações de colegas podem assolar nossa mente, mas a resiliência e a verdade que praticamos evitam que nossa autoimagem desabe. Já o tolo constrói suas escolhas na areia de atitudes oportunistas ou amizades ruins, ruindo na primeira frustração no recreio.',
      '10-15': 'A clássica analogia da casa na rocha nos ensina que a maturidade emocional reside na consistência interna de valores éticos frente a pressões sociais. Areia mole evoca modas volúveis de aceitação rápida de internet. Rocha é a inteligência espiritual baseada em princípios imperecíveis como honestidade íntima, dignidade, compaixão empática e solidariedade mútua. Um caráter empenhado nesses ensinamentos do Mestre mantém-se inabalável no dia a dia societário.'
    }
  },
  {
    id: 'js-29',
    title: 'A Ressurreição de Lázaro',
    category: 'Milagre',
    illustration: '🌅',
    summary: 'Jesus consola irmãs tristes com sua presença terna e restaura a vida do amigo querido Lázaro.',
    bibleReference: 'João 11:1-44',
    content: {
      '0-3': 'Se você estiver chorando baixinho, sinta Jesus acariciar o seu olhinho para secar a lágrima. Jesus disse bem forte: "Lázaro, saia!". Lázaro acordou e deu o maior sorriso de paz!',
      '4-6': 'Jesus tinha um amigo muito querido chamado Lázaro que ficou doente e dormiu o grande sono profundo da terra. Suas irmãs Marta e Maria choravam muito tristes. Jesus, com os olhos cheios de lágrimas sinceras e doces por amizade pura, foi até o túmulo de caverna e chamou bem alto: "Lázaro, venha para fora!". Imediatamente Lázaro acordou cheio de vida, rindo e festejando! Com Jesus do lado, toda a tristeza vira alegria cósmica.',
      '7-10': 'Jesus ensinou que o amor supera a própria morte física de quem amamos profundamente. Ao ver a dor sincera de Marta e Maria pela morte de seu irmão Lázaro, Jesus chorou de compaixão mútua profunda. Orientou as pessoas a removerem a grande pedra redonda do sepulcro e clamou com autoridade compassiva divina: "Lázaro, saia!". O homem ressuscitou, restaurando a esperança cósmica sobre as dores humanas. Aprendemos a confiar no amparo espiritual permanente do Criador.',
      '10-15': 'A ressurreição de Lázaro é um relato com imensa densidade filosófica sobre o papel do luto sincero e da empatia de Jesus com as dores humanas. Mesmo sabendo o milagre libertador que realizaria, Jesus não reprimiu suas lágrimas ("Jesus chorou"), validando o afeto sincero dos laços biológicos e sentimentais. A ordem cósmica de reviver o amigo desafia as perspectivas niilistas humanas e direciona o jovem contemporâneo à confiança no Amor universal infinito.'
    }
  },
  {
    id: 'js-30',
    title: 'A Menina que Dormia',
    category: 'Milagre',
    illustration: '🛌',
    summary: 'Jesus cura a filha de Jairo com palavras doces e manda dar comidinha gostosa para ela.',
    bibleReference: 'Marcos 5:21-43',
    content: {
      '0-3': 'Feche os olhinhos, finja que está dormindo... "Shhh". Agora acorde de leve! Que bom ver o seu sorrisinho! Jesus te acordou com luz, carinho para brincar bastante hoje!',
      '4-6': 'O chefe de um templo chamado Jairo estava aflito porque sua filhinha de 12 anos estava muito doentinha com febre na cama e parecia já ter partido. Jesus foi em paz ao seu lar com ela, segurou sua mãozinha com todo cuidado do mundo e sussurrou bem doce: "Menininha, eu te digo: acorde!". Ela abriu os olhinhos piscando alegre e Jesus disse feliz: "Deem uma comidinha gostosa de comer para ela!".',
      '7-10': 'Jairo suplicou aos pés de Jesus para socorrer sua filha de 12 anos. No caminho, pessoas trouxeram a notícia amarga: "Sua filhinha faleceu, não incomode mais o Mestre". Mas Jesus confortou o pai abalado: "Não tenha medo, apenas confie plenamente". Entrando no quarto silencioso, pegou a mão da menina e disse sussurrando: "Talita Cumi!" (que significa: Menina, levante-se!). Ela se ergueu imediatamente cheia de brilho. A fé viva em família reestrutura forças nas maiores apreensões.',
      '10-15': 'Este milagre ressalta o poder consolador das palavras de paz proferidas por Jesus Cristo frente ao descrédito geral dos observadores céticos que ridicularizavam sua perseverança ética ("as pessoas riram dEle"). Ao insistir na reabilitação integral da adolescente de 12 anos, Jesus invalida o derrotismo precoce diante das dores humanas e nos convoca a empenhar nossos estudos em medicina, ciência e afeto ativo para sarar os aflitos da sociedade.'
    }
  },
  {
    id: 'js-31',
    title: 'A Entrada no Jumentinho',
    category: 'Vida de Jesus',
    illustration: '🌿',
    summary: 'Jesus entra em Jerusalém montado em um humilde jumentinho com ramos verdes e sorrisos de paz.',
    bibleReference: 'Mateus 21:1-11',
    content: {
      '0-3': 'Bata os pezinhos no chão suave! Balance um raminho verde com as mãos! "Hosana! Viva Jesus!". Jesus montou num pacífico jumentinho bonzinho para trazer flores e sorrisos para todos.',
      '4-6': 'Para entrar em uma cidade grande e mostrar que era um Líder do Bem, Jesus não voou ou usou um cavalo gigante de guerra. Ele escolheu um jumentinho pequenino e humilde de paz silenciosa! As pessoas estenderam mantos no chão e balançaram folhas verdes de palmeiras, cantando alegres com sorrisos sinceros. Jesus nos ensina que a liderança preciosa e verdadeira de Deus é mansa e pacífica.',
      '7-10': 'Ao chegar em Jerusalém para cumprir profecias divinas de paz mundial, Jesus preferiu a total simplicidade à ostentação mundana dos carros de combate dos imperadores romanos de César: montou amigavelmente no dorso de um pequeno jumentinho. A multidão estendeu ramos de palmeiras pelo calçamento de pedra sob aclamações fraternas de vitória de paz. Isso nos ensina que o verdadeiro poder reside na integridade pacífica das nossas atitudes, e não na violência e arrogância.',
      '10-15': 'A entrada triunfal de Jesus Cristo em Jerusalém a bordo de um dócil e filantrópico jumentinho constitui uma das maiores manifestações históricas de contracultura de paz ativa e pacificação coletiva. Ele rejeitou os desfiles triunfais exibicionistas militares romanos desenhados para subjugar minorias, elegendo uma montaria associada aos trabalhadores agrícolas descalços. Esse símbolo clama para que as lideranças políticas evitem armamentos e sirvam com total abnegação social.'
    }
  },
  {
    id: 'js-32',
    title: 'A Parábola dos Talentos',
    category: 'Parábola',
    illustration: '🪙',
    summary: 'Incentivo amoroso para desenvolvermos nossas habilidades, dons de estudo e ajudar a todos de coração.',
    bibleReference: 'Mateus 25:14-30',
    content: {
      '0-3': 'Diga uma palavra bonita de amor para o papai! Faça um desenho lindo de giz! Seus talentos pequenos fazem rir e acendem corações de alegria no lar. Partilhe sempre.',
      '4-6': 'Um líder bondoso deu dinheirinhos chamados moedas de talento para seus colaboradores cuidarem bem enquanto ele viajava. Dois deles usaram as moedas com criatividade, estudando e fazendo coisas úteis, e conseguiram multiplicar a alegria! O terceiro com medo enterrou seu único talento no chão úmido e não ajudou ninguém. Jesus quer que nós usemos as nossas mãozinhas para pintar desenhos especiais, arrumar nossos brinquedos e fazer o bem no mundo.',
      '7-10': 'Nesta parábola, um homem rico dividiu riquezas de talento com seus servos segundo a capacidade individual antes de realizar uma viagem. Os servidores inteligentes aplicaram suas moedas para construir, cooperar no comércio e servir ativamente na cidade, gerando bons frutos ao mestre. O preguiçoso escondeu por capricho egoísta o seu talento na terra sem colocá-lo para circular na caridade. Devemos treinar nossos preciosos talentos intelectuais de estudo com diligência.',
      '10-15': 'A Parábola dos Talentos desafia criticamente o comodismo conformista e o medo irracional que imobilizam nossos potenciais intelectuais de liderança ética na juventude duras vezes. Enterrar os dons pessoais da ciência, escrita, pacificação ou voluntariado social por timidez impede a própria evolução humana coletiva. É dever ético aperfeiçoar nossas habilidades ao extremo e dedicá-las continuamente para construir fraternidade ativa pelo bem comum.'
    }
  },
  {
    id: 'js-33',
    title: 'A Moeda Perdida',
    category: 'Parábola',
    illustration: '🪙',
    summary: 'A dedicação amorosa para encontrar o que se perdeu e a imensa comemoração com amigos.',
    bibleReference: 'Lucas 15:8-10',
    content: {
      '0-3': 'Onde está a moedinha brilhante? Brilha no chão! "Achei!". Bata palmas de alegria de vitória! Todo mundo fica muito feliz quando achamos algo que estava perdido.',
      '4-6': 'Uma mamãe caprichosa tinha dez moedinhas de prata e acabou perdendo uma delas debaixo de algum armário no quarto escuro. Ela não desistiu: acendeu uma vela bem bonita, varreu todo o chão com cuidado, limpando debaixo das camas até ver a brilhante moedinha de prata cintilante! Ela chamou as vizinhas muito contente: "Venham comemorar comigo rindo!". O Criador nos valoriza muito!',
      '7-10': 'Nesta parábola, uma dona de casa perdeu uma das dez moedas de dracma na residência antiga. Ela acendeu uma candeia iluminadora, pegou a vassoura e limpou tudo com diligente empenho até debaixo dos móveis até brilhar a moedinha. Ela reuniu os amigos e vizinhas de forma fraterna para comemorar com festa: "Alegrem-se comigo!". Sinta no peito esse valor insubstituível que temos diante do amor paternal divino, mesmo nos dias em que nos isolamos.',
      '10-15': 'A dracma perdida foca sobre a reabilitação daqueles que porventura caíram no lixo da exclusão social por inércia ou discriminação. O ato determinado de acender a candeia e varrer a sujeira do lar doméstico representa a responsabilidade de limpar as injustiças estruturais cotidianas em nossos núcleos de convívio para resgatar a dignidade humana de quem se sente inútil e esquecido. É o projeto universal de inclusão compassiva profunda.'
    }
  },
  {
    id: 'js-34',
    title: 'A Pérola de Grande Valor',
    category: 'Parábola',
    illustration: '🦪',
    summary: 'Um colecionador de joias que encontrou seu grande propósito de paz cósmica e felicidade eterna.',
    bibleReference: 'Mateus 13:45-46',
    content: {
      '0-3': 'Essa é a maior pérola preciosa e branquinha do fundo da conchinha do mar agitado! Faça uma conchinha fofa com as mãos ... "Plac!". Jesus ama você mais que todas as riquezas do mundo.',
      '4-6': 'Um comerciante viajava por toda parte em busca de conchinhas e pedras bonitas de mar. Certo dia, ele encontrou uma joia tão linda, redonda e branquinha — a maior e mais bela pérola preciosa do oceano — que ele vendeu todas as suas pequenas conchinhas menores para conseguir comprar aquela pérola especial de amor eterno. Descobrir o Amor de Deus no peito é a nossa maior herança feliz de felicidade eterna.',
      '7-10': 'Jesus ensinou que o Reino do Bem é como um empresário colecionador que procura joias raras colecionáveis. Ao deparar com uma pérola de valor supremo insubstituível na feira antiga, vendeu jubiloso todas as suas joias genéricas de valor comum para obter aquela única joia preciosa. Fazer as pazes com o Criador e agir com integridade cósmica com todos supera as moedas materiais, sendo o nosso maior tesouro interno.',
      '10-15': 'A Pérola de Grande Valor delineia a busca humana pelo significado essencial da vida na transição juvenil, superando superficialidades existenciais de consumo material fútil. Quando identificamos o ideal cósmico da verdade ética profunda proposta por Jesus Cristo, todos os nossos pequenos caprichos egoístas anteriores perdem a primazia em nossso coração em favor de um profundo compromisso voluntário com o amor.'
    }
  },
  {
    id: 'js-35',
    title: 'O Lava-Pés do Mestre',
    category: 'Vida de Jesus',
    illustration: '🧼',
    summary: 'O extraordinário exemplo de liderança humilde e serviço ao lavar os pés de seus alunos e cooperadores.',
    bibleReference: 'João 13:1-17',
    content: {
      '0-3': 'Lavar os pezinhos com água morna e sabonete suave... "Splash!". Ficou cheiroso e fresquinho! Jesus ensinou que ajudar os outros e ser humilde é a coisa mais fofa.',
      '4-6': 'Jesus, que era o Líder mais respeitado de todos, colocou uma toalha limpa na cintura, ajoelhou-se gentilmente no chão e lavou com todo cuidado e sabão os pés sujos de terra dos seus discípulos! Ele fez isso para mostrar uma grande lição: o líder poderoso de verdade deve servir e ajudar os outros com carinho em silêncio se for preciso.',
      '7-10': 'Na véspera de sua grande missão sacrificial, Jesus levantou-se da mesa de jantar coletiva, cingiu-se com uma toalha e começou a lavar e secar com as próprias mãos os pés exaustos de terra dos seus discípulos. Pedro ficou constrangido, mas Jesus ensinou com autoridade: "Se Eu, o seu Mestre e Guia, lavei os pés de vocês, vocês também devem lavar os pés uns dos outros". O autêntico valor ético provêm do serviço humilde ao próximo.',
      '10-15': 'O lava-pés é o manifesto supremo de "liderança servidora" estabelecido por Jesus Cristo diante da vaidade humana pelas posições hierárquicas burocráticas egoístas do clero e imperadores do mundo. Lavar os pés sujos de deserto dos seus alunos inverte a ordem natural do ego. desafia o jovem a não perseguir o poder opressor para se colocar acima dos outros, mas sim dedicar sua inteligência para lavar as dores comunitárias no planeta.'
    }
  },
  {
    id: 'js-36',
    title: 'A Última Ceia',
    category: 'Vida de Jesus',
    illustration: '🍷',
    summary: 'A ceia fraterna onde Jesus distribui o pão de partilha e ensina os discípulos a andarem unidos na fé.',
    bibleReference: 'Lucas 22:14-23',
    content: {
      '0-3': 'Dividir o pão quentinho da mesa... "Plec!". Agradeça de coração pelo lanche gostoso. Jesus quer nos ver bem juntinhos com os amigos, compartilhando alegrias no lar.',
      '4-6': 'Jesus preparou um jantar muito aconchegante com seus melhores amigos em uma grande sala no andar de cima. Ele repartiu o pão fresquinho de trigo com amor, distribuiu o copo de suco de uva saboroso e disse: "Sempre que estiverem jantando juntos, lembrem-se com carinho do meu amor por vocês e vivam unidos!". Comer em família com paz limpa traz as bênçãos dos céus.',
      '7-10': 'Na refeição da Páscoa em Jerusalém na Última Ceia, Jesus partiu o pão ázimo e distribuiu o cálice de fruto da videira aos discípulos, instituindo a lembrança coletiva permanente de sua doação total em prol do próximo. Ele ensinou um Mandamento que brilha: "Amem-se uns aos outros exatamente como mestre amou vocês". A unidade comunitária sincera preserva as maiores virtudes espirituais de nossa família.',
      '10-15': 'A Última Ceia constitui um momento de comunhão afetiva inestimável que legou o amor fraterno como sinal de pertença coletiva universal ("Nisto conhecerão que sois meus seguidores: se vos amardes uns aos outros"). Superando as divisões materiais das facções ideológicas cotidianas, Jesus pede que partilhemos nossos alimentos materiais e intelectuais com generosidade inabalável, perpetuando o pacto do serviço.'
    }
  },
  {
    id: 'js-37',
    title: 'A Oração no Horto',
    category: 'Vida de Jesus',
    illustration: '🌳',
    summary: 'No Jardim das Oliveiras, Jesus busca forças interiores na oração pacífica sob o luar da noite.',
    bibleReference: 'Mateus 26:36-46',
    content: {
      '0-3': 'As árvorezinhas balançam baixinho sob as estrelas cintilantes de sono no jardim ... "Sway, sway". Ore baixinho a Deus com o coração calmo e sinta o anjo de luz velar o seu sono.',
      '4-6': 'Jesus foi até um belo jardim com muitas oliveiras no escuro da noite para orar e conversar em paz com o Papai do Céu sobre coisas difíceis que iam acontecer. Embora se sentisse triste e sozinho enquanto seus amigos dormiam no mato, ele confiou plenamente dizendo: "Que seja feita a Vossa doce Vontade de amor, Pai!". Falar com Deus nos dá grande força secreta no peito.',
      '7-10': 'No Getsêmani, diante do imenso fardo emocional de seu sacrifício que se avizinhava, Jesus retirou-se na escuridão sob as árvores do Jardim das Oliveiras para clamar a Deus com profunda intimidade terapêutica: "Afasta de mim esse cálice de dores, contudo, faça-se a Tua Vontade, e não a minha". Um mensageiro de luz o confortou. A prece é o canal insubstituível para obter forças íntimas diante dos embates da vida.',
      '10-15': 'A agonia moral no Getsêmani ilustra a integridade de Jesus, que não disfarça ou recalca seus legítimos temores humanos diante do sofrimento iminente no plano físico, mas os elabora integralmente por meio do diálogo meditativo íntimo com o Pai. Viver com propósito exige que encaremos conflitos éticos profundos no mundo com resiliência, decidindo pela lealdade a princípios cósmicos em detrimento do impulso cômodo por autodefesa extrema.'
    }
  },
  {
    id: 'js-38',
    title: 'O Caminho do Amor Radical',
    category: 'Vida de Jesus',
    illustration: '✝️',
    summary: 'Jesus acolhe as dores e perdoa até quem agiu errado, mostrando o imenso amor que não tem fronteiras.',
    bibleReference: 'Lucas 23:33-43',
    content: {
      '0-3': 'A cruz mostra o imenso amor de Deus que não tem fim por você! O amor vence todo o peso do mundo! Junte as mãozinhas e sinta calor do céu abençoar você de luz.',
      '4-6': 'Jesus foi levado pelos soldados até uma colina e perdoou a todos com os braços abertos com todo carinho da Cruz. Ele disse: "Pai, perdoe quem não sabe o que faz!". Mesmo nos momentos difíceis, Jesus ensina que o Amor do Criador é o maior escudo fofo do planeta que conserta qualquer mágoa velha.',
      '7-10': 'Crucificado de maneira injusta por perseguição política teológica militar, Jesus surpreendeu as hostilidades do monte ao deitar a maior oração de perdão intercessora universal: "Pai, perdoa-lhes, pois eles não sabem o que fazem". Ele respondeu ao ódio extremo dos opositores com amor supremo restaurador. Esse exemplo máximo nos ensina a dissolver e desarmar qualquer desavença em nossa escola e com os outros.',
      '10-15': 'O sacrifício na Cruz no Calvário revela o núcleo do "amor radical" ensinado por Jesus Cristo à humanidade. Recusando de forma absoluta retaliar o arbítrio opressor das leis romanas autoritárias de Pilatos com fúria de armas ou exércitos, Jesus usou a não violência ativa profunda. O perdão intercessor de Pilatos e carrascos estabelece a misericórdia como paradigma supremo de libertação interior cósmica.'
    }
  },
  {
    id: 'js-39',
    title: 'A Vitória da Vida na Ressurreição',
    category: 'Vida de Jesus',
    illustration: '🔓',
    summary: 'A gloriosa notícia do túmulo de pedra vazio e a mensagem de esperança eterna no domingo.',
    bibleReference: 'Lucas 24:1-12',
    content: {
      '0-3': 'O sol nasceu bem brilhante e amarelinho! "Tcham!". A caverna de pedra está aberta e vazia! Jesus está Vivo rodeado de flores de luz branca! Fique muito feliz da vida hoje, Jesus sorri para o seu dia!',
      '4-6': 'No domingo de manhã bem cedinho com o sol brilhando dourado na portinha da caverna dos soldados, Maria Madalena e outras amigas de Jesus foram levar perfumes e viram a grande pedra redonda empurrada para o lado! Um anjo de luz branca e fofa disse: "Jesus ressuscitou, ele está Vivo!". Elas correram dando pulos alegres de comemoração! A Vida venceu!',
      '7-10': 'No amanhecer do domingo de ressurreição, as santas mulheres depararam com o sepulcro monumental aberto de pedra e as vestes fúnebres dobradas em ordem impecável no chão. Um anjo comunicou com brilho consolador: "Por que vocês procuram entre os desencarnados Aquele que vive para sempre? Ele ressuscitou de glória!". Essa vitória eterna espalha a esperança cósmica e a certeza que a luz viva de Deus sempre triunfa.',
      '10-15': 'A ressurreição de Jesus Cristo constitui o fato teológico histórico definitivo do Cristianismo espiritual, alterando permanentemente as perspectivas existenciais e o pilar de fé humana sobre as limitações e lutos do mundo físico. Decompõe o império do medo e a tirania do niilismo estéril de César. Inspira o jovem contemporâneo a perseverar em planos construtivos morais, sabendo que nenhum esforço de bem é aniquilado.'
    }
  },
  {
    id: 'js-40',
    title: 'A Grande Comissão',
    category: 'Ensinamento',
    illustration: '🌍',
    summary: 'Jesus envia seus discípulos por todos os continentes para semear a caridade e a educação compassiva.',
    bibleReference: 'Mateus 28:16-20',
    content: {
      '0-3': 'Mande um beijinho fofo sobre o mundo no mapa! "Mwah!". Jesus envia seu amor de luz para as flores, as ovelhas, as crianças de toda terra. Jesus caminha com você todos os dias!',
      '4-6': 'Jesus apareceu brilhante com os olhos cheios de luz amorosa para dar o último grande abraço de instrução nos seus amigos de Cafarnaum. Ele disse: "Vão por todo o mundo, façam amizade com todos os povos e ensinem o amor bondoso e tudo que expliquei. Eu estarei pertinho de vocês de mãos dadas a cada segundo!". Vivamos espalhando essa doçura!',
      '7-10': 'Antes de subir in luz gloriosa de volta para a pátria cósmica espiritual, Jesus deu a missão de discipulado aos amigos: "Ide e ensinai todas as nações da Terra, ensinando-as a guardar a fraternidade, a ética e o consolo. Eu estou com vocês todos os dias com amparo até a consumação dos séculos mundanos". Devemos cooperar felizes no voluntariado educacional.',
      '10-15': 'A Grande Comissão direciona o jovem discípulo à ação cidadã ativa voluntária e ao protagonismo existencial global pelo bem das minorias vulneráveis. O mandato cristão ético não reside no proselitismo intolerante egoísta ou vaidades de púlpitos, mas sim na educação integral, no afeto compassivo fraterno recíproco profundo. A promessa permanente: "Eis que estou convosco todos os dias" nos mune de constante resiliência.'
    }
  },
  {
    id: 'js-41',
    title: 'O Tesouro Escondido',
    category: 'Parábola',
    illustration: '👑',
    summary: 'A maravilhosa história de um tesouro escondido no campo e a grande alegria de quem o encontra.',
    bibleReference: 'Mateus 13:44',
    content: {
      '0-3': 'Achei um baú cheio de brinquedos e luz! "Tcham!". Que alegria enorme brincar no campo! Jesus é o nosso tesouro mais fofinho de amor.',
      '4-6': 'Jesus contou que um homem estava caminhando por um campo e achou um tesouro precioso escondido na terra! Ele ficou tão feliz que escondeu de novo, vendeu tudo que tinha e comprou aquele campo só para ficar com o tesouro. O amor de Jesus é esse tesouro que nos traz a maior alegria!',
      '7-10': 'Na parábola do tesouro escondido, Jesus ensina que o Reino dos Céus é como uma riqueza inestimável guardada no campo da nossa vida. Quando percebemos o valor do amor fraternal e da justiça de Deus, estamos dispostos a abrir mão de todo egoísmo mundano para viver essa maravilhosa realidade espiritual.',
      '10-15': 'O tesouro oculto representa a descoberta existencial definitiva dos valores do Evangelho. O ser humano que encontra esse propósito ético descobre que nenhuma posse material se compara à riqueza da paz de espírito e da comunhão fraterna, convertendo suas atitudes cotidianas para priorizar o amor universal.'
    }
  },
  {
    id: 'js-42',
    title: 'A Viúva Generosa',
    category: 'Ensinamento',
    illustration: '🪙',
    summary: 'Jesus ensina sobre a verdadeira generosidade ao observar uma senhora doando suas únicas moedinhas com muito amor.',
    bibleReference: 'Lucas 21:1-4',
    content: {
      '0-3': 'Duas moedinhas pequeninas... "Plim, plim!". Feitas de puro amor e carinho! Jesus adora quando dividimos as nossas coisas com alegria.',
      '4-6': 'Jesus estava no templo e viu pessoas muito ricas colocando sacos de dinheiro no baú. Depois, veio uma senhora bem simples e colocou duas moedinhas bem pequenas. Jesus disse que ela deu mais do que todos, porque deu tudo o que tinha com o coração cheio de amor e fé!',
      '7-10': 'Jesus elogia a viúva pobre para ensinar que a verdadeira generosidade não se mede pela quantidade de dinheiro, mas pela intenção pura do coração. Enquanto os ricos davam do que lhes sobrava por ostentação, a viúva entregou suas duas únicas moedas como um ato sincero de entrega e partilha social.',
      '10-15': 'A oferta da viúva subverte a lógica utilitarista convencional. Jesus aponta que o desapego e a solidariedade autênticos nascem no âmago da generosidade moral, destacando que as pequenas contribuições éticas e caridosas feitas de maneira silenciosa possuem as maiores vibrações no progresso da nossa alma.'
    }
  },
  {
    id: 'js-43',
    title: 'O Jovem Rico',
    category: 'Ensinamento',
    illustration: '👑',
    summary: 'A conversa sincera de Jesus com um rapaz que buscava a felicidade eterna em suas posses.',
    bibleReference: 'Mateus 19:16-22',
    content: {
      '0-3': 'Divida os seus brinquedos com os amiguinhos! "Plec!". Dar um abraço fofinho faz o coração de Deus rir de felicidade pura!',
      '4-6': 'Um jovem muito rico perguntou a Jesus como ser muito feliz para sempre. Jesus disse para ele guardar os mandamentos e depois dividir o que tinha com os pobres. O rapaz ficou triste porque amava muito suas moedas. Jesus nos ensina que o carinho e a partilha valem muito mais do que ouro!',
      '7-10': 'Discutindo com o jovem rico, Jesus revela que acumular tesouros terrestres não preenche o vazio da alma. Ele o desafia: "Vende tudo o que tens, dá aos necessitados e terás um tesouro nos céus". O verdadeiro convite cristão é o desapego material em prol de uma vida rica em generosidade e serviço social.',
      '10-15': 'O diálogo com o jovem rico ilustra o conflito entre o apego material e o ideal do evangelho. Jesus expõe as amarras que a riqueza pode criar no progresso ético. Para herdar a vida eterna, o ser consciente necessita desatar os nós do individualismo egoísta e colocar suas capacidades a serviço da emancipação daqueles que sofrem.'
    }
  },
  {
    id: 'js-44',
    title: 'O Trigo e o Joio',
    category: 'Parábola',
    illustration: '🌱',
    summary: 'Uma linda parábola sobre a paciência para deixar o bem crescer forte e seguro no campo.',
    bibleReference: 'Mateus 13:24-30',
    content: {
      '0-3': 'As plantinhas crescem sob o sol quentinho! "Shhh!". Deus cuida de cada florzinha verde com muito amor e carinho todos os dias.',
      '4-6': 'Jesus contou que um homem plantou boa semente de trigo, mas à noite um inimigo semeou capim ruim no meio. O fazendeiro esperou com paciência que ambos crescessem juntos até a colheita, para não estragar as plantinhas boas de trigo. Deus cuida de nós com paciência até o nosso bem brilhar grandioso!',
      '7-10': 'Na fascinante parábola do trigo e do joio, Jesus adverte sobre a coexistência do bem e do mal no mundo. Ele indica que não devemos tentar extirpar o joio com pressa e violência, sob o risco de comprometer as sementes do amor. O tempo maduro da colheita resolverá a separação natural de cada fruto moral.',
      '10-15': 'A metáfora do trigo e do joio reforça a necessidade de tolerância e bom senso no desenvolvimento espiritual. Diante das imperfeições alheias ou sistêmicas, a maturidade ética ensina a focar no cultivo de nossas próprias ações nobres, cientes de que a colheita cósmica separará infalivelmente o joio inútil da lavoura.'
    }
  },
  {
    id: 'js-45',
    title: 'Trabalhadores da Vinha',
    category: 'Parábola',
    illustration: '🍇',
    summary: 'Jesus ensina sobre a justiça amorosa e generosidade divina que acolhe a todos com igual afeto.',
    bibleReference: 'Mateus 20:1-16',
    content: {
      '0-3': 'Uvas docinhas para colher no cesto! "Nhac!". Todos ganham o lanchinho com amor de Deus, ninguém fica de fora do carinho!',
      '4-6': 'Um bondoso fazendeiro contratou pessoas de manhã, de tarde e bem no finalzinho do dia para trabalhar em seu vinhedo de uvas. No final, pagou a todos o mesmo valor combinado com generosidade. Jesus ensina que o amor e a bondade de Deus não têm privilégios e dão a todos uma chance feliz de recomeçar!',
      '7-10': 'Com esta parábola, Jesus desconstrói a justiça puramente meritocrática humana ao revelar a justiça solidária e compassiva do Pai. Aqueles que foram contratados por último necessitavam do mesmo sustento familiar que os primeiros. A generosidade de Deus ultrapassa os cálculos frios e se estende a todos com igual dignidade.',
      '10-15': 'Os trabalhadores da vinha ilustram a equidade divina contra o ciúme e a exclusão mútua de grupos sectários. Jesus ensina que o Reino de Deus não é um comércio de prêmios espirituais egoístas, mas sim uma comunidade comunitária onde a graça salvadora e as oportunidades de renovação moral acolhem igualmente todos os corações de boa vontade.'
    }
  },
  {
    id: 'js-46',
    title: 'A Pesca Maravilhosa',
    category: 'Milagre',
    illustration: '🎣',
    summary: 'A surpreendente abundância de peixes que ensinou os pescadores a confiarem nas palavras de Jesus.',
    bibleReference: 'Lucas 5:1-11',
    content: {
      '0-3': 'Muitos peixinhos coloridos na rede! "Splash!". A água do lago brilha com a luz de Jesus! Viva os peixinhos na água do mar!',
      '4-6': 'Pedro e seus amigos pescadores trabalharam a noite toda no lago e não pescaram nada. Jesus subiu no barco e disse para jogarem as redes de novo no lugar fundo. Eles obedeceram e pescaram tantos peixes que as redes quase rasgavam de alegria! Eles aprenderam que seguir Jesus enche nossa vida de coisas boas!',
      '7-10': 'A maravilhosa pesca copiosa após uma jornada frustrada ensina Pedro, Tiago e João sobre a produtividade da cooperação e da fé activa. Ao convidar os pescadores a "avançar para águas mais profundas", Jesus os prepara para uma nova missão ética: tornarem-se "pescadores de homens", ou seja, resgatadores de vidas sofredoras.',
      '10-15': 'A pesca extraordinária representa o abundante suprimento que acompanha quem se alinha à vontade divina no serviço humanitário. O cansaço físico e a desilusão são superados quando o obreiro decide agir sob as diretrizes científicas universais do amor ensinado pelo Cristo, descobrindo o real sentido do chamado vocacional espiritual.'
    }
  },
  {
    id: 'js-47',
    title: 'O Credor Incompassivo',
    category: 'Parábola',
    illustration: '🙏',
    summary: 'Jesus ensina a importância vital de perdoar aos outros assim como somos perdoados por Deus.',
    bibleReference: 'Mateus 18:21-35',
    content: {
      '0-3': 'Peça desculpas com um abraço quentinho! "Mwah!". Perdoar o amiguinho faz o coração ficar levinho e feliz como uma pluma no vento.',
      '4-6': 'Jesus contou que um rei perdoou uma dívida de moedas enorme de um servo seu. Mas este servo saiu dali e não quis perdoar um companheiro que lhe devia pouquinhas moedinhas. O rei soube e ficou triste porque ele não usou a bondade. Jesus ensina que devemos perdoar os amigos com todo amor de Deus!',
      '7-10': 'Com a parábola do credor incompassivo, Jesus responde a Pedro sobre o limite do perdão ("até sete vezes?"). Ele revela que a compaixão de Deus é infinita, mas exige reciprocidade moral: não podemos clamar misericórdia de nossas grandes falhas coletivas enquanto asfixiamos nosso irmão por pequenas injúrias cotidianas.',
      '10-15': 'A parábola aborda a lei da afinidade e sintonia espiritual. Jesus ensina que o rancor e a vingança são correntes psíquicas que nos aprisionam à dor. Perdoar incondicionalmente é um imperativo ético e higiênico para a alma, pois somente os misericordiosos e pacificadores conseguem sintonizar com as vibrações superiores celestes.'
    }
  },
  {
    id: 'js-48',
    title: 'O Toque da Fé',
    category: 'Milagre',
    illustration: '❤️',
    summary: 'A cura instantânea de uma mulher corajosa que reestabeleceu sua saúde ao tocar na orla de Jesus.',
    bibleReference: 'Marcos 5:25-34',
    content: {
      '0-3': 'A saúde brilha com o carinho do céu! "Uau!". Jesus cura o dodói com um sorriso fofinho de luz que acalma todo o seu corpinho.',
      '4-6': 'Uma mulher estava doente e triste há muitos anos. Ela tinha certeza que se conseguisse tocar na ponta da roupa de Jesus, ficaria curada. Com muita fé, ela passou pela multidão e tocou de levinho. Na mesma hora, sentiu-se forte e feliz! Jesus sorriu de bondade e elogiou a grande fé que ela tinha no peito!',
      '7-10': 'Ao curar a mulher com fluxo de sangue no meio do tumulto da multidão, Jesus demonstra sua sensibilidade espiritual. Ele percebe que "dele saiu poder" quando a mulher tocou em sua veste por sintonização magnética espiritual de pura fé. Jesus a encoraja publicamente: "Minha filha, a tua fé te salvou; vai em paz".',
      '10-15': 'O episódio da cura por contato fluídico revela a relevância da fé ativa como polo receptor de energias terapêuticas espirituais. A coragem da mulher, desafiando a exclusão social da época para buscar abrigo no amor compassivo do Cristo, serve como arquétipo da busca humana autêntica pela reabilitação integral física e psíquica.'
    }
  },
  {
    id: 'js-49',
    title: 'A Luz dos Olhos',
    category: 'Milagre',
    illustration: '🌟',
    summary: 'Jesus devolve a visão a dois cegos na Galileia que acreditaram de todo o coração na luz de Deus.',
    bibleReference: 'Mateus 9:27-31',
    content: {
      '0-3': 'Abra os olhinhos para ver o sol dourado! "Tcham!". Que mundo lindo e colorido Deus criou para nós vivermos felizes de mãos dadas!',
      '4-6': 'Dois homens que não conseguiam enxergar o céu e as flores seguiram Jesus clamando por ajuda. Jesus tocou com suavidade em seus olhinhos fechados e perguntou se acreditavam que ele podia curar. Eles disseram "sim!". E logo puderam ver tudo colorido com muita alegria! Jesus trouxe a luz de volta!',
      '7-10': 'Jesus indaga aos cegos sobre a convicção íntima de cura: "Credes que eu possa fazer isto?". Ao tocarem os olhos deles, declara a regra espiritual inviolável: "Seja-vos feito segundo a vossa fé". A cura material decorre da profunda receptividade das mentes dos doentes à energia luminosa curadora da divindade.',
      '10-15': 'A cura dos cegos da Galileia simboliza a abertura dos canais espirituais superiores e sensoriais íntimos. Ver a luz do mundo exige que retiremos as vendas do preconceito e do desânimo. Jesus atua como o restaurador da visão moral, convocando aqueles que recuperam sua clareza visual a darem generoso testemunho de caridade.'
    }
  },
  {
    id: 'js-50',
    title: 'A Parábola das Dez Virgens',
    category: 'Parábola',
    illustration: '🕯️',
    summary: 'O ensinamento sobre manter a lamparina do coração sempre acesa com o óleo do amor e da caridade.',
    bibleReference: 'Mateus 25:1-13',
    content: {
      '0-3': 'A luzinha brilha forte na escuridão! "Pisca, pisca!". Encha o seu coraçãozinho com o óleo fofo do amor e seja a luz do lar!',
      '4-6': 'Jesus contou sobre dez amigas que esperavam a chegada de um noivo com suas lamparinas de azeite. Cinco foram prudentes e guardaram óleo reserva. As outras cinco esqueceram e as luzes se apagaram no escuro da meia-noite. Jesus quer que guardemos sempre bondade em nós, para estarmos prontos a espalhar a luz!',
      '7-10': 'Na parábola das dez virgens, o azeite representa o combustível moral e a reserva de virtudes interiores adquiridas por meio de atos contínuos de caridade e oração. Jesus nos adverte a estarmos vigilantes e prevenidos, pois o despertamento espiritual exige esforço individual constante que não se pode emprestar.',
      '10-15': 'A parábola aborda a previdência e a autorresponsabilidade espiritual. O desenvolvimento das faculdades superiores da alma é um patrimônio intransferível. Manter a lâmpada da fé viva acesa no seio de provações terrestres requer disciplina ativa diária para que o ser não seja surpreendido pela fadiga psíquica nas horas escuras.'
    }
  },
  {
    id: 'js-51',
    title: 'A Parábola da Rede',
    category: 'Parábola',
    illustration: '🎣',
    summary: 'A metáfora da grande rede jogada ao mar que lembra a importância da nossa conduta amorosa diária.',
    bibleReference: 'Mateus 13:47-50',
    content: {
      '0-3': 'Peixinhos nadando felizes sob as águas! "Plec!". Vamos escolher ser peixinhos muito bons de coração em nossa grande casa!',
      '4-6': 'Jesus disse que o Reino de Deus é como uma grande rede lançada no mar que recolhe peixes de todas as cores do recife. Depois de puxar a rede, os pescadores separam com paciência os melhores peixes para guardar. Jesus ensina que nossas escolhas diárias devem ser boas para ficarmos perto do amor de Deus!',
      '7-10': 'Com a parábola da rede, Jesus ensina sobre o destino coletivo das almas e a justiça distributiva do Criador no tempo oportuno. A rede recolhe indistintamente todos na imensidão do mundo, mas há um momento evolutivo inevitável de separação e avaliação, onde as nossas ações benevolentes e éticas serão provadas de verdade.',
      '10-15': 'A parábola da rede pescadora aborda a evolução compartilhada de todos os seres humanos no planeta. Integrando as mesmas instituições e redes sociais no mundo, as almas são selecionadas por sua destreza moral e conduta individual ativa da lei do amor. O bem duradouro e a fraternidade nos definem na separação pacífica do porvir.'
    }
  },
  {
    id: 'js-52',
    title: 'A Água de Betesda',
    category: 'Milagre',
    illustration: '💧',
    summary: 'Jesus estende a mão e renova a esperança e as forças de um homem debilitado há décadas no tanque.',
    bibleReference: 'João 5:1-15',
    content: {
      '0-3': 'Levante as mãozinhas e dê pulinhos de alegria! "Upa!". As perninhas ficam fortes e cheias de vida com a energia do Papai do Céu!',
      '4-6': 'Havia um homem deitado perto de um tanque de águas curativas que não conseguia andar há 38 anos e estava desanimado na terra. Jesus aproximou-se dele com amor e disse: "Levante-se, pegue a sua cama e ande!". Na mesma hora, ele ficou forte, andou feliz da vida e louvou a Deus com todo o coração!',
      '7-10': 'No reservatório de águas de Betesda, Jesus pergunta ao paralítico agastado: "Queres ser curado?". Diante da queixa do doente de que não tinha ninguém para o auxiliar na descida das águas, Jesus cura-o diretamente ordenando proatividade íntima e física. A fé em ação liberta o homem das amarras do desamparo aprendido.',
      '10-15': 'O episódio no tanque de Betesda revela a emancipação espiritual do ser humano. Jesus liberta o enfermo de uma inércia de 38 anos, simbolizando que a cura inicia-se com a atitude firme de "erguer-se e caminhar". O Cristo nos ensina a não depender eternamente de fatores externos ou rituais supersticiosos para renovar nosso ser.'
    }
  },
  {
    id: 'js-53',
    title: 'O Cego de Nascença',
    category: 'Milagre',
    illustration: '🌅',
    summary: 'Jesus abre os olhos de um homem cego, mostrando a luz interior que dissipa todas as trevas físicas do mundo.',
    bibleReference: 'João 9:1-12',
    content: {
      '0-3': 'A luz brilhante clareia a nossa estrada! "Tcham!". Meus olhinhos piscam brilhando de amor para ver a beleza das flores de Deus.',
      '4-6': 'Jesus encontrou um rapaz cego de nascimento. O Mestre fez amorosa massagem com argila em seus olhos e disse para ele se lavar no belo tanque de Siloé. Ele obedeceu, lavou o rosto com água fresquinha e passou a ver tudo lindo e brilhante! Que alegria espetacular ver a luz da natureza!',
      '7-10': 'Curando o cego de nascença, Jesus desmistifica que as dores ou deficiências sejam frutos de castigos espirituais divinos na família. Ele as define como "oportunidades para manifestar as obras de Deus". Ao orientar o homem a lavar-se no tanque de Siloé ("O Enviado"), Jesus ensina que a cura requer cooperação e obediência atuante.',
      '10-15': 'A cura do cego de Siloé reflete o papel iluminador do Evangelho no mundo científico. Jesus nos convoca a transcender a cegueira conceitual e dogmática da época. O homem curado resiste às pressões do sinédrio teológico, mantendo firme seu testemunho factual do amor que o curou e ensinando dignidade sob provações de crenças.'
    }
  },
  {
    id: 'js-54',
    title: 'A Paz em Gadara',
    category: 'Milagre',
    illustration: '⛰️',
    summary: 'A maravilhosa libertação e o reestabelecimento da paz e do equilíbrio na mente de um rapaz em sofrimento.',
    bibleReference: 'Marcos 5:1-20',
    content: {
      '0-3': 'A cabecinha fica calma e tranquila, cheia de pensamentos fofinhos! "Ufa!". Jesus afasta qualquer medo ou susto com o seu doce carinho.',
      '4-6': 'Um pobre rapaz vivia triste deitado nas pedras das montanhas de Gadara, gritando de medo com a cabeça cheia de ideias ruins e assustadoras. Jesus encontrou com ele, estendeu suas mãos de luz e disse para as vozes ruins irem embora. O rapaz ficou calmo, sorridente e em total paz de espírito no coração!',
      '7-10': 'No litoral de Gadara, Jesus liberta um homem em profundo sofrimento de obsessão espiritual. Com sua autoridade amorosa indiscutível, reorganiza as energias mentais do sofredor e o devolve à sociedade "vestido e em seu perfeito juízo". Jesus orienta o rapaz a regressar ao seu lar e anunciar a compaixão cósmica obtida.',
      '10-15': 'A cura psíquica na região de Gadara ilustra o papel reabilitador de corações necessitados do plano invisível de sofrimento. Jesus ensina que a desobsessão requer o restabelecimento da ordem íntima e o amor fraternal consolador. A mente tranquila reestabelecida capacita o jovem a ser um pacificador no seio do seu agrupamento.'
    }
  },
  {
    id: 'js-55',
    title: 'Fariseu e o Publicano',
    category: 'Parábola',
    illustration: '🙏',
    summary: 'Uma linda lição sobre a humildade sincera na oração que agrada genuinamente a Deus.',
    bibleReference: 'Lucas 18:9-14',
    content: {
      '0-3': 'Junte as duas mãozinhas pequenas para orar com todo amor fofo! "Shhh!". Deus escuta quando pedimos com amor sincero e simples.',
      '4-6': 'Dois homens foram orar no lindo templo. Um deles, orgulhoso, ficou de pé elogiando a si mesmo de nariz empinado e olhando os outros por cima. O outro, bem simples, curvou a cabeça, pediu perdão e disse: "Deus, tenha piedade de mim!". Jesus explicou que o mais simples voltou para casa abençoado pela doce humildade!',
      '7-10': 'Nesta parábola marcante, Jesus condena a vaidade e a autojustificação hipócrita daqueles que se julgam puros e desprezam os semelhantes. A prece do publicano humilde, desprovida de adornos mas transbordando sinceridade íntima, é aceita por Deus, enquanto a prece ostensiva do orgulhoso fariseu é mera vaidade vazia.',
      '10-15': 'Jesus estabelece a humildade sincera como a base inalienável indispensável para o diálogo com a Inteligência Suprema do Universo. Ele adverte que "quem se eleva de forma mentirosa será humilhado, e quem se humilha com integridade será elevado". A verdadeira oração ética cura o orgulho e regenera a conduta das nossas imperfeições.'
    }
  },
  {
    id: 'js-56',
    title: 'O Amigo da Meia-Noite',
    category: 'Parábola',
    illustration: '🏠',
    summary: 'Parábola sobre a perseverança sincera na oração e na busca pelo amparo espiritual nos momentos escuros.',
    bibleReference: 'Lucas 11:5-8',
    content: {
      '0-3': 'Bata na portinha de leve: "Toc, toc!". Quem pede ajuda com carinho para o amigo sempre ganha um lanchinho fofo e um abraço quente!',
      '4-6': 'Jesus contou sobre um homem que foi bater na porta do vizinho no meio da noite para pedir pães emprestados para um amigo que viajava com fome. O vizinho, com preguiça de levantar, acabou ajudando por causa da grande persistência dele. Jesus diz que devemos pedir o bem com fé que Deus sempre nos ampara!',
      '7-10': 'A parábola do amigo importuno exorta os discípulos à perseverança e fidelidade nos pedidos de auxílio moral. Ao incentivar o ato de "pedir, buscar e bater à porta", Jesus garante que o Pai Celestial jamais nega o pão do amparo espiritual e do consolo a quem busca com espírito de prece contínuo.',
      '10-15': 'A narrativa ensina que a perseverança na oração é uma ferramenta de sintonização psíquica com esferas evolutivas superiores. Não se trata de convencer Deus a mudar seus decretos cósmicos perfeitos, mas sim de cultivar em nós mesmos a maturidade moral e a constância espiritual demandadas para receber as energias celestiais.'
    }
  },
  {
    id: 'js-57',
    title: 'O Rico Insensato',
    category: 'Parábola',
    illustration: '👑',
    summary: 'A parábola que nos alerta sobre a ilusão do apego material e a real sabedoria de ser rico para Deus.',
    bibleReference: 'Lucas 12:13-21',
    content: {
      '0-3': 'O melhor brinquedo é o amor no coração! "Plec!". Guardar carinho na alma vale mais do que encher o quarto de caixas de brinquedos.',
      '4-6': 'Um fazendeiro muito rico colheu tantas frutas e trigos que resolveu destruir seus galpões e construir outros imensos para guardar tudo e descansar com preguiça descansando só para comer e beber. Deus disse que aquela era uma tolice, pois sua vida terminaria naquela noite. Jesus diz: sejamos ricos de amor, e não acumuladores!',
      '7-10': 'Na parábola do rico insensato, Jesus expõe a fragilidade da vida física e a ilusão das heranças materiais terrestres. O homem centrado no egoísmo acumulou bens temporais, esquecendo de enriquecer para Deus com caridade. A herança espiritual é a única riqueza que ultrapassa os umbrais da morte carnal.',
      '10-15': 'A advertência do Cristo contra a avareza ("guardai-vos de toda cobiça; a vida de um homem não consiste na abundância dos seus bens") convoca o indivíduo a cultivar tesouros imperecíveis da inteligência e do amor. O acúmulo egocêntrico gera miséria ética de convivência; a verdadeira segurança provém de viver em harmonia.'
    }
  },
  {
    id: 'js-58',
    title: 'A Figueira Paciente',
    category: 'Parábola',
    illustration: '🌳',
    summary: 'A bela lição de cuidado, paciência e amor para ajudar cada plantinha a produzir os melhores frutos.',
    bibleReference: 'Lucas 13:6-9',
    content: {
      '0-3': 'Regue a plantinha com água fresca de amor! "Splash!". Com carinho e sol dourado, as árvores dão frutinhas docinhas para comermos!',
      '4-6': 'Um dono de um pomar queria cortar uma figueira que não dava frutos há três anos. Mas o cuidador do jardim pediu com carinho: "Senhor, deixe-a mais este ano. Vou afofar a terra, colocar adubo e cuidar com muito amor. Se ano que vem ela der frutos, excelente!". Deus cuida de nós com paciência para crescermos bons!',
      '7-10': 'A parábola da figueira estéril apresenta o Criador como o agricultor paciente e carinhoso que investe no solo da nossa vida. Em vez de descartar o ser humano infrutífero, o amor nos concede novas oportunidades de aprendizado e adubo de experiências morais, esperando que frutifiquemos em boas obras e tolerância.',
      '10-15': 'A figueira de Lucas simboliza a paciência evolutiva e pedagógica diante das deficiências da alma humana. Jesus revela que a lei de Deus não agrava punições com ansiedade, mas oferece caminhos educativos e socorro espiritual. Devemos aproveitar cada concessão do tempo para colher virtudes sólidas no mundo de regeneração.'
    }
  },
  {
    id: 'js-59',
    title: 'Humildade no Banquete',
    category: 'Parábola',
    illustration: '👑',
    summary: 'Jesus ensina a escolher a singeleza e a modéstia em vez de buscar a vaidade dos primeiros assentos.',
    bibleReference: 'Lucas 14:7-11',
    content: {
      '0-3': 'Sente-se com um belo sorriso no lugar simples! "Nhac!". Dividir a mesinha com os amiguinhos com respeito faz o dia feliz.',
      '4-6': 'Jesus estava em um almoço e viu pessoas correndo para pegar as cadeiras mais próximas do trono para mostrar poder. Ele disse: "Quando for convidado, sente-se no lugar mais simples. Se o anfitrião vier e disser para subir ao lugar honrado, será bonito para você! Quem se acha superior desce, quem é humilde sobe!".',
      '7-10': 'Ao observar os convidados disputando os primeiros lugares duma festa, Jesus prescreve a modéstia ética como protocolo do Reino dos Céus. O orgulhoso que se expõe à vaidade corre o risco do vexame público da correção moral, enquanto o humilde recebe a legítima honra do reconhecimento espontâneo dos outros.',
      '10-15': 'A lição de modéstia de Jesus ultrapassa convenções sociais para focar na harmonia evolutiva. O orgulho cega o ser para as suas reais necessidades íntimas de progresso. Escolher posições humildes e cooperar de modo recôndito atrai correntes espirituais elevadas de aprendizado, fortalecendo a conduta moral do candidato.'
    }
  },
  {
    id: 'js-60',
    title: 'O Grande Banquete',
    category: 'Parábola',
    illustration: '🍞',
    summary: 'A parábola do banquete festivo onde todos os humildes e necessitados do caminho são convidados de honra.',
    bibleReference: 'Lucas 14:15-24',
    content: {
      '0-3': 'Todos os amigos estão convidados para a festa! "Eba!". Jesus preparou um banquete de pão de mel e amor fofo para todo mundo!',
      '4-6': 'Um homem preparou um jantar maravilhoso e chamou convidados importantes, mas eles deram desculpas tolas para não ir. O homem disse então aos servos: "Vão pelas ruas e tragam os pobres, os cegos e todos os que têm fome para encher minha mesa de alegria!". Jesus nos ensina que a felicidade do céu é para todos!',
      '7-10': 'Com a parábola da grande ceia, Jesus critica os líderes religiosos judeus elitistas de sua época que recusaram o banquete da mensagem divina por apego a posses terrenas. Os convites de salvação moral são direcionados aos marginalizados da sociedade, lembrando-nos que o Reino de Deus valoriza a pureza ética.',
      '10-15': 'O grande banquete ilustra a universalidade do convite evangélico. Jesus conclama o indivíduo contemporâneo a não adiar o banquete da caridade íntima e do autoconhecimento psíquico sob pretensos interesses financeiros ou profissionais banais. O chamado para a fraternidade exige prontidão ativa e partilha sincera.'
    }
  },
  {
    id: 'js-61',
    title: 'Caminho de Emaús',
    category: 'Vida de Jesus',
    illustration: '🌅',
    summary: 'Dois discípulos caminham tristes até que um viajante misterioso aquece seus corações com amor eterno.',
    bibleReference: 'Lucas 24:13-35',
    content: {
      '0-3': 'Caminhar de mãos dadas pelas flores de luz! "Passo a passo!". Jesus anda bem do nosso ladinho, conversando com voz de paz.',
      '4-6': 'Dois amigos de Jesus caminhavam muito tristes por uma estrada de terra, chorando porque Jesus tinha desencarnado. Um viajante bondoso começou a andar com eles e explicou as escrituras com tanto carinho que o coração deles esquentou. Na janta, ao partir o pão, viram que era Jesus Ressuscitado! Como foi espetacular!',
      '7-10': 'Na estrada para Emaús, os discípulos desanimados não reconhecem o Cristo ressucitado de início. Jesus, disfarçado de peregrino pacífico, instrui a inteligência deles com as escrituras proféticas da revelação cósmica. Somente quando Ele se senta à mesa coletiva e repete o gesto fraterno de partir o pão é que a visão espiritual se abre.',
      '10-15': 'O episódio de Emaús ilustra a presença viva de Jesus no cotidiano humano, consolando os corações aflitos que vivenciam lutos ou crises profundas de esperança. O Cristo nos ensina que a jornada do voluntariado ético e o ato sagrado da comunhão material e fraterna com os necessitados nos conectam de verdade à vanguarda da luz.'
    }
  },
  {
    id: 'js-62',
    title: 'Marta e Maria',
    category: 'Vida de Jesus',
    illustration: '🏠',
    summary: 'A visita de Jesus à casa de duas irmãs onde ele ensina a importância de aquietar o coração para ouvir o bem.',
    bibleReference: 'Lucas 10:38-42',
    content: {
      '0-3': 'Aquietar o coraçãozinho para escutar as historinhas fofas de amor de Jesus! "Shhh!". Sentar pertinho e sentir o aconchego calmo da prece.',
      '4-6': 'Jesus visitou a casa de duas irmãs em Betânia. Marta corria de um lado para o outro limpando a casa e cozinhando com pressa. Maria sentou-se calminha no chão para ouvir os ensinamentos doces de Jesus. Jesus disse com sabedoria pacífica: "Marta, você se preocupa com muitas tarefas. Apenas escutar a paz é a melhor parte!".',
      '7-10': 'No lar acolhedor de Betânia, Jesus estabelece o equilíbrio salutar indispensável entre a ação prática no mundo exterior (Marta) e a reflexão meditativa interior (Maria). Maria escolheu a "melhor parte" ao sentar-se aos pés do Mestre para nutrir sua alma com lições imortais, sem se deixar engolir pela aflição diária.',
      '10-15': 'A visita em Betânia aponta o risco do ativismo desvairado e ansioso na vida comunitária de hoje. O excesso de tarefas externas e cobrança social, sem o correspondente cultivo do silêncio mental, oração e instrução sadia, desequilibra a saúde psíquica. O Cristo convida a assentar os ruídos do ego para poder ouvi-LO.'
    }
  },
  {
    id: 'js-63',
    title: 'A Cura na Sinagoga',
    category: 'Milagre',
    illustration: '⛪',
    summary: 'Jesus estende as mãos no dia de sábado para reerguer a coluna de uma senhora que andava curvada.',
    bibleReference: 'Lucas 13:10-17',
    content: {
      '0-3': 'Fique bem retinho olhando para o céu estrelado! "Tcham!". Jesus cura a coluna da vovó e enche o corpinho de calor gostoso!',
      '4-6': 'Jesus estava em uma sinagoga e viu uma senhora muito velhinha que andava toda curvada, sem conseguir olhar para cima há 18 anos devido a um dodging físico sério. Jesus chamou ela perto, colocou as mãos sobre suas costas e disse com bondade: "Mulher, você está livre!". Na mesma hora ela se endireitou, sorrindo de felicidade!',
      '7-10': 'Ao curar a mulher encurvada no dia sagrado do sábado judeu (Shabat), Jesus causa escândalo no chefe da sinagoga dogmática. O Mestre expõe severamente a hipocrisia de colocar regras institucionais frias acima da compaixão e da caridade ativa: "Não se deve libertar esta filha de Abraão duma amarra no sábado?".',
      '10-15': 'A restauração da postura da mulher encurvada simboliza a emancipação da humanidade que rasteja em pensamentos utilitaristas baixos. Jesus quebra o jugo do farisaísmo burocrático e demonstra que o amor fraterno é a lei máxima indestrutível, devendo prevalecer sem restrições ou justificativas burocráticas no orbe.'
    }
  },
  {
    id: 'js-64',
    title: 'Na Praia com os Amigos',
    category: 'Vida de Jesus',
    illustration: '⛵',
    summary: 'Jesus aguarda os discípulos na praia de Tiberíades com um peixinho assado no calor da fogueira fria.',
    bibleReference: 'João 21:1-14',
    content: {
      '0-3': 'A fogueira brilha quentinha na praia de areia! "Plec!". Tem lanchinho saboroso que Jesus fez para nós nos alimentarmos sossegados!',
      '4-6': 'Após ressuscitar, Jesus esperou seus amigos pescadores na praia do lago ao amanhecer. Ele preparou uma fogueira quentinha com peixe assado e pão de centeio fresco. Quando eles chegaram do barco com frio, Jesus disse com voz macia de pai: "Venham almoçar!". Como é bom compartilhar refeições com quem amamos!',
      '7-10': 'No reencontro pós-ressurreição no Mar de Tiberíades, Jesus atua como o anfitrião generoso que cuida das necessidades físicas e espirituais de seus discípulos exaustos. Ao partilhar pão e peixes à beira-mar, Ele consolida as bases éticas da convivência fraterna e restaura a coragem que eles necessitavam para a caridade.',
      '10-15': 'A refeição compartilhada no Tiberíades é o sacramento da doação mútua no dia a dia. Desafiando os lutos da morte física, o Cristo ressurrecto se revela na simplicidade prática do pão e do calor da fogueira, ensinando que o verdadeiro místico cristão age na base solidária, alimentando e amparando o rebanho cósmico.'
    }
  },
  {
    id: 'js-65',
    title: 'A Fuga para o Egito',
    category: 'Vida de Jesus',
    illustration: '👶',
    summary: 'O anjo de luz protege o bebê Jesus e orienta sua família a viajar para um local seguro sob o luar.',
    bibleReference: 'Mateus 2:13-15',
    content: {
      '0-3': 'Dormindo protegido no bercinho macio de estrelas! "Auuu!". O anjo de luz branca cuida do seu soninho para dar paz ao lar.',
      '4-6': 'José teve um lindo sonho onde um anjo brilhante disse para ele pegar o bebezinho Jesus e sua mamãe Maria e viajar de noite para a terra do Egito, para ficarem longe de um rei muito bravo que queria fazer dodói no bebê. Eles viajaram protegidos por estrelas e tudo correu bem com o anjo de Deus guiando o jumentinho!',
      '7-10': 'A fuga da Sagrada Família de Belém para o Egito expõe as perseguições políticas que o recém-nascido Messias enfrentou da tirania de Herodes. O aviso angélico de José através do plano espiritual de intuição revela o amparo e a supervisão contínua da espiritualidade sobre as vidas que trazem o progresso moral à Terra.',
      '10-15': 'A viagem noturna para o Egito ilustra a fragilidade e a solidariedade de Jesus com os refugiados e vulneráveis sociais do planeta. Obrigado a habitar um solo estrangeiro na infância, o Salvador santifica a experiência do exílio moral. A inteligência providente e a oração de José foram canais cruciais para a autodefesa.'
    }
  },
  {
    id: 'js-66',
    title: 'A Porta Estreita',
    category: 'Parábola',
    illustration: '🏠',
    summary: 'Jesus ensina com afeto sobre os caminhos retos e firmes que exigem disciplina moral para entrar no Reino.',
    bibleReference: 'Lucas 13:22-30',
    content: {
      '0-3': 'Escolha caminhar na estradinha mais bonita de flores! "Passo a passo!". Fazer o bem e obedecer ao papai é a melhor rua do mundo.',
      '4-6': 'Jesus disse para as crianças que o caminho bom da paz é como passar por uma portinha estreita que exige que a gente ande de forma humilde, sem carregar mochilas de orgulho ou brinquedos de egoísmo. A estrada larga e fácil de preguiça não leva ao Reino. Sejamos fortes para escolher fazer as melhores atitudes!',
      '7-10': 'Na advertência da porta estreita, Jesus instrui os discípulos sobre o esforço individual indispensável para a evolução espiritual. O Reino de Deus não é alcançado por privilégios ou aparências de filiação religiosa exterior, mas sim pela autodisciplina ativa sincera de vencer as próprias paixões animais de egoísmo.',
      '10-15': 'A porta estreita de Lucas constitui o arquétipo do autoaperfeiçoamento psicológico profundo. Vencer preconceitos milenares e preconizar a não violência ativa exige caminhar em contramão no trânsito das vaidades humanas. A estreiteza da entrada representa o refino ético demandado da alma na estrada cósmica.'
    }
  },
  {
    id: 'js-67',
    title: 'O Fermento na Massa',
    category: 'Parábola',
    illustration: '🍞',
    summary: 'Uma linda parábola que ilustra como pequenas ações de caridade podem fermentar e expandir a paz global.',
    bibleReference: 'Mateus 13:33',
    content: {
      '0-3': 'O pãozinho gostoso cresce no forno quentinho! "Blup!". Um pouquinho de amor fofo da mamãe fermenta todo o nosso dia de sol.',
      '4-6': 'Jesus contou que uma bondosa cozinheira colocou apenas uma pitadinha invisível de fermento na grande bacia de farinha de trigo. E aquele pouquinho invisível fez toda a massa crescer, ficando fofinha e cheirosa! Nosso carinho diário é esse fermento que faz o mundo inteiro crescer em paz e alegria fofa!',
      '7-10': 'A extraordinária parábola do fermento revela a força de propagação interior do Evangelho de Jesus. O Reino dos Céus começa tímido e imperceptível, no íntimo de um coração de fé, mas espalha-se silenciosamente até permear e regenerar todas as instituições morais e sociais do nosso orbe.',
      '10-15': 'A imagem do fermento na farinha demonstra que a reforma íntima do indivíduo possui energia intrínseca autopropagadora e transformadora na sociedade. Sem necessitar de exibições barulhentas ou marketing teológico egocêntrico, a caridade silenciosa exercida no cotidiano expande as ondas mentais de paz no planeta.'
    }
  },
  {
    id: 'js-68',
    title: 'A Parábola da Boa Semente',
    category: 'Parábola',
    illustration: '🌱',
    summary: 'O ensinamento sobre semear virtudes transparentes de solidariedade no campo infinito da humanidade.',
    bibleReference: 'Mateus 13:36-43',
    content: {
      '0-3': 'Semeie sementinhas fofas de plantinhas na terra! "Ploc!". Sairá uma árvore cheia de galhos com beijocas do céu!',
      '4-6': 'Jesus explicou para os seus apóstolos que Ele é o semeador bondoso que vive atirando excelentes sementes douradas pela terra. Essas sementes boas são as pessoas puras que buscam viver a amizade sincera e ajudar os doentes. Elas crescerão fortes e brilharão como o sol no belo campo do Criador!',
      '7-10': 'Explicando o sentido oculto do semeador de trigo, Jesus aponta que nós somos sementes divinas colocadas no solo terrestre com propósitos evolutivos excelsos. O progresso ético e científico nos convida a absorver a seiva da caridade ativa para florescer em bons sentimentos e espantar o desânimo.',
      '10-15': 'A boa semente é o próprio filho equilibrado e consciente do seu papel cósmico restaurador no seio da sociedade planetária. Enfrentando os vendavais e intempéries climáticos morais da terra, o jovem deve manter-se leal às raízes da sabedoria superior, ciente de que o resultado ético brilhará no porvir cósmico de regeneração.'
    }
  },
  {
    id: 'js-69',
    title: 'O Filho do Oficial',
    category: 'Milagre',
    illustration: '🏠',
    summary: 'Jesus pronuncia palavras de cura à distância e restabelece a vida de uma criança com o poder da fé paterna.',
    bibleReference: 'João 4:46-54',
    content: {
      '0-3': 'O dodói do bebezinho sumiu num passe de mágica! "Bum!". Jesus sopra ventinho de saúde e afeto que acalma todo o seu corpinho.',
      '4-6': 'Um oficial do rei viajou com pressa até Jesus implorando por ajuda, pois seu único filhinho corria perigo muito doente em casa. Jesus olhou com profunda ternura e disse: "Pode voltar em paz, o seu filho está curado!". O pai acreditou e, na viagem, os criados contaram que a febre sumiu exatamente naquela hora!',
      '7-10': 'Ao curar o filho do oficial da corte à distância em Caná, Jesus destaca o valor supremo da confiança pura na palavra divina. Ele não precisou ir fisicamente até a residência do doente, mas emitiu poderosas ondas mentais fluídicas regeneradoras de cura que atuaram no sistema biológico da criança.',
      '10-15': 'A cura à distância do filho do oficial ilustra as leis da física espiritual e a sintonização mental que transpõem barreiras geográficas. A angústia do pai transmuta-se em fé convicta, unindo-se à potência psíquica do Cristo. O milagre nos convoca a orar com fervor incessante pelos enfermos distantes.'
    }
  },
  {
    id: 'js-70',
    title: 'Os Dois Devedores',
    category: 'Parábola',
    illustration: '🪙',
    summary: 'A bela parábola de perdão que Jesus ensinou na casa de Simão, mostrando que amar muito apaga os erros.',
    bibleReference: 'Lucas 7:41-43',
    content: {
      '0-3': 'Abrace forte quem perdoou você com carinho fofo! "Mwah!". Siga com o coraçãozinho limpinho, sorrindo de paz e amor!',
      '4-6': 'Jesus estava jantando e contou sobre um bondoso credor que tinha dois devedores. Um lhe devia muitas moedinhas, e outro devia pouquinhas. Como nenhum tinha com que pagar, ele perdoou os dois com muito amor! Jesus perguntou quem amaria mais o credor: Simão disse: "Aquele a quem ele perdoou mais!".',
      '7-10': 'Com esta parábola, dirigida a Simão o fariseu que julgava Maria Madalena por seus erros pretéritos, Jesus ensina sobre a proporcionalidade da gratidão e do afeto. Aquele que reconhece suas profundas fraquezas morais e experimenta o doce perdão restaurador do Pai é tomado por uma devoção ativa gigante.',
      '10-15': 'Os dois devedores expõem a hipocrisia de quem se julga perfeito moralmente e se fecha à compaixão cósmica. O perdão e a acolhida de Jesus a Madalena mostram que a regeneração moral completa do ser humano se dá pelo advento do amor verdadeiro ("muito lhe foi perdoado, porque muito amou"). Ame profundamente.'
    }
  }
];
