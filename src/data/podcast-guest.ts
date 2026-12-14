import type { Locale } from "@/i18n/locales";

type Option = { value: string; label: string };

export type GuestCopy = {
  navLabel: string;
  eyebrow: string;
  title: string;
  intro: string;
  lookFor: { title: string; body: string }[];
  kindLabel: string;
  kindSelf: string;
  kindNominate: string;
  fName: string;
  fEmail: string;
  fGuestName: string;
  fBasedIn: string;
  fBasedInHint: string;
  fRole: string;
  fRoom: string;
  rooms: Option[];
  fStory: string;
  fStoryHint: string;
  stepAbout: string;
  stepStory: string;
  whyHeading: string;
  fPain: string;
  fPainHint: string;
  fImpact: string;
  fImpactHint: string;
  fLesson: string;
  fLessonHint: string;
  fAngle: string;
  fAngleHint: string;
  fLink: string;
  fLinkHint: string;
  fLanguage: string;
  choose: string;
  submit: string;
  sending: string;
  done: string;
  error: string;
  required: string;
  tooShort: string;
  privacy: string;
};

const langs = (labels: [string, string, string, string, string]): Option[] =>
  ["en", "fr", "ht", "es", "pt"].map((v, i) => ({ value: v, label: labels[i] }));
const roomValues = ["power", "money", "machines", "diaspora", "unsure"];

const en: GuestCopy = {
  navLabel: "Tell your story",
  eyebrow: "Tell your story",
  title: "Built something the world should hear about?",
  intro:
    "Kontroversia showcases people building without an audience: the success, the failure, and what it taught you. Ask to be interviewed, or nominate someone who should be.",
  lookFor: [
    { title: "The pain", body: "A real problem, felt by real people. Not a hypothetical." },
    { title: "The impact", body: "Who is better off because of this work, and how many." },
    { title: "The lesson for the world", body: "Something a builder in Lagos, Paris, or Port-au-Prince can use tomorrow." },
    { title: "The debate", body: "A view worth arguing about. If everyone already agrees, it is not Kontroversia." },
  ],
  kindLabel: "This story is about",
  kindSelf: "Me",
  kindNominate: "Someone I am nominating",
  fName: "Your name *",
  fEmail: "Your email *",
  fGuestName: "Their name",
  fBasedIn: "Based in *",
  fBasedInHint: "City and country",
  fRole: "Role and organization",
  fRoom: "Which room fits best?",
  rooms: roomValues.map((v, i) => ({ value: v, label: ["Power", "Money", "Machines", "Diaspora", "Not sure"][i] })),
  fStory: "The story in a few lines *",
  fStoryHint: "What was built, and against what odds?",
  stepAbout: "About you",
  stepStory: "The story",
  whyHeading: 'Why this story matters',
  fPain: 'The pain behind it',
  fPainHint: 'What problem were they up against, and who was hurting?',
  fImpact: 'The impact',
  fImpactHint: 'Who is better off now? Families, a town, an industry, a country?',
  fLesson: 'What the world can learn',
  fLessonHint: 'What would a builder anywhere else take from it?',
  fAngle: 'Why it belongs on Kontroversia',
  fAngleHint: 'The issue, the hard truth, or the view people will argue about',
  fLink: "A link",
  fLinkHint: "LinkedIn, website, or an article",
  fLanguage: "Interview language",
  choose: "Choose…",
  submit: "Send the story",
  sending: "Sending…",
  done: "Thank you. I read every story. If it fits an episode, I will reach out to set up a conversation.",
  error: "Something went wrong. Please try again, or write to engage@jacquesmjean.com.",
  required: "Please add your name, email, where the story is based, and a few lines about it.",
  tooShort: "Please tell me a little more (at least 20 characters).",
  privacy: "Your details are only used to reply about Kontroversia. Nothing is published without permission.",
};

const fr: GuestCopy = {
  navLabel: "Racontez votre histoire",
  eyebrow: "Racontez votre histoire",
  title: "Vous avez construit quelque chose que le monde devrait connaître ?",
  intro:
    "Kontroversia met en lumière ceux qui construisent sans public : la réussite, l'échec, et ce que cela vous a appris. Demandez à être interviewé, ou proposez quelqu'un qui devrait l'être.",
  lookFor: [
    { title: "La douleur", body: "Un vrai problème, vécu par de vraies personnes. Pas une hypothèse." },
    { title: "L'impact", body: "Qui vit mieux grâce à ce travail, et combien de personnes." },
    { title: "La leçon pour le monde", body: "Quelque chose qu'un bâtisseur à Lagos, Paris ou Port-au-Prince peut utiliser demain." },
    { title: "Le débat", body: "Un point de vue qui mérite d'être discuté. Si tout le monde est déjà d'accord, ce n'est pas Kontroversia." },
  ],
  kindLabel: "Cette histoire concerne",
  kindSelf: "Moi",
  kindNominate: "Quelqu'un que je propose",
  fName: "Votre nom *",
  fEmail: "Votre e-mail *",
  fGuestName: "Son nom",
  fBasedIn: "Basé à *",
  fBasedInHint: "Ville et pays",
  fRole: "Fonction et organisation",
  fRoom: "Quelle salle convient le mieux ?",
  rooms: roomValues.map((v, i) => ({ value: v, label: ["Pouvoir", "Argent", "Machines", "Diaspora", "Je ne sais pas"][i] })),
  fStory: "L'histoire en quelques lignes *",
  fStoryHint: "Qu'est-ce qui a été construit, et contre quels obstacles ?",
  stepAbout: "Vous",
  stepStory: "L’histoire",
  whyHeading: 'Pourquoi cette histoire compte',
  fPain: "La douleur derrière l'histoire",
  fPainHint: 'Quel problème fallait-il affronter, et qui en souffrait ?',
  fImpact: "L'impact",
  fImpactHint: "Qui vit mieux aujourd'hui ? Des familles, une ville, un secteur, un pays ?",
  fLesson: 'Ce que le monde peut en apprendre',
  fLessonHint: "Qu'en retiendrait un bâtisseur ailleurs dans le monde ?",
  fAngle: 'Pourquoi elle a sa place dans Kontroversia',
  fAngleHint: "L'enjeu, la vérité difficile, ou le point de vue qui fera débat",
  fLink: "Un lien",
  fLinkHint: "LinkedIn, site web ou article",
  fLanguage: "Langue de l'entretien",
  choose: "Choisir…",
  submit: "Envoyer l'histoire",
  sending: "Envoi…",
  done: "Merci. Je lis chaque histoire. Si elle correspond à un épisode, je vous contacterai pour organiser une conversation.",
  error: "Une erreur est survenue. Réessayez, ou écrivez à engage@jacquesmjean.com.",
  required: "Merci d'indiquer votre nom, votre e-mail, le lieu de l'histoire et quelques lignes à son sujet.",
  tooShort: "Dites-m'en un peu plus (au moins 20 caractères).",
  privacy: "Vos informations servent uniquement à vous répondre au sujet de Kontroversia. Rien n'est publié sans autorisation.",
};

const ht: GuestCopy = {
  navLabel: "Rakonte istwa ou",
  eyebrow: "Rakonte istwa ou",
  title: "Ou bati yon bagay mond lan ta dwe konnen?",
  intro:
    "Kontroversia mete aklè moun k ap bati san piblik: siksè a, echèk la, ak sa sa te aprann ou. Mande pou yo fè entèvyou avè w, oswa pwopoze yon moun ki merite sa.",
  lookFor: [
    { title: "Doulè a", body: "Yon vrè pwoblèm, vrè moun santi. Pa yon ipotèz." },
    { title: "Enpak la", body: "Kiyès ki pi byen akoz travay sa a, e konbyen moun." },
    { title: "Leson pou mond lan", body: "Yon bagay yon moun k ap bati nan Lagos, Pari oswa Pòtoprens ka itilize demen." },
    { title: "Deba a", body: "Yon pwennvi ki merite diskisyon. Si tout moun deja dakò, se pa Kontroversia." },
  ],
  kindLabel: "Istwa sa a se sou",
  kindSelf: "Mwen",
  kindNominate: "Yon moun m ap pwopoze",
  fName: "Non ou *",
  fEmail: "Imèl ou *",
  fGuestName: "Non moun nan",
  fBasedIn: "Ki kote li baze *",
  fBasedInHint: "Vil ak peyi",
  fRole: "Fonksyon ak òganizasyon",
  fRoom: "Ki sal ki pi bon?",
  rooms: roomValues.map((v, i) => ({ value: v, label: ["Pouvwa", "Lajan", "Machin", "Dyaspora", "Pa konnen"][i] })),
  fStory: "Istwa a an kèk liy *",
  fStoryHint: "Kisa ki te bati, e kont ki obstak?",
  stepAbout: "Sou ou",
  stepStory: "Istwa a",
  whyHeading: 'Poukisa istwa sa a enpòtan',
  fPain: 'Doulè ki dèyè istwa a',
  fPainHint: 'Ki pwoblèm yo t ap goumen ak li, e kiyès ki t ap soufri?',
  fImpact: 'Enpak la',
  fImpactHint: 'Kiyès ki pi byen kounye a? Fanmi, yon vil, yon sektè, yon peyi?',
  fLesson: 'Sa mond lan ka aprann',
  fLessonHint: 'Kisa yon moun k ap bati yon lòt kote ta pran ladan l?',
  fAngle: 'Poukisa li merite plas li nan Kontroversia',
  fAngleHint: 'Pwoblèm nan, verite di a, oswa pwennvi moun pral diskite sou li',
  fLink: "Yon lyen",
  fLinkHint: "LinkedIn, sit entènèt oswa yon atik",
  fLanguage: "Lang pou entèvyou a",
  choose: "Chwazi…",
  submit: "Voye istwa a",
  sending: "Ap voye…",
  done: "Mèsi. Mwen li chak istwa. Si li kadre ak yon epizòd, m ap kontakte w pou nou fikse yon konvèsasyon.",
  error: "Yon pwoblèm rive. Eseye ankò, oswa ekri engage@jacquesmjean.com.",
  required: "Tanpri mete non ou, imèl ou, ki kote istwa a ye ak kèk liy sou li.",
  tooShort: "Tanpri di m yon ti kras plis (omwen 20 karaktè).",
  privacy: "Enfòmasyon ou yo sèvi sèlman pou reponn ou sou Kontroversia. Anyen pa pibliye san pèmisyon.",
};

const es: GuestCopy = {
  navLabel: "Cuenta tu historia",
  eyebrow: "Cuenta tu historia",
  title: "¿Construiste algo que el mundo debería conocer?",
  intro:
    "Kontroversia destaca a quienes construyen sin público: el éxito, el fracaso y lo que te enseñó. Pide que te entrevistemos o propón a alguien que lo merezca.",
  lookFor: [
    { title: "El dolor", body: "Un problema real, vivido por personas reales. No una hipótesis." },
    { title: "El impacto", body: "Quién está mejor gracias a este trabajo, y cuántos." },
    { title: "La lección para el mundo", body: "Algo que alguien que construye en Lagos, París o Puerto Príncipe pueda usar mañana." },
    { title: "El debate", body: "Una opinión que vale la pena discutir. Si todos ya están de acuerdo, no es Kontroversia." },
  ],
  kindLabel: "Esta historia es sobre",
  kindSelf: "Mí",
  kindNominate: "Alguien que propongo",
  fName: "Tu nombre *",
  fEmail: "Tu correo *",
  fGuestName: "Su nombre",
  fBasedIn: "Con base en *",
  fBasedInHint: "Ciudad y país",
  fRole: "Cargo y organización",
  fRoom: "¿Qué sala encaja mejor?",
  rooms: roomValues.map((v, i) => ({ value: v, label: ["Poder", "Dinero", "Máquinas", "Diáspora", "No sé"][i] })),
  fStory: "La historia en pocas líneas *",
  fStoryHint: "¿Qué se construyó y contra qué obstáculos?",
  stepAbout: "Sobre ti",
  stepStory: "La historia",
  whyHeading: 'Por qué importa esta historia',
  fPain: 'El dolor detrás de la historia',
  fPainHint: '¿Contra qué problema luchaban y quién lo sufría?',
  fImpact: 'El impacto',
  fImpactHint: '¿Quién está mejor ahora? ¿Familias, un pueblo, una industria, un país?',
  fLesson: 'Lo que el mundo puede aprender',
  fLessonHint: '¿Qué se llevaría alguien que construye en otra parte del mundo?',
  fAngle: 'Por qué pertenece a Kontroversia',
  fAngleHint: 'El tema, la verdad incómoda o la opinión que generará debate',
  fLink: "Un enlace",
  fLinkHint: "LinkedIn, sitio web o un artículo",
  fLanguage: "Idioma de la entrevista",
  choose: "Elegir…",
  submit: "Enviar la historia",
  sending: "Enviando…",
  done: "Gracias. Leo cada historia. Si encaja en un episodio, te contactaré para organizar una conversación.",
  error: "Algo salió mal. Inténtalo de nuevo o escribe a engage@jacquesmjean.com.",
  required: "Indica tu nombre, correo, dónde está la historia y unas líneas sobre ella.",
  tooShort: "Cuéntame un poco más (al menos 20 caracteres).",
  privacy: "Tus datos solo se usan para responder sobre Kontroversia. Nada se publica sin permiso.",
};

const pt: GuestCopy = {
  navLabel: "Conte sua história",
  eyebrow: "Conte sua história",
  title: "Construiu algo que o mundo deveria conhecer?",
  intro:
    "Kontroversia mostra quem constrói sem plateia: o sucesso, o fracasso e o que isso ensinou. Peça para ser entrevistado ou indique alguém que mereça.",
  lookFor: [
    { title: "A dor", body: "Um problema real, sentido por pessoas reais. Não uma hipótese." },
    { title: "O impacto", body: "Quem está melhor por causa desse trabalho, e quantos." },
    { title: "A lição para o mundo", body: "Algo que quem constrói em Lagos, Paris ou Porto Príncipe possa usar amanhã." },
    { title: "O debate", body: "Uma opinião que vale a discussão. Se todo mundo já concorda, não é Kontroversia." },
  ],
  kindLabel: "Esta história é sobre",
  kindSelf: "Mim",
  kindNominate: "Alguém que estou indicando",
  fName: "Seu nome *",
  fEmail: "Seu e-mail *",
  fGuestName: "O nome da pessoa",
  fBasedIn: "Baseado em *",
  fBasedInHint: "Cidade e país",
  fRole: "Cargo e organização",
  fRoom: "Qual sala combina mais?",
  rooms: roomValues.map((v, i) => ({ value: v, label: ["Poder", "Dinheiro", "Máquinas", "Diáspora", "Não sei"][i] })),
  fStory: "A história em poucas linhas *",
  fStoryHint: "O que foi construído e contra quais obstáculos?",
  stepAbout: "Sobre você",
  stepStory: "A história",
  whyHeading: 'Por que esta história importa',
  fPain: 'A dor por trás da história',
  fPainHint: 'Contra qual problema lutavam e quem sofria?',
  fImpact: 'O impacto',
  fImpactHint: 'Quem está melhor agora? Famílias, uma cidade, um setor, um país?',
  fLesson: 'O que o mundo pode aprender',
  fLessonHint: 'O que alguém que constrói em outro lugar levaria disso?',
  fAngle: 'Por que pertence ao Kontroversia',
  fAngleHint: 'O tema, a verdade difícil ou a opinião que vai gerar debate',
  fLink: "Um link",
  fLinkHint: "LinkedIn, site ou um artigo",
  fLanguage: "Idioma da entrevista",
  choose: "Escolher…",
  submit: "Enviar a história",
  sending: "Enviando…",
  done: "Obrigado. Leio cada história. Se combinar com um episódio, entro em contato para marcar uma conversa.",
  error: "Algo deu errado. Tente de novo ou escreva para engage@jacquesmjean.com.",
  required: "Informe seu nome, e-mail, onde a história acontece e algumas linhas sobre ela.",
  tooShort: "Conte um pouco mais (pelo menos 20 caracteres).",
  privacy: "Seus dados são usados só para responder sobre Kontroversia. Nada é publicado sem permissão.",
};

const L = {
  en: langs(["English", "French", "Kreyòl", "Spanish", "Portuguese"]),
  fr: langs(["Anglais", "Français", "Kreyòl", "Espagnol", "Portugais"]),
  ht: langs(["Anglè", "Franse", "Kreyòl", "Panyòl", "Pòtigè"]),
  es: langs(["Inglés", "Francés", "Kreyòl", "Español", "Portugués"]),
  pt: langs(["Inglês", "Francês", "Kreyòl", "Espanhol", "Português"]),
};

export const guestCopy: Record<Locale, GuestCopy> = { en, fr, ht, es, pt };
export const interviewLanguages: Record<Locale, Option[]> = L;
