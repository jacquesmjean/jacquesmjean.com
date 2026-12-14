import type { Locale } from "@/i18n/locales";

export type InviteCopy = {
  metaTitle: string;
  eyebrow: string;
  title: string;
  intro: string;
  expectTitle: string;
  expect: { title: string; body: string }[];
  prepTitle: string;
  prep: string[];
  formTitle: string;
  formIntro: string;
  fName: string;
  fEmail: string;
  fPhone: string;
  fPhoneHint: string;
  fFormat: string;
  remote: string;
  inPerson: string;
  fCity: string;
  fSlots: string;
  fSlotsHint: string;
  slot: string;
  fTimezone: string;
  fTopic: string;
  fTopicHint: string;
  fNotes: string;
  submit: string;
  sending: string;
  done: string;
  error: string;
  required: string;
  past: string;
  fReleasePre: string;
  fReleaseLink: string;
  fReleasePost: string;
  releaseNote: string;
  releaseRequired: string;
  privacy: string;
};

const en: InviteCopy = {
  metaTitle: "Your Kontroversia recording | Jacques M. Jean",
  eyebrow: "Kontroversia · Guest invitation",
  title: "You are invited to the table.",
  intro:
    "Thank you for saying yes. Pick a few times that work for you and I will confirm one with a calendar invitation.",
  expectTitle: "What to expect",
  expect: [
    { title: "About 60 minutes", body: "A real conversation, not an interrogation. Nothing is live, and nothing goes out without a final check." },
    { title: "Remote or in person", body: "On video from wherever you are, or in person when I am in your city." },
    { title: "Your language", body: "English, French, Kreyòl, Spanish, or Portuguese." },
  ],
  prepTitle: "Four things I will ask about",
  prep: [
    "The pain: what problem you were up against, and who was hurting.",
    "The impact: who is better off because of your work.",
    "The lesson: what a builder anywhere in the world can take from it.",
    "The debate: the hard truth or the view people will argue about.",
  ],
  formTitle: "Pick your recording time",
  formIntro: "Choose up to three options in your own time zone. Fields marked * are required.",
  fName: "Your name *",
  fEmail: "Email *",
  fPhone: "Phone or WhatsApp",
  fPhoneHint: "Only to reach you on the day",
  fFormat: "Format",
  remote: "Remote, on video",
  inPerson: "In person",
  fCity: "Your city",
  fSlots: "Times that work for you *",
  fSlotsHint: "At least one. Two or three make it easier to confirm quickly.",
  slot: "Option",
  fTimezone: "Your time zone",
  fTopic: "What you want to talk about",
  fTopicHint: "A line or two is enough",
  fNotes: "Anything else I should know",
  submit: "Send my times",
  sending: "Sending…",
  done: "Thank you. Your times reached me. I will confirm one with a calendar invitation within two business days.",
  error: "Something went wrong. Please try again, or write to engage@jacquesmjean.com.",
  required: "Please add your name, email, and at least one time.",
  past: "Please choose times in the future.",
  fReleasePre: 'I have read and agree to the ',
  fReleaseLink: 'Kontroversia guest release',
  fReleasePost: '.',
  releaseNote: 'It opens in a new tab. The English version controls.',
  releaseRequired: 'Please read and accept the guest release to continue.',
  privacy: "Your details are only used to schedule and record your episode.",
};

const fr: InviteCopy = {
  metaTitle: "Votre enregistrement Kontroversia | Jacques M. Jean",
  eyebrow: "Kontroversia · Invitation",
  title: "Vous êtes invité à la table.",
  intro:
    "Merci d'avoir accepté. Choisissez quelques créneaux qui vous conviennent et je vous en confirmerai un par une invitation d'agenda.",
  expectTitle: "Ce qui vous attend",
  expect: [
    { title: "Environ 60 minutes", body: "Une vraie conversation, pas un interrogatoire. Rien n'est en direct, et rien ne sort sans une dernière vérification." },
    { title: "À distance ou sur place", body: "En vidéo depuis chez vous, ou en personne quand je suis dans votre ville." },
    { title: "Votre langue", body: "Anglais, français, kreyòl, espagnol ou portugais." },
  ],
  prepTitle: "Quatre sujets que j'aborderai",
  prep: [
    "La douleur : le problème que vous affrontiez, et qui en souffrait.",
    "L'impact : qui vit mieux grâce à votre travail.",
    "La leçon : ce qu'un bâtisseur n'importe où dans le monde peut en retenir.",
    "Le débat : la vérité difficile ou le point de vue qui fera discuter.",
  ],
  formTitle: "Choisissez votre créneau",
  formIntro: "Proposez jusqu'à trois options dans votre fuseau horaire. Les champs marqués * sont obligatoires.",
  fName: "Votre nom *",
  fEmail: "E-mail *",
  fPhone: "Téléphone ou WhatsApp",
  fPhoneHint: "Uniquement pour vous joindre le jour même",
  fFormat: "Format",
  remote: "À distance, en vidéo",
  inPerson: "Sur place",
  fCity: "Votre ville",
  fSlots: "Les créneaux qui vous conviennent *",
  fSlotsHint: "Au moins un. Deux ou trois permettent de confirmer plus vite.",
  slot: "Option",
  fTimezone: "Votre fuseau horaire",
  fTopic: "Ce dont vous voulez parler",
  fTopicHint: "Une ou deux lignes suffisent",
  fNotes: "Autre chose à savoir",
  submit: "Envoyer mes créneaux",
  sending: "Envoi…",
  done: "Merci. Vos créneaux me sont parvenus. Je vous en confirme un par invitation d'agenda sous deux jours ouvrés.",
  error: "Une erreur est survenue. Réessayez, ou écrivez à engage@jacquesmjean.com.",
  required: "Merci d'indiquer votre nom, votre e-mail et au moins un créneau.",
  past: "Merci de choisir des créneaux à venir.",
  fReleasePre: "J'ai lu et j'accepte la ",
  fReleaseLink: 'décharge invité Kontroversia',
  fReleasePost: '.',
  releaseNote: "Elle s'ouvre dans un nouvel onglet, en anglais. La version anglaise fait foi.",
  releaseRequired: "Merci de lire et d'accepter la décharge invité pour continuer.",
  privacy: "Vos informations servent uniquement à planifier et enregistrer votre épisode.",
};

const ht: InviteCopy = {
  metaTitle: "Anrejistreman Kontroversia ou | Jacques M. Jean",
  eyebrow: "Kontroversia · Envitasyon",
  title: "Ou envite sou tab la.",
  intro:
    "Mèsi paske ou di wi. Chwazi kèk lè ki bon pou ou epi m ap konfime youn ak yon envitasyon nan kalandriye.",
  expectTitle: "Sa pou w atann",
  expect: [
    { title: "Anviwon 60 minit", body: "Yon vrè konvèsasyon, pa yon entèwogatwa. Anyen pa an dirèk, e anyen pa soti san yon dènye verifikasyon." },
    { title: "Adistans oswa sou plas", body: "An videyo kote ou ye a, oswa an pèsòn lè m nan vil ou." },
    { title: "Lang ou", body: "Anglè, franse, kreyòl, panyòl oswa pòtigè." },
  ],
  prepTitle: "Kat bagay m ap mande w",
  prep: [
    "Doulè a: ki pwoblèm ou t ap goumen ak li, e kiyès ki t ap soufri.",
    "Enpak la: kiyès ki pi byen akoz travay ou.",
    "Leson an: sa yon moun k ap bati nenpòt kote nan mond lan ka pran ladan l.",
    "Deba a: verite di a oswa pwennvi moun pral diskite sou li.",
  ],
  formTitle: "Chwazi lè pou anrejistreman an",
  formIntro: "Chwazi jiska twa opsyon nan zòn lè pa w. Chan ki gen * yo obligatwa.",
  fName: "Non ou *",
  fEmail: "Imèl *",
  fPhone: "Telefòn oswa WhatsApp",
  fPhoneHint: "Sèlman pou jwenn ou jou a",
  fFormat: "Fòma",
  remote: "Adistans, an videyo",
  inPerson: "Sou plas",
  fCity: "Vil ou",
  fSlots: "Lè ki bon pou ou *",
  fSlotsHint: "Omwen youn. De oswa twa fè l pi fasil pou konfime vit.",
  slot: "Opsyon",
  fTimezone: "Zòn lè ou",
  fTopic: "Sa ou vle pale sou li",
  fTopicHint: "Youn oswa de liy ase",
  fNotes: "Yon lòt bagay m ta dwe konnen",
  submit: "Voye lè yo",
  sending: "Ap voye…",
  done: "Mèsi. Mwen resevwa lè ou yo. M ap konfime youn ak yon envitasyon kalandriye nan de jou travay.",
  error: "Yon pwoblèm rive. Eseye ankò, oswa ekri engage@jacquesmjean.com.",
  required: "Tanpri mete non ou, imèl ou ak omwen yon lè.",
  past: "Tanpri chwazi lè ki poko pase.",
  fReleasePre: 'Mwen li epi mwen dakò ak ',
  fReleaseLink: 'dokiman otorizasyon envite Kontroversia a',
  fReleasePost: '.',
  releaseNote: 'Li louvri nan yon lòt onglè, an anglè. Se vèsyon anglè a ki konte.',
  releaseRequired: 'Tanpri li epi aksepte dokiman otorizasyon an pou w kontinye.',
  privacy: "Enfòmasyon ou yo sèvi sèlman pou planifye ak anrejistre epizòd ou a.",
};

const es: InviteCopy = {
  metaTitle: "Tu grabación de Kontroversia | Jacques M. Jean",
  eyebrow: "Kontroversia · Invitación",
  title: "Estás invitado a la mesa.",
  intro:
    "Gracias por decir que sí. Elige algunos horarios que te funcionen y te confirmaré uno con una invitación de calendario.",
  expectTitle: "Qué esperar",
  expect: [
    { title: "Unos 60 minutos", body: "Una conversación de verdad, no un interrogatorio. Nada es en vivo y nada sale sin una revisión final." },
    { title: "A distancia o en persona", body: "Por video desde donde estés, o en persona cuando esté en tu ciudad." },
    { title: "Tu idioma", body: "Inglés, francés, kreyòl, español o portugués." },
  ],
  prepTitle: "Cuatro cosas que te preguntaré",
  prep: [
    "El dolor: contra qué problema luchabas y quién lo sufría.",
    "El impacto: quién está mejor gracias a tu trabajo.",
    "La lección: qué puede llevarse alguien que construye en cualquier parte del mundo.",
    "El debate: la verdad incómoda o la opinión que generará discusión.",
  ],
  formTitle: "Elige tu horario de grabación",
  formIntro: "Propón hasta tres opciones en tu propia zona horaria. Los campos con * son obligatorios.",
  fName: "Tu nombre *",
  fEmail: "Correo *",
  fPhone: "Teléfono o WhatsApp",
  fPhoneHint: "Solo para contactarte ese día",
  fFormat: "Formato",
  remote: "A distancia, por video",
  inPerson: "En persona",
  fCity: "Tu ciudad",
  fSlots: "Horarios que te funcionan *",
  fSlotsHint: "Al menos uno. Dos o tres facilitan confirmar rápido.",
  slot: "Opción",
  fTimezone: "Tu zona horaria",
  fTopic: "De qué quieres hablar",
  fTopicHint: "Una o dos líneas bastan",
  fNotes: "Algo más que deba saber",
  submit: "Enviar mis horarios",
  sending: "Enviando…",
  done: "Gracias. Tus horarios me llegaron. Te confirmaré uno con una invitación de calendario en dos días hábiles.",
  error: "Algo salió mal. Inténtalo de nuevo o escribe a engage@jacquesmjean.com.",
  required: "Indica tu nombre, correo y al menos un horario.",
  past: "Elige horarios futuros.",
  fReleasePre: 'He leído y acepto la ',
  fReleaseLink: 'autorización de invitado de Kontroversia',
  fReleasePost: '.',
  releaseNote: 'Se abre en una pestaña nueva, en inglés. Prevalece la versión en inglés.',
  releaseRequired: 'Lee y acepta la autorización de invitado para continuar.',
  privacy: "Tus datos solo se usan para agendar y grabar tu episodio.",
};

const pt: InviteCopy = {
  metaTitle: "Sua gravação do Kontroversia | Jacques M. Jean",
  eyebrow: "Kontroversia · Convite",
  title: "Você está convidado para a mesa.",
  intro:
    "Obrigado por aceitar. Escolha alguns horários que funcionem para você e eu confirmo um com um convite de agenda.",
  expectTitle: "O que esperar",
  expect: [
    { title: "Cerca de 60 minutos", body: "Uma conversa de verdade, não um interrogatório. Nada é ao vivo e nada sai sem uma revisão final." },
    { title: "Remoto ou presencial", body: "Por vídeo de onde você estiver, ou pessoalmente quando eu estiver na sua cidade." },
    { title: "Seu idioma", body: "Inglês, francês, kreyòl, espanhol ou português." },
  ],
  prepTitle: "Quatro coisas que vou perguntar",
  prep: [
    "A dor: contra qual problema você lutava e quem sofria.",
    "O impacto: quem está melhor por causa do seu trabalho.",
    "A lição: o que alguém que constrói em qualquer lugar do mundo pode levar disso.",
    "O debate: a verdade difícil ou a opinião que vai gerar discussão.",
  ],
  formTitle: "Escolha o horário da gravação",
  formIntro: "Sugira até três opções no seu fuso horário. Campos com * são obrigatórios.",
  fName: "Seu nome *",
  fEmail: "E-mail *",
  fPhone: "Telefone ou WhatsApp",
  fPhoneHint: "Só para falar com você no dia",
  fFormat: "Formato",
  remote: "Remoto, por vídeo",
  inPerson: "Presencial",
  fCity: "Sua cidade",
  fSlots: "Horários que funcionam para você *",
  fSlotsHint: "Pelo menos um. Dois ou três ajudam a confirmar rápido.",
  slot: "Opção",
  fTimezone: "Seu fuso horário",
  fTopic: "Sobre o que você quer falar",
  fTopicHint: "Uma ou duas linhas bastam",
  fNotes: "Algo mais que eu deva saber",
  submit: "Enviar meus horários",
  sending: "Enviando…",
  done: "Obrigado. Seus horários chegaram. Confirmo um com um convite de agenda em até dois dias úteis.",
  error: "Algo deu errado. Tente de novo ou escreva para engage@jacquesmjean.com.",
  required: "Informe seu nome, e-mail e pelo menos um horário.",
  past: "Escolha horários no futuro.",
  fReleasePre: 'Li e aceito a ',
  fReleaseLink: 'autorização de convidado do Kontroversia',
  fReleasePost: '.',
  releaseNote: 'Abre em uma nova aba, em inglês. Prevalece a versão em inglês.',
  releaseRequired: 'Leia e aceite a autorização de convidado para continuar.',
  privacy: "Seus dados são usados só para agendar e gravar o seu episódio.",
};

export const inviteCopy: Record<Locale, InviteCopy> = { en, fr, ht, es, pt };
