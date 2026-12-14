import type { Locale } from "@/i18n/locales";

export type PodcastCopy = {
  metaTitle: string;
  metaDescription: string;
  ogDescription: string;
  ogAlt: string;
  heroAlt: string;
  roadAlt: string;
  eyebrow: string;
  tagline: string;
  intro: string;
  ctaListen: string;
  ctaNominate: string;
  launch: string;
  whyEyebrow: string;
  whyQuote: string;
  why: [string, string, string, string];
  roomsEyebrow: string;
  roomsTitle: string;
  rooms: { title: string; body: string }[];
  roadEyebrow: string;
  roadTitle: string;
  road: [string, string];
  rulesEyebrow: string;
  rulesTitle: string;
  rules: [string, string, string, string];
  readEyebrow: string;
  readTitle: string;
  readMore: string;
  essayTags: [string, string, string, string];
  essayTitles: [string, string, string, string];
  listenEyebrow: string;
  listenTitle: string;
  listenBody: string;
  nominatePrompt: string;
  nominateLink: string;
  familyNote: string;
  familyLabel: string;
  seriesDescription: string;
  nominateSubject: string;
};

const en: PodcastCopy = {
  metaTitle: "Kontroversia | A Podcast by Jacques M. Jean",
  metaDescription:
    "The conversations the world is not having. Business, power, technology, and the diaspora, a global show recorded on the road with the change makers the world does not see. First episodes in 2027.",
  ogDescription: "The conversations the world is not having. A global podcast by Jacques M. Jean.",
  ogAlt: "Kontroversia, a podcast by Jacques M. Jean",
  heroAlt:
    "Two leather armchairs face each other across a low table, two broadcast microphones angled toward them, a brass lamp glowing and a coastal city at night beyond the windows",
  roadAlt:
    "Two microphones, a field recorder, headphones and two coffees on a wooden table in a sunlit Caribbean courtyard with bougainvillea and an iron balcony",
  eyebrow: "A podcast by Jacques M. Jean",
  tagline: "The conversations the world is not having.",
  intro:
    "Business, power, technology, and the diaspora. A global show, recorded on the road with the people changing the world while nobody is watching.",
  ctaListen: "Get the first episode",
  ctaNominate: "Nominate a guest",
  launch: "First episodes in 2027",
  whyEyebrow: "Why Kontroversia",
  whyQuote: "The people changing the world are rarely the ones on stage.",
  why: [
    "I have spent 25 years working in 15 countries. The most important people I met were almost never on a panel.",
    "A fisherman in Libreville who knows exactly what his catch is worth and cannot get that price. A lawyer in Houston running his own AI to fund social causes around the world. A doctor in Minnesota starting over so that this time, he owns what he builds.",
    "They carry what the headlines miss. And they are often the most controversial voices in the room, because they say what everyone else is only thinking.",
    "Kontroversia is where we say it out loud. Not to start a fight. To start the thinking.",
  ],
  roomsEyebrow: "Four rooms",
  roomsTitle: "Every episode walks into one of them.",
  rooms: [
    { title: "Power", body: "Who decides, who pays, and who is left out. Elections, aid, diplomacy, and the deals nobody publishes." },
    { title: "Money", body: "How business really gets done between America, Africa, the Caribbean, and Latin America. The wins, the losses, and what they cost." },
    { title: "Machines", body: "AI, data, and who owns them. What changes for a small business, a city, or a country when intelligence becomes the new currency." },
    { title: "Diaspora", body: "People who left home and built something, and people who stayed and built anyway. The success stories, and the lessons nobody posts." },
  ],
  roadEyebrow: "On the road",
  roadTitle: "Recorded where the story is.",
  road: [
    "In a studio when it makes sense. In a courtyard in Cap-Haïtien, a café in Libreville, a church hall in Texas, or a factory floor when it does not.",
    "Africa, the Caribbean, Latin America, Europe, Asia, and across the United States. Wherever someone is building without an audience.",
  ],
  rulesEyebrow: "The rules of the table",
  rulesTitle: "Controversial is not the same as careless.",
  rules: [
    "We argue with ideas, not people.",
    "Every claim gets a source.",
    "The guest gets the last word.",
    "No one is too small to be heard. No one is too big to be asked.",
  ],
  readEyebrow: "Before the first episode",
  readTitle: "Start with the essays that started the conversation.",
  readMore: "Read the essay →",
  essayTags: ["Haiti", "Africa", "AI & Society", "Security"],
  essayTitles: [
    "The Only Army That Came",
    "How Three Signed Deals Slipped Away",
    "What If Intelligence Is the New Currency?",
    "The Most Valuable Man in America Had No Security Detail",
  ],
  listenEyebrow: "First listeners",
  listenTitle: "Be there for the first episode.",
  listenBody:
    "Join the list. You will hear the first episode before it goes public, with the essay that goes with it.",
  nominatePrompt: "Know someone the world should hear?",
  nominateLink: "Nominate a guest.",
  familyNote: "Kontroversia is part of the work of Jacques M. Jean.",
  familyLabel: "Related work",
  seriesDescription:
    "The conversations the world is not having. Business, power, technology, and the diaspora. A global show recorded on the road with the change makers the world does not see.",
  nominateSubject: "Kontroversia guest nomination",
};

const fr: PodcastCopy = {
  metaTitle: "Kontroversia | Un podcast de Jacques M. Jean",
  metaDescription:
    "Les conversations que le monde n'a pas. Business, pouvoir, technologie et diaspora : une émission mondiale enregistrée sur la route, avec les acteurs du changement que le monde ne voit pas. Premiers épisodes en 2027.",
  ogDescription: "Les conversations que le monde n'a pas. Un podcast mondial de Jacques M. Jean.",
  ogAlt: "Kontroversia, un podcast de Jacques M. Jean",
  heroAlt:
    "Deux fauteuils en cuir face à face autour d'une table basse, deux micros de studio tournés vers eux, une lampe en laiton allumée et une ville côtière la nuit derrière les fenêtres",
  roadAlt:
    "Deux micros, un enregistreur, des casques et deux cafés sur une table en bois, dans une cour ensoleillée des Caraïbes avec des bougainvilliers et un balcon en fer forgé",
  eyebrow: "Un podcast de Jacques M. Jean",
  tagline: "Les conversations que le monde n'a pas.",
  intro:
    "Business, pouvoir, technologie et diaspora. Une émission mondiale, enregistrée sur la route avec ceux qui changent le monde pendant que personne ne regarde.",
  ctaListen: "Recevoir le premier épisode",
  ctaNominate: "Proposer un invité",
  launch: "Premiers épisodes en 2027",
  whyEyebrow: "Pourquoi Kontroversia",
  whyQuote: "Ceux qui changent le monde sont rarement ceux qui sont sur scène.",
  why: [
    "J'ai passé 25 ans à travailler dans 15 pays. Les personnes les plus importantes que j'ai rencontrées n'étaient presque jamais à une table ronde.",
    "Un pêcheur de Libreville qui sait exactement ce que vaut sa pêche et n'obtient jamais ce prix. Un avocat de Houston qui fait tourner sa propre IA pour financer des causes sociales à travers le monde. Un médecin du Minnesota qui recommence à zéro pour que, cette fois, ce qu'il construit lui appartienne.",
    "Ils portent ce que les gros titres ne voient pas. Et ce sont souvent les voix les plus controversées de la salle, parce qu'ils disent tout haut ce que tout le monde pense tout bas.",
    "Kontroversia, c'est l'endroit où on le dit à voix haute. Pas pour lancer une dispute. Pour lancer la réflexion.",
  ],
  roomsEyebrow: "Quatre salles",
  roomsTitle: "Chaque épisode entre dans l'une d'elles.",
  rooms: [
    { title: "Pouvoir", body: "Qui décide, qui paie et qui est laissé de côté. Élections, aide, diplomatie, et les accords que personne ne publie." },
    { title: "Argent", body: "Comment les affaires se font vraiment entre l'Amérique, l'Afrique, les Caraïbes et l'Amérique latine. Les victoires, les pertes, et ce qu'elles coûtent." },
    { title: "Machines", body: "L'IA, les données, et à qui elles appartiennent. Ce qui change pour une petite entreprise, une ville ou un pays quand l'intelligence devient la nouvelle monnaie." },
    { title: "Diaspora", body: "Ceux qui sont partis et ont construit quelque chose, et ceux qui sont restés et ont construit quand même. Les réussites, et les leçons que personne ne publie." },
  ],
  roadEyebrow: "Sur la route",
  roadTitle: "Enregistré là où se trouve l'histoire.",
  road: [
    "En studio quand c'est logique. Dans une cour au Cap-Haïtien, un café à Libreville, une salle paroissiale au Texas ou un atelier d'usine quand ça ne l'est pas.",
    "L'Afrique, les Caraïbes, l'Amérique latine, l'Europe, l'Asie et partout aux États-Unis. Partout où quelqu'un construit sans public.",
  ],
  rulesEyebrow: "Les règles de la table",
  rulesTitle: "Controversé ne veut pas dire irresponsable.",
  rules: [
    "On débat des idées, pas des personnes.",
    "Chaque affirmation a sa source.",
    "L'invité a le dernier mot.",
    "Personne n'est trop petit pour être entendu. Personne n'est trop grand pour être interrogé.",
  ],
  readEyebrow: "Avant le premier épisode",
  readTitle: "Commencez par les essais qui ont lancé la conversation.",
  readMore: "Lire l'essai →",
  essayTags: ["Haïti", "Afrique", "IA et société", "Sécurité"],
  essayTitles: [
    "La seule armée qui est venue",
    "Comment trois contrats signés nous ont échappé",
    "Et si l'intelligence était la nouvelle monnaie ?",
    "L'homme le plus précieux d'Amérique n'avait pas de garde du corps",
  ],
  listenEyebrow: "Premiers auditeurs",
  listenTitle: "Soyez là pour le premier épisode.",
  listenBody:
    "Inscrivez-vous. Vous entendrez le premier épisode avant sa sortie publique, avec l'essai qui l'accompagne.",
  nominatePrompt: "Vous connaissez quelqu'un que le monde devrait entendre ?",
  nominateLink: "Proposez un invité.",
  familyNote: "Kontroversia fait partie du travail de Jacques M. Jean.",
  familyLabel: "Autres projets",
  seriesDescription:
    "Les conversations que le monde n'a pas. Business, pouvoir, technologie et diaspora. Une émission mondiale enregistrée sur la route avec les acteurs du changement que le monde ne voit pas.",
  nominateSubject: "Kontroversia : proposition d'invité",
};

const ht: PodcastCopy = {
  metaTitle: "Kontroversia | Yon podcast Jacques M. Jean",
  metaDescription:
    "Konvèsasyon mond lan pa fè. Biznis, pouvwa, teknoloji ak dyaspora a. Yon emisyon pou tout mond lan, anrejistre sou wout la ak moun k ap chanje mond lan pandan pèsonn pa wè yo. Premye epizòd yo an 2027.",
  ogDescription: "Konvèsasyon mond lan pa fè. Yon podcast Jacques M. Jean pou tout mond lan.",
  ogAlt: "Kontroversia, yon podcast Jacques M. Jean",
  heroAlt:
    "De fotèy an kwi fas a fas bò yon ti tab, de mikwo estidyo vire sou yo, yon lanp an kwiv limen ak yon vil bò lanmè lannwit dèyè fenèt yo",
  roadAlt:
    "De mikwo, yon ti anrejistrè, kas ak de tas kafe sou yon tab an bwa nan yon lakou Karayib ki gen solèy, bougenvil ak yon balkon fè",
  eyebrow: "Yon podcast Jacques M. Jean",
  tagline: "Konvèsasyon mond lan pa fè.",
  intro:
    "Biznis, pouvwa, teknoloji ak dyaspora a. Yon emisyon pou tout mond lan, anrejistre sou wout la ak moun k ap chanje mond lan pandan pèsonn pa gade.",
  ctaListen: "Resevwa premye epizòd la",
  ctaNominate: "Pwopoze yon envite",
  launch: "Premye epizòd yo an 2027",
  whyEyebrow: "Poukisa Kontroversia",
  whyQuote: "Moun k ap chanje mond lan raman se yo ki sou sèn nan.",
  why: [
    "Mwen pase 25 an ap travay nan 15 peyi. Moun ki pi enpòtan mwen rankontre yo prèske pa t janm chita sou yon panèl.",
    "Yon pechè nan Libreville ki konnen egzakteman konbyen pwason l vo, men li pa ka jwenn pri sa a. Yon avoka nan Houston ki fè pwòp IA pa l travay pou finanse koz sosyal toupatou nan mond lan. Yon doktè nan Minnesota k ap rekòmanse pou fwa sa a, sa l ap bati a se pou li.",
    "Yo pote sa gwo tit jounal yo pa wè. Epi souvan se yo ki vwa ki pi kontwovèsyal nan sal la, paske yo di sa tout lòt moun ap panse sèlman.",
    "Kontroversia se kote nou di l fò. Pa pou n chache kont. Pou n fè moun reflechi.",
  ],
  roomsEyebrow: "Kat sal",
  roomsTitle: "Chak epizòd antre nan youn ladan yo.",
  rooms: [
    { title: "Pouvwa", body: "Kiyès ki deside, kiyès ki peye, ak kiyès yo kite dèyò. Eleksyon, èd, diplomasi, ak kontra pèsonn pa pibliye." },
    { title: "Lajan", body: "Ki jan biznis fèt vre ant Amerik, Afrik, Karayib la ak Amerik Latin. Sa ki mache, sa ki pa mache, ak sa yo koute." },
    { title: "Machin", body: "IA, done, ak kiyès ki posede yo. Sa ki chanje pou yon ti biznis, yon vil oswa yon peyi lè entèlijans vin tounen nouvo lajan an." },
    { title: "Dyaspora", body: "Moun ki kite lakay yo epi bati yon bagay, ak moun ki rete epi bati kanmenm. Istwa siksè yo, ak leson pèsonn pa poste." },
  ],
  roadEyebrow: "Sou wout la",
  roadTitle: "Anrejistre kote istwa a ye.",
  road: [
    "Nan estidyo lè sa fè sans. Nan yon lakou nan Okap, yon kafe nan Libreville, yon sal legliz nan Texas oswa nan yon faktori lè l pa fè sans.",
    "Afrik, Karayib la, Amerik Latin, Ewòp, Azi, ak toupatou Ozetazini. Kote yon moun ap bati san piblik.",
  ],
  rulesEyebrow: "Règ tab la",
  rulesTitle: "Kontwovèsyal pa vle di neglijan.",
  rules: [
    "Nou diskite sou lide, pa sou moun.",
    "Chak sa nou di gen yon sous.",
    "Envite a gen dènye mo a.",
    "Pèsonn pa twò piti pou yo pa tande l. Pèsonn pa twò gwo pou yo pa poze l kesyon.",
  ],
  readEyebrow: "Anvan premye epizòd la",
  readTitle: "Kòmanse ak esè ki te lanse konvèsasyon an.",
  readMore: "Li esè a →",
  essayTags: ["Ayiti", "Afrik", "IA ak sosyete", "Sekirite"],
  essayTitles: [
    "Sèl lame ki te vini",
    "Ki jan twa kontra siyen chape soti nan men nou",
    "E si entèlijans se te nouvo lajan an?",
    "Nonm ki pi gen valè Ozetazini an pa t gen gad kò",
  ],
  listenEyebrow: "Premye moun k ap koute",
  listenTitle: "Vin la pou premye epizòd la.",
  listenBody:
    "Enskri sou lis la. W ap tande premye epizòd la anvan l soti pou piblik la, ansanm ak esè ki ale avè l.",
  nominatePrompt: "Ou konnen yon moun mond lan ta dwe tande?",
  nominateLink: "Pwopoze yon envite.",
  familyNote: "Kontroversia fè pati travay Jacques M. Jean.",
  familyLabel: "Lòt travay",
  seriesDescription:
    "Konvèsasyon mond lan pa fè. Biznis, pouvwa, teknoloji ak dyaspora a. Yon emisyon pou tout mond lan, anrejistre sou wout la ak moun k ap chanje mond lan pandan pèsonn pa wè yo.",
  nominateSubject: "Kontroversia: pwopozisyon envite",
};

const es: PodcastCopy = {
  metaTitle: "Kontroversia | Un pódcast de Jacques M. Jean",
  metaDescription:
    "Las conversaciones que el mundo no está teniendo. Negocios, poder, tecnología y diáspora: un programa global grabado en el camino con los agentes de cambio que el mundo no ve. Primeros episodios en 2027.",
  ogDescription: "Las conversaciones que el mundo no está teniendo. Un pódcast global de Jacques M. Jean.",
  ogAlt: "Kontroversia, un pódcast de Jacques M. Jean",
  heroAlt:
    "Dos sillones de cuero frente a frente junto a una mesa baja, dos micrófonos de estudio orientados hacia ellos, una lámpara de latón encendida y una ciudad costera de noche tras las ventanas",
  roadAlt:
    "Dos micrófonos, una grabadora, audífonos y dos cafés sobre una mesa de madera en un patio caribeño soleado con buganvilias y un balcón de hierro",
  eyebrow: "Un pódcast de Jacques M. Jean",
  tagline: "Las conversaciones que el mundo no está teniendo.",
  intro:
    "Negocios, poder, tecnología y diáspora. Un programa global, grabado en el camino con las personas que están cambiando el mundo mientras nadie mira.",
  ctaListen: "Recibe el primer episodio",
  ctaNominate: "Propón un invitado",
  launch: "Primeros episodios en 2027",
  whyEyebrow: "Por qué Kontroversia",
  whyQuote: "Quienes cambian el mundo casi nunca son los que están en el escenario.",
  why: [
    "He pasado 25 años trabajando en 15 países. Las personas más importantes que conocí casi nunca estaban en un panel.",
    "Un pescador en Libreville que sabe exactamente cuánto vale su pesca y no consigue ese precio. Un abogado en Houston que opera su propia IA para financiar causas sociales en todo el mundo. Un médico en Minnesota que empieza de nuevo para que, esta vez, lo que construya sea suyo.",
    "Cargan con lo que los titulares no ven. Y muchas veces son las voces más polémicas de la sala, porque dicen lo que todos los demás solo piensan.",
    "Kontroversia es donde lo decimos en voz alta. No para empezar una pelea. Para empezar a pensar.",
  ],
  roomsEyebrow: "Cuatro salas",
  roomsTitle: "Cada episodio entra en una de ellas.",
  rooms: [
    { title: "Poder", body: "Quién decide, quién paga y quién queda fuera. Elecciones, ayuda, diplomacia y los acuerdos que nadie publica." },
    { title: "Dinero", body: "Cómo se hacen de verdad los negocios entre América, África, el Caribe y América Latina. Las victorias, las pérdidas y lo que cuestan." },
    { title: "Máquinas", body: "La IA, los datos y quién es su dueño. Qué cambia para una pequeña empresa, una ciudad o un país cuando la inteligencia se convierte en la nueva moneda." },
    { title: "Diáspora", body: "Quienes se fueron y construyeron algo, y quienes se quedaron y construyeron de todos modos. Las historias de éxito y las lecciones que nadie publica." },
  ],
  roadEyebrow: "En el camino",
  roadTitle: "Grabado donde está la historia.",
  road: [
    "En un estudio cuando tiene sentido. En un patio de Cap-Haïtien, un café en Libreville, el salón de una iglesia en Texas o el piso de una fábrica cuando no lo tiene.",
    "África, el Caribe, América Latina, Europa, Asia y todo Estados Unidos. Dondequiera que alguien esté construyendo sin público.",
  ],
  rulesEyebrow: "Las reglas de la mesa",
  rulesTitle: "Polémico no es lo mismo que irresponsable.",
  rules: [
    "Discutimos ideas, no personas.",
    "Cada afirmación lleva su fuente.",
    "El invitado tiene la última palabra.",
    "Nadie es demasiado pequeño para ser escuchado. Nadie es demasiado grande para ser cuestionado.",
  ],
  readEyebrow: "Antes del primer episodio",
  readTitle: "Empieza con los ensayos que iniciaron la conversación.",
  readMore: "Leer el ensayo →",
  essayTags: ["Haití", "África", "IA y sociedad", "Seguridad"],
  essayTitles: [
    "El único ejército que vino",
    "Cómo se nos escaparon tres acuerdos firmados",
    "¿Y si la inteligencia es la nueva moneda?",
    "El hombre más valioso de Estados Unidos no tenía escolta",
  ],
  listenEyebrow: "Primeros oyentes",
  listenTitle: "Sé parte del primer episodio.",
  listenBody:
    "Únete a la lista. Escucharás el primer episodio antes de que sea público, junto con el ensayo que lo acompaña.",
  nominatePrompt: "¿Conoces a alguien que el mundo debería escuchar?",
  nominateLink: "Propón un invitado.",
  familyNote: "Kontroversia es parte del trabajo de Jacques M. Jean.",
  familyLabel: "Otros proyectos",
  seriesDescription:
    "Las conversaciones que el mundo no está teniendo. Negocios, poder, tecnología y diáspora. Un programa global grabado en el camino con los agentes de cambio que el mundo no ve.",
  nominateSubject: "Kontroversia: propuesta de invitado",
};

const pt: PodcastCopy = {
  metaTitle: "Kontroversia | Um podcast de Jacques M. Jean",
  metaDescription:
    "As conversas que o mundo não está tendo. Negócios, poder, tecnologia e diáspora: um programa global gravado na estrada com os agentes de mudança que o mundo não vê. Primeiros episódios em 2027.",
  ogDescription: "As conversas que o mundo não está tendo. Um podcast global de Jacques M. Jean.",
  ogAlt: "Kontroversia, um podcast de Jacques M. Jean",
  heroAlt:
    "Duas poltronas de couro frente a frente junto a uma mesa baixa, dois microfones de estúdio voltados para elas, um abajur de latão aceso e uma cidade litorânea à noite além das janelas",
  roadAlt:
    "Dois microfones, um gravador, fones de ouvido e dois cafés sobre uma mesa de madeira em um pátio caribenho ensolarado, com buganvílias e uma sacada de ferro",
  eyebrow: "Um podcast de Jacques M. Jean",
  tagline: "As conversas que o mundo não está tendo.",
  intro:
    "Negócios, poder, tecnologia e diáspora. Um programa global, gravado na estrada com as pessoas que estão mudando o mundo enquanto ninguém está olhando.",
  ctaListen: "Receba o primeiro episódio",
  ctaNominate: "Indique um convidado",
  launch: "Primeiros episódios em 2027",
  whyEyebrow: "Por que Kontroversia",
  whyQuote: "Quem muda o mundo raramente é quem está no palco.",
  why: [
    "Passei 25 anos trabalhando em 15 países. As pessoas mais importantes que conheci quase nunca estavam em um painel.",
    "Um pescador em Libreville que sabe exatamente quanto vale o seu pescado e não consegue esse preço. Um advogado em Houston que roda a sua própria IA para financiar causas sociais pelo mundo. Um médico em Minnesota recomeçando para que, desta vez, o que ele constrói seja dele.",
    "Eles carregam o que as manchetes não veem. E muitas vezes são as vozes mais polêmicas da sala, porque dizem o que todo mundo apenas pensa.",
    "Kontroversia é onde falamos em voz alta. Não para começar uma briga. Para começar a pensar.",
  ],
  roomsEyebrow: "Quatro salas",
  roomsTitle: "Cada episódio entra em uma delas.",
  rooms: [
    { title: "Poder", body: "Quem decide, quem paga e quem fica de fora. Eleições, ajuda, diplomacia e os acordos que ninguém publica." },
    { title: "Dinheiro", body: "Como os negócios realmente acontecem entre a América, a África, o Caribe e a América Latina. As vitórias, as perdas e o que elas custam." },
    { title: "Máquinas", body: "IA, dados e quem é dono deles. O que muda para uma pequena empresa, uma cidade ou um país quando a inteligência vira a nova moeda." },
    { title: "Diáspora", body: "Quem saiu de casa e construiu algo, e quem ficou e construiu mesmo assim. As histórias de sucesso e as lições que ninguém posta." },
  ],
  roadEyebrow: "Na estrada",
  roadTitle: "Gravado onde a história está.",
  road: [
    "Em estúdio quando faz sentido. Em um pátio em Cap-Haïtien, um café em Libreville, o salão de uma igreja no Texas ou o chão de uma fábrica quando não faz.",
    "África, Caribe, América Latina, Europa, Ásia e todos os Estados Unidos. Onde quer que alguém esteja construindo sem plateia.",
  ],
  rulesEyebrow: "As regras da mesa",
  rulesTitle: "Polêmico não é o mesmo que irresponsável.",
  rules: [
    "Discutimos ideias, não pessoas.",
    "Toda afirmação tem uma fonte.",
    "O convidado tem a última palavra.",
    "Ninguém é pequeno demais para ser ouvido. Ninguém é grande demais para ser questionado.",
  ],
  readEyebrow: "Antes do primeiro episódio",
  readTitle: "Comece pelos ensaios que deram início à conversa.",
  readMore: "Ler o ensaio →",
  essayTags: ["Haiti", "África", "IA e sociedade", "Segurança"],
  essayTitles: [
    "The Only Army That Came",
    "How Three Signed Deals Slipped Away",
    "What If Intelligence Is the New Currency?",
    "O homem mais valioso dos Estados Unidos não tinha segurança",
  ],
  listenEyebrow: "Primeiros ouvintes",
  listenTitle: "Esteja lá no primeiro episódio.",
  listenBody:
    "Entre na lista. Você vai ouvir o primeiro episódio antes de ele ser público, junto com o ensaio que o acompanha.",
  nominatePrompt: "Conhece alguém que o mundo deveria ouvir?",
  nominateLink: "Indique um convidado.",
  familyNote: "Kontroversia faz parte do trabalho de Jacques M. Jean.",
  familyLabel: "Outros projetos",
  seriesDescription:
    "As conversas que o mundo não está tendo. Negócios, poder, tecnologia e diáspora. Um programa global gravado na estrada com os agentes de mudança que o mundo não vê.",
  nominateSubject: "Kontroversia: indicação de convidado",
};

export const podcastCopy: Record<Locale, PodcastCopy> = { en, fr, ht, es, pt };
