// The UI language set: Azerbaijani (default), Russian and English. Stage 1
// (functionality-spec.md §2) specified only the first two — English was added afterwards, for
// the public landing page and for tenants whose staff do not read either.
//
// Every user-visible string in the app comes from here rather than being hardcoded in a
// component. The `satisfies Record<string, Dict>` at the bottom is what makes that hold: `Dict`
// requires all three languages, so a half-translated key is a build failure, not a blank cell
// someone notices in production.

export type Language = "az" | "ru" | "en";

/** Display order of the switch, and the single list a fourth language would be added to. */
export const LANGUAGES: readonly Language[] = ["az", "ru", "en"];

export const DEFAULT_LANGUAGE: Language = "az";

/** Guards the value read back from localStorage, which is a string from outside the type system. */
export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && (LANGUAGES as readonly string[]).includes(value);
}

type Dict = Record<Language, string>;

export const translations = {
  modulesSaved: { az: "Yadda saxlanıldı", ru: "Сохранено", en: "Saved" },
  colQuantity: { az: "Miqdar", ru: "Количество", en: "Quantity" },
  markDelivered: { az: "Çatdırıldı", ru: "Доставлен", en: "Delivered" },
  markCancelled: { az: "Ləğv et", ru: "Отменить", en: "Cancel" },
  noModules: { az: "Modul yoxdur", ru: "Нет модулей", en: "No modules" },
  maxOrderQuantity: { az: "Maksimum sifariş sayı", ru: "Максимум в заказе", en: "Max per order" },
  maxOrderQuantityHelp: {
    az: "Bir sifarişdə bu məhsuldan ən çoxu. Boş buraxsanız məhdudiyyət yoxdur.",
    ru: "Не больше этого количества в одном заказе. Пусто — без ограничения.",
    en: "The most of this one order may contain. Leave empty for no limit.",
  },
  enterValidMaxQuantity: {
    az: "Sıfırdan böyük rəqəm yazın və ya boş buraxın",
    ru: "Введите число больше нуля или оставьте пустым",
    en: "Enter a number above zero, or leave it empty",
  },
  deliverySettings: { az: "Çatdırılma parametrləri", ru: "Параметры доставки", en: "Delivery settings" },
  maxDeliveryDaysAhead: { az: "Ən uzaq çatdırılma günü", ru: "Самый дальний день доставки", en: "Furthest delivery day" },
  maxDeliveryDaysAheadHelp: {
    az: "Bu qədər gündən uzağa sifariş qəbul edilmir. Səhv eşidilmiş tarixi tutmaq üçündür.",
    ru: "Заказы дальше этого срока не принимаются. Ловит неверно услышанную дату.",
    en: "Orders are not taken beyond this many days. It is what catches a misheard date.",
  },
  leadWorkingDaysRange: {
    az: "İş günü 0 ilə 14 arasında olmalıdır",
    ru: "Рабочих дней: от 0 до 14",
    en: "Working days must be between 0 and 14",
  },
  maxDeliveryDaysAheadRange: {
    az: "1 ilə 365 arasında və ilk təklif olunan gündən yaxın olmamalıdır",
    ru: "От 1 до 365 и не раньше первого предлагаемого дня",
    en: "Between 1 and 365, and not sooner than the first day offered",
  },
  products: { az: "Məhsullar", ru: "Товары", en: "Products" },
  product: { az: "Məhsul", ru: "Товар", en: "Product" },
  addProduct: { az: "Məhsul əlavə et", ru: "Добавить товар", en: "Add product" },
  editProduct: { az: "Məhsulu redaktə et", ru: "Изменить товар", en: "Edit product" },
  noProductsYet: { az: "Hələ məhsul yoxdur", ru: "Товаров пока нет", en: "No products yet" },
  failedToLoadProducts: { az: "Məhsulları yükləmək alınmadı", ru: "Не удалось загрузить товары", en: "Failed to load products" },
  productNameRequired: { az: "Məhsulun adı tələb olunur", ru: "Требуется название товара", en: "Product name is required" },
  unit: { az: "Ölçü vahidi", ru: "Единица", en: "Unit" },
  chooseUnit: { az: "Vahidi seçin", ru: "Выберите единицу", en: "Choose a unit" },
  unitRequired: { az: "Ölçü vahidi tələb olunur", ru: "Требуется единица", en: "A unit is required" },
  colAliases: {
    az: "Zənglərdə deyilən adlar",
    ru: "Как называют по телефону",
    en: "What callers call it",
  },
  aliasesHelp: {
    az: "Vergüllə ayırın: bidon, balon, su. Zəng edən bu sözlərdən birini deyəndə məhsul tapılır.",
    ru: "Через запятую: bidon, balon, su. Если звонящий скажет одно из этих слов, товар будет найден.",
    en: "Comma separated: bidon, balon, su. A caller saying any of these finds this product.",
  },
  description: { az: "Təsvir", ru: "Описание", en: "Description" },
  orders: { az: "Sifarişlər", ru: "Заказы", en: "Orders" },
  ordersSubtitle: {
    az: "Telefonla qəbul edilmiş sifarişlər",
    ru: "Заказы, принятые по телефону",
    en: "Orders taken over the phone",
  },
  noOrdersYet: { az: "Hələ sifariş yoxdur", ru: "Заказов пока нет", en: "No orders yet" },
  failedToLoadOrders: { az: "Sifarişləri yükləmək alınmadı", ru: "Не удалось загрузить заказы", en: "Failed to load orders" },
  colItems: { az: "Məhsullar", ru: "Позиции", en: "Items" },
  colTotal: { az: "Cəmi", ru: "Итого", en: "Total" },
  colDeliveryDay: { az: "Çatdırılma günü", ru: "День доставки", en: "Delivery day" },
  customer: { az: "Müştəri", ru: "Клиент", en: "Customer" },
  customerNumber: { az: "Müştəri nömrəsi", ru: "Номер клиента", en: "Customer number" },
  navOrderCustomers: { az: "Müştərilər", ru: "Клиенты", en: "Customers" },
  orderCustomersSubtitle: {
    az: "Sifariş xətti üçün ayrıca müştəri siyahısı",
    ru: "Отдельный список клиентов линии заказов",
    en: "The order line's own customers",
  },
  noCustomersYet: { az: "Hələ müştəri yoxdur", ru: "Клиентов пока нет", en: "No customers yet" },
  failedToLoadCustomers: { az: "Müştəriləri yükləmək alınmadı", ru: "Не удалось загрузить клиентов", en: "Failed to load customers" },
  deliveryPromise: { az: "Çatdırılma vədi", ru: "Обещание доставки", en: "Delivery promise" },
  deliveryPromiseHelp: {
    az: "Zəng edənə ilk təklif ediləcək gün — bu qədər iş günü sonra. 1 = sabah.",
    ru: "День, который агент предложит первым — столько рабочих дней спустя. 1 = завтра.",
    en: "The first day the agent offers — this many working days out. 1 is tomorrow.",
  },
  leadWorkingDays: { az: "İş günü", ru: "Рабочих дней", en: "Working days" },
  businessHours: { az: "İş saatları", ru: "Часы работы", en: "Business hours" },
  businessHoursHelp: {
    az: "Randevu və çatdırılma yalnız bu saatlar daxilində təklif olunur. Bağlı gün üçün heç nə təklif edilmir.",
    ru: "Записи и доставки предлагаются только в эти часы. В закрытый день не предлагается ничего.",
    en: "Appointments and deliveries are only ever offered inside these. A closed day offers nothing.",
  },
  failedToLoadBusinessHours: {
    az: "İş saatlarını yükləmək alınmadı",
    ru: "Не удалось загрузить часы работы",
    en: "Failed to load business hours",
  },
  closed: { az: "Bağlıdır", ru: "Закрыто", en: "Closed" },
  // ---- Landing page (public) ----
  // Marketing copy, and the only place in the app that speaks to someone who is not a
  // customer yet. Module statuses are deliberately honest: "Tezliklə" means it does not
  // exist, and must stay that way until it does.
  // No full stop. It is a line on a poster, not a sentence in a paragraph.
  landingMotto: {
    az: "Zəngləriniz cavabsız qalmasın",
    ru: "Пусть ни один звонок не останется без ответа",
    en: "Never let a call go unanswered",
  },
  landingHeroTitle: {
    az: "Süni intellekt agentləri zənglərə cavab verir və özləri zəng edir",
    ru: "ИИ-агенты отвечают на звонки и звонят сами",
    en: "AI agents answer your calls — and make them",
  },

  landingHowTitle: { az: "Necə işləyir", ru: "Как это работает", en: "How it works" },
  landingStep1Title: { az: "Zəng başlayır", ru: "Звонок начинается", en: "A call begins" },
  landingStep1Text: {
    az: "Müştəri özü zəng edir, ya da agent ona zəng edir. Xətt heç vaxt məşğul olmur — gecə, həftəsonu və bayram günlərində də.",
    ru: "Клиент звонит сам, или агент звонит ему. Линия никогда не занята — ночью, в выходные и в праздники тоже.",
    en: "The customer rings, or the agent rings them. The line is never busy — nights, weekends and holidays included.",
  },
  landingStep2Title: { az: "Agent danışır", ru: "Агент говорит", en: "The agent talks" },
  landingStep2Text: {
    az: "Müştərinin dilində danışır, sualı başa düşür, tələbləri sistemə qeyd edir və sistem məlumatlarına görə cavab verir.",
    ru: "Говорит на языке клиента, понимает вопрос, записывает запрос в систему и отвечает по данным системы.",
    en: "Speaks the customer's language, understands the request, records it in the system, and answers from what the system knows.",
  },
  landingStep3Title: {
    az: "Nəticə sistemə düşür",
    ru: "Результат попадает в систему",
    en: "The result lands in your system",
  },
  landingStep3Text: {
    az: "Randevu təqvimə, sifariş jurnala, rəy hesabata düşür. Zəng və danışığın mətni saxlanılır.",
    ru: "Запись — в календарь, заказ — в журнал, отзыв — в отчёт. Звонок и текст разговора сохраняются.",
    en: "The appointment goes to the calendar, the order to the log, the feedback to the report. The call and its transcript are kept.",
  },

  landingModulesTitle: { az: "Modullar", ru: "Модули", en: "Modules" },
  landingModulesLead: {
    az: "Eyni səs agenti müxtəlif işlər üçün. Yeni modullar əlavə olunur.",
    ru: "Один и тот же голосовой агент для разных задач. Новые модули добавляются.",
    en: "The same voice agent, put to different jobs. New modules are being added.",
  },
  landingStatusActive: { az: "Aktiv", ru: "Активен", en: "Active" },
  landingStatusSoon: { az: "Tezliklə", ru: "Скоро", en: "Coming soon" },

  moduleAppointmentsTitle: { az: "Randevu", ru: "Запись на приём", en: "Appointments" },
  moduleAppointmentsText: {
    az: "Hər cavabsız zəng itirilmiş fürsətdir. Agent 24/7 təqvimə bronları qeyd edir.",
    ru: "Каждый неотвеченный звонок — упущенная возможность. Агент круглосуточно вносит брони в календарь.",
    en: "Every unanswered call is a lost opportunity. The agent books into the calendar around the clock.",
  },
  moduleInfoTitle: { az: "Məlumat xətti", ru: "Информационная линия", en: "Information line" },
  moduleInfoText: {
    az: "«Neçəyədir?», «Saat neçəyə kimi işləyirsiniz?» — gündə onlarla eyni sual. İşçinizin vaxtı bunlara getməsin.",
    ru: "«Сколько стоит?», «До скольки работаете?» — десятки одинаковых вопросов в день. Пусть время сотрудника уходит не на них.",
    en: "“How much is it?”, “How late are you open?” — dozens of identical questions a day. Your staff's time should not go on those.",
  },
  moduleRemindersTitle: {
    az: "Xatırlatma və təsdiq",
    ru: "Напоминание и подтверждение",
    en: "Reminders and confirmations",
  },
  moduleRemindersText: {
    az: "Gəlməyən müştəri boş qalmış saat və itirilmiş gəlir deməkdir. Bir gün əvvəlki zəng həmin saatı satmağa imkan verir.",
    ru: "Неявка — это пустой час и потерянная выручка. Звонок накануне даёт возможность продать этот час.",
    en: "A no-show is an empty hour and lost revenue. A call the day before gives you the chance to sell that hour to somebody else.",
  },
  moduleFeedbackTitle: {
    az: "Rəy və məmnuniyyət",
    ru: "Отзывы и удовлетворённость",
    en: "Feedback and satisfaction",
  },
  moduleFeedbackText: {
    az: "Narazı müştəri şikayət etmir — sadəcə qayıtmır. Xidmətdən sonrakı zəng problemi rəy saytlarına düşməzdən əvvəl tapır.",
    ru: "Недовольный клиент не жалуется — он просто не возвращается. Звонок после услуги находит проблему раньше, чем она попадёт в отзывы.",
    en: "An unhappy customer does not complain — they simply do not come back. A call after the service finds the problem before it reaches the review sites.",
  },
  moduleOrdersTitle: { az: "Sifariş qəbulu", ru: "Приём заказов", en: "Order taking" },
  moduleOrdersText: {
    az: "Pik saatda məşğul xətt birbaşa itirilmiş sifarişdir. Eyni anda neçə zəngin gəlməsinin fərqi yoxdur.",
    ru: "Занятая линия в час пик — это напрямую потерянный заказ. Неважно, сколько звонков приходит одновременно.",
    en: "A busy line at peak hour is a lost order, plainly. It makes no difference how many calls arrive at once.",
  },
  moduleSurveysTitle: { az: "Sorğu və araşdırma", ru: "Опросы и исследования", en: "Surveys and research" },
  moduleSurveysText: {
    az: "500 müştəriyə zəng etmək bir işçinin bir həftəsidir. Agent üçün bu, bir gündür.",
    ru: "Обзвонить 500 клиентов — это неделя работы сотрудника. Для агента — один день.",
    en: "Calling 500 customers is a week of somebody's work. For an agent it is one day.",
  },

  landingWhyTitle: { az: "Niyə sekretar.az", ru: "Почему sekretar.az", en: "Why sekretar.az" },
  landingWhy1Title: { az: "Üç dildə danışır", ru: "Говорит на трёх языках", en: "Speaks three languages" },
  landingWhy1Text: {
    az: "Azərbaycan, rus və ingilis dilləri. Müştəri söhbətə hansı dildə başlayırsa, cavab da o dildə gəlir.",
    ru: "Азербайджанский, русский и английский. На каком языке клиент начал разговор — на том и получит ответ.",
    en: "Azerbaijani, Russian and English. Whichever language the customer opens with is the one they get back.",
  },
  landingWhy2Title: { az: "24/7 açıqdır", ru: "Открыто 24/7", en: "Open 24/7" },
  landingWhy2Text: {
    az: "Cavabsız zəng itirilmiş müştəri deməkdir. Bu xətt nə nahara çıxır, nə xəstələnir, nə də məzuniyyətə gedir.",
    ru: "Пропущенный звонок — потерянный клиент. Эта линия не уходит на обед, не болеет и не берёт отпуск.",
    en: "A missed call is a lost customer. This line does not break for lunch, does not fall ill and does not take holiday.",
  },
  landingWhy3Title: {
    az: "Hər danışığın mətni",
    ru: "Текст каждого разговора",
    en: "A transcript of every conversation",
  },
  landingWhy3Text: {
    az: "Zəng tam mətnə çevrilir. Nəyin necə deyildiyini oxuyur, keyfiyyəti özünüz yoxlayırsınız — səsə qulaq asmadan. Ayrı-ayrı modullar üçün mövcuddur.",
    ru: "Звонок превращается в текст. Вы читаете, что и как было сказано, и проверяете качество сами — не прослушивая запись. Доступно для отдельных модулей.",
    en: "The call is turned into text. You read what was said and how it was said, and check quality yourself — without listening to a recording. Available for selected modules.",
  },
  landingWhy4Title: { az: "Hər zəng ölçülür", ru: "Каждый звонок измерим", en: "Every call is measured" },
  landingWhy4Text: {
    az: "Neçə zəng gəldi, neçəsi nəticə ilə bitdi, hansılarına agent cavab verə bilmədi — hamısı görünür. Cavabsız qalanlar növbəti addımı özləri göstərir.",
    ru: "Сколько звонков поступило, сколько закончились результатом, на какие агент не смог ответить — всё видно. Именно необслуженные звонки показывают, что развивать дальше.",
    en: "How many calls came in, how many ended in a result, and which ones the agent could not handle — all of it visible. The calls it could not take are the ones that show you what to build next.",
  },
  landingWhy5Title: { az: "İnsana ötürmə", ru: "Передача человеку", en: "Hand-off to a person" },
  landingWhy5Text: {
    az: "Agent həll edə bilmirsə, zəng dayanmır — dərhal işçiyə yönləndirilir.",
    ru: "Если агент не справляется, звонок не обрывается — он сразу переводится на сотрудника.",
    en: "If the agent cannot handle it, the call does not end — it goes straight through to a member of staff.",
  },
  landingWhy6Title: { az: "Sistemə özü yazılır", ru: "Само попадает в систему", en: "Writes itself into your system" },
  landingWhy6Text: {
    az: "Randevu təqvimə, sifariş və rəy jurnala, müştəri bazaya düşür. Sonradan əl ilə köçürmək lazım deyil.",
    ru: "Запись — в календарь, заказ и отзыв — в журнал, клиент — в базу. Ничего не нужно потом переносить вручную.",
    en: "Appointment to the calendar, order and feedback to the log, customer to the database. Nothing to copy over afterwards.",
  },

  landingFooterTagline: {
    az: "Azərbaycan, rus və ingilis dillərində danışan süni intellekt agentləri.",
    ru: "ИИ-агенты, говорящие на азербайджанском, русском и английском.",
    en: "AI agents that speak Azerbaijani, Russian and English.",
  },
  landingFooterRights: { az: "Bütün hüquqlar qorunur.", ru: "Все права защищены.", en: "All rights reserved." },
  landingWhatsApp: { az: "WhatsApp", ru: "WhatsApp", en: "WhatsApp" },
  contactFormTitle: { az: "Sizinlə əlaqə saxlayaq", ru: "Мы с вами свяжемся", en: "We'll get in touch" },
  contactFormLead: {
    az: "Nömrənizi və ya e-poçtunuzu yazın — demo üçün özümüz əlaqə saxlayaq.",
    ru: "Оставьте номер или e-mail — мы свяжемся с вами и покажем демо.",
    en: "Leave your number or email and we'll reach out to show you a demo.",
  },
  contactEmailLabel: { az: "E-poçt", ru: "E-mail", en: "Email" },
  contactEmailPlaceholder: { az: "ad@mail.az", ru: "name@mail.az", en: "name@mail.az" },
  contactPhoneLabel: { az: "Telefon", ru: "Телефон", en: "Phone" },
  contactCountry: { az: "Ölkə", ru: "Страна", en: "Country" },
  contactNumber: { az: "Nömrə", ru: "Номер", en: "Number" },
  contactSubmit: { az: "Göndər", ru: "Отправить", en: "Send" },
  contactSent: {
    az: "Təşəkkür edirik! Tezliklə sizinlə əlaqə saxlayacağıq.",
    ru: "Спасибо! Мы скоро с вами свяжемся.",
    en: "Thank you! We'll be in touch soon.",
  },
  contactNeedOne: {
    az: "E-poçt və ya telefon nömrəsi yazın.",
    ru: "Укажите e-mail или номер телефона.",
    en: "Enter an email address or a phone number.",
  },
  contactEmailInvalid: {
    az: "E-poçt ünvanı düzgün deyil.",
    ru: "Неверный e-mail.",
    en: "That email address doesn't look right.",
  },
  contactPhoneInvalid: {
    az: "Nömrə düzgün deyil. Azərbaycan üçün 9 rəqəm, məsələn (12)250-58-32.",
    ru: "Неверный номер. Для Азербайджана 9 цифр, например (12)250-58-32.",
    en: "That number doesn't look right. For Azerbaijan, 9 digits, e.g. (12)250-58-32.",
  },
  contactFailed: {
    az: "Göndərmək alınmadı. Bir az sonra yenidən cəhd edin.",
    ru: "Не удалось отправить. Попробуйте чуть позже.",
    en: "Couldn't send. Please try again shortly.",
  },
  contactTooMany: {
    az: "Çox sayda müraciət göndərilib. Bir saatdan sonra yenidən cəhd edin.",
    ru: "Слишком много заявок. Попробуйте через час.",
    en: "Too many requests. Please try again in an hour.",
  },
  navContactRequests: { az: "Demo sorğuları", ru: "Заявки на демо", en: "Demo requests" },
  contactRequestsTitle: { az: "Demo sorğuları", ru: "Заявки на демо", en: "Demo requests" },
  contactRequestsEmpty: { az: "Müraciət yoxdur.", ru: "Заявок нет.", en: "No requests." },
  contactRequestsFailed: {
    az: "Müraciətləri yükləmək alınmadı.",
    ru: "Не удалось загрузить заявки.",
    en: "Failed to load requests.",
  },
  contactFilterActive: { az: "Aktiv (açıq və icrada)", ru: "Активные (открытые и в работе)", en: "Active (open and in progress)" },
  leadOpen: { az: "Açıq", ru: "Открыта", en: "Open" },
  leadInProgress: { az: "İcrada", ru: "В работе", en: "In progress" },
  leadClosed: { az: "Bağlı", ru: "Закрыта", en: "Closed" },
  contactUpdateStatus: { az: "Statusu yenilə", ru: "Обновить статус", en: "Update status" },
  contactFilterAll: { az: "Hamısı", ru: "Все", en: "All" },
  contactNoteLabel: { az: "Qeyd", ru: "Заметка", en: "Note" },
  contactNotePlaceholder: {
    az: "Kimlə danışdınız, nə razılaşdınız?",
    ru: "С кем говорили, о чём договорились?",
    en: "Who did you talk to, and what was agreed?",
  },
  contactNoteRequired: { az: "Qeyd yazın.", ru: "Напишите заметку.", en: "Write a note." },
  contactNoteFailed: { az: "Saxlamaq alınmadı.", ru: "Не удалось сохранить.", en: "Couldn't save." },
  contactNotesEmpty: { az: "Hələ qeyd yoxdur.", ru: "Заметок пока нет.", en: "No notes yet." },
  colReceived: { az: "Tarix", ru: "Дата", en: "Received" },

  // ---- Login ----
  signIn: { az: "Daxil ol", ru: "Войти", en: "Sign in" },
  email: { az: "E-poçt", ru: "Эл. почта", en: "Email" },
  password: { az: "Şifrə", ru: "Пароль", en: "Password" },
  invalidCredentials: {
    az: "E-poçt və ya şifrə yanlışdır.",
    ru: "Неверный email или пароль.",
    en: "Email or password is incorrect.",
  },
  somethingWentWrong: {
    az: "Xəta baş verdi. Yenidən cəhd edin.",
    ru: "Что-то пошло не так. Попробуйте снова.",
    en: "Something went wrong. Please try again.",
  },
  emailAndPasswordRequired: {
    az: "E-poçt və şifrə tələb olunur.",
    ru: "Email и пароль обязательны.",
    en: "Email and password are required.",
  },

  // ---- Shared controls ----
  close: { az: "Bağla", ru: "Закрыть", en: "Close" },

  // ---- Nav ----
  navCalendar: { az: "Təqvim", ru: "Календарь", en: "Calendar" },
  navServices: { az: "Xidmətlər", ru: "Услуги", en: "Services" },
  navProviders: { az: "İcraçılar", ru: "Специалисты", en: "Providers" },
  navClients: { az: "Müştərilər", ru: "Клиенты", en: "Clients" },
  navAdmin: { az: "İdarəetmə", ru: "Администрирование", en: "Administration" },
  navCallLog: { az: "Zəng jurnalı", ru: "Журнал звонков", en: "Call log" },
  navCall: { az: "Zəng et", ru: "Позвонить", en: "Make a call" },
  /** One name for every module's dashboard — menu item and page title alike. It went by four
   *  (Göstəricilər, Göstəricilər paneli, Sifariş göstəriciləri, Rəy paneli) for one idea. */
  navDashboard: { az: "Göstəricilər", ru: "Показатели", en: "Dashboard" },
  navTenants: { az: "Müştərilər", ru: "Клиенты", en: "Clients" },

  // ---- Modules ----
  /** Only ever shown to a tenant holding more than one, which by design is the rare case. */
  navSwitchModule: { az: "Bölmələr", ru: "Разделы", en: "Modules" },
  pickerTitle: {
    az: "Hansı bölmə ilə işləyəcəksiniz?",
    ru: "С каким разделом работать?",
    en: "Which module do you want?",
  },
  noModulesTitle: { az: "Aktiv bölmə yoxdur", ru: "Нет активных разделов", en: "No modules enabled" },
  noModulesBody: {
    az: "Hesabınıza hələ heç bir bölmə təyin edilməyib. Zəhmət olmasa bizimlə əlaqə saxlayın.",
    ru: "Вашей учётной записи пока не назначен ни один раздел. Пожалуйста, свяжитесь с нами.",
    en: "No module has been assigned to your account yet. Please get in touch with us.",
  },
  /** Platform-admin tenant detail. */
  tenantModules: { az: "Bölmələr", ru: "Разделы", en: "Modules" },
  tenantModulesHint: {
    az: "Müştərinin hansı bölmələrə girişi olduğunu buradan idarə edin.",
    ru: "Здесь настраивается, к каким разделам у клиента есть доступ.",
    en: "Controls which modules this client can use.",
  },
  moduleNotBuiltYet: { az: "Hazırlanır", ru: "В разработке", en: "Not built yet" },
  /** On the picker, for a module the platform sells that this tenant has not bought. */
  moduleNoAccess: { az: "Giriş yoxdur", ru: "Нет доступа", en: "No access" },
  navInfoOverview: { az: "İcmal", ru: "Обзор", en: "Overview" },
  modulePlaceholderTitle: {
    az: "Bu bölmə hələ hazırlanır",
    ru: "Этот раздел ещё в разработке",
    en: "This module is still being built",
  },
  modulePlaceholderBody: {
    az: "Bölmə mövcuddur və sizə təyin edilib, lakin içindəki funksiyalar hələ hazır deyil.",
    ru: "Раздел существует и назначен вам, но его функции ещё не готовы.",
    en: "The module exists and is assigned to you, but what goes inside it is not ready yet.",
  },
  signOut: { az: "Çıxış", ru: "Выйти", en: "Sign out" },

  // ---- Live call page ----
  agentRole: { az: "Rəqəmsal köməkçi", ru: "Цифровой ассистент", en: "Digital assistant" },
  callPipeline: { az: "Rejim", ru: "Режим", en: "Mode" },
  callSpeed: { az: "Danışıq sürəti", ru: "Скорость речи", en: "Speaking speed" },
  callEngineModel: { az: "Model", ru: "Модель", en: "Model" },
  callEngineAgent: { az: "Agent", ru: "Агент", en: "Agent" },
  callHint: {
    az: "Telefon düyməsini basın — Lamiya cavab verəcək. Mikrofonunuza icazə tələb olunacaq.",
    ru: "Нажмите кнопку телефона — Лямия ответит. Понадобится доступ к микрофону.",
    en: "Press the phone button and Lamiya will answer. You will be asked for microphone access.",
  },
  callPressToDial: {
    az: "Zəng etmək üçün düyməni basın",
    ru: "Нажмите кнопку, чтобы позвонить",
    en: "Press the button to call",
  },
  callConnecting: { az: "Qoşulur…", ru: "Соединение…", en: "Connecting…" },
  callInProgress: { az: "Zəng davam edir", ru: "Идёт разговор", en: "Call in progress" },
  callEnded: { az: "Zəng bitdi", ru: "Звонок завершён", en: "Call ended" },
  callMicDenied: {
    az: "Mikrofona icazə verilmədi. Brauzer parametrlərindən icazə verin.",
    ru: "Нет доступа к микрофону. Разрешите доступ в настройках браузера.",
    en: "Microphone access was denied. Allow it in your browser settings.",
  },
  callFailed: {
    az: "Zəng alınmadı. Yenidən cəhd edin.",
    ru: "Звонок не удался. Попробуйте снова.",
    en: "The call did not go through. Please try again.",
  },
  callDial: { az: "Zəng et", ru: "Позвонить", en: "Call" },
  callHangUp: { az: "Zəngi bitir", ru: "Завершить звонок", en: "End call" },

  roleOwner: { az: "Sahibkar", ru: "Владелец", en: "Owner" },
  roleStaff: { az: "İşçi", ru: "Сотрудник", en: "Staff" },
  rolePlatformAdmin: { az: "Platforma admini", ru: "Администратор платформы", en: "Platform admin" },
  roleAgent: { az: "Süni intellekt", ru: "ИИ-агент", en: "AI agent" },

  brandPlatform: { az: "sekretar.az — Platforma", ru: "sekretar.az — Платформа", en: "sekretar.az — Platform" },
  brandGeneric: { az: "Görüş Platforması", ru: "Платформа записи", en: "Appointment platform" },
  signedInAsProductOwner: {
    az: "Məhsul sahibi kimi daxil olub",
    ru: "Вы вошли как владелец продукта",
    en: "Signed in as product owner",
  },

  // ---- Tenant List ----
  tenants: { az: "Müştərilər", ru: "Клиенты", en: "Clients" },
  searchTenants: { az: "Müştəri axtar…", ru: "Поиск клиентов…", en: "Search clients…" },
  createTenant: { az: "+ Müştəri yarat", ru: "+ Создать клиента", en: "+ Create client" },
  colName: { az: "Ad", ru: "Название", en: "Name" },
  colTimezone: { az: "Saat qurşağı", ru: "Часовой пояс", en: "Time zone" },
  colPhoneLine: { az: "Telefon xətti", ru: "Телефонная линия", en: "Phone line" },
  colStatus: { az: "Status", ru: "Статус", en: "Status" },
  colCreated: { az: "Yaradılıb", ru: "Создано", en: "Created" },
  unassigned: { az: "(təyin edilməyib)", ru: "(не назначено)", en: "(unassigned)" },
  statusActive: { az: "Aktiv", ru: "Активен", en: "Active" },
  statusInactive: { az: "Deaktiv", ru: "Неактивен", en: "Inactive" },
  noTenantsYet: {
    az: "Hələ müştəri yoxdur. Başlamaq üçün ilkini yaradın.",
    ru: "Пока нет клиентов. Создайте первого, чтобы начать.",
    en: "No clients yet. Create the first one to get started.",
  },
  rowClickToTenantDetail: {
    az: "Sətrə klikləyin → Müştəri detalları.",
    ru: "Нажмите на строку → Детали клиента.",
    en: "Click a row → client details.",
  },
  failedToLoadTenants: {
    az: "Müştərilər yüklənmədi.",
    ru: "Не удалось загрузить клиентов.",
    en: "Couldn't load clients.",
  },

  // ---- Create Tenant ----
  breadcrumbTenantsCreate: {
    az: "Müştərilər / Müştəri yarat",
    ru: "Клиенты / Создать клиента",
    en: "Clients / Create client",
  },
  businessName: { az: "Biznes adı", ru: "Название бизнеса", en: "Business name" },
  businessNamePlaceholder: {
    az: "məs. Bakı Bərbər Salonu",
    ru: "напр. Баку Барбершоп",
    en: "e.g. Baku Barbershop",
  },
  timezone: { az: "Saat qurşağı", ru: "Часовой пояс", en: "Time zone" },
  phoneLine: { az: "Telefon xətti", ru: "Телефонная линия", en: "Phone line" },
  showCallCosts: { az: "Zəng xərclərini göstər", ru: "Показывать стоимость звонков", en: "Show call costs" },
  showCallCostsExplain: {
    az: "Söndürülübsə, müştəri zənglərin qiymətini görmür. Yalnız demo hesablar üçün.",
    ru: "Если выключено, арендатор не видит стоимость звонков. Только для демо-аккаунтов.",
    en: "Off, and the tenant never sees what a call cost. Demonstration accounts only.",
  },
  phoneLinePlaceholder: {
    az: "Təyin edilməyib — sonra qoşulacaq",
    ru: "Не назначено — подключим позже",
    en: "Unassigned — to be connected later",
  },
  firstOwnerAccount: { az: "İlk sahibkar hesabı", ru: "Первый аккаунт владельца", en: "First owner account" },
  ownerName: { az: "Sahibkarın adı", ru: "Имя владельца", en: "Owner's name" },
  fullName: { az: "Tam ad", ru: "Полное имя", en: "Full name" },
  ownerEmail: { az: "Sahibkarın e-poçtu", ru: "Email владельца", en: "Owner's email" },
  ownerPassword: { az: "Sahibkarın şifrəsi", ru: "Пароль владельца", en: "Owner's password" },
  cancel: { az: "Ləğv et", ru: "Отмена", en: "Cancel" },
  businessNameRequired: {
    az: "Biznes adı tələb olunur.",
    ru: "Название бизнеса обязательно.",
    en: "Business name is required.",
  },
  ownerNameRequired: {
    az: "Sahibkarın adı tələb olunur.",
    ru: "Имя владельца обязательно.",
    en: "Owner's name is required.",
  },
  enterValidEmail: { az: "Düzgün e-poçt daxil edin.", ru: "Введите корректный email.", en: "Enter a valid email." },
  atLeast8Characters: { az: "Ən azı 8 simvol.", ru: "Минимум 8 символов.", en: "At least 8 characters." },

  // ---- Tenant Detail ----
  saveChanges: { az: "Dəyişiklikləri saxla", ru: "Сохранить изменения", en: "Save changes" },
  deactivateTenant: { az: "Müştərini deaktiv et", ru: "Деактивировать клиента", en: "Deactivate client" },
  reactivateTenant: { az: "Müştərini aktivləşdir", ru: "Реактивировать клиента", en: "Reactivate client" },
  backToList: { az: "Siyahıya qayıt", ru: "Назад к списку", en: "Back to list" },
  ownerAccounts: { az: "Hesablar", ru: "Аккаунты", en: "Accounts" },
  noOwnerAccountsYet: {
    az: "Hələ sahibkar hesabı yoxdur.",
    ru: "Пока нет аккаунтов владельца.",
    en: "No owner accounts yet.",
  },
  failedToLoadOwnerAccounts: {
    az: "Sahibkar hesabları yüklənmədi.",
    ru: "Не удалось загрузить аккаунты владельца.",
    en: "Couldn't load owner accounts.",
  },

  // ---- Calendar ----
  newAppointment: { az: "+ Yeni görüş", ru: "+ Новая запись", en: "+ New appointment" },
  viewDay: { az: "Gün", ru: "День", en: "Day" },
  viewWeek: { az: "Həftə", ru: "Неделя", en: "Week" },
  viewMonth: { az: "Ay", ru: "Месяц", en: "Month" },
  today: { az: "Bu gün", ru: "Сегодня", en: "Today" },
  allProviders: { az: "Bütün icraçılar", ru: "Все специалисты", en: "All providers" },
  failedToLoadAppointments: {
    az: "Görüşlər yüklənmədi.",
    ru: "Не удалось загрузить записи.",
    en: "Couldn't load appointments.",
  },
  noAnswerReminder: { az: "cavab yoxdur (xatırlatma)", ru: "нет ответа (напоминание)", en: "no answer (reminder)" },

  // ---- Appointment Panel ----
  editAppointment: { az: "Görüşü redaktə et", ru: "Изменить запись", en: "Edit appointment" },
  clientPhone: { az: "Müştərinin telefonu", ru: "Телефон клиента", en: "Client's phone" },
  clientName: { az: "Müştərinin adı", ru: "Имя клиента", en: "Client's name" },
  service: { az: "Xidmət", ru: "Услуга", en: "Service" },
  provider: { az: "İcraçı", ru: "Специалист", en: "Provider" },
  dateAndTime: { az: "Tarix və vaxt", ru: "Дата и время", en: "Date and time" },
  notes: { az: "Qeydlər", ru: "Заметки", en: "Notes" },
  optional: { az: "İstəyə bağlı", ru: "Необязательно", en: "Optional" },
  save: { az: "Yadda saxla", ru: "Сохранить", en: "Save" },
  cancelAppointment: { az: "Görüşü ləğv et", ru: "Отменить запись", en: "Cancel appointment" },
  confirmCancel: { az: "Ləğvi təsdiqləyin?", ru: "Подтвердить отмену?", en: "Confirm cancellation?" },
  cancelConfirmationNote: {
    az: "Ləğv etmək tətbiq olunmadan əvvəl təsdiq istəyir.",
    ru: "Отмена требует подтверждения перед применением.",
    en: "Cancelling asks for confirmation before it is applied.",
  },
  clientPhoneRequired: {
    az: "Müştərinin telefonu tələb olunur.",
    ru: "Телефон клиента обязателен.",
    en: "Client's phone is required.",
  },
  chooseAProvider: { az: "İcraçı seçin.", ru: "Выберите специалиста.", en: "Choose a provider." },
  chooseAService: { az: "Xidmət seçin.", ru: "Выберите услугу.", en: "Choose a service." },
  chooseDateAndTime: { az: "Tarix və vaxt seçin.", ru: "Выберите дату и время.", en: "Choose a date and time." },

  // ---- Services ----
  services: { az: "Xidmətlər", ru: "Услуги", en: "Services" },
  ownerViewEditable: {
    az: "Sahibkar görünüşü — redaktə edilə bilər",
    ru: "Вид владельца — редактируется",
    en: "Owner view — editable",
  },
  staffViewReadOnly: {
    az: "İşçi görünüşü — yalnız oxumaq üçün",
    ru: "Вид сотрудника — только для чтения",
    en: "Staff view — read-only",
  },
  addService: { az: "+ Xidmət əlavə et", ru: "+ Добавить услугу", en: "+ Add service" },
  colPrice: { az: "Qiymət", ru: "Цена", en: "Price" },
  colDuration: { az: "Təxmini müddət", ru: "Примерная длительность", en: "Approx. duration" },
  edit: { az: "Redaktə et", ru: "Изменить", en: "Edit" },
  remove: { az: "Sil", ru: "Удалить", en: "Delete" },
  noServicesYet: { az: "Hələ xidmət yoxdur.", ru: "Пока нет услуг.", en: "No services yet." },
  failedToLoadServices: {
    az: "Xidmətlər yüklənmədi.",
    ru: "Не удалось загрузить услуги.",
    en: "Couldn't load services.",
  },
  editService: { az: "Xidməti redaktə et", ru: "Изменить услугу", en: "Edit service" },
  name: { az: "Ad", ru: "Название", en: "Name" },
  priceAzn: { az: "Qiymət (AZN)", ru: "Цена (AZN)", en: "Price (AZN)" },
  durationMin: { az: "Müddət (dəq)", ru: "Длительность (мин)", en: "Duration (min)" },
  enterValidPrice: { az: "Düzgün qiymət daxil edin.", ru: "Введите корректную цену.", en: "Enter a valid price." },
  enterValidDuration: {
    az: "Düzgün müddət daxil edin.",
    ru: "Введите корректную длительность.",
    en: "Enter a valid duration.",
  },
  serviceNameRequired: {
    az: "Xidmətin adı tələb olunur.",
    ru: "Название услуги обязательно.",
    en: "Service name is required.",
  },

  // ---- Providers ----
  providers: { az: "İcraçılar", ru: "Специалисты", en: "Providers" },
  addProvider: { az: "+ İcraçı əlavə et", ru: "+ Добавить специалиста", en: "+ Add provider" },
  noProvidersYet: { az: "Hələ icraçı yoxdur.", ru: "Пока нет специалистов.", en: "No providers yet." },
  serviceMatrix: { az: "İcraçı–xidmət uyğunluğu", ru: "Услуги специалистов", en: "Provider–service matrix" },
  serviceMatrixHint: {
    az: "İşarələnmiş xidmətləri icraçı yerinə yetirir. Süni intellekt yalnız uyğun icraçıları təklif edir.",
    ru: "Отмеченные услуги выполняет специалист. ИИ-агент предлагает только подходящих специалистов.",
    en: "A ticked service is one the provider performs. The AI agent only offers providers who can do the job.",
  },
  actionFailed: {
    az: "Əməliyyat alınmadı",
    ru: "Действие не выполнено",
    en: "That did not go through",
  },
  failedToLoadProviders: {
    az: "İcraçılar yüklənmədi.",
    ru: "Не удалось загрузить специалистов.",
    en: "Couldn't load providers.",
  },
  editProvider: { az: "İcraçını redaktə et", ru: "Изменить специалиста", en: "Edit provider" },

  // ---- Admin (tenant self-service) ----
  adminTitle: { az: "İdarəetmə", ru: "Администрирование", en: "Administration" },
  businessDetails: { az: "Biznes məlumatları", ru: "Данные бизнеса", en: "Business details" },
  staffAccounts: { az: "Hesablar", ru: "Аккаунты", en: "Accounts" },
  addStaff: { az: "+ İşçi əlavə et", ru: "+ Добавить сотрудника", en: "+ Add staff member" },
  colEmail: { az: "E-poçt", ru: "Email", en: "Email" },
  colRole: { az: "Rol", ru: "Роль", en: "Role" },
  noStaffAccountsYet: {
    az: "Hələ işçi hesabı yoxdur.",
    ru: "Пока нет аккаунтов сотрудников.",
    en: "No staff accounts yet.",
  },
  editAccount: { az: "Hesabı redaktə et", ru: "Изменить аккаунт", en: "Edit account" },
  resetPassword: { az: "Şifrəni yenilə", ru: "Сбросить пароль", en: "Reset password" },
  newPassword: { az: "Yeni şifrə", ru: "Новый пароль", en: "New password" },
  failedToLoadAccounts: {
    az: "Hesablar yüklənmədi.",
    ru: "Не удалось загрузить аккаунты.",
    en: "Couldn't load accounts.",
  },
  failedToLoadTenant: {
    az: "Biznes məlumatları yüklənmədi.",
    ru: "Не удалось загрузить данные бизнеса.",
    en: "Couldn't load business details.",
  },
  add: { az: "Əlavə et", ru: "Добавить", en: "Add" },
  nameRequired: { az: "Ad tələb olunur.", ru: "Имя обязательно.", en: "Name is required." },

  // ---- Clients ----
  clientsTitle: { az: "Müştərilər", ru: "Клиенты", en: "Clients" },
  addClient: { az: "+ Müştəri əlavə et", ru: "+ Добавить клиента", en: "+ Add client" },
  editClient: { az: "Müştərini redaktə et", ru: "Изменить клиента", en: "Edit client" },
  colAddress: { az: "Ünvan", ru: "Адрес", en: "Address" },
  colPhone: { az: "Telefon", ru: "Телефон", en: "Phone" },
  noClientsYet: { az: "Hələ müştəri yoxdur.", ru: "Пока нет клиентов.", en: "No clients yet." },
  failedToLoadClients: {
    az: "Müştərilər yüklənmədi.",
    ru: "Не удалось загрузить клиентов.",
    en: "Couldn't load clients.",
  },
  phoneNumberRequired: {
    az: "Telefon nömrəsi tələb olunur.",
    ru: "Номер телефона обязателен.",
    en: "Phone number is required.",
  },
  duplicatePhoneNumber: {
    az: "Bu nömrə ilə müştəri artıq mövcuddur.",
    ru: "Клиент с таким номером уже существует.",
    en: "A client with this number already exists.",
  },
  blackList: { az: "Qara siyahıya sal", ru: "В чёрный список", en: "Add to blacklist" },
  undoBlackList: { az: "Qara siyahıdan çıxar", ru: "Убрать из чёрного списка", en: "Remove from blacklist" },
  blackListed: { az: "Qara siyahıda", ru: "В чёрном списке", en: "Blacklisted" },
  blackListReason: { az: "Səbəb (istəyə bağlı)", ru: "Причина (необязательно)", en: "Reason (optional)" },
  blackListNote: {
    az: "Qara siyahıdakı müştəri üçün süni intellekt görüş yazmır.",
    ru: "ИИ-агент не записывает клиентов из чёрного списка.",
    en: "The AI agent does not book appointments for blacklisted clients.",
  },

  // ---- Call Log ----
  callLog: { az: "Zəng jurnalı", ru: "Журнал звонков", en: "Call log" },
  allClassifications: { az: "Bütün növlər", ru: "Все типы", en: "All types" },
  allOutcomes: { az: "Bütün nəticələr", ru: "Все результаты", en: "All outcomes" },
  colDateTime: { az: "Tarix/vaxt", ru: "Дата/время", en: "Date/time" },
  colClient: { az: "Müştəri", ru: "Клиент", en: "Client" },
  colClassification: { az: "Növ", ru: "Тип", en: "Type" },
  colOutcome: { az: "Nəticə", ru: "Результат", en: "Outcome" },
  colDurationShort: { az: "Müddət", ru: "Длительность", en: "Duration" },
  colTurns: { az: "Növbələr", ru: "Реплики", en: "Turns" },
  // "Sual/cavab" — questions the caller asked over answers the agent gave, shown as "4/5".
  colQuestionsAnswers: { az: "Sual/cavab", ru: "Вопр./отв.", en: "Q/A" },
  colPipeline: { az: "Rejim", ru: "Режим", en: "Mode" },
  unknownCaller: { az: "Naməlum zəng edən", ru: "Неизвестный абонент", en: "Unknown caller" },
  allPipelines: { az: "Bütün rejimlər", ru: "Все режимы", en: "All modes" },
  spendByPipeline: { az: "Rejimlər üzrə xərc", ru: "Расходы по режимам", en: "Spend by mode" },
  colCalls: { az: "Zənglər", ru: "Звонки", en: "Calls" },
  colModels: { az: "Modellər", ru: "Модели", en: "Models" },
  colAvgDuration: { az: "Orta müddət", ru: "Средняя длительность", en: "Avg. duration" },
  colCost: { az: "Dəyər", ru: "Стоимость", en: "Cost" },

  // ---- Feedback module ----
  questionnaires: { az: "Sorğular", ru: "Опросы", en: "Questionnaires" },
  questionnaire: { az: "Sorğu", ru: "Опрос", en: "Questionnaire" },
  addQuestionnaire: { az: "Sorğu əlavə et", ru: "Добавить опрос", en: "Add questionnaire" },
  noQuestionnairesYet: { az: "Hələ sorğu yoxdur.", ru: "Опросов пока нет.", en: "No questionnaires yet." },
  questionnaireQuotaReached: {
    az: "Sorğu limitinə çatmısınız. Platforma ilə əlaqə saxlayın.",
    ru: "Достигнут лимит опросов.",
    en: "You have reached your questionnaire limit. Ask the platform to raise it.",
  },
  chooseQuestionnaire: { az: "Sorğu seçin", ru: "Выберите опрос", en: "Choose a questionnaire" },
  allQuestionnaires: { az: "Bütün sorğular", ru: "Все опросы", en: "All questionnaires" },
  needAQuestionnaireFirst: {
    az: "Əvvəlcə sualları olan bir sorğu yaradın.",
    ru: "Сначала создайте опрос с вопросами.",
    en: "Create a questionnaire with questions first.",
  },
  colQuestions: { az: "Suallar", ru: "Вопросы", en: "Questions" },
  colQuestion: { az: "Sual", ru: "Вопрос", en: "Question" },
  addQuestion: { az: "Sual əlavə et", ru: "Добавить вопрос", en: "Add question" },
  editQuestion: { az: "Sualı redaktə et", ru: "Изменить вопрос", en: "Edit question" },
  noQuestionsYet: { az: "Hələ sual yoxdur.", ru: "Вопросов пока нет.", en: "No questions yet." },
  questionTextRequired: { az: "Sual mətni tələb olunur", ru: "Требуется текст", en: "The question needs text" },
  colType: { az: "Növ", ru: "Тип", en: "Type" },
  colOptions: { az: "Variantlar", ru: "Варианты", en: "Options" },
  addOption: { az: "Variant", ru: "Вариант", en: "Option" },
  atLeastTwoOptions: { az: "Ən azı iki variant lazımdır", ru: "Нужно минимум два", en: "At least two options" },
  multipleChoice: { az: "Seçimli", ru: "С вариантами", en: "Multiple choice" },
  openQuestion: { az: "Açıq", ru: "Открытый", en: "Open" },
  yesNoQuestion: { az: "Bəli / Xeyr", ru: "Да / Нет", en: "Yes / No" },
  scaleQuestion: { az: "Bal (1-dən N-ə)", ru: "Шкала (1–N)", en: "Scale (1 to N)" },
  goodAnswer: { az: "Yaxşı cavab hansıdır?", ru: "Какой ответ хороший?", en: "Which answer is the good one?" },
  yesIsGood: { az: "Bəli", ru: "Да", en: "Yes" },
  noIsGood: { az: "Xeyr", ru: "Нет", en: "No" },
  yesNoExplain: {
    az: "Variantlar səsləndirilmir. «Gözləmə uzun oldu?» sualının yaxşı cavabı Xeyr-dir.",
    ru: "Варианты не зачитываются. У вопроса «Долго ждали?» хороший ответ — Нет.",
    en: "The options are not read out. \"Was the wait long?\" is a question whose good answer is No.",
  },
  /** The one question type where the options ARE read aloud, which is the only reason the other
   *  two explanations say they are not. */
  choiceExplain: {
    az: "Variantlar zəngdə səsləndirilir — müştəri onları eşidir. Qısa və aydın yazın.",
    ru: "Варианты зачитываются в звонке — клиент их слышит. Пишите коротко и ясно.",
    en: "The options are read out on the call — the caller hears them. Keep them short and clear.",
  },
  scaleTop: { az: "Şkala", ru: "Шкала", en: "Scale" },
  scaleExplain: {
    az: "Variantlar səsləndirilmir. 1 — 0%, ən yüksək bal — 100%.",
    ru: "Варианты не зачитываются. 1 — это 0%, максимум — 100%.",
    en: "The options are not read out. 1 scores 0% and the top of the scale scores 100%.",
  },
  allowOther: { az: "«Digər» variantı olsun", ru: "Добавить «Другое»", en: "Allow \"Other\"" },
  allowOtherExplain: {
    az: "Müştəri öz cavabını deyə bilər — həm variant, həm dediyi söz yazılır.",
    ru: "Клиент может ответить своими словами — сохраняются и вариант, и слова.",
    en: "The caller can answer in their own words — both the option and what they said are kept.",
  },
  inTheScore: { az: "Balda", ru: "В оценке", en: "In the score" },
  countsTowardScore: { az: "Ümumi bala daxil et", ru: "Учитывать в общей оценке", en: "Count toward the score" },
  countsTowardScoreExplain: {
    az: "«Məmnun qaldınız?» məmnunluqdur, «Servis kitabçası verildi?» faktdır. İkisini bir yerdə ortalasaq, rəqəm iki ayrı səbəbdən dəyişər.",
    ru: "«Довольны?» — это удовлетворённость, «Выдали сервисную книжку?» — факт. Усреднив их вместе, получим число, меняющееся по двум причинам.",
    en: "\"Were you satisfied?\" is satisfaction; \"Were you given a service book?\" is a fact. Averaged together they give a number that moves for two unrelated reasons.",
  },
  newFeedbackCall: { az: "Yeni zəng", ru: "Новый звонок", en: "New call" },
  newFeedbackCallSubtitle: {
    az: "Müştərini seçdiyiniz sorğu ilə zəng edin.",
    ru: "Позвоните клиенту по выбранному опросу.",
    en: "Call a customer with the questionnaire you choose.",
  },
  customerName: { az: "Müştərinin adı", ru: "Имя клиента", en: "Customer name" },
  enterValidPhone: {
    az: "Nömrəni +994(00)000-00-00 formatında yazın",
    ru: "Формат: +994(00)000-00-00",
    en: "Enter the number as +994(00)000-00-00",
  },
  makeCall: { az: "Zəng et", ru: "Позвонить", en: "Make call" },
  hangUp: { az: "Bitir", ru: "Завершить", en: "Hang up" },
  connecting: { az: "Qoşulur…", ru: "Подключение…", en: "Connecting…" },
  callInProgressWith: { az: "{name} ilə danışılır.", ru: "Разговор с {name}.", en: "On a call with {name}." },
  callEndedSeeCalls: {
    az: "Zəng bitdi. Cavabları Zənglər səhifəsində görə bilərsiniz.",
    ru: "Звонок завершён. Ответы — на странице «Звонки».",
    en: "Call ended. The answers are on the Calls page.",
  },
  feedbackCalls: { az: "Zənglər", ru: "Звонки", en: "Calls" },
  noFeedbackCallsYet: { az: "Hələ zəng yoxdur.", ru: "Звонков пока нет.", en: "No calls yet." },
  feedbackStatusCreated: { az: "Növbədə", ru: "В очереди", en: "Queued" },
  feedbackStatusInProgress: { az: "Davam edir", ru: "Идёт", en: "In progress" },
  feedbackStatusCompleted: { az: "Tamamlandı", ru: "Завершён", en: "Completed" },
  feedbackStatusAbandoned: { az: "Yarımçıq", ru: "Прерван", en: "Abandoned" },
  feedbackStatusNeedsHuman: { az: "Operator lazımdır", ru: "Нужен оператор", en: "Needs a person" },
  colAnswered: { az: "Cavablar", ru: "Ответы", en: "Answered" },
  backToCalls: { az: "Zənglərə qayıt", ru: "К звонкам", en: "Back to calls" },
  answers: { az: "Cavablar", ru: "Ответы", en: "Answers" },
  noAnswersRecorded: { az: "Cavab qeydə alınmayıb.", ru: "Ответы не записаны.", en: "No answers recorded." },
  declinedToAnswer: { az: "Cavab vermədi", ru: "Отказался отвечать", en: "Declined to answer" },
  // Named for what it actually is. Only the caller's side is transcribed — the providers do that
  // as part of the session, while transcribing the agent's own voice is a separate bill nothing
  // has asked for — and calling it "the transcript" would have people looking for the other half.
  transcript: { az: "Danışığın mətni", ru: "Расшифровка разговора", en: "The conversation" },
  agentQuality: { az: "Agentin işi", ru: "Работа агента", en: "Agent quality" },
  callsQueued: { az: "Növbədə", ru: "В очереди", en: "Queued" },
  callsStarted: { az: "Başlayan", ru: "Начато", en: "Started" },
  callsCompleted: { az: "Tamamlanan", ru: "Завершено", en: "Completed" },
  callsAbandoned: { az: "Yarımçıq", ru: "Прервано", en: "Abandoned" },
  completionRate: { az: "Tamamlanma", ru: "Доля завершённых", en: "Completion rate" },
  avgDuration: { az: "Orta müddət", ru: "Средняя длительность", en: "Average duration" },
  totalCost: { az: "Ümumi dəyər", ru: "Общая стоимость", en: "Total cost" },
  whereCallersStop: { az: "Harada dayanırlar", ru: "Где останавливаются", en: "Where callers stop" },
  results: { az: "Nəticələr", ru: "Результаты", en: "Results" },
  average: { az: "Orta", ru: "Среднее", en: "Average" },
  answeredN: { az: "{n} cavab", ru: "{n} ответов", en: "{n} answered" },
  declinedN: { az: "{n} imtina", ru: "{n} отказов", en: "{n} declined" },
  basedOnAnswers: { az: "{n} cavaba əsasən", ru: "На основе {n} ответов", en: "Based on {n} answers" },
  satisfactionScore: { az: "Ümumi bal", ru: "Общая оценка", en: "Overall score" },
  vsPreviousPeriod: { az: "əvvəlki dövrə görə", ru: "к прошлому периоду", en: "vs previous period" },
  noScoredQuestions: {
    az: "Heç bir sual ümumi bala daxil edilməyib.",
    ru: "Ни один вопрос не учитывается в общей оценке.",
    en: "No question counts toward the score yet.",
  },
  coverage: { az: "Əhatə", ru: "Охват", en: "Coverage" },
  coverageExplain: {
    az: "Yalnız tam bitmiş sorğular nəticələrə daxil edilir. Yarımçıq qalan sorğu nəticə deyil.",
    ru: "В результаты попадают только завершённые опросы. Незаконченный опрос — не результат.",
    en: "Only completed surveys feed the results. A survey that stopped half way is not half a result.",
  },
  peopleRequested: { az: "Nəzərdə tutulan", ru: "Запланировано", en: "Requested" },
  peopleReached: { az: "Əlaqə quruldu", ru: "Дозвонились", en: "Reached" },
  surveysCompleted: { az: "Tamamlanan", ru: "Завершено", en: "Completed" },
  responseRate: { az: "Cavab faizi", ru: "Доля ответов", en: "Response rate" },
  notReached: { az: "Cavab vermədi", ru: "Не ответили", en: "Not reached" },
  needsAPerson: { az: "Operator lazımdır", ru: "Нужен оператор", en: "Needs a person" },
  attempt: { az: "Cəhd", ru: "Попытка", en: "Attempt" },
  attempts: { az: "Cəhdlər", ru: "Попытки", en: "Attempts" },
  lastAttempt: { az: "Son cəhd", ru: "Последняя попытка", en: "Last attempt" },
  followUp: { az: "İzləmə", ru: "Дозвон", en: "Follow up" },
  followUpSubtitle: {
    az: "Kiminlə hələ danışılmayıb — bir nəfər onlara zəng etməlidir.",
    ru: "С кем ещё не поговорили — кому-то нужно позвонить.",
    en: "Who has not been surveyed yet, and needs a person to ring them.",
  },
  waitingOnAPerson: { az: "Gözləyir", ru: "Ожидают", en: "Waiting on a person" },
  dialsScheduled: { az: "Planlanmış zənglər", ru: "Запланированные звонки", en: "Dials scheduled" },
  nobodyWaiting: { az: "Gözləyən yoxdur.", ru: "Никто не ожидает.", en: "Nobody is waiting." },
  ringAgain: { az: "Yenidən zəng et", ru: "Позвонить снова", en: "Ring again" },
  stopChasing: { az: "Dayandır", ru: "Прекратить", en: "Stop chasing" },
  showNumber: { az: "Nömrəni göstər", ru: "Показать номер", en: "Show number" },
  showNumbers: { az: "Nömrələri göstər", ru: "Показывать номера", en: "Show numbers" },
  allStatuses: { az: "Bütün statuslar", ru: "Все статусы", en: "All statuses" },
  scheduledDialsWaitForTelephony: {
    az: "Avtomatik zənglər telefoniya qoşulana qədər işə düşməyəcək — cəhdlər sayılır, zəng edilmir.",
    ru: "Автодозвон заработает после подключения телефонии — попытки считаются, звонков нет.",
    en: "Automatic dials wait for telephony — attempts are counted, nothing is rung yet.",
  },
  retries: { az: "Təkrar zəng", ru: "Повторы", en: "Retries" },
  retryCount: { az: "Neçə dəfə", ru: "Сколько раз", en: "How many times" },
  retryDelay: { az: "Nə vaxtdan sonra", ru: "Через сколько", en: "After how long" },
  noRetries: { az: "Yoxdur", ru: "Нет", en: "None" },
  retryPolicySummary: { az: "{n} × {m} dəq", ru: "{n} × {m} мин", en: "{n} × {m} min" },
  retriesExplain: {
    az: "Yalnız cavab verməyənlərə. Danışıb yarımçıq qalan zəngə yenidən zəng edilmir — eyni nəticə olardı.",
    ru: "Только тем, кто не ответил. Если разговор был и не удался — повтора нет, результат будет тот же.",
    en: "Only for people who never answered. A call that broke down mid-survey is never redialled — the same agent would fail the same way.",
  },
  outcomePending: { az: "Növbədə", ru: "В очереди", en: "Queued" },
  outcomeNotReached: { az: "Cavab vermədi", ru: "Не ответил", en: "Not reached" },
  outcomeRefused: { az: "İmtina etdi", ru: "Отказался", en: "Declined" },
  outcomeNeedsHuman: { az: "Operator lazımdır", ru: "Нужен оператор", en: "Needs a person" },
  outcomeComplete: { az: "Tamamlandı", ru: "Завершён", en: "Complete" },
  noChoiceQuestions: {
    az: "Bu sorğuda seçimli sual yoxdur.",
    ru: "В этом опросе нет вопросов с вариантами.",
    en: "This questionnaire has no multiple-choice questions.",
  },
  openQuestionsNotCharted: {
    az: "Açıq suallar burada göstərilmir — onları zəngin detallarında oxuyun.",
    ru: "Открытые вопросы здесь не показаны.",
    en: "Open questions are not charted — read them on the call detail page.",
  },
  noDataYet: { az: "Hələ məlumat yoxdur.", ru: "Данных пока нет.", en: "No data yet." },
  lastSevenDays: { az: "Son 7 gün", ru: "Последние 7 дней", en: "Last 7 days" },
  lastThirtyDays: { az: "Son 30 gün", ru: "Последние 30 дней", en: "Last 30 days" },
  allTime: { az: "Bütün vaxt", ru: "За всё время", en: "All time" },
  loading: { az: "Yüklənir…", ru: "Загрузка…", en: "Loading…" },

  colCustomer: { az: "Müştəri", ru: "Клиент", en: "Customer" },
  colOrder: { az: "Sifariş", ru: "Заказ", en: "Order" },
  colAgent: { az: "Agent", ru: "Агент", en: "Agent" },
  navOrderCalls: { az: "Zənglər", ru: "Звонки", en: "Calls" },
  colCostPerMinute: { az: "Dəqiqəyə", ru: "За минуту", en: "Per minute" },
  noCallsMatchFilters: {
    az: "Bu filtrlərə uyğun zəng yoxdur.",
    ru: "Нет звонков, соответствующих фильтрам.",
    en: "No calls match these filters.",
  },
  noCallsYet: { az: "Hələ zəng yoxdur.", ru: "Пока нет звонков.", en: "No calls yet." },
  rowClickToCallDetail: {
    az: "Sətrə klikləyin → cavablar və danışığın mətni.",
    ru: "Нажмите на строку → ответы и расшифровка.",
    en: "Click a row → the answers and the conversation.",
  },
  noTranscriptYet: {
    az: "Danışığın mətni yalnız zəng bitəndən sonra yazılır.",
    ru: "Расшифровка сохраняется только после завершения звонка.",
    en: "The conversation is written down only once the call has ended.",
  },
  failedToLoadCalls: { az: "Zənglər yüklənmədi.", ru: "Не удалось загрузить звонки.", en: "Couldn't load calls." },

  // ---- Call Detail ----
  turnsToResolution: { az: "Həllə qədər növbələr", ru: "Реплик до решения", en: "Turns to resolution" },
  callerQuestions: { az: "Müştəri sualları", ru: "Вопросы клиента", en: "Caller questions" },
  recording: { az: "Yazı", ru: "Запись", en: "Recording" },
  audioPlay: { az: "Oxut", ru: "Воспроизвести", en: "Play" },
  audioPause: { az: "Fasilə ver", ru: "Пауза", en: "Pause" },

  // ---- Call cost ----
  callCost: { az: "Zəngin dəyəri", ru: "Стоимость звонка", en: "Call cost" },
  costPerMinute: { az: "Dəqiqəyə düşən dəyər", ru: "Стоимость за минуту", en: "Cost per minute" },
  costPerAnswer: { az: "Bir cavaba düşən dəyər", ru: "Стоимость за ответ", en: "Cost per answer" },
  agentModel: { az: "Model", ru: "Модель", en: "Model" },
  tokenBreakdown: { az: "Token bölgüsü", ru: "Разбивка токенов", en: "Token breakdown" },
  totalTokens: { az: "Ümumi tokenlər", ru: "Всего токенов", en: "Total tokens" },
  tokensTextIn: { az: "Mətn (giriş)", ru: "Текст (вход)", en: "Text (in)" },
  tokensAudioIn: { az: "Səs (giriş)", ru: "Аудио (вход)", en: "Audio (in)" },
  tokensCachedTextIn: { az: "Keşlənmiş mətn (giriş)", ru: "Кешированный текст (вход)", en: "Cached text (in)" },
  tokensCachedAudioIn: { az: "Keşlənmiş səs (giriş)", ru: "Кешированное аудио (вход)", en: "Cached audio (in)" },
  tokensTextOut: { az: "Mətn (çıxış)", ru: "Текст (выход)", en: "Text (out)" },
  tokensAudioOut: { az: "Səs (çıxış)", ru: "Аудио (выход)", en: "Audio (out)" },
  costNotTracked: {
    az: "Bu zəng dəyər uçotu əlavə edilməzdən əvvəl qeydə alınıb.",
    ru: "Этот звонок записан до того, как был добавлён учёт стоимости.",
    en: "This call was logged before cost tracking was added.",
  },
  backToCallLog: { az: "Zəng jurnalına qayıt", ru: "Назад к журналу звонков", en: "Back to call log" },
  failedToLoadCallDetail: {
    az: "Zəng detalları yüklənmədi.",
    ru: "Не удалось загрузить детали звонка.",
    en: "Couldn't load call details.",
  },

  // ---- Dashboard ----
  rangeWeek: { az: "Bu həftə", ru: "На этой неделе", en: "This week" },
  rangeMonth: { az: "Bu ay", ru: "В этом месяце", en: "This month" },
  totalCalls: { az: "Ümumi zənglər", ru: "Всего звонков", en: "Total calls" },
  totalMinutes: { az: "Ümumi müddət", ru: "Общая длительность", en: "Total time" },
  usage: { az: "İstifadə", ru: "Использование", en: "Usage" },
  byModule: { az: "Modullar üzrə", ru: "По модулям", en: "By module" },
  module: { az: "Modul", ru: "Модуль", en: "Module" },
  howCallsEnded: { az: "Zənglər necə bitdi", ru: "Чем закончились звонки", en: "How calls ended" },
  categoryAnswered: { az: "Cavablandı", ru: "Обработан", en: "Answered" },
  categoryForwarded: { az: "Operatora ötürüldü", ru: "Передан оператору", en: "Forwarded to a person" },
  categoryUnfinished: { az: "Yarımçıq", ru: "Не завершён", en: "Unfinished" },
  categoryNotAnswered: { az: "Cavab verilmədi", ru: "Не ответили", en: "Not answered" },
  // "İcarəçi" is a lessee — a tenant of a building. Right for the code, wrong on screen:
  // these are customers who bought the product, and nobody in the business calls them
  // that out loud.
  // Renamed from "Müştəri paneli". That read as the panel a customer uses — which is what the
  // tenant's own admin page is — when it is the platform's read on how an account is doing.
  tenantDashboard: { az: "Göstəricilər", ru: "Показатели", en: "Metrics" },
  businessType: { az: "Fəaliyyət sahəsi", ru: "Сфера деятельности", en: "Business type" },
  businessTypeNotSet: { az: "Təyin edilməyib", ru: "Не указано", en: "Not set" },
  filterByModules: { az: "Modullara görə", ru: "По модулям", en: "By module" },
  clearFilters: { az: "Filtrləri təmizlə", ru: "Сбросить фильтры", en: "Clear filters" },
  matchingTenants: { az: "Cəm: {n}", ru: "Всего: {n}", en: "Sum: {n}" },
  avgCostPerMinute: { az: "Orta dəqiqə dəyəri", ru: "Средняя цена минуты", en: "Average cost per minute" },
  colDay: { az: "Gün", ru: "День", en: "Day" },
  openingTime: { az: "Açılış", ru: "Открытие", en: "Opens" },
  closingTime: { az: "Bağlanış", ru: "Закрытие", en: "Closes" },
  businessHoursOneSet: {
    az: "İş saatları bütün açıq günlər üçün eynidir. Ayrı-ayrı günləri bağlı təyin edə bilərsiniz.",
    ru: "Часы работы одинаковы для всех рабочих дней. Отдельные дни можно отметить закрытыми.",
    en: "One set of hours for every open day. Individual days can be marked closed.",
  },
  savedNote: { az: "Yadda saxlanıldı.", ru: "Сохранено.", en: "Saved." },
  dateFrom: { az: "Başlanğıc", ru: "С", en: "From" },
  orderResults: { az: "Sifarişlər", ru: "Заказы", en: "Orders" },
  callStatistics: { az: "Zəng statistikası", ru: "Статистика звонков", en: "Call statistics" },
  callsWithOrder: { az: "Sifarişlə bitən zənglər", ru: "Звонки с заказом", en: "Calls with an order" },
  ordersPlaced: { az: "Qeydə alınan sifarişlər", ru: "Оформлено заказов", en: "Orders placed" },
  ordersCancelled: { az: "Ləğv edilən sifarişlər", ru: "Отменено заказов", en: "Orders cancelled" },
  totalOrderValue: { az: "Ümumi məbləğ", ru: "Общая сумма", en: "Total value" },
  averageOrderValue: { az: "Orta sifariş məbləği", ru: "Средняя сумма заказа", en: "Average order" },
  avgOrderingCallDuration: {
    az: "Sifarişlə bitən zənglərin ortalaması",
    ru: "Средняя длительность звонков с заказом",
    en: "Average call that took an order",
  },
  whatWasOrdered: { az: "Nə sifariş edilib", ru: "Что заказывали", en: "What was ordered" },
  colOrders: { az: "Sifariş sayı", ru: "Заказов", en: "Orders" },
  quantitiesArePerUnit: {
    az: "Miqdarlar hər məhsulun öz vahidindədir — sətirlər arasında müqayisə edilmir.",
    ru: "Количества указаны в единицах каждого товара — между строками не сравниваются.",
    en: "Quantities are in each product's own unit, so they are not comparable between rows.",
  },
  dateTo: { az: "Son", ru: "По", en: "To" },
  totalCallMinutes: { az: "Ümumi zəng müddəti", ru: "Общая длительность", en: "Total call time" },
  avgResolvedCallDuration: {
    az: "Həll olunmuş zənglərin ortalaması",
    ru: "Средняя длительность решённых",
    en: "Average resolved call",
  },
  appointmentsMade: { az: "Görüşlərin sayı", ru: "Записей создано", en: "Appointments made" },
  chooseBusinessType: { az: "Sahəni seçin", ru: "Выберите сферу", en: "Choose a type" },
  businessTypeRequired: {
    az: "Fəaliyyət sahəsini seçin",
    ru: "Укажите сферу деятельности",
    en: "Choose a business type",
  },
  allBusinessTypes: { az: "Bütün sahələr", ru: "Все сферы", en: "All types" },
  tenantDetailsSaved: { az: "Yadda saxlanıldı.", ru: "Сохранено.", en: "Saved." },
  tenantDashboardSubtitle: {
    az: "Bütün modullar üzrə zənglər və xərclər.",
    ru: "Звонки и расходы по всем модулям.",
    en: "Calls and cost across every module they hold.",
  },
  // No arrow in the string. The one place it is rendered draws its own, and having both
  // produced "← ← ...".
  backToTenant: { az: "Əsas səhifəyə qayıt", ru: "Вернуться на главную", en: "Back to the main page" },
  couldNotLoad: { az: "Yüklənmədi.", ru: "Не удалось загрузить.", en: "Couldn't load." },
  resolvedByAgent: {
    az: "Süni intellekt tərəfindən həll edilib",
    ru: "Решено ИИ-агентом",
    en: "Resolved by the AI agent",
  },
  escalationRate: { az: "Yönləndirmə nisbəti", ru: "Доля переадресаций", en: "Escalation rate" },
  avgCallDuration: { az: "Orta zəng müddəti", ru: "Средняя длительность звонка", en: "Avg. call duration" },
  callsSuffix: { az: "zəng", ru: "звонков", en: "calls" },
  avgTurnsSuffix: { az: "orta növbə", ru: "среднее число реплик", en: "avg. turns" },
  escalationOutcomes: { az: "Yönləndirmə nəticələri", ru: "Результаты переадресаций", en: "Escalation outcomes" },
  failureBreakdown: { az: "Uğursuzluqların bölgüsü", ru: "Разбивка неудач", en: "Failure breakdown" },
  resolvedByStaff: { az: "İşçi tərəfindən həll edilib", ru: "Решено сотрудником", en: "Resolved by staff" },
  abandonedNoPickup: { az: "Cavabsız qalıb", ru: "Не принят вовремя", en: "Abandoned — not picked up" },
  noCalendarAvailability: {
    az: "Təqvimdə boş vaxt yoxdur",
    ru: "Нет свободного времени в календаре",
    en: "No calendar availability",
  },
  agentLimitation: {
    az: "Süni intellektin imkan məhdudiyyəti",
    ru: "Ограничение возможностей ИИ",
    en: "AI agent limitation",
  },
  appointmentVolume: { az: "Görüşlərin sayı", ru: "Количество записей", en: "Appointment volume" },
  bookedInThisRange: { az: "bu dövrdə qeydə alınıb", ru: "записано за этот период", en: "booked in this range" },
  reminderNoAnswerRate: {
    az: "Xatırlatma zənglərinə cavabsızlıq nisbəti",
    ru: "Доля неотвеченных напоминаний",
    en: "Reminder no-answer rate",
  },
  ofReminderCallsInRange: {
    az: "bu dövrdəki xatırlatma zənglərinin",
    ru: "от напоминаний за этот период",
    en: "of reminder calls in this range",
  },
  failedToLoadDashboard: {
    az: "Göstəricilər yüklənmədi.",
    ru: "Не удалось загрузить показатели.",
    en: "Couldn't load the dashboard.",
  },
  agentSpend: { az: "Süni intellekt xərcləri", ru: "Расходы на ИИ-агента", en: "AI agent spend" },
  totalSpend: { az: "Ümumi xərc", ru: "Общие расходы", en: "Total spend" },
  avgCostPerCall: { az: "Zəngə düşən orta dəyər", ru: "Средняя стоимость звонка", en: "Avg. cost per call" },
  perMinuteSuffix: { az: "dəqiqəyə", ru: "за минуту", en: "per minute" },
  perAnswerSuffix: { az: "bir cavaba", ru: "за ответ", en: "per answer" },
  tokensSuffix: { az: "token", ru: "токенов", en: "tokens" },

  // ---- Language switch ----
  // The control shows "AZ", "RU" and "EN" literally, so it needs no translated label of its own.
  backToHome: { az: "Ana səhifə", ru: "Главная", en: "Home" },

  // ---- Theme switch ----
  theme: { az: "Mövzu", ru: "Тема", en: "Theme" },
  appearance: { az: "Görünüş", ru: "Оформление", en: "Appearance" },
  themeHint: {
    az: "Rəng mövzusu yalnız bu brauzerdə saxlanılır və bütün səhifələrə tətbiq olunur.",
    ru: "Цветовая тема сохраняется только в этом браузере и применяется ко всем страницам.",
    en: "The colour theme is stored in this browser only and applies to every page.",
  },

  // ---- Week calendar grid ----
  dayMon: { az: "B.e", ru: "Пн", en: "Mon" },
  dayTue: { az: "Ç.a", ru: "Вт", en: "Tue" },
  dayWed: { az: "Çər", ru: "Ср", en: "Wed" },
  dayThu: { az: "C.a", ru: "Чт", en: "Thu" },
  dayFri: { az: "Cüm", ru: "Пт", en: "Fri" },
  daySat: { az: "Şən", ru: "Сб", en: "Sat" },
  daySun: { az: "Baz", ru: "Вс", en: "Sun" },

  // ---- Escalation overlay ----
  incomingEscalatedCall: {
    az: "Daxil olan — yönləndirilmiş zəng",
    ru: "Входящий — переадресованный звонок",
    en: "Incoming — escalated call",
  },
  callerLabel: { az: "Zəng edən:", ru: "Звонящий:", en: "Caller:" },
  reasonLabel: { az: "Səbəb:", ru: "Причина:", en: "Reason:" },
  acceptAndConnectMic: {
    az: "Qəbul et və mikrofonu qoş",
    ru: "Принять и подключить микрофон",
    en: "Accept and connect microphone",
  },
  dismiss: { az: "Rədd et", ru: "Отклонить", en: "Dismiss" },
  liveConnected: { az: "Canlı — qoşulub", ru: "В эфире — подключено", en: "Live — connected" },
  callTimeLabel: { az: "Zəng müddəti", ru: "Длительность звонка", en: "Call time" },
  endCall: { az: "Zəngi bitir", ru: "Завершить звонок", en: "End call" },
  missed: { az: "Buraxılmış", ru: "Пропущено", en: "Missed" },
  noOneAcceptedInTime: {
    az: "Vaxtında heç kim qəbul etmədi — Yönləndirilib → cavabsız qalıb kimi qeyd edildi.",
    ru: "Никто не принял звонок вовремя — записано как «переадресовано → без ответа».",
    en: "Nobody accepted in time — logged as escalated → abandoned.",
  },
} satisfies Record<string, Dict>;

export type TranslationKey = keyof typeof translations;

// ---- Enum → display label maps (backend enum names are English identifiers) ----

export const appointmentStatusLabels: Record<string, Dict> = {
  Pending: { az: "Gözləmədə", ru: "Ожидание", en: "Pending" },
  Confirmed: { az: "Təsdiqlənib", ru: "Подтверждено", en: "Confirmed" },
  Cancelled: { az: "Ləğv edilib", ru: "Отменено", en: "Cancelled" },
};

/** Theme ids from theme/themes.ts. */
export const themeLabels: Record<string, Dict> = {
  ledger: { az: "Klassik — açıq", ru: "Классическая — светлая", en: "Classic — light" },
  dark: { az: "Klassik — tünd", ru: "Классическая — тёмная", en: "Classic — dark" },
  forest: { az: "Yaşıl", ru: "Зелёная", en: "Green" },
  graphite: { az: "Tünd boz — sarı", ru: "Тёмно-серая — жёлтая", en: "Dark grey — yellow" },
  ocean: { az: "Mavi", ru: "Синяя", en: "Blue" },
};

export const accountStatusLabels: Record<string, Dict> = {
  Active: { az: "Aktiv", ru: "Активен", en: "Active" },
  Inactive: { az: "Deaktiv", ru: "Неактивен", en: "Inactive" },
};

/** Module names for the admin grant screen. The landing page's moduleXxxTitle keys say the same
 *  things, but they are page copy — this map is keyed by the wire value the API sends, so the
 *  admin screen can render a switch per module without a lookup table of its own. */
export const moduleLabels: Record<string, Dict> = {
  Appointment: { az: "Randevu", ru: "Запись на приём", en: "Appointments" },
  Information: { az: "Məlumat xətti", ru: "Информационная линия", en: "Information line" },
  Reminder: { az: "Xatırlatma", ru: "Напоминания", en: "Reminders" },
  Feedback: { az: "Rəy və məmnuniyyət", ru: "Отзывы и удовлетворённость", en: "Feedback" },
  Order: { az: "Sifariş qəbulu", ru: "Приём заказов", en: "Order taking" },
  Survey: { az: "Sorğu və araşdırma", ru: "Опросы и исследования", en: "Surveys" },
};

/** ⚠ Every member of BUSINESS_TYPES needs a line here. The map is keyed loosely, so a missing
 *  one shows the raw enum name in the picker rather than failing the build — the list is short
 *  enough to check by eye, and businessTypeLabelsAreComplete in the tests does it properly. */
export const businessTypeLabels: Record<string, Dict> = {
  Clinic: { az: "Klinika", ru: "Клиника", en: "Clinic" },
  DentalClinic: { az: "Stomatologiya", ru: "Стоматология", en: "Dental clinic" },
  VetClinic: { az: "Baytarlıq klinikası", ru: "Ветклиника", en: "Vet clinic" },
  Hospital: { az: "Xəstəxana", ru: "Больница", en: "Hospital" },
  Pharmacy: { az: "Aptek", ru: "Аптека", en: "Pharmacy" },
  BeautySalon: { az: "Gözəllik salonu", ru: "Салон красоты", en: "Beauty salon" },
  Barbershop: { az: "Bərbərxana", ru: "Барбершоп", en: "Barbershop" },
  AutoService: { az: "Avtoservis", ru: "Автосервис", en: "Auto service" },
  AutoDealer: { az: "Avtosalon", ru: "Автосалон", en: "Auto dealer" },
  Shop: { az: "Mağaza", ru: "Магазин", en: "Shop" },
  Restaurant: { az: "Restoran", ru: "Ресторан", en: "Restaurant" },
  WaterDelivery: { az: "Su çatdırılması", ru: "Доставка воды", en: "Water delivery" },
  Courier: { az: "Kuryer xidməti", ru: "Курьерская служба", en: "Courier" },
  InternationalCargo: { az: "Beynəlxalq kargo", ru: "Доставка из-за рубежа", en: "International cargo" },
  Other: { az: "Digər", ru: "Другое", en: "Other" },
};

/** ⚠ The appointment module's own outcomes, kept apart from callOutcomeLabels, which names the
 *  shared enum that Orders records. The two are not interchangeable and neither are their
 *  words: an order call is never "təqvimdə yer olmadı". */
export const appointmentCallOutcomeLabels: Record<string, Dict> = {
  Resolved: { az: "Həll olundu", ru: "Решён", en: "Resolved" },
  Forwarded: { az: "Operatora yönləndirildi", ru: "Передан оператору", en: "Forwarded to an operator" },
  Unfinished: { az: "Zəng yarımçıq qaldı", ru: "Звонок не завершён", en: "Call left unfinished" },
  NoAvailability: { az: "Təqvimdə yer olmadı", ru: "Нет места в календаре", en: "No slot available" },
};

export const accountRoleLabels: Record<string, Dict> = {
  PlatformAdmin: { az: "Platforma admini", ru: "Администратор платформы", en: "Platform admin" },
  Owner: { az: "Sahibkar", ru: "Владелец", en: "Owner" },
  Staff: { az: "İşçi", ru: "Сотрудник", en: "Staff" },
  Agent: { az: "Süni intellekt", ru: "ИИ-агент", en: "AI agent" },
};

export const callClassificationLabels: Record<string, Dict> = {
  NewAppointment: { az: "Yeni görüş", ru: "Новая запись", en: "New appointment" },
  UpdateReschedule: { az: "Dəyişiklik/təxirə salma", ru: "Изменение/перенос", en: "Change/reschedule" },
  Cancellation: { az: "Ləğv etmə", ru: "Отмена", en: "Cancellation" },
  ReminderConfirmation: { az: "Xatırlatma təsdiqi", ru: "Подтверждение напоминания", en: "Reminder confirmation" },
  InquiryOther: { az: "Sorğu/digər", ru: "Вопрос/другое", en: "Inquiry/other" },
};

export const callOutcomeLabels: Record<string, Dict> = {
  ResolvedByAgent: {
    az: "Süni intellekt tərəfindən həll edilib",
    ru: "Решено ИИ-агентом",
    en: "Resolved by the AI agent",
  },
  EscalatedResolvedByStaff: {
    az: "Yönləndirilib → işçi həll edib",
    ru: "Переадресовано → решено сотрудником",
    en: "Escalated → resolved by staff",
  },
  EscalatedAbandoned: {
    az: "Yönləndirilib → cavabsız qalıb",
    ru: "Переадресовано → без ответа",
    en: "Escalated → abandoned",
  },
  FailedNoAvailability: {
    az: "Uğursuz — boş vaxt yoxdur",
    ru: "Неудача — нет свободного времени",
    en: "Failed — no availability",
  },
  FailedAgentLimitation: {
    az: "Uğursuz — süni intellektin imkanı çatmayıb",
    ru: "Неудача — ограничение ИИ",
    en: "Failed — AI agent limitation",
  },
  NoAnswer: { az: "Cavab yoxdur", ru: "Нет ответа", en: "No answer" },
};

export const dayOfWeekLabels: Record<string, Dict> = {
  Monday: { az: "Bazar ertəsi", ru: "Понедельник", en: "Monday" },
  Tuesday: { az: "Çərşənbə axşamı", ru: "Вторник", en: "Tuesday" },
  Wednesday: { az: "Çərşənbə", ru: "Среда", en: "Wednesday" },
  Thursday: { az: "Cümə axşamı", ru: "Четверг", en: "Thursday" },
  Friday: { az: "Cümə", ru: "Пятница", en: "Friday" },
  Saturday: { az: "Şənbə", ru: "Суббота", en: "Saturday" },
  Sunday: { az: "Bazar", ru: "Воскресенье", en: "Sunday" },
};
export const orderStatusLabels: Record<string, Dict> = {
  Placed: { az: "Qəbul edilib", ru: "Принят", en: "Placed" },
  Delivered: { az: "Çatdırılıb", ru: "Доставлен", en: "Delivered" },
  Cancelled: { az: "Ləğv edilib", ru: "Отменён", en: "Cancelled" },
};

export function translateEnum(map: Record<string, Dict>, value: string, language: Language): string {
  return map[value]?.[language] ?? value;
}
