import type { Interest } from "./leads";

export const LOCALES = ["ro", "ru"] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(v: unknown): v is Locale {
  return v === "ro" || v === "ru";
}

export const HOME: Record<Locale, string> = { ro: "/", ru: "/ru" };

const ro = {
  meta: {
    title: "BizCheck — analiza ideii tale de business",
    description:
      "Află dacă ideea ta de business e profitabilă, în cât timp își scoate investiția, cine sunt concurenții și cum arată piața. Apoi te ajutăm să o deschizi și să o dezvolți.",
  },
  nav: { analysis: "Analiza", how: "Cum lucrăm", services: "Servicii", pricing: "Prețuri", contacts: "Contacte", cta: "Lasă o cerere" },
  hero: {
    badge: "Analiză de business + lansare la cheie",
    title1: "Află dacă ideea ta va aduce profit —",
    title2: "înainte să investești",
    sub: "Calculăm profitabilitatea, termenul de recuperare a investiției, analizăm concurenții și piața. Apoi te ajutăm să deschizi afacerea, să găsești oamenii potriviți și să o menții pe plus.",
    cta: "Analizează ideea mea",
    cta2: "Ce primesc?",
  },
  report: {
    example: "Exemplu de raport",
    name: "Cafenea de specialitate, Chișinău",
    verdict: "Viabil",
    score: "Scor de viabilitate",
    payback: "Recuperare investiție",
    paybackValue: "14 luni",
    profit: "Profit net / lună",
    competitors: "Concurenți în 1 km",
    cashflow: "Cash-flow cumulat, 24 luni",
    month1: "Luna 1",
    month24: "Luna 24",
  },
  analysis: {
    kicker: "Analiza",
    title: "Ce afli despre ideea ta",
    sub: "Un raport clar, cu cifre, pe care îl poți arăta și unei bănci sau unui investitor.",
    items: [
      { icon: "💰", title: "Profitabilitate", text: "Calculăm venituri, costuri fixe și variabile, marja și profitul net lunar estimat pentru 3 scenarii: pesimist, realist, optimist." },
      { icon: "⏱️", title: "Termen de recuperare", text: "Află punctul de echilibru și în câte luni investiția inițială se întoarce în buzunarul tău." },
      { icon: "🥊", title: "Analiza concurenților", text: "Cine mai face asta în zona ta, la ce prețuri, ce puncte slabe au și unde e locul tău liber pe piață." },
      { icon: "📊", title: "Analiza pieței", text: "Mărimea pieței, cererea, sezonalitatea, tendințele și profilul clientului tău ideal." },
      { icon: "⚠️", title: "Riscuri", text: "Ce poate merge prost — de la chirie și furnizori la legislație — și cum te protejezi din start." },
      { icon: "🧭", title: "Verdict și recomandări", text: "Un scor clar de viabilitate și pașii concreți: lansezi, ajustezi modelul sau cauți altă idee." },
    ],
  },
  how: {
    kicker: "Cum lucrăm",
    title: "De la idee la afacere în 4 pași",
    steps: [
      { title: "Lași o cerere", text: "Descrii ideea în 2–3 rânduri. Durează un minut." },
      { title: "Discutăm", text: "Un analist te sună, clarifică bugetul, locația și obiectivele." },
      { title: "Primești raportul", text: "În 5–7 zile lucrătoare: cifre, grafice, concurenți și verdict." },
      { title: "Lansăm împreună", text: "Dacă ideea e bună, te ajutăm să o deschizi și să o dezvolți." },
    ],
  },
  services: {
    kicker: "Servicii",
    title: "Nu te lăsăm singur după raport",
    sub: "Te ajutăm să deschizi afacerea, să o menții și să crească — cu oameni, strategie și toate detaliile.",
    items: [
      { icon: "🚀", title: "Deschiderea afacerii la cheie", items: ["Înregistrarea firmei și autorizații", "Căutarea spațiului și negocierea chiriei", "Furnizori și echipamente"] },
      { icon: "👥", title: "Personal", items: ["Recrutare și selecție", "Instruire și standarde de lucru", "Motivare și evaluare"] },
      { icon: "🎯", title: "Strategie și marketing", items: ["Poziționare și brand", "Plan de lansare și promovare", "Strategie de creștere pe 12 luni"] },
      { icon: "📒", title: "Contabilitate și juridic", items: ["Contabilitate lunară și taxe", "Contracte și consultanță juridică", "Relația cu instituțiile statului"] },
      { icon: "🛠️", title: "Mentenanța afacerii", items: ["Rapoarte lunare de performanță", "Optimizarea costurilor", "Manager dedicat pentru afacerea ta"] },
      { icon: "🏦", title: "Finanțare", items: ["Plan de afaceri pentru bancă", "Granturi și programe de stat", "Pregătire pentru investitori"] },
    ],
  },
  pricing: {
    kicker: "Prețuri",
    title: "Alege cât de departe mergem împreună",
    choose: "Alege",
    plans: [
      { name: "Consultație", price: "Gratuit", desc: "30 de minute cu un analist: primul filtru pentru ideea ta.", features: ["Evaluare rapidă a ideii", "Întrebările-cheie de verificat", "Recomandare: merită sau nu"], highlight: false },
      { name: "Analiză completă", price: "de la 290 €", desc: "Raportul complet cu cifre, concurenți și verdict.", features: ["Model financiar pe 3 scenarii", "Termen de recuperare", "Analiza a 5–10 concurenți", "Analiza pieței și riscuri"], highlight: true },
      { name: "Partener", price: "de la 490 € / lună", desc: "Te însoțim de la deschidere până la profit stabil.", features: ["Tot din Analiză completă", "Lansare la cheie", "Personal, strategie, contabilitate", "Manager dedicat"], highlight: false },
    ],
  },
  request: {
    kicker: "Cerere",
    title: "Primește o consultație gratuită",
    sub: "Lasă datele și o descriere scurtă a ideii. Te sunăm în cel mult 24 de ore.",
  },
  faq: [
    { q: "Pentru ce tipuri de business faceți analiza?", a: "Pentru orice: HoReCa, comerț, servicii, producție, IT, afaceri online. Lucrăm cu idei noi și cu afaceri existente care vor să se extindă." },
    { q: "Cât de exacte sunt cifrele?", a: "Folosim date reale de piață, prețurile concurenților și costurile din zona ta. Nimeni nu garantează viitorul, dar vei decide pe cifre, nu pe intuiție." },
    { q: "Ideea mea rămâne confidențială?", a: "Da. Semnăm un acord de confidențialitate înainte de analiză, iar datele tale nu sunt transmise terților." },
    { q: "Trebuie să cumpăr și serviciile de lansare?", a: "Nu. Analiza e independentă. Serviciile de deschidere și suport sunt opționale." },
  ],
  contacts: {
    kicker: "Contacte",
    title: "Vino la o cafea și discutăm ideea",
    office: "Biroul nostru",
    phone: "Telefon",
    email: "Email",
    hours: "Program",
    hoursValue: "Luni–Vineri, 9:00–18:00",
    map: "Deschide pe hartă",
  },
  form: {
    name: "Nume",
    namePh: "Ion Popescu",
    phone: "Telefon",
    interest: "Ce te interesează",
    comment: "Descrie ideea ta",
    commentPh: "Ex.: cafenea de specialitate în centrul Chișinăului, buget ~30 000 €",
    submit: "Vreau analiza gratuită",
    sending: "Se trimite…",
    consent: "Prin trimitere ești de acord să te contactăm telefonic. Nu trimitem spam.",
    successTitle: "Mulțumim, cererea a fost trimisă!",
    successText: "Un analist te va suna în cel mult 24 de ore pentru a discuta ideea ta.",
    interests: {
      analysis: "Analiza ideii de business",
      launch: "Deschiderea afacerii la cheie",
      support: "Suport continuu (personal, strategie)",
      unsure: "Încă nu știu — vreau o consultație",
    } satisfies Record<Interest, string>,
    errors: {
      nameShort: "Introdu numele (minim 2 caractere).",
      nameLong: "Numele e prea lung.",
      phoneEmpty: "Introdu numărul de telefon.",
      phoneBad: "Număr invalid. Exemplu: +373 69 123 456",
      commentShort: "Descrie ideea în câteva cuvinte (minim 10 caractere).",
      commentLong: "Maxim 2000 de caractere.",
      check: "Verifică câmpurile marcate.",
      server: "N-am reușit să trimitem cererea. Încearcă din nou peste un minut.",
    },
  },
  footer: { rights: "Analiză de business și lansare la cheie." },
};

export type Dict = typeof ro;

const ru: Dict = {
  meta: {
    title: "BizCheck — анализ вашей бизнес-идеи",
    description:
      "Узнайте, будет ли ваша бизнес-идея прибыльной, за сколько окупятся вложения, кто ваши конкуренты и как устроен рынок. А потом мы поможем открыть и развить бизнес.",
  },
  nav: { analysis: "Анализ", how: "Как мы работаем", services: "Услуги", pricing: "Цены", contacts: "Контакты", cta: "Оставить заявку" },
  hero: {
    badge: "Бизнес-анализ + запуск под ключ",
    title1: "Узнайте, принесёт ли ваша идея прибыль —",
    title2: "до того, как вложите деньги",
    sub: "Считаем прибыльность и срок окупаемости, анализируем конкурентов и рынок. А затем помогаем открыть бизнес, найти нужных людей и удерживать его в плюсе.",
    cta: "Проанализировать идею",
    cta2: "Что я получу?",
  },
  report: {
    example: "Пример отчёта",
    name: "Кофейня спешелти, Кишинёв",
    verdict: "Жизнеспособно",
    score: "Оценка жизнеспособности",
    payback: "Окупаемость",
    paybackValue: "14 мес.",
    profit: "Чистая прибыль / мес.",
    competitors: "Конкурентов в радиусе 1 км",
    cashflow: "Накопленный денежный поток, 24 мес.",
    month1: "Месяц 1",
    month24: "Месяц 24",
  },
  analysis: {
    kicker: "Анализ",
    title: "Что вы узнаете о своей идее",
    sub: "Понятный отчёт с цифрами, который не стыдно показать банку или инвестору.",
    items: [
      { icon: "💰", title: "Прибыльность", text: "Считаем выручку, постоянные и переменные расходы, маржу и ожидаемую чистую прибыль в месяц по 3 сценариям: пессимистичному, реалистичному и оптимистичному." },
      { icon: "⏱️", title: "Срок окупаемости", text: "Точка безубыточности и через сколько месяцев стартовые вложения вернутся к вам." },
      { icon: "🥊", title: "Анализ конкурентов", text: "Кто уже работает в вашем районе, по каким ценам, в чём их слабые места и где свободная ниша для вас." },
      { icon: "📊", title: "Анализ рынка", text: "Объём рынка, спрос, сезонность, тренды и портрет вашего идеального клиента." },
      { icon: "⚠️", title: "Риски", text: "Что может пойти не так — от аренды и поставщиков до законодательства — и как защититься с самого начала." },
      { icon: "🧭", title: "Вердикт и рекомендации", text: "Чёткая оценка жизнеспособности и конкретные шаги: запускать, менять модель или искать другую идею." },
    ],
  },
  how: {
    kicker: "Как мы работаем",
    title: "От идеи до бизнеса за 4 шага",
    steps: [
      { title: "Оставляете заявку", text: "Описываете идею в 2–3 строках. Это займёт минуту." },
      { title: "Обсуждаем", text: "Аналитик перезванивает и уточняет бюджет, локацию и цели." },
      { title: "Получаете отчёт", text: "За 5–7 рабочих дней: цифры, графики, конкуренты и вердикт." },
      { title: "Запускаем вместе", text: "Если идея хорошая, помогаем открыть бизнес и развить его." },
    ],
  },
  services: {
    kicker: "Услуги",
    title: "Не бросаем вас после отчёта",
    sub: "Помогаем открыть бизнес, поддерживать его и расти — с людьми, стратегией и всеми деталями.",
    items: [
      { icon: "🚀", title: "Открытие бизнеса под ключ", items: ["Регистрация компании и разрешения", "Поиск помещения и переговоры об аренде", "Поставщики и оборудование"] },
      { icon: "👥", title: "Персонал", items: ["Подбор и отбор сотрудников", "Обучение и стандарты работы", "Мотивация и оценка"] },
      { icon: "🎯", title: "Стратегия и маркетинг", items: ["Позиционирование и бренд", "План запуска и продвижения", "Стратегия роста на 12 месяцев"] },
      { icon: "📒", title: "Бухгалтерия и юридические вопросы", items: ["Ежемесячный учёт и налоги", "Договоры и юридические консультации", "Взаимодействие с госорганами"] },
      { icon: "🛠️", title: "Сопровождение бизнеса", items: ["Ежемесячные отчёты об эффективности", "Оптимизация расходов", "Персональный менеджер вашего бизнеса"] },
      { icon: "🏦", title: "Финансирование", items: ["Бизнес-план для банка", "Гранты и госпрограммы", "Подготовка к встрече с инвесторами"] },
    ],
  },
  pricing: {
    kicker: "Цены",
    title: "Выберите, как далеко мы пойдём вместе",
    choose: "Выбрать",
    plans: [
      { name: "Консультация", price: "Бесплатно", desc: "30 минут с аналитиком: первый фильтр для вашей идеи.", features: ["Быстрая оценка идеи", "Ключевые вопросы для проверки", "Рекомендация: стоит или нет"], highlight: false },
      { name: "Полный анализ", price: "от 290 €", desc: "Полный отчёт с цифрами, конкурентами и вердиктом.", features: ["Финансовая модель по 3 сценариям", "Срок окупаемости", "Анализ 5–10 конкурентов", "Анализ рынка и рисков"], highlight: true },
      { name: "Партнёр", price: "от 490 € / мес.", desc: "Сопровождаем от открытия до стабильной прибыли.", features: ["Всё из «Полного анализа»", "Запуск под ключ", "Персонал, стратегия, бухгалтерия", "Персональный менеджер"], highlight: false },
    ],
  },
  request: {
    kicker: "Заявка",
    title: "Получите бесплатную консультацию",
    sub: "Оставьте контакты и коротко опишите идею. Мы перезвоним в течение 24 часов.",
  },
  faq: [
    { q: "Для каких видов бизнеса вы делаете анализ?", a: "Для любых: HoReCa, торговля, услуги, производство, IT, онлайн-бизнес. Работаем и с новыми идеями, и с действующим бизнесом, который хочет расширяться." },
    { q: "Насколько точны цифры?", a: "Мы используем реальные рыночные данные, цены конкурентов и расходы в вашем районе. Будущее не гарантирует никто, но решение вы примете на основе цифр, а не интуиции." },
    { q: "Моя идея останется конфиденциальной?", a: "Да. Перед анализом мы подписываем соглашение о конфиденциальности, ваши данные не передаются третьим лицам." },
    { q: "Обязательно ли заказывать услуги по запуску?", a: "Нет. Анализ — отдельная услуга. Открытие и сопровождение бизнеса — по желанию." },
  ],
  contacts: {
    kicker: "Контакты",
    title: "Приходите на кофе — обсудим вашу идею",
    office: "Наш офис",
    phone: "Телефон",
    email: "Email",
    hours: "Режим работы",
    hoursValue: "Пн–Пт, 9:00–18:00",
    map: "Открыть на карте",
  },
  form: {
    name: "Имя",
    namePh: "Иван Попеску",
    phone: "Телефон",
    interest: "Что вас интересует",
    comment: "Опишите вашу идею",
    commentPh: "Напр.: кофейня спешелти в центре Кишинёва, бюджет ~30 000 €",
    submit: "Хочу бесплатный анализ",
    sending: "Отправляем…",
    consent: "Отправляя заявку, вы соглашаетесь на звонок от нас. Никакого спама.",
    successTitle: "Спасибо, заявка отправлена!",
    successText: "Аналитик перезвонит вам в течение 24 часов, чтобы обсудить идею.",
    interests: {
      analysis: "Анализ бизнес-идеи",
      launch: "Открытие бизнеса под ключ",
      support: "Постоянная поддержка (персонал, стратегия)",
      unsure: "Пока не знаю — нужна консультация",
    },
    errors: {
      nameShort: "Введите имя (минимум 2 символа).",
      nameLong: "Имя слишком длинное.",
      phoneEmpty: "Введите номер телефона.",
      phoneBad: "Неверный номер. Пример: +373 69 123 456",
      commentShort: "Опишите идею в нескольких словах (минимум 10 символов).",
      commentLong: "Максимум 2000 символов.",
      check: "Проверьте отмеченные поля.",
      server: "Не удалось отправить заявку. Попробуйте ещё раз через минуту.",
    },
  },
  footer: { rights: "Бизнес-анализ и запуск под ключ." },
};

export const DICTS: Record<Locale, Dict> = { ro, ru };
