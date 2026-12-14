import type { Locale } from "@/i18n/locales";

type Option = { value: string; label: string };

export type BookingCopy = {
  metaTitle: string;
  metaDescription: string;
  heroCta: string;
  heroNote: string;
  formatsEyebrow: string;
  formatsTitle: string;
  formats: { title: string; length: string; body: string }[];
  deliveryNote: string;
  stepsEyebrow: string;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  faqEyebrow: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  formEyebrow: string;
  formTitle: string;
  formIntro: string;
  fName: string;
  fEmail: string;
  fOrg: string;
  fRole: string;
  fEvent: string;
  fDate: string;
  fDateHint: string;
  fLocation: string;
  fLocationHint: string;
  fFormat: string;
  fAudience: string;
  fTopic: string;
  fBudget: string;
  fBudgetHint: string;
  fMessage: string;
  fMessageHint: string;
  choose: string;
  formatOptions: Option[];
  audienceOptions: Option[];
  topicOptions: Option[];
  budgetOptions: Option[];
  submit: string;
  sending: string;
  done: string;
  error: string;
  tooShort: string;
  required: string;
  privacy: string;
  orEmail: string;
};

const audienceValues = ["<50", "50-200", "200-1000", "1000+"];
const budgetValues = ["<5k", "5k-10k", "10k-20k", "20k+", "unsure"];

const en: BookingCopy = {
  metaTitle: "Book Jacques M. Jean to Speak | Keynotes on AI, Sovereignty, and Haiti",
  metaDescription:
    "Book Jacques M. Jean, Dallas-based founder and technologist, for keynotes, panels, executive briefings, and media. Own Your AI, digital sovereignty, and technology access as nation building. In person or virtual, in five languages.",
  heroCta: "Request a booking",
  heroNote: "In person or virtual. Five languages. Reply within two business days.",
  formatsEyebrow: "Formats",
  formatsTitle: "Pick the room. I will fit the story to it.",
  formats: [
    { title: "Keynote", length: "30 to 60 minutes", body: "One clear idea, real stories from 15 countries, and something the audience can act on Monday morning." },
    { title: "Fireside chat or panel", length: "30 to 90 minutes", body: "A real conversation, not a recited speech. I am at my best when the questions are hard." },
    { title: "Executive briefing", length: "Half day or full day", body: "For boards, leadership teams, ministries, and embassies deciding what to do about AI and their data." },
    { title: "Podcast and media", length: "Any length", body: "Interviews on AI ownership, Africa and the Caribbean, Haiti, and building across borders." },
  ],
  deliveryNote: "Based in Dallas, Texas. Available across the United States and internationally, in English, French, Kreyòl, Spanish, and Portuguese.",
  stepsEyebrow: "How booking works",
  stepsTitle: "Three steps. No agency in the middle.",
  steps: [
    { title: "Send the request", body: "Tell me the audience, the date, and what you want them to leave with." },
    { title: "A short call", body: "Within two business days, I reply to confirm fit and set a 20-minute call." },
    { title: "Confirmed", body: "We agree on format, fee, and travel in writing, and I tailor the talk to your room." },
  ],
  faqEyebrow: "Questions organizers ask",
  faqTitle: "Before you book.",
  faq: [
    { q: "What does Jacques M. Jean speak about?", a: "Three topics with one thread, ownership: Own Your AI (why businesses should run AI on hardware they control), digital sovereignty for governments, and technology access as nation building, from his first library visit at eighteen to building three libraries in Haiti." },
    { q: "Does he speak virtually or only in person?", a: "Both. He speaks in person across the United States and internationally, and delivers virtual keynotes, panels, and briefings." },
    { q: "In which languages can he speak?", a: "English, French, Haitian Creole (Kreyòl), Spanish, and Portuguese." },
    { q: "How much does it cost to book him?", a: "Fees depend on the format, the travel, and the audience. Share your budget in the request and you will get a clear answer with options." },
    { q: "How far in advance should we book?", a: "The earlier the better, especially for international travel. Send the request even if the date is close. If the calendar is open, it can work." },
    { q: "Who has he spoken to?", a: "Boardrooms, government ministries, embassies, business councils, and conferences. His background is 25 years of enterprise technology at Honeywell, Invensys, and Schneider Electric, with projects delivered in 15 countries." },
    { q: "Where is he based?", a: "Dallas, Texas." },
  ],
  formEyebrow: "Request a booking",
  formTitle: "Bring this to your room.",
  formIntro: "The more you tell me, the faster I can say yes. Fields marked * are required.",
  fName: "Your name *",
  fEmail: "Email *",
  fOrg: "Organization *",
  fRole: "Your role",
  fEvent: "Event name",
  fDate: "Date",
  fDateHint: "Exact date, month, or “flexible”",
  fLocation: "Location",
  fLocationHint: "City and country, or “virtual”",
  fFormat: "Format",
  fAudience: "Audience size",
  fTopic: "Topic",
  fBudget: "Budget",
  fBudgetHint: "Optional. Helps me reply with the right options.",
  fMessage: "About the event *",
  fMessageHint: "Who is in the room, and what should they leave with?",
  choose: "Choose…",
  formatOptions: [
    { value: "keynote", label: "Keynote" },
    { value: "panel", label: "Fireside chat or panel" },
    { value: "briefing", label: "Executive briefing or workshop" },
    { value: "media", label: "Podcast or media interview" },
    { value: "other", label: "Something else" },
  ],
  audienceOptions: audienceValues.map((v, i) => ({ value: v, label: ["Under 50", "50 to 200", "200 to 1,000", "Over 1,000"][i] })),
  topicOptions: [
    { value: "own-your-ai", label: "Own Your AI" },
    { value: "digital-sovereignty", label: "Digital sovereignty for governments" },
    { value: "library-at-eighteen", label: "The Library at Eighteen" },
    { value: "custom", label: "A custom topic" },
  ],
  budgetOptions: budgetValues.map((v, i) => ({ value: v, label: ["Under $5,000", "$5,000 to $10,000", "$10,000 to $20,000", "Over $20,000", "Not sure yet"][i] })),
  submit: "Send booking request",
  sending: "Sending…",
  done: "Thank you. Your request reached me. I will reply within two business days.",
  error: "Something went wrong. Please try again, or write to engage@jacquesmjean.com.",
  tooShort: "Please tell me a little more about the event (at least 10 characters).",
  required: "Please fill in your name, email, organization, and a few words about the event.",
  privacy: "Your details are only used to reply about this event.",
  orEmail: "Prefer email? Write to",
};

const fr: BookingCopy = {
  metaTitle: "Inviter Jacques M. Jean comme conférencier | IA, souveraineté et Haïti",
  metaDescription:
    "Invitez Jacques M. Jean, fondateur et technologue basé à Dallas, pour une conférence, une table ronde, un briefing de direction ou un média. Maîtriser son IA, souveraineté numérique et accès à la technologie. Sur place ou en ligne, en cinq langues.",
  heroCta: "Demander une intervention",
  heroNote: "Sur place ou en ligne. Cinq langues. Réponse sous deux jours ouvrés.",
  formatsEyebrow: "Formats",
  formatsTitle: "Choisissez la salle. J'adapte l'histoire.",
  formats: [
    { title: "Conférence", length: "30 à 60 minutes", body: "Une idée claire, des histoires vraies venues de 15 pays, et quelque chose que le public peut appliquer dès lundi matin." },
    { title: "Discussion ou table ronde", length: "30 à 90 minutes", body: "Une vraie conversation, pas un discours récité. Je suis à mon meilleur quand les questions sont difficiles." },
    { title: "Briefing de direction", length: "Demi-journée ou journée", body: "Pour les conseils d'administration, les équipes dirigeantes, les ministères et les ambassades qui doivent décider quoi faire de l'IA et de leurs données." },
    { title: "Podcast et médias", length: "Toute durée", body: "Entretiens sur la maîtrise de l'IA, l'Afrique et les Caraïbes, Haïti, et l'entreprise sans frontières." },
  ],
  deliveryNote: "Basé à Dallas, au Texas. Disponible partout aux États-Unis et à l'international, en anglais, français, kreyòl, espagnol et portugais.",
  stepsEyebrow: "Comment réserver",
  stepsTitle: "Trois étapes. Aucune agence au milieu.",
  steps: [
    { title: "Envoyez la demande", body: "Dites-moi le public, la date, et ce que vous voulez qu'il retienne." },
    { title: "Un court appel", body: "Sous deux jours ouvrés, je réponds pour confirmer et fixer un appel de 20 minutes." },
    { title: "C'est confirmé", body: "Nous fixons par écrit le format, les honoraires et le déplacement, et j'adapte l'intervention à votre public." },
  ],
  faqEyebrow: "Les questions des organisateurs",
  faqTitle: "Avant de réserver.",
  faq: [
    { q: "Sur quels sujets intervient Jacques M. Jean ?", a: "Trois sujets reliés par un même fil, la propriété : maîtriser son IA (pourquoi les entreprises doivent faire tourner l'IA sur du matériel qu'elles contrôlent), la souveraineté numérique des gouvernements, et l'accès à la technologie comme construction nationale, de sa première visite en bibliothèque à dix-huit ans aux trois bibliothèques qu'il a construites en Haïti." },
    { q: "Intervient-il en ligne ou seulement sur place ?", a: "Les deux. Il intervient sur place aux États-Unis et à l'international, et en ligne pour des conférences, tables rondes et briefings." },
    { q: "Dans quelles langues peut-il intervenir ?", a: "Anglais, français, créole haïtien (kreyòl), espagnol et portugais." },
    { q: "Combien coûte une intervention ?", a: "Les honoraires dépendent du format, du déplacement et du public. Indiquez votre budget dans la demande et vous recevrez une réponse claire avec des options." },
    { q: "Combien de temps à l'avance faut-il réserver ?", a: "Le plus tôt possible, surtout pour un déplacement international. Envoyez la demande même si la date est proche. Si l'agenda est libre, c'est possible." },
    { q: "Devant qui a-t-il déjà parlé ?", a: "Des conseils d'administration, des ministères, des ambassades, des conseils d'affaires et des conférences. Il a 25 ans d'expérience en technologie d'entreprise chez Honeywell, Invensys et Schneider Electric, avec des projets menés dans 15 pays." },
    { q: "Où est-il basé ?", a: "À Dallas, au Texas." },
  ],
  formEyebrow: "Demander une intervention",
  formTitle: "Faites venir cette conversation chez vous.",
  formIntro: "Plus vous m'en dites, plus vite je peux dire oui. Les champs marqués * sont obligatoires.",
  fName: "Votre nom *",
  fEmail: "E-mail *",
  fOrg: "Organisation *",
  fRole: "Votre fonction",
  fEvent: "Nom de l'événement",
  fDate: "Date",
  fDateHint: "Date exacte, mois, ou « flexible »",
  fLocation: "Lieu",
  fLocationHint: "Ville et pays, ou « en ligne »",
  fFormat: "Format",
  fAudience: "Taille du public",
  fTopic: "Sujet",
  fBudget: "Budget",
  fBudgetHint: "Facultatif. M'aide à vous proposer les bonnes options.",
  fMessage: "À propos de l'événement *",
  fMessageHint: "Qui sera dans la salle, et que doivent-ils en retenir ?",
  choose: "Choisir…",
  formatOptions: [
    { value: "keynote", label: "Conférence" },
    { value: "panel", label: "Discussion ou table ronde" },
    { value: "briefing", label: "Briefing ou atelier de direction" },
    { value: "media", label: "Podcast ou interview" },
    { value: "other", label: "Autre chose" },
  ],
  audienceOptions: audienceValues.map((v, i) => ({ value: v, label: ["Moins de 50", "50 à 200", "200 à 1 000", "Plus de 1 000"][i] })),
  topicOptions: [
    { value: "own-your-ai", label: "Maîtriser son IA" },
    { value: "digital-sovereignty", label: "Souveraineté numérique des gouvernements" },
    { value: "library-at-eighteen", label: "La bibliothèque à dix-huit ans" },
    { value: "custom", label: "Un sujet sur mesure" },
  ],
  budgetOptions: budgetValues.map((v, i) => ({ value: v, label: ["Moins de 5 000 $", "5 000 à 10 000 $", "10 000 à 20 000 $", "Plus de 20 000 $", "Pas encore défini"][i] })),
  submit: "Envoyer la demande",
  sending: "Envoi…",
  done: "Merci. Votre demande m'est bien parvenue. Je réponds sous deux jours ouvrés.",
  error: "Une erreur est survenue. Réessayez, ou écrivez à engage@jacquesmjean.com.",
  tooShort: "Dites-m'en un peu plus sur l'événement (au moins 10 caractères).",
  required: "Merci d'indiquer votre nom, votre e-mail, votre organisation et quelques mots sur l'événement.",
  privacy: "Vos informations servent uniquement à vous répondre au sujet de cet événement.",
  orEmail: "Vous préférez l'e-mail ? Écrivez à",
};

const ht: BookingCopy = {
  metaTitle: "Envite Jacques M. Jean pou l pale | IA, souverènte ak Ayiti",
  metaDescription:
    "Envite Jacques M. Jean, fondatè ak teknològ ki baze Dallas, pou yon konferans, yon panèl, yon brifing pou dirijan oswa medya. Posede IA ou, souverènte nimerik ak aksè a teknoloji. Sou plas oswa sou entènèt, nan senk lang.",
  heroCta: "Mande yon konferans",
  heroNote: "Sou plas oswa sou entènèt. Senk lang. Repons nan de jou travay.",
  formatsEyebrow: "Fòma",
  formatsTitle: "Chwazi sal la. M ap adapte istwa a pou li.",
  formats: [
    { title: "Konferans", length: "30 a 60 minit", body: "Yon lide klè, vrè istwa ki soti nan 15 peyi, ak yon bagay piblik la ka aplike depi lendi maten." },
    { title: "Konvèsasyon oswa panèl", length: "30 a 90 minit", body: "Yon vrè konvèsasyon, pa yon diskou yo resite. Mwen pi bon lè kesyon yo difisil." },
    { title: "Brifing pou dirijan", length: "Mwatye jounen oswa yon jounen", body: "Pou konsèy administrasyon, ekip dirijan, ministè ak anbasad k ap deside kisa pou yo fè ak IA ak done yo." },
    { title: "Podcast ak medya", length: "Nenpòt longè", body: "Entèvyou sou posede IA, Afrik ak Karayib la, Ayiti, ak biznis san fwontyè." },
  ],
  deliveryNote: "Baze Dallas, Texas. Disponib toupatou Ozetazini ak entènasyonalman, an anglè, franse, kreyòl, panyòl ak pòtigè.",
  stepsEyebrow: "Ki jan pou rezève",
  stepsTitle: "Twa etap. Pa gen ajans nan mitan.",
  steps: [
    { title: "Voye demann lan", body: "Di m kiyès k ap nan sal la, dat la, ak sa ou vle yo pote lakay yo." },
    { title: "Yon ti apèl", body: "Nan de jou travay, m ap reponn pou konfime epi fikse yon apèl 20 minit." },
    { title: "Li konfime", body: "Nou mete fòma a, frè yo ak vwayaj la sou papye, epi m adapte prezantasyon an pou piblik ou." },
  ],
  faqEyebrow: "Kesyon òganizatè yo poze",
  faqTitle: "Anvan ou rezève.",
  faq: [
    { q: "Sou ki sijè Jacques M. Jean pale?", a: "Twa sijè ak yon sèl fil, pwopriyete: posede IA ou (poukisa biznis yo dwe fè IA mache sou materyèl yo kontwole), souverènte nimerik pou gouvènman, ak aksè a teknoloji kòm fason pou bati yon nasyon, depi premye fwa li antre nan yon bibliyotèk a dizuit an rive nan twa bibliyotèk li bati an Ayiti." },
    { q: "Èske li pale sou entènèt oswa sèlman sou plas?", a: "Toude. Li pale sou plas Ozetazini ak lòt peyi, epi li fè konferans, panèl ak brifing sou entènèt." },
    { q: "Nan ki lang li ka pale?", a: "Anglè, franse, kreyòl ayisyen, panyòl ak pòtigè." },
    { q: "Konbyen sa koute pou envite l?", a: "Frè yo depann de fòma a, vwayaj la ak piblik la. Mete bidjè ou nan demann lan epi w ap resevwa yon repons klè ak plizyè opsyon." },
    { q: "Konbyen tan davans pou nou rezève?", a: "Pi bonè pi bon, sitou pou vwayaj entènasyonal. Voye demann lan menm si dat la pre. Si ajanda a lib, li ka mache." },
    { q: "Devan kiyès li deja pale?", a: "Konsèy administrasyon, ministè, anbasad, konsèy biznis ak konferans. Li gen 25 ane eksperyans nan teknoloji antrepriz nan Honeywell, Invensys ak Schneider Electric, ak pwojè nan 15 peyi." },
    { q: "Ki kote li baze?", a: "Dallas, Texas." },
  ],
  formEyebrow: "Mande yon konferans",
  formTitle: "Pote konvèsasyon sa a lakay ou.",
  formIntro: "Plis ou di m, pi vit mwen ka di wi. Chan ki gen * yo obligatwa.",
  fName: "Non ou *",
  fEmail: "Imèl *",
  fOrg: "Òganizasyon *",
  fRole: "Fonksyon ou",
  fEvent: "Non evènman an",
  fDate: "Dat",
  fDateHint: "Dat egzak, mwa, oswa « fleksib »",
  fLocation: "Kote",
  fLocationHint: "Vil ak peyi, oswa « sou entènèt »",
  fFormat: "Fòma",
  fAudience: "Kantite moun",
  fTopic: "Sijè",
  fBudget: "Bidjè",
  fBudgetHint: "Opsyonèl. Li ede m reponn ak bon opsyon yo.",
  fMessage: "Sou evènman an *",
  fMessageHint: "Kiyès k ap nan sal la, epi kisa yo dwe pote lakay yo?",
  choose: "Chwazi…",
  formatOptions: [
    { value: "keynote", label: "Konferans" },
    { value: "panel", label: "Konvèsasyon oswa panèl" },
    { value: "briefing", label: "Brifing oswa atelye pou dirijan" },
    { value: "media", label: "Podcast oswa entèvyou" },
    { value: "other", label: "Yon lòt bagay" },
  ],
  audienceOptions: audienceValues.map((v, i) => ({ value: v, label: ["Mwens pase 50", "50 a 200", "200 a 1 000", "Plis pase 1 000"][i] })),
  topicOptions: [
    { value: "own-your-ai", label: "Posede IA ou" },
    { value: "digital-sovereignty", label: "Souverènte nimerik pou gouvènman" },
    { value: "library-at-eighteen", label: "Bibliyotèk la a dizuit an" },
    { value: "custom", label: "Yon sijè espesyal" },
  ],
  budgetOptions: budgetValues.map((v, i) => ({ value: v, label: ["Mwens pase $5 000", "$5 000 a $10 000", "$10 000 a $20 000", "Plis pase $20 000", "Poko konnen"][i] })),
  submit: "Voye demann lan",
  sending: "Ap voye…",
  done: "Mèsi. Mwen resevwa demann ou. M ap reponn nan de jou travay.",
  error: "Yon pwoblèm rive. Eseye ankò, oswa ekri engage@jacquesmjean.com.",
  tooShort: "Tanpri di m yon ti kras plis sou evènman an (omwen 10 karaktè).",
  required: "Tanpri mete non ou, imèl ou, òganizasyon ou ak kèk mo sou evènman an.",
  privacy: "Enfòmasyon ou yo sèvi sèlman pou reponn ou sou evènman sa a.",
  orEmail: "Ou pito imèl? Ekri",
};

const es: BookingCopy = {
  metaTitle: "Contrata a Jacques M. Jean como conferencista | IA, soberanía y Haití",
  metaDescription:
    "Contrata a Jacques M. Jean, fundador y tecnólogo con base en Dallas, para conferencias, paneles, sesiones ejecutivas y medios. Ser dueño de tu IA, soberanía digital y acceso a la tecnología. Presencial o virtual, en cinco idiomas.",
  heroCta: "Solicitar una conferencia",
  heroNote: "Presencial o virtual. Cinco idiomas. Respuesta en dos días hábiles.",
  formatsEyebrow: "Formatos",
  formatsTitle: "Elige la sala. Yo adapto la historia.",
  formats: [
    { title: "Conferencia magistral", length: "30 a 60 minutos", body: "Una idea clara, historias reales de 15 países y algo que el público puede aplicar el lunes por la mañana." },
    { title: "Charla o panel", length: "30 a 90 minutos", body: "Una conversación de verdad, no un discurso recitado. Doy lo mejor cuando las preguntas son difíciles." },
    { title: "Sesión ejecutiva", length: "Medio día o día completo", body: "Para consejos, equipos directivos, ministerios y embajadas que deben decidir qué hacer con la IA y sus datos." },
    { title: "Pódcast y medios", length: "Cualquier duración", body: "Entrevistas sobre ser dueño de la IA, África y el Caribe, Haití y hacer negocios sin fronteras." },
  ],
  deliveryNote: "Con base en Dallas, Texas. Disponible en todo Estados Unidos y a nivel internacional, en inglés, francés, kreyòl, español y portugués.",
  stepsEyebrow: "Cómo reservar",
  stepsTitle: "Tres pasos. Sin agencia de por medio.",
  steps: [
    { title: "Envía la solicitud", body: "Cuéntame el público, la fecha y lo que quieres que se lleven." },
    { title: "Una llamada breve", body: "En dos días hábiles respondo para confirmar y agendar una llamada de 20 minutos." },
    { title: "Confirmado", body: "Acordamos por escrito el formato, los honorarios y el viaje, y adapto la charla a tu público." },
  ],
  faqEyebrow: "Lo que preguntan los organizadores",
  faqTitle: "Antes de reservar.",
  faq: [
    { q: "¿Sobre qué temas habla Jacques M. Jean?", a: "Tres temas con un mismo hilo, la propiedad: ser dueño de tu IA (por qué las empresas deben correr la IA en equipos que controlan), la soberanía digital para gobiernos y el acceso a la tecnología como construcción de nación, desde su primera visita a una biblioteca a los dieciocho años hasta las tres bibliotecas que construyó en Haití." },
    { q: "¿Da conferencias virtuales o solo presenciales?", a: "Ambas. Habla en persona en Estados Unidos y en otros países, y ofrece conferencias, paneles y sesiones virtuales." },
    { q: "¿En qué idiomas puede hablar?", a: "Inglés, francés, criollo haitiano (kreyòl), español y portugués." },
    { q: "¿Cuánto cuesta contratarlo?", a: "Los honorarios dependen del formato, el viaje y el público. Indica tu presupuesto en la solicitud y recibirás una respuesta clara con opciones." },
    { q: "¿Con cuánta anticipación hay que reservar?", a: "Cuanto antes, mejor, sobre todo para viajes internacionales. Envía la solicitud aunque la fecha esté cerca. Si la agenda está libre, se puede." },
    { q: "¿Ante quién ha hablado?", a: "Consejos directivos, ministerios, embajadas, cámaras de comercio y conferencias. Tiene 25 años de experiencia en tecnología empresarial en Honeywell, Invensys y Schneider Electric, con proyectos en 15 países." },
    { q: "¿Dónde tiene su base?", a: "En Dallas, Texas." },
  ],
  formEyebrow: "Solicitar una conferencia",
  formTitle: "Lleva esta conversación a tu sala.",
  formIntro: "Cuanto más me cuentes, más rápido puedo decir que sí. Los campos con * son obligatorios.",
  fName: "Tu nombre *",
  fEmail: "Correo *",
  fOrg: "Organización *",
  fRole: "Tu cargo",
  fEvent: "Nombre del evento",
  fDate: "Fecha",
  fDateHint: "Fecha exacta, mes o “flexible”",
  fLocation: "Lugar",
  fLocationHint: "Ciudad y país, o “virtual”",
  fFormat: "Formato",
  fAudience: "Tamaño del público",
  fTopic: "Tema",
  fBudget: "Presupuesto",
  fBudgetHint: "Opcional. Me ayuda a responder con las opciones correctas.",
  fMessage: "Sobre el evento *",
  fMessageHint: "¿Quién estará en la sala y qué deben llevarse?",
  choose: "Elegir…",
  formatOptions: [
    { value: "keynote", label: "Conferencia magistral" },
    { value: "panel", label: "Charla o panel" },
    { value: "briefing", label: "Sesión ejecutiva o taller" },
    { value: "media", label: "Pódcast o entrevista" },
    { value: "other", label: "Otra cosa" },
  ],
  audienceOptions: audienceValues.map((v, i) => ({ value: v, label: ["Menos de 50", "50 a 200", "200 a 1.000", "Más de 1.000"][i] })),
  topicOptions: [
    { value: "own-your-ai", label: "Sé dueño de tu IA" },
    { value: "digital-sovereignty", label: "Soberanía digital para gobiernos" },
    { value: "library-at-eighteen", label: "La biblioteca a los dieciocho" },
    { value: "custom", label: "Un tema a la medida" },
  ],
  budgetOptions: budgetValues.map((v, i) => ({ value: v, label: ["Menos de US$5.000", "US$5.000 a US$10.000", "US$10.000 a US$20.000", "Más de US$20.000", "Aún no lo sé"][i] })),
  submit: "Enviar solicitud",
  sending: "Enviando…",
  done: "Gracias. Tu solicitud me llegó. Respondo en dos días hábiles.",
  error: "Algo salió mal. Inténtalo de nuevo o escribe a engage@jacquesmjean.com.",
  tooShort: "Cuéntame un poco más sobre el evento (al menos 10 caracteres).",
  required: "Indica tu nombre, correo, organización y unas palabras sobre el evento.",
  privacy: "Tus datos solo se usan para responder sobre este evento.",
  orEmail: "¿Prefieres el correo? Escribe a",
};

const pt: BookingCopy = {
  metaTitle: "Contrate Jacques M. Jean para palestras | IA, soberania e Haiti",
  metaDescription:
    "Contrate Jacques M. Jean, fundador e tecnólogo baseado em Dallas, para palestras, painéis, sessões executivas e mídia. Ser dono da sua IA, soberania digital e acesso à tecnologia. Presencial ou virtual, em cinco idiomas.",
  heroCta: "Solicitar uma palestra",
  heroNote: "Presencial ou virtual. Cinco idiomas. Resposta em dois dias úteis.",
  formatsEyebrow: "Formatos",
  formatsTitle: "Escolha a sala. Eu adapto a história.",
  formats: [
    { title: "Palestra principal", length: "30 a 60 minutos", body: "Uma ideia clara, histórias reais de 15 países e algo que o público pode aplicar na segunda de manhã." },
    { title: "Conversa ou painel", length: "30 a 90 minutos", body: "Uma conversa de verdade, não um discurso decorado. Dou o meu melhor quando as perguntas são difíceis." },
    { title: "Sessão executiva", length: "Meio período ou dia inteiro", body: "Para conselhos, equipes de liderança, ministérios e embaixadas que precisam decidir o que fazer com a IA e seus dados." },
    { title: "Podcast e mídia", length: "Qualquer duração", body: "Entrevistas sobre ser dono da IA, África e Caribe, Haiti e negócios sem fronteiras." },
  ],
  deliveryNote: "Baseado em Dallas, Texas. Disponível em todos os Estados Unidos e internacionalmente, em inglês, francês, kreyòl, espanhol e português.",
  stepsEyebrow: "Como contratar",
  stepsTitle: "Três passos. Sem agência no meio.",
  steps: [
    { title: "Envie o pedido", body: "Conte o público, a data e o que você quer que eles levem para casa." },
    { title: "Uma ligação rápida", body: "Em até dois dias úteis respondo para confirmar e marcar uma conversa de 20 minutos." },
    { title: "Confirmado", body: "Acertamos por escrito o formato, o cachê e a viagem, e eu adapto a palestra ao seu público." },
  ],
  faqEyebrow: "O que os organizadores perguntam",
  faqTitle: "Antes de contratar.",
  faq: [
    { q: "Sobre quais temas Jacques M. Jean fala?", a: "Três temas com um mesmo fio, a propriedade: ser dono da sua IA (por que as empresas devem rodar a IA em equipamentos que controlam), soberania digital para governos e acesso à tecnologia como construção de nação, da primeira visita a uma biblioteca aos dezoito anos às três bibliotecas que construiu no Haiti." },
    { q: "Ele faz palestras virtuais ou só presenciais?", a: "Os dois. Ele fala presencialmente nos Estados Unidos e em outros países, e faz palestras, painéis e sessões virtuais." },
    { q: "Em quais idiomas ele pode falar?", a: "Inglês, francês, crioulo haitiano (kreyòl), espanhol e português." },
    { q: "Quanto custa contratá-lo?", a: "O cachê depende do formato, da viagem e do público. Informe seu orçamento no pedido e você receberá uma resposta clara com opções." },
    { q: "Com quanta antecedência devemos contratar?", a: "Quanto antes, melhor, principalmente para viagens internacionais. Envie o pedido mesmo que a data esteja próxima. Se a agenda estiver livre, dá certo." },
    { q: "Para quem ele já falou?", a: "Conselhos de administração, ministérios, embaixadas, câmaras de comércio e conferências. Ele tem 25 anos de experiência em tecnologia corporativa na Honeywell, Invensys e Schneider Electric, com projetos em 15 países." },
    { q: "Onde ele está baseado?", a: "Em Dallas, Texas." },
  ],
  formEyebrow: "Solicitar uma palestra",
  formTitle: "Leve esta conversa para a sua sala.",
  formIntro: "Quanto mais você me contar, mais rápido posso dizer sim. Campos com * são obrigatórios.",
  fName: "Seu nome *",
  fEmail: "E-mail *",
  fOrg: "Organização *",
  fRole: "Seu cargo",
  fEvent: "Nome do evento",
  fDate: "Data",
  fDateHint: "Data exata, mês ou “flexível”",
  fLocation: "Local",
  fLocationHint: "Cidade e país, ou “virtual”",
  fFormat: "Formato",
  fAudience: "Tamanho do público",
  fTopic: "Tema",
  fBudget: "Orçamento",
  fBudgetHint: "Opcional. Me ajuda a responder com as opções certas.",
  fMessage: "Sobre o evento *",
  fMessageHint: "Quem estará na sala e o que devem levar para casa?",
  choose: "Escolher…",
  formatOptions: [
    { value: "keynote", label: "Palestra principal" },
    { value: "panel", label: "Conversa ou painel" },
    { value: "briefing", label: "Sessão executiva ou workshop" },
    { value: "media", label: "Podcast ou entrevista" },
    { value: "other", label: "Outra coisa" },
  ],
  audienceOptions: audienceValues.map((v, i) => ({ value: v, label: ["Menos de 50", "50 a 200", "200 a 1.000", "Mais de 1.000"][i] })),
  topicOptions: [
    { value: "own-your-ai", label: "Seja dono da sua IA" },
    { value: "digital-sovereignty", label: "Soberania digital para governos" },
    { value: "library-at-eighteen", label: "A biblioteca aos dezoito" },
    { value: "custom", label: "Um tema sob medida" },
  ],
  budgetOptions: budgetValues.map((v, i) => ({ value: v, label: ["Menos de US$ 5.000", "US$ 5.000 a US$ 10.000", "US$ 10.000 a US$ 20.000", "Mais de US$ 20.000", "Ainda não sei"][i] })),
  submit: "Enviar pedido",
  sending: "Enviando…",
  done: "Obrigado. Seu pedido chegou. Respondo em até dois dias úteis.",
  error: "Algo deu errado. Tente de novo ou escreva para engage@jacquesmjean.com.",
  tooShort: "Conte um pouco mais sobre o evento (pelo menos 10 caracteres).",
  required: "Informe seu nome, e-mail, organização e algumas palavras sobre o evento.",
  privacy: "Seus dados são usados só para responder sobre este evento.",
  orEmail: "Prefere e-mail? Escreva para",
};

export const bookingCopy: Record<Locale, BookingCopy> = { en, fr, ht, es, pt };
