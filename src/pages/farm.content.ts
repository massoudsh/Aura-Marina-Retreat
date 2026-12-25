import type { Locale } from '@/types';

export type Localized = Record<Locale, string>;
export type FarmItem = { title: Localized; detail: Localized };

export const farmZones: (FarmItem & { id: string; area: number; color: string; image: string; imageAlt: Localized })[] = [
  { id: 'arrival', area: 300, color: 'bg-[#a67c52]', image: '/assets/images/farm-zone-arrival.webp',
    imageAlt: { en: 'The farm’s guest gate with a tiled roof and wooden double doors.', es: 'Portón de visitantes de la granja con tejado de teja y doble hoja de madera.', fa: 'دروازهٔ مهمانان مزرعه با سقف سفالی و دو لنگهٔ چوبی.' },
    title: { en: 'Arrival court & welcome gate', es: 'Patio de llegada y portón de bienvenida', fa: 'حیاط ورودی و دروازهٔ خوشامد' },
    detail: { en: 'A shaded forecourt inside the guest gate, shaped by the Andalusian patio: drop-off, a level path, a handwashing point and a welcome board with the day’s map. The family’s own drive stays separate.', es: 'Un zaguán sombreado tras el portón de visitantes, inspirado en el patio andaluz: llegada, camino llano, lavamanos y panel de bienvenida con el mapa del día. La entrada de la familia queda separada.', fa: 'حیاطی سایه‌دار پشت دروازهٔ مهمانان، به شیوهٔ حیاط اندلسی: محل پیاده‌شدن، مسیر هموار، محل شست‌وشوی دست و تابلوی خوشامد با نقشهٔ روز. مسیر ورود خانواده جدا می‌ماند.' } },
  { id: 'orchard', area: 1200, color: 'bg-[#526247]', image: '/assets/images/farm-zone-orchard.webp',
    imageAlt: { en: 'Rows of orchard trees on gently sloping ground.', es: 'Hileras de árboles frutales en una ladera suave.', fa: 'ردیف‌های درختان باغ روی زمینی با شیب ملایم.' },
    title: { en: 'Orchard sanctuary', es: 'Santuario del huerto frutal', fa: 'باغستان آرام' },
    detail: { en: 'A walked-through orchard of pomegranate, fig, olive and citrus — the fruit trees of the Iranian garden chosen for dry-climate resilience — with drip irrigation, mulched paths and pollinator strips.', es: 'Un huerto transitable de granados, higueras, olivos y cítricos —los frutales del jardín persa elegidos por su resistencia a la sequía— con riego por goteo, caminos acolchados y franjas para polinizadores.', fa: 'باغستانی قابل قدم‌زدن از انار، انجیر، زیتون و مرکبات — درختان میوهٔ باغ ایرانی که برای تاب‌آوری در اقلیم کم‌آب انتخاب شده‌اند — با آبیاری قطره‌ای، مسیرهای پوشیده از مالچ و نوارهای گل برای گرده‌افشان‌ها.' } },
  { id: 'garden', area: 700, color: 'bg-[#718052]', image: '/assets/images/farm-zone-garden.webp',
    imageAlt: { en: 'Terraced vegetable beds with rows of greens and herbs.', es: 'Bancales de hortalizas con hileras de verduras y aromáticas.', fa: 'کرت‌های سبزی‌کاری با ردیف‌هایی از سبزیجات و گیاهان معطر.' },
    title: { en: 'Four-quarter kitchen garden', es: 'Huerto de cuatro cuadrantes', fa: 'باغچهٔ چهاربخشی سبزی' },
    detail: { en: 'The chaharbagh idea translated into a French potager: four planted quarters around a small watering channel, rotating vegetables and herbs, a seed nursery and a picking path for the table.', es: 'La idea del chaharbagh llevada a un potager francés: cuatro cuadrantes cultivados en torno a un canal de riego, hortalizas y aromáticas en rotación, semillero y senda de recolección para la mesa.', fa: 'ایدهٔ چهارباغ در قالب باغچهٔ سبزی فرانسوی: چهار بخش کِشت‌شده گرد یک جویچهٔ آبیاری، سبزی و گیاهان معطر با تناوب کشت، خزانهٔ بذر و مسیر برداشت برای سفرهٔ مزرعه.' } },
  { id: 'table', area: 500, color: 'bg-[#c3a268]', image: '/assets/images/farm-zone-table.webp',
    imageAlt: { en: 'A pergola-shaded pavilion with a long table and chairs.', es: 'Pabellón bajo pérgola con una mesa larga y sillas.', fa: 'پاویونی زیر پرگولا با یک سفرهٔ بلند و صندلی‌ها.' },
    title: { en: 'Farm-table pavilion & open kitchen', es: 'Pabellón de la mesa de la granja y cocina abierta', fa: 'پاویون سفرهٔ مزرعه و آشپزخانهٔ باز' },
    detail: { en: 'A long shared table under a pergola — the Italian agriturismo table and the Persian eyvan in one. Open kitchen, tasting counter, accessible toilets and a covered space for workshops and gentle movement.', es: 'Una mesa larga bajo una pérgola: la mesa del agriturismo italiano y el eyván persa en uno. Cocina abierta, mostrador de degustación, aseos accesibles y espacio cubierto para talleres y movimiento suave.', fa: 'سفرهٔ بلند زیر پرگولا — سفرهٔ آگری‌توریسموی ایتالیایی و ایوان ایرانی در یک قاب. آشپزخانهٔ باز، پیشخوان چشیدن، سرویس بهداشتی دسترس‌پذیر و فضایی سرپوشیده برای کارگاه و حرکات آرام.' } },
  { id: 'hens', area: 300, color: 'bg-[#a56846]', image: '/assets/images/farm-zone-hens.webp',
    imageAlt: { en: 'A fenced poultry yard with a small roofed shelter among trees.', es: 'Corral vallado de aves de corral con un pequeño cobertizo entre árboles.', fa: 'محوطهٔ محصور ماکیان با سرپناهی کوچک در میان درختان.' },
    title: { en: 'Poultry orchard & egg station', es: 'Huerto de aves de corral y puesto de huevos', fa: 'باغِ ماکیان و ایستگاه تخم‌مرغ' },
    detail: { en: 'Free-range poultry rotating under orchard trees, as on an Italian podere. A secure poultry house, staff-only runs, a covered egg-handling and handwashing point, and a viewing window for educational visits.', es: 'Aves de corral camperas que rotan bajo los árboles del huerto, como en un podere italiano. Caseta segura, corrales solo para personal, punto cubierto de manejo de huevos y lavamanos, y ventana de observación para visitas escolares.', fa: 'ماکیانِ آزاد که زیر درختان باغ می‌چرخند، به شیوهٔ پودِرهٔ ایتالیایی. خانهٔ ماکیانِ ایمن، محوطهٔ ویژهٔ کارکنان، نقطهٔ سرپوشیدهٔ نگهداری تخم‌مرغ و شست‌وشوی دست، و پنجرهٔ تماشا برای بازدید آموزشی.' } },
  { id: 'trail', area: 500, color: 'bg-[#90946f]', image: '/assets/images/farm-zone-trail.webp',
    imageAlt: { en: 'A gravel perimeter path bordered by hedges and cypress trees.', es: 'Sendero perimetral de grava entre setos y cipreses.', fa: 'مسیر پیرامونی شنی در کنار پرچین‌ها و درختان سرو.' },
    title: { en: 'Discovery trail & hedgerows', es: 'Sendero de descubrimiento y setos', fa: 'مسیر کشف و پرچین‌های بومی' },
    detail: { en: 'A marked walking loop in the French ferme-pédagogique style: numbered plant and seasonal labels, a cypress-and-hedge screen between guests and working areas, shaded rest stops and safe gate crossings.', es: 'Un recorrido señalizado al estilo de la ferme pédagogique francesa: carteles numerados de plantas y temporadas, pantalla de cipreses y setos entre visitantes y zonas de trabajo, descansos a la sombra y cruces de portón seguros.', fa: 'مسیر پیاده‌روی نشانه‌گذاری‌شده به سبک «فرم پداگوژیک» فرانسه: برچسب‌های شماره‌دار گیاهان و فصل‌ها، دیوار سبز سرو و پرچین میان مهمانان و بخش کاری، استراحتگاه‌های سایه‌دار و گذرگاه‌های ایمن از دروازه‌ها.' } },
  { id: 'water', area: 350, color: 'bg-[#537875]', image: '/assets/images/farm-zone-water.webp',
    imageAlt: { en: 'A round rain-storage tank beside a timber shade pergola.', es: 'Depósito redondo de agua de lluvia junto a una pérgola de madera.', fa: 'مخزن گرد ذخیرهٔ آب باران در کنار پرگولای چوبی سایه‌دار.' },
    title: { en: 'Water court & rain garden', es: 'Patio del agua y jardín de lluvia', fa: 'حیاط آب و باغ باران' },
    detail: { en: 'The heart of the Persian garden: a narrow rill leading from a rain tank and shade pergola to a separate fish pond, kept apart from the plunge pool and the play garden. Tanks store rainwater for irrigation, and pond refills go ahead only if water supply, permits and a dry-season budget confirm it.', es: 'El corazón del jardín persa: un canal estrecho que va del depósito de lluvia y la pérgola de sombra a un estanque de peces independiente, separado de la piscina y del jardín de juego. Los depósitos guardan lluvia para riego; el estanque solo se llena si el suministro, los permisos y el presupuesto de la estación seca lo confirman.', fa: 'قلب باغ ایرانی: جویباری باریک از مخزن آب باران و پرگولای سایه به حوضچهٔ مخصوص ماهی می‌رسد که از استخر و باغ بازی جداست. مخازن، آب باران را برای آبیاری نگه می‌دارند؛ پرکردن حوضچه تنها در صورت تأیید تأمین آب، مجوزها و بودجهٔ فصل خشک انجام می‌شود.' } },
  { id: 'pool', area: 200, color: 'bg-[#387588]', image: '/assets/images/farm-zone-pool.webp',
    imageAlt: { en: 'A rectangular plunge pool with loungers and a safety fence.', es: 'Piscina rectangular con tumbonas y valla de seguridad.', fa: 'استخر مستطیلی کوچک با تخت‌آفتاب و نردهٔ ایمنی.' },
    title: { en: 'Plunge pool & shade deck', es: 'Piscina y terraza de sombra', fa: 'استخر کوچک و عرشهٔ سایه‌دار' },
    detail: { en: 'A small Andalusian alberca for cooling off, fenced and screened from working areas and neighbours, and kept separate from the fish pond and play garden, with loungers, umbrellas and water metered alongside the rest of the farm.', es: 'Una pequeña alberca andaluza para refrescarse, vallada y aislada de las zonas de trabajo y de los vecinos, y separada del estanque de peces y del jardín de juego, con tumbonas, sombrillas y consumo medido junto al resto de la granja.', fa: 'حوضچهٔ کوچک اندلسی برای خنک‌شدن، محصور و جدا از بخش کاری مزرعه و همسایه‌ها و جدا از حوضچهٔ ماهی و باغ بازی، با تخت‌آفتاب و سایبان؛ مصرف آب آن همراه بقیهٔ مزرعه اندازه‌گیری می‌شود.' } },
  { id: 'fire', area: 200, color: 'bg-[#925742]', image: '/assets/images/farm-zone-fire.webp',
    imageAlt: { en: 'A circular paved courtyard with a round fire bowl and curved stone benches.', es: 'Patio circular pavimentado con fogón redondo y bancos curvos de piedra.', fa: 'حیاط دایره‌ای سنگ‌فرش با آتشدان گرد و نیمکت‌های سنگی قوسی.' },
    title: { en: 'Central fire courtyard', es: 'Patio central del fuego', fa: 'حیاط مرکزی آتشدان' },
    detail: { en: 'A circular stone gathering space at the centre of the farm — also carried into the main farm background image — with stepped seating and a contained fire feature: the Spanish patio and the Persian shab-neshini evening, used only under fire rules and seasonal restrictions.', es: 'Un círculo de piedra en el centro de la granja —presente también en la imagen principal de fondo de la granja— con gradas y fogón contenido: el patio español y la velada persa (shab-neshini), solo bajo normativa de fuego y restricciones de temporada.', fa: 'محوطهٔ سنگی دایره‌ای در مرکز مزرعه — که در تصویر اصلی پس‌زمینهٔ مزرعه هم دیده می‌شود — با نشیمن‌های پله‌ای و آتشدان محصور: تلفیق حیاط اسپانیایی و شب‌نشینی ایرانی، که تنها زیر مقررات آتش و محدودیت‌های فصلی استفاده می‌شود.' } },
  { id: 'play', area: 750, color: 'bg-[#8a6a4f]', image: '/assets/images/farm-zone-play.webp',
    imageAlt: { en: 'The walled play garden at dusk with one continuous walkable hedge maze around the fire courtyard and a fenced padel court.', es: 'Jardín de juego amurallado al atardecer con un laberinto de setos continuo y transitable en torno al patio del fuego y una pista de pádel vallada.', fa: 'باغ بازی دیواردار در غروب با هزارتوی پیوستهٔ قابل پیاده‌روی دور حیاط آتشدان و زمین محصور پدل.' },
    title: { en: 'Play garden: padel, one walkable maze, competition rock & volleyball', es: 'Jardín de juego: pádel, un laberinto transitable, roca de competición y voleibol', fa: 'باغ بازی: پدل، هزارتوی پیوسته، صخرهٔ مسابقه‌ای و والیبال' },
    detail: { en: 'A walled garden for a fenced padel court, one continuous walkable hedge maze — connected paths winding around the central fire courtyard, not separate hedge blocks — and a single large competition boulder. A volleyball lawn is planned at the open garden edge; the fish pond stays separate in the water court. Lighting, noise, water use and safety rules need approval before any construction.', es: 'Un jardín amurallado con pista de pádel vallada, un único laberinto de setos continuo y transitable —senderos conectados que rodean el patio central del fuego, no bloques de seto separados— y una sola gran roca de competición. En el borde abierto se prevé una pista de voleibol; el estanque de peces queda aparte, en el patio del agua. Iluminación, ruido, agua y seguridad deben aprobarse antes de construir.', fa: 'باغی محصور برای زمین پدل، یک هزارتوی پیوسته و قابل پیاده‌روی — با مسیرهای به‌هم‌پیوسته که دور حیاط مرکزی آتشدان می‌پیچند، نه تکه‌های جدا از هم — و یک صخرهٔ بزرگ مسابقه‌ای. زمین والیبال در حاشیهٔ باز باغ پیش‌بینی شده و حوضچهٔ ماهی جداگانه در حیاط آب می‌ماند. نورپردازی، سروصدا، مصرف آب و مقررات ایمنی پیش از هر ساخت‌وسازی باید تأیید شود.' } },
];

export const farmArea = farmZones.reduce((total, zone) => total + zone.area, 0);
export const farmLinks = {
  en: { home: '/en', book: '/en/book' },
  es: { home: '/es', book: '/es/reservar' },
  fa: { home: '/fa', book: '/fa/رزرو' },
} satisfies Record<Locale, { home: string; book: string }>;

export const farmCopy = {
  label: { en: 'Heaven Flow · Family farm retreat', es: 'Heaven Flow · Retiro en una granja familiar', fa: 'هیون فلو · خلوتگاه مزرعهٔ خانوادگی' },
  title: { en: 'A slower day on our family farm.', es: 'Un día sin prisas en nuestra granja familiar.', fa: 'روزی آرام در مزرعهٔ خانوادگی ما' },
  intro: { en: 'We’re re-planning our half-hectare family farm as a working agritourism garden. A walled arrival court, a pomegranate-and-olive orchard, a four-quarter kitchen garden and a long farm table — lessons from Spain, Italy, France and Iran — sit beside a play garden with one continuous walkable hedge maze, a large competition boulder and a padel court.', es: 'Replanteamos nuestra granja familiar de media hectárea como un jardín agroturístico productivo. Un patio de llegada amurallado, un huerto de granados y olivos, una huerta de cuatro cuadrantes y una mesa larga —aprendizajes de España, Italia, Francia e Irán— conviven con un jardín de juego con un laberinto de setos continuo y transitable, una gran roca de competición y una pista de pádel.', fa: 'مزرعهٔ نیم‌هکتاری خانواده‌مان را از نو به‌عنوان یک باغ کشاورزی‌ـ‌گردشگری فعال بازطراحی می‌کنیم: حیاط ورودی دیواردار، باغستان انار و زیتون، باغچهٔ چهاربخشی سبزی و سفرهٔ بلند مزرعه — برگرفته از تجربهٔ اسپانیا، ایتالیا، فرانسه و ایران — کنار باغ بازی با یک هزارتوی پیوستهٔ قابل پیاده‌روی، یک صخرهٔ بزرگ مسابقه‌ای و زمین پدل قرار می‌گیرند.' },
  status: { en: 'Concept stage · No dates on sale', es: 'En proyecto · Sin fechas a la venta', fa: 'در مرحلهٔ طراحی · بدون فروش بلیت' },
  imageNote: { en: 'Garden inspiration, not a photo of the farm.', es: 'Inspiración de jardín, no es una foto de la granja.', fa: 'نمای الهام‌بخش باغ؛ عکس مزرعه نیست.' },
  plan: { en: 'The farm plan', es: 'El plan de la granja', fa: 'طرح مزرعه' },
  planTitle: { en: 'Ten spaces, one working farm', es: 'Diez espacios, una granja productiva', fa: 'ده فضا، یک مزرعهٔ فعال' },
  planNote: { en: 'Indicative land allocation from the design study, not a site survey. Access, water, soil, existing structures and required setbacks will shape the final plan.', es: 'Reparto orientativo del estudio de diseño, no un levantamiento del terreno. El acceso, el agua, el suelo, las construcciones existentes y las distancias obligatorias definirán el plan final.', fa: 'تقسیم‌بندی پیشنهادی برآمده از مطالعهٔ طراحی است، نه نقشه‌برداری زمین. راه دسترسی، آب، خاک، بناهای موجود و حریم‌های قانونی طرح نهایی را تعیین می‌کنند.' },
  day: { en: 'A day on the farm', es: 'Un día en la granja', fa: 'یک روز در مزرعه' },
  phases: { en: 'How we’ll start', es: 'Cómo empezaremos', fa: 'از کجا شروع می‌کنیم' },
  enquiry: { en: 'Ask about the farm', es: 'Consulta sobre la granja', fa: 'پرس‌وجو دربارهٔ مزرعه' },
  enquiryNote: { en: 'Tell us how you’d like to visit. This is an enquiry, not a reservation or payment.', es: 'Cuéntanos cómo te gustaría visitarnos. Es una consulta, no una reserva ni un pago.', fa: 'بگویید چه بازدیدی در نظر دارید. این پیام صرفاً پرس‌وجو است، نه رزرو یا پرداخت.' },
} satisfies Record<string, Localized>;

export const farmDay: FarmItem[] = [
  { title: { en: 'Arrive & slow down', es: 'Llegar y bajar el ritmo', fa: 'رسیدن و آرام گرفتن' }, detail: { en: 'Step through the guest gate into the shaded arrival court for tea and an optional gentle movement session.', es: 'Entra por el portón de visitantes al patio sombreado de llegada para tomar té y una sesión opcional de movimiento suave.', fa: 'از دروازهٔ مهمانان به حیاط سایه‌دار ورودی بیایید؛ چای و در صورت تمایل یک جلسهٔ حرکات آرام در انتظار شماست.' } },
  { title: { en: 'Walk the growing loop', es: 'Recorrer los cultivos', fa: 'قدم‌زدن میان کشتزارها' }, detail: { en: 'Follow the labelled discovery trail through the four-quarter garden and orchard; working animal areas stay staff-only.', es: 'Recorre el sendero señalizado por los cuatro cuadrantes y el huerto; las zonas de animales quedan reservadas al personal.', fa: 'مسیر نشانه‌گذاری‌شده را میان باغچهٔ چهاربخشی و باغستان دنبال کنید؛ ورود به محل نگهداری جانوران فقط برای کارکنان است.' } },
  { title: { en: 'Share the harvest', es: 'Compartir la cosecha', fa: 'نشستن کنار سفرهٔ برداشت' }, detail: { en: 'Sit down at the long farm table, using farm produce when available and named local suppliers to fill gaps.', es: 'Siéntate a la mesa larga con productos de la granja cuando los haya y proveedores locales identificados en su defecto.', fa: 'پای سفرهٔ بلند مزرعه بنشینید؛ از محصولات مزرعه در زمان برداشت و از تولیدکنندگان محلی شناخته‌شده در زمان کمبود استفاده می‌شود.' } },
];

export type FarmPhaseStatus = 'now' | 'next' | 'conditional';
export type FarmPhase = {
  id: string;
  number: string;
  status: FarmPhaseStatus;
  window: Localized;
  title: Localized;
  summary: Localized;
  scope: FarmItem[];
  gate: Localized;
};

export const farmPhases: FarmPhase[] = [
  {
    id: 'phase-1', number: '01', status: 'now',
    window: { en: 'Months 0–12 · planted in the first six, proved over the first dry summer', es: 'Meses 0–12 · plantado en los seis primeros, probado en el primer verano seco', fa: 'ماه‌های ۰ تا ۱۲ · کاشت در شش ماه نخست، محک در نخستین تابستان خشک' },
    title: { en: 'Survey, water & planting', es: 'Estudio, agua y plantación', fa: 'بررسی زمین، آب و کاشت' },
    summary: { en: 'The working farm comes first: test before digging, secure the dry-season water, and plant an orchard and kitchen garden that can carry the first summer on stored rain.', es: 'Primero la granja productiva: analizar antes de excavar, asegurar el agua de la época seca y plantar un huerto y una huerta capaces de pasar el primer verano con agua de lluvia almacenada.', fa: 'اول خودِ مزرعهٔ فعال: پیش از هر بیل‌زدن آزمایش کن، آب فصل خشک را تأمین کن و باغستان و باغچه‌ای بکار که تابستان اول را با آب بارانِ ذخیره‌شده سر کنند.' },
    scope: [
      { title: { en: 'Survey & lab tests', es: 'Levantamiento y análisis', fa: 'نقشه‌برداری و آزمایش‌ها' }, detail: { en: 'Boundaries, levels, drainage and existing trees, plus three soil samples and one water sample before any input.', es: 'Límites, niveles, drenaje y árboles existentes, más tres muestras de suelo y una de agua antes de aportar nada.', fa: 'مرزها، تراز، زهکشی و درختان موجود، به‌همراه سه نمونهٔ خاک و یک نمونهٔ آب پیش از افزودن هر نهاده.' } },
      { title: { en: 'Water & four drip zones', es: 'Agua y cuatro zonas de goteo', fa: 'آب و چهار ناحیهٔ قطره‌ای' }, detail: { en: 'Roof capture, two 10 m³ tanks, pump, filter, meters and four automated zones for orchard, garden and nursery.', es: 'Recogida de cubierta, dos depósitos de 10 m³, bomba, filtro, contadores y cuatro zonas automáticas para huerto, huerta y semillero.', fa: 'جمع‌آوری از بام، دو مخزن ۱۰ مترمکعبی، پمپ، فیلتر، کنتور و چهار ناحیهٔ خودکار برای باغستان، باغچه و خزانه.' } },
      { title: { en: 'Orchard, garden & compost', es: 'Huerto, huerta y compost', fa: 'باغستان، باغچه و کمپوست' }, detail: { en: '60 fruit trees, 16 raised beds in four quarters, a shade nursery, three compost bays and pollinator strips.', es: '60 árboles frutales, 16 bancales en cuatro cuadrantes, semillero de sombra, tres bancales de compost y franjas para polinizadores.', fa: '۶۰ درخت مثمر، ۱۶ کرت در چهار بخش، خزانهٔ سایه‌دار، سه حجرهٔ کمپوست و نوارهای گل برای گرده‌افشان‌ها.' } },
      { title: { en: 'Staff access & records', es: 'Acceso del personal y registros', fa: 'دسترسی کارکنان و سوابق' }, detail: { en: 'A 1.2 m service track, a locked enclosure, a handwash point, safety kit and weekly irrigation and input logs.', es: 'Pista de servicio de 1,2 m, recinto cerrado, lavamanos, botiquín y registros semanales de riego y consumos.', fa: 'مسیر خدماتی ۱٫۲ متری، محوطهٔ قفل‌دار، محل شست‌وشوی دست، جعبهٔ کمک‌های اولیه و دفترچه‌های هفتگی آبیاری و نهاده‌ها.' } },
    ],
    gate: { en: 'Exit gate: water budget signed and metered; 60 trees and 16 beds in the ground; four zones commissioned; at least 90% survival after one summer; family sign-off.', es: 'Puerta de salida: presupuesto de agua firmado y medido; 60 árboles y 16 bancales plantados; cuatro zonas en marcha; al menos 90% de supervivencia tras un verano; visto bueno de la familia.', fa: 'دروازهٔ عبور: بودجهٔ آب امضا و اندازه‌گیری‌شده؛ ۶۰ درخت و ۱۶ کرت کاشته‌شده؛ چهار ناحیه راه‌اندازی‌شده؛ دست‌کم ۹۰٪ زنده‌مانی پس از یک تابستان؛ و تأیید خانواده.' },
  },
  {
    id: 'phase-2', number: '02', status: 'next',
    window: { en: 'Only after the first dry summer · months 12–24', es: 'Solo tras el primer verano seco · meses 12–24', fa: 'فقط پس از نخستین تابستان خشک · ماه‌های ۱۲ تا ۲۴' },
    title: { en: 'Arrival court, poultry & small day visits', es: 'Patio de llegada, aves de corral y pequeñas visitas de día', fa: 'حیاط ورودی، ماکیان و بازدیدهای کوچک روزانه' },
    summary: { en: 'Open the farm a little at a time. Guests arrive through their own gate, see real work in progress, and are hosted in small groups only when the paperwork and the day-to-day routine both hold.', es: 'Abrir la granja poco a poco. Los visitantes entran por su propio portón, ven el trabajo real y se atienden en grupos pequeños solo cuando el papeleo y la rutina diaria se sostienen.', fa: 'مزرعه را ذره‌ذره باز می‌کنیم. مهمان از دروازهٔ خودش وارد می‌شود، کار واقعی مزرعه را می‌بیند و فقط زمانی در گروه‌های کوچک میزبانی می‌شود که هم مجوزها و هم روال روزمره سرِ جای خود باشند.' },
    scope: [
      { title: { en: 'Guest gate & arrival court (300 m²)', es: 'Portón y patio de llegada (300 m²)', fa: 'دروازه و حیاط ورودی (۳۰۰ مترمربع)' }, detail: { en: 'Welcome gate, drop-off, a level accessible path, handwash point and the day’s map board; no vehicles past this point.', es: 'Portón de bienvenida, llegada, camino llano y accesible, lavamanos y panel del mapa del día; sin vehículos más allá.', fa: 'دروازهٔ خوشامد، محل پیاده‌شدن، مسیر هموار و دسترس‌پذیر، محل شست‌وشوی دست و تابلوی نقشهٔ روز؛ خودرو از این نقطه به بعد وارد نمی‌شود.' } },
      { title: { en: 'Poultry orchard & egg station (300 m²)', es: 'Huerto de aves y puesto de huevos (300 m²)', fa: 'باغ ماکیان و ایستگاه تخم‌مرغ (۳۰۰ مترمربع)' }, detail: { en: 'Secure poultry house, staff-only runs and a covered egg-handling and handwash point — built only after the care, veterinary and waste plans are written.', es: 'Caseta segura, corrales solo para personal y punto cubierto de manejo de huevos y lavamanos, solo tras redactar los planes de cuidado, veterinaria y residuos.', fa: 'خانهٔ ایمن ماکیان، محوطهٔ ویژهٔ کارکنان و نقطهٔ سرپوشیدهٔ نگهداری تخم‌مرغ و شست‌وشوی دست — فقط پس از نوشتن برنامهٔ مراقبت، دامپزشکی و پسماند.' } },
      { title: { en: 'Discovery trail & labels (500 m²)', es: 'Sendero de descubrimiento y carteles (500 m²)', fa: 'مسیر کشف و برچسب‌ها (۵۰۰ مترمربع)' }, detail: { en: 'The labelled walking loop, cypress-and-hedge screen between guests and working areas, shaded rest stops and safe gate crossings.', es: 'El recorrido señalizado, pantalla de cipreses y setos entre visitantes y zonas de trabajo, descansos a la sombra y cruces de portón seguros.', fa: 'مسیر پیاده‌روی نشانه‌دار، دیوار سبز سرو و پرچین میان مهمان و بخش کاری، استراحتگاه‌های سایه‌دار و گذرگاه‌های ایمن از دروازه‌ها.' } },
      { title: { en: 'Small day visits', es: 'Pequeñas visitas de día', fa: 'بازدیدهای کوچک روزانه' }, detail: { en: 'Invitation-only groups once access, sanitation, food service and emergency plans are approved; accessible toilets and a licensed kitchen or named local partners before meals are served.', es: 'Grupos solo por invitación cuando estén aprobados accesos, saneamiento, servicio de comidas y emergencias; aseos accesibles y cocina autorizada o socios locales identificados antes de servir.', fa: 'گروه‌های دعوتی، فقط پس از تأیید دسترسی، بهداشت، پذیرایی و طرح اضطراری؛ سرویس دسترس‌پذیر و آشپزخانهٔ مجاز یا همکاران محلی شناخته‌شده، پیش از سرو غذا.' } },
    ],
    gate: { en: 'Exit gate: approvals in hand; three invitation-only test days reviewed for staffing, water use and site impact before any more dates open.', es: 'Puerta de salida: permisos en mano; tres días de prueba por invitación evaluados en personal, consumo de agua e impacto antes de abrir más fechas.', fa: 'دروازهٔ عبور: مجوزها در دست؛ سه روز آزمایشیِ دعوتی از نظر نیروی انسانی، مصرف آب و اثر بر مزرعه بازبینی شود، پیش از باز کردن روزهای بیشتر.' },
  },
  {
    id: 'phase-3', number: '03', status: 'conditional',
    window: { en: 'Only if water, noise, fire & safety reviews pass', es: 'Solo si pasan las revisiones de agua, ruido, fuego y seguridad', fa: 'فقط در صورت عبور از بررسی‌های آب، سروصدا، آتش و ایمنی' },
    title: { en: 'Pavilion, water court & play garden — only if approved', es: 'Pabellón, patio del agua y jardín de juego solo con aprobación', fa: 'پاویون، حیاط آب و باغ بازی، فقط در صورت تأیید' },
    summary: { en: 'The amenities are considered last and one by one. Each line below is a separate decision: if its test fails, that item pauses or drops while the farm and Phase 2 visits carry on.', es: 'Los equipamientos se estudian al final y uno a uno. Cada línea es una decisión aparte: si su revisión falla, ese punto se aplaza o se descarta mientras la granja y las visitas de la fase 2 siguen.', fa: 'امکانات رفاهی آخر از همه و یکی‌یکی بررسی می‌شوند. هر بند جداگانه تصمیم‌گیری می‌شود: اگر بررسی‌اش رد شود، همان بند متوقف یا حذف می‌شود و مزرعه و بازدیدهای فاز ۲ به کار خود ادامه می‌دهند.' },
    scope: [
      { title: { en: 'Farm-table pavilion & open kitchen (500 m²)', es: 'Pabellón de la mesa y cocina abierta (500 m²)', fa: 'پاویون سفرهٔ مزرعه و آشپزخانهٔ باز (۵۰۰ مترمربع)' }, detail: { en: 'Long table under a pergola, open kitchen and tasting counter, accessible toilets and a covered workshop space — the Persian eyvan and Italian agriturismo table in one.', es: 'Mesa larga bajo pérgola, cocina abierta y mostrador de cata, aseos accesibles y espacio cubierto de taller: el eyván persa y la mesa del agriturismo italiano en uno.', fa: 'سفرهٔ بلند زیر پرگولا، آشپزخانهٔ باز و پیشخوان چشیدن، سرویس دسترس‌پذیر و فضای سرپوشیدهٔ کارگاه — ایوان ایرانی و سفرهٔ آگری‌توریسموی ایتالیایی یک‌جا.' } },
      { title: { en: 'Water court & fish pond (350 m²)', es: 'Patio del agua y estanque de peces (350 m²)', fa: 'حیاط آب و حوضچهٔ ماهی (۳۵۰ مترمربع)' }, detail: { en: 'A narrow rill from the rain tank and shade pergola to a separate fish pond, kept apart from the pool and play garden; refills only if supply, permits and the dry-season budget confirm it.', es: 'Canal estrecho del depósito de lluvia y la pérgola al estanque de peces independiente, separado de la piscina y del jardín de juego; se llena solo si suministro, permisos y presupuesto de la época seca lo confirman.', fa: 'جویباری باریک از مخزن آب باران و پرگولای سایه تا حوضچهٔ جداگانهٔ ماهی، جدا از استخر و باغ بازی؛ پرکردنش تنها با تأیید تأمین آب، مجوزها و بودجهٔ فصل خشک.' } },
      { title: { en: 'Play garden (750 m²)', es: 'Jardín de juego (750 m²)', fa: 'باغ بازی (۷۵۰ مترمربع)' }, detail: { en: 'Fenced padel court, one continuous walkable hedge maze around the fire courtyard, one competition boulder and a planned volleyball lawn — each subject to noise, lighting, water and safety review.', es: 'Pista de pádel vallada, un laberinto de setos continuo y transitable en torno al patio del fogón, una roca de competición y una pista de voleibol prevista, cada punto sujeto a revisión de ruido, luz, agua y seguridad.', fa: 'زمین محصور پدل، یک هزارتوی پیوسته و قابل پیاده‌روی از پرچین دور حیاط آتشدان، یک صخرهٔ مسابقه‌ای و زمین والیبال پیشنهادی — هر کدام مشروط به بررسی سروصدا، نورپردازی، آب و ایمنی.' } },
      { title: { en: 'Fire courtyard & plunge pool (200 m² each)', es: 'Patio del fuego y piscina (200 m² cada uno)', fa: 'حیاط آتشدان و استخر کوچک (هر یک ۲۰۰ مترمربع)' }, detail: { en: 'A circular stone fire court used only under fire rules and seasonal restrictions, and a fenced alberca metered separately; both screened from neighbours and the family home.', es: 'Patio circular de piedra con fogón, solo bajo normativa y restricciones de temporada, y una alberca vallada con contador aparte; ambos aislados de vecinos y de la casa familiar.', fa: 'حیاط سنگی دایره‌ای آتشدان که تنها زیر مقررات آتش و محدودیت‌های فصلی استفاده می‌شود، و حوضچه‌ای محصور با کنتور جدا؛ هر دو جدا از همسایه‌ها و خانهٔ خانواده.' } },
    ],
    gate: { en: 'Exit gate: each item is approved on its own review. Funding, permits and the dry-season water budget must all still hold before anything is built.', es: 'Puerta de salida: cada punto se aprueba con su propia revisión. Financiación, permisos y presupuesto de agua de la época seca deben seguir en pie antes de construir nada.', fa: 'دروازهٔ عبور: هر بند با بررسی خودش تأیید می‌شود. بودجه، مجوزها و آب فصل خشک باید همچنان جواب بدهند، پیش از آنکه چیزی ساخته شود.' },
  },
];

export const farmPhaseCopy = {
  label: { en: 'Development plan', es: 'Plan de desarrollo', fa: 'برنامهٔ توسعه' },
  title: { en: 'Three phases, one gate at a time', es: 'Tres fases, una puerta cada vez', fa: 'سه فاز، هر بار از یک دروازه' },
  intro: {
    en: 'We build in the order that earns its keep: prove the soil and water, plant and learn for a season, then invite guests — and only then weigh the amenities. Each phase has a written exit gate; if it is not met, the next phase waits.',
    es: 'Construimos en el orden que se gana su sitio: comprobar suelo y agua, plantar y aprender una temporada, invitar después a los visitantes y solo entonces valorar los equipamientos. Cada fase tiene una puerta de salida escrita; si no se cumple, la siguiente espera.',
    fa: 'به همان ترتیبی می‌سازیم که هزینه‌اش را دربیاورد: خاک و آب را ثابت کن، بکار و یک فصل یاد بگیر، بعد مهمان را دعوت کن و تنها آن‌وقت به امکانات فکر کن. هر فاز یک دروازهٔ عبورِ نوشته‌شده دارد؛ اگر برآورده نشود، فاز بعدی منتظر می‌ماند.',
  },
  phaseLabel: { en: 'Phase', es: 'Fase', fa: 'فاز' },
  scopeLabel: { en: 'What this phase builds', es: 'Qué construye esta fase', fa: 'این فاز چه می‌سازد' },
  gateLabel: { en: 'Exit gate', es: 'Puerta de salida', fa: 'دروازهٔ عبور' },
  dossierLink: { en: 'Open the full Phase 1 dossier', es: 'Abrir el dosier completo de la fase 1', fa: 'دیدن پروندهٔ کامل فاز اول' },
} satisfies Record<string, Localized>;

export const farmPhaseStatusLabel: Record<FarmPhaseStatus, Localized> = {
  now: { en: 'Ready to start', es: 'Lista para empezar', fa: 'آمادهٔ شروع' },
  next: { en: 'After Phase 1', es: 'Tras la fase 1', fa: 'پس از فاز ۱' },
  conditional: { en: 'Conditional', es: 'Condicional', fa: 'مشروط' },
};

export const farmPhaseOneCopy = {
  kicker: { en: 'Phase 01 dossier', es: 'Dosier de la fase 01', fa: 'پروندهٔ فاز ۰۱' },
  title: { en: 'Phase 1: every piece of the working kit, on one sheet', es: 'Fase 1: todo el equipo de trabajo en una hoja', fa: 'فاز اول: کلِ دستگاهِ کار، روی یک برگه' },
  intro: {
    en: 'Phase 1 is the whole apparatus the farm needs to start growing — not a wish list. Thirty-six ordered lines in six systems, sized for 1,900 m² of orchard and kitchen garden on the 5,000 m² site. Everything else stays dashed until its gate is opened.',
    es: 'La fase 1 es todo el equipo que la granja necesita para empezar a producir, no una lista de deseos. Treinta y seis partidas en seis sistemas, dimensionadas para 1.900 m² de huerto y huerta en la parcela de 5.000 m². Todo lo demás sigue en línea discontinua hasta abrir su puerta.',
    fa: 'فاز اول تمامِ دستگاهی است که مزرعه برای شروع کاشت لازم دارد — نه فهرست آرزوها. سی‌وشش قلم در شش سامانه، به‌اندازهٔ ۱۹۰۰ مترمربع باغستان و باغچه در زمین ۵۰۰۰ مترمربعی. هر چیز دیگری تا باز شدن دروازه‌اش خط‌چین و خاموش می‌ماند.',
  },
  planKicker: { en: 'Figure 1', es: 'Figura 1', fa: 'شکل ۱' },
  drawingTitle: { en: 'Phase 1 working plan · 25 × 200 m assumed site', es: 'Plano de trabajo de la fase 1 · parcela supuesta de 25 × 200 m', fa: 'نقشهٔ کارِ فاز اول · زمین فرضی ۲۵ در ۲۰۰ متر' },
  calloutsTitle: { en: 'Key to the numbered callouts', es: 'Clave de las llamadas numeradas', fa: 'راهنمای نشانه‌های شماره‌دار' },
  scheduleTitle: { en: 'Phase 1 equipment schedule', es: 'Listado de equipos de la fase 1', fa: 'فهرست تجهیزات فاز اول' },
  scheduleNote: { en: 'Thirty-six ordered lines in six systems. Quantities are confirmed after the survey, the soil and water tests and the dry-season budget; reference codes match the callouts on the plan.', es: 'Treinta y seis partidas en seis sistemas. Las cantidades se confirman tras el levantamiento, los análisis de suelo y agua y el presupuesto de época seca; los códigos coinciden con las llamadas del plano.', fa: 'سی‌وشش قلم در شش سامانه. مقادیر پس از نقشه‌برداری، آزمایش خاک و آب و بودجهٔ فصل خشک تأیید می‌شوند؛ کدها با نشانه‌های روی نقشه هم‌خوان‌اند.' },
  notIncludedTitle: { en: 'What Phase 1 does not include', es: 'Lo que la fase 1 no incluye', fa: 'آنچه در فاز اول نیست' },
  notIncluded: { en: 'Nothing for guests is built in Phase 1: no guest gate, arrival court, toilets, kitchen, pavilion, fish pond, pool, play garden or poultry. Those wait behind the Phase 2 and Phase 3 gates, and the dashed and hatched parts of the drawing are there only to show where they would sit.', es: 'En la fase 1 no se construye nada para visitantes: ni portón de invitados, ni patio de llegada, ni aseos, cocina, pabellón, estanque de peces, piscina, jardín de juego o aves. Todo eso espera tras las puertas de las fases 2 y 3; las zonas discontinuas y rayadas del plano solo muestran dónde irían.', fa: 'در فاز اول هیچ چیزی برای مهمان ساخته نمی‌شود: نه دروازهٔ مهمان، نه حیاط ورودی، سرویس بهداشتی، آشپزخانه، پاویون، حوضچهٔ ماهی، استخر، باغ بازی یا ماکیان. همهٔ این‌ها پشت دروازه‌های فاز ۲ و ۳ منتظرند و بخش‌های خط‌چین و هاشورخوردهٔ نقشه فقط جای آن‌ها را نشان می‌دهد.' },
  drawingAlt: {
    en: 'Scaled Phase 1 working plan on an assumed 25 × 200 m site, drawn as two 100 m lengths. Solid areas are built in Phase 1: a 48 × 25 m orchard of sixty fruit trees with three pollinator strips and drip lines; a 28 × 25 m four-quarter kitchen garden of sixteen raised beds around a cross channel; a 14 × 25 m water court with two tanks, pump, filter and valve manifold; and a 7 × 25 m staff hub with a shade nursery, three compost bays, handwash point and weather station. A 10 × 10 m existing workshop with a tool store and service yard starts the second length. Dashed areas are Phase 2: the arrival court with its guest gate and forecourt, and the fenced poultry orchard with a hen house. A hatched block is Phase 3 only if approved: play garden with padel court, hedge maze and fire circle, boulder and volleyball lawn; table pavilion with open kitchen and slatted terrace; fenced plunge pool; and fire courtyard. Fifteen numbered callouts match the equipment schedule.',
    es: 'Plano de trabajo a escala de la fase 1 sobre una parcela supuesta de 25 × 200 m, dibujada en dos tramos de 100 m. Las zonas sólidas se construyen en la fase 1: un huerto de 48 × 25 m con sesenta frutales, tres franjas de polinizadores y líneas de goteo; una huerta de cuatro cuadrantes de 28 × 25 m con dieciséis bancales en torno a un canal en cruz; un patio del agua de 14 × 25 m con dos depósitos, bomba, filtro y colector de válvulas; y un núcleo de personal de 7 × 25 m con semillero de sombra, tres módulos de compost, lavamanos y estación meteorológica. El segundo tramo empieza con el taller existente de 10 × 10 m, con almacén de herramientas y patio de servicio. Las zonas discontinuas son la fase 2: el patio de llegada con su portón de invitados y antepatio, y el huerto de aves vallado con gallinero. Un bloque rayado es la fase 3 solo con aprobación: jardín de juego con pista de pádel, laberinto y círculo del fuego, roca y césped de voleibol; pabellón de la mesa con cocina abierta y terraza de listones; piscina vallada; y patio del fuego. Quince llamadas numeradas remiten al listado de equipos.',
    fa: 'نقشهٔ کارِ مقیاس‌دار فاز اول روی زمین فرضی ۲۵ در ۲۰۰ متر که در دو قطعهٔ ۱۰۰ متری کشیده شده است. بخش‌های توپر در فاز اول ساخته می‌شوند: باغستان ۴۸ در ۲۵ متر با شصت درخت مثمر، سه نوار گرده‌افشان و خطوط قطره‌ای؛ باغچهٔ چهاربخشی ۲۸ در ۲۵ متر با شانزده کرت گرد یک جویچهٔ صلیبی؛ حیاط آب ۱۴ در ۲۵ متر با دو مخزن، پمپ، فیلتر و کلکتور شیر؛ و مرکز کارکنان ۷ در ۲۵ متر با خزانهٔ سایه‌دار، سه حجرهٔ کمپوست، محل شست‌وشوی دست و ایستگاه هواشناسی. قطعهٔ دوم با کارگاه موجود ۱۰ در ۱۰ متر، انبار ابزار و حیاط خدماتی آغاز می‌شود. بخش‌های خط‌چین فاز دوم‌اند: حیاط ورودی با دروازهٔ مهمان و پیش‌حیاط، و باغ ماکیانِ حصارکشی‌شده با لانهٔ مرغ. بلوک هاشورخورده فقط با تأیید در فاز سوم ساخته می‌شود: باغ بازی با زمین پدل، هزارتو و حلقهٔ آتشدان، صخره و زمین والیبال؛ پاویون سفره با آشپزخانهٔ باز و تراس چوبی؛ استخر کوچکِ حصارکشی‌شده؛ و حیاط آتشدان. پانزده نشانهٔ شماره‌دار با فهرست تجهیزات هم‌خوان است.',
  },
  drawingNote: {
    en: 'Scaled vector masterplan on an assumed 25 × 200 m boundary — the same strip drawn in two 100 m lengths — with a 10 m grid: a drawing, not a survey. Solid colour = built in Phase 1 · dashed = Phase 2 · hatched = Phase 3 only if approved. Positions follow the concept render, not measured coordinates; the plan is re-drawn after the survey.',
    es: 'Plano vectorial a escala sobre un límite supuesto de 25 × 200 m —la misma franja dibujada en dos tramos de 100 m— con retícula de 10 m: un dibujo, no un levantamiento. Color sólido = construido en la fase 1 · discontinuo = fase 2 · rayado = fase 3 solo con aprobación. Las posiciones siguen la imagen del concepto, no coordenadas medidas; se redibuja tras el levantamiento.',
    fa: 'نقشهٔ برداریِ مقیاس‌دار روی مرز فرضی ۲۵ در ۲۰۰ متر — همان نوار در دو قطعهٔ ۱۰۰ متری — با شبکهٔ ۱۰ متری: یک نقشهٔ ترسیمی است، نه نقشه‌برداری. رنگ توپر = ساخته‌شده در فاز ۱ · خط‌چین = فاز ۲ · هاشور = فاز ۳ فقط با تأیید. جای عناصر از تصویر مفهومی آمده، نه مختصات اندازه‌گیری‌شده؛ نقشه پس از نقشه‌برداری بازترسیم می‌شود.',
  },
  systemLabel: { en: 'System', es: 'Sistema', fa: 'سامانه' },
  codeLabel: { en: 'Ref', es: 'Ref.', fa: 'کد' },
  itemLabel: { en: 'Item', es: 'Partida', fa: 'قلم' },
  specLabel: { en: 'Specification', es: 'Especificación', fa: 'مشخصه' },
  qtyLabel: { en: 'Qty', es: 'Cantidad', fa: 'مقدار' },
  contingentTitle: { en: 'Lines we do not order until the tests come back', es: 'Partidas que no pedimos hasta tener los análisis', fa: 'اقلامی که تا آمدن جواب آزمایش‌ها سفارش نمی‌دهیم' },
  contingentIntro: {
    en: 'Four of the biggest variables — water quantity, water quality, soil condition and access — change the list. Each result has a pre-agreed response so nobody has to improvise on site.',
    es: 'Cuatro de las mayores variables —cantidad de agua, calidad, estado del suelo y acceso— cambian la lista. Cada resultado tiene una respuesta acordada de antemano para no improvisar en obra.',
    fa: 'چهار متغیر بزرگ — مقدار آب، کیفیت آب، وضعیت خاک و دسترسی — فهرست را عوض می‌کنند. برای هر نتیجه پاسخ از پیش توافق‌شده داریم تا کسی مجبور نشود سرِ زمین بداهه تصمیم بگیرد.',
  },
  checksTitle: { en: 'Phase 1 exit gate — six checks before Phase 2', es: 'Puerta de salida de la fase 1: seis controles antes de la fase 2', fa: 'دروازهٔ عبور فاز ۱ — شش بررسی پیش از فاز ۲' },
  checksIntro: {
    en: 'Phase 2 does not start until the family signs off every line below. Missing one keeps visits closed without stopping farm work.',
    es: 'La fase 2 no empieza hasta que la familia firma cada línea. Si falta una, las visitas siguen cerradas sin parar el trabajo de la granja.',
    fa: 'فاز ۲ تا امضای خانواده پای همهٔ بندهای زیر شروع نمی‌شود. اگر یکی نرسد، بازدیدها بسته می‌ماند ولی کار مزرعه نمی‌ایستد.',
  },
} satisfies Record<string, Localized>;

export const farmPhaseOneStats: { value: Localized; label: Localized }[] = [
  { value: { en: '36', es: '36', fa: '۳۶' }, label: { en: 'equipment lines in six systems', es: 'partidas de equipo en seis sistemas', fa: 'قلم تجهیزات در شش سامانه' } },
  { value: { en: '1,900 m²', es: '1.900 m²', fa: '۱۹۰۰ مترمربع' }, label: { en: 'planted in Phase 1: orchard and kitchen garden', es: 'plantados en la fase 1: huerto y huerta', fa: 'سطح کِشت‌شده در فاز اول: باغستان و باغچه' } },
  { value: { en: '60 + 16', es: '60 + 16', fa: '۶۰ + ۱۶' }, label: { en: 'fruit trees and raised beds', es: 'árboles frutales y bancales', fa: 'درخت مثمر و کرت کاشته‌شده' } },
  { value: { en: '4', es: '4', fa: '۴' }, label: { en: 'metered, automated drip zones', es: 'zonas de goteo automáticas y medidas', fa: 'ناحیهٔ آبیاری قطره‌ایِ خودکار با کنتور' } },
];

export const farmPhaseOneRules: FarmItem[] = [
  { title: { en: 'Dry-season yield below the plan', es: 'Caudal de época seca por debajo del plan', fa: 'تأمین آب فصل خشک کمتر از برنامه' }, detail: { en: 'Plant up to 15% fewer orchard trees, or add a third tank before planting — never plant into a deficit.', es: 'Plantar hasta un 15% menos de frutales, o añadir un tercer depósito antes de plantar; nunca plantar en déficit.', fa: 'تا ۱۵٪ درختان باغستان کمتر کاشته می‌شود یا پیش از کاشت مخزن سومی اضافه می‌گردد — هرگز در کسری آب کاشت نمی‌کنیم.' } },
  { title: { en: 'Water salinity above the crop limit', es: 'Salinidad del agua por encima del límite de los cultivos', fa: 'شوری آب بالاتر از حد تحمل محصول' }, detail: { en: 'Switch to salt-tolerant rootstocks and a leaching plan, or add a small reverse-osmosis unit before citrus goes in.', es: 'Pasar a patrones tolerantes a la sal y a un plan de lavado, o añadir una pequeña unidad de ósmosis inversa antes de plantar cítricos.', fa: 'به پایه‌های مقاوم به شوری و برنامهٔ آبشویی می‌رویم، یا پیش از کاشت مرکبات یک دستگاه اسمز معکوس کوچک اضافه می‌کنیم.' } },
  { title: { en: 'Soil sodium, salinity or poor infiltration', es: 'Sodio, salinidad o mala infiltración del suelo', fa: 'سدیم، شوری یا نفوذپذیری ضعیف خاک' }, detail: { en: 'Apply gypsum or sulphur and organic amendment, then re-check infiltration before any bed is built.', es: 'Aplicar yeso o azufre y enmienda orgánica, y volver a medir la infiltración antes de construir bancales.', fa: 'گچ یا گوگرد و اصلاح‌کنندهٔ آلی می‌زنیم و نفوذپذیری را پیش از ساخت کرت‌ها دوباره می‌سنجیم.' } },
  { title: { en: 'Access or emergency route not confirmed', es: 'Acceso o ruta de emergencia sin confirmar', fa: 'تأییدنشدن دسترسی یا مسیر اضطراری' }, detail: { en: 'Re-route the service track and keep trees out of the reserved corridor.', es: 'Desviar la pista de servicio y dejar los árboles fuera del pasillo reservado.', fa: 'مسیر خدماتی را تغییر می‌دهیم و درختان را از حریم رزروشده بیرون نگه می‌داریم.' } },
  { title: { en: 'Contamination in soil or water results', es: 'Contaminación en los resultados de suelo o agua', fa: 'آلودگی در نتایج خاک یا آب' }, detail: { en: 'Stop; commission an independent retest and a remediation plan before any planting.', es: 'Parar; encargar un reanálisis independiente y un plan de remediación antes de plantar.', fa: 'کار متوقف می‌شود؛ پیش از هر کاشت، آزمون دوبارهٔ مستقل و برنامهٔ پاک‌سازی سفارش داده می‌شود.' } },
];

export const farmPhaseOneChecks: Localized[] = [
  { en: 'Survey and levels signed; service route and setbacks fixed.', es: 'Levantamiento y niveles firmados; ruta de servicio y retranqueos fijados.', fa: 'نقشه‌برداری و تراز تأیید شده؛ مسیر خدمات و حریم‌ها مشخص شده.' },
  { en: 'Soil and water tests filed; dry-season water budget signed and metered.', es: 'Análisis de suelo y agua archivados; presupuesto de agua de época seca firmado y medido.', fa: 'جواب آزمایش خاک و آب بایگانی شده؛ بودجهٔ آب فصل خشک امضا و اندازه‌گیری شده.' },
  { en: '60 trees planted, staked and mulched; 16 beds sown in four-quarter rotation.', es: '60 árboles plantados, tutorados y acolchados; 16 bancales sembrados en rotación de cuatro cuadrantes.', fa: '۶۰ درخت کاشته، قیم‌زده و مالچ‌پوش شده؛ ۱۶ کرت با تناوب چهاربخشی کاشته شده.' },
  { en: 'Four drip zones commissioned and leak-tested; every zone sub-metered.', es: 'Cuatro zonas de goteo en marcha y probadas sin fugas; cada zona con contador.', fa: 'چهار ناحیهٔ قطره‌ای راه‌اندازی و از نظر نشتی آزمایش شده؛ هر ناحیه کنتور جدا دارد.' },
  { en: 'Compost station in use, first batch turned; irrigation and input records complete.', es: 'Compostera en uso y primer lote volteado; registros de riego e insumos al día.', fa: 'ایستگاه کمپوست در کار است و نخستین دسته برگردانده شده؛ دفترهای آبیاری و نهاده‌ها کامل است.' },
  { en: 'Handwash, first-aid kit and staff-only signs in place; the family signs the gate.', es: 'Lavamanos, botiquín y carteles de solo personal colocados; la familia firma la puerta.', fa: 'شست‌وشوی دست، جعبهٔ کمک‌های اولیه و تابلوهای «فقط کارکنان» سرِ جاست؛ خانواده دروازه را امضا می‌کند.' },
];

// Comparative design study: four farm models researched for this site.
export type FarmSchemeScores = { working: number; water: number; cost: number; appeal: number; privacy: number };

export const farmSchemeCriteria: { id: keyof FarmSchemeScores; label: Localized }[] = [
  { id: 'working', label: { en: 'Keeps the farm productive first', es: 'Mantiene la granja productiva', fa: 'مزرعهٔ فعال در اولویت' } },
  { id: 'water', label: { en: 'Fits a low-water site', es: 'Encaja en un terreno de poco agua', fa: 'سازگار با زمین کم‌آب' } },
  { id: 'cost', label: { en: 'Low build and running cost', es: 'Bajo coste de obra y mantenimiento', fa: 'هزینهٔ ساخت و نگهداری کم' } },
  { id: 'appeal', label: { en: 'Appeal for day visitors', es: 'Atractivo para visitas de día', fa: 'جذابیت برای بازدید روزانه' } },
  { id: 'privacy', label: { en: 'Protects family privacy', es: 'Protege la privacidad familiar', fa: 'حفاظت از حریم خصوصی خانواده' } },
];

export const farmSchemes: { id: string; title: Localized; region: Localized; summary: Localized; borrow: Localized; leave: Localized; scores: FarmSchemeScores }[] = [
  { id: 'cortijo', scores: { working: 3, water: 2, cost: 3, appeal: 4, privacy: 4 },
    region: { en: 'Spain · Andalusia', es: 'España · Andalucía', fa: 'اسپانیا · اندلس' },
    title: { en: 'Cortijo & patio', es: 'Cortijo y patio', fa: 'کورتیخو و حیاط اندلسی' },
    summary: { en: 'A whitewashed family cortijo around a shaded patio: welcome courtyard, pergola, a small alberca pool and long lunches. Spanish rural tourism is built on these family-run historic houses.', es: 'Un cortijo familiar encalado en torno a un patio sombreado: patio de bienvenida, pérgola, una pequeña alberca y almuerzos largos. El turismo rural español se apoya en estas casas históricas familiares.', fa: 'کورتیخوی سفیدِ خانوادگی گرد حیاطی سایه‌دار: حیاط خوشامد، پرگولا، حوضچهٔ کوچک و ناهارهای طولانی. گردشگری روستایی اسپانیا بر همین خانه‌های تاریخیِ خانوادگی استوار است.' },
    borrow: { en: 'Guest arrival court, shaded pergola, plunge pool, long harvest table.', es: 'Patio de llegada, pérgola sombreada, piscina pequeña y mesa larga de cosecha.', fa: 'حیاط ورودی مهمان، پرگولای سایه‌دار، حوضچهٔ کوچک و سفرهٔ بلند برداشت.' },
    leave: { en: 'Lodging rooms and estate-scale wine tourism.', es: 'Habitaciones de alojamiento y enoturismo a escala de finca.', fa: 'اتاق‌های اقامت و گردشگری شراب در مقیاس بزرگ.' } },
  { id: 'podere', scores: { working: 5, water: 3, cost: 3, appeal: 4, privacy: 3 },
    region: { en: 'Italy · Tuscany', es: 'Italia · Toscana', fa: 'ایتالیا · توسکانی' },
    title: { en: 'Agriturismo podere', es: 'Agriturismo podere', fa: 'آگری‌توریسموی پودِره' },
    summary: { en: 'Italian law 96/2006 says an agriturismo must stay a real farm: meals, visits and recreation are complementary to the fields, and only existing rural buildings may be used. Tuscany leads the sector.', es: 'La ley italiana 96/2006 exige que el agriturismo siga siendo una granja real: comidas, visitas y ocio son complementarios de los cultivos y solo se usan edificios rurales existentes. Toscana lidera el sector.', fa: 'قانون ۹۶/۲۰۰۶ ایتالیا می‌گوید آگری‌توریسمو باید مزرعه‌ای واقعی بماند: پذیرایی، بازدید و تفریح مکمل کشت‌زار است و تنها بناهای روستایی موجود را می‌توان به کار برد. توسکانی پیشتاز این بخش است.' },
    borrow: { en: 'Farm-first rule, long table with own produce, fattoria didattica egg and garden visits.', es: 'Regla de granja primero, mesa larga con producto propio y visitas educativas a aves de corral y huerto.', fa: 'قاعدهٔ اولویت مزرعه، سفرهٔ بلند با محصول خود مزرعه و بازدید آموزشی از ماکیان و باغچه.' },
    leave: { en: 'Restaurant-scale kitchen and wine estate.', es: 'Cocina a escala de restaurante y bodega.', fa: 'آشپزخانه در مقیاس رستوران و تاکستان شراب.' } },
  { id: 'ferme', scores: { working: 5, water: 4, cost: 4, appeal: 3, privacy: 4 },
    region: { en: 'France · Provence & Loire', es: 'Francia · Provenza y Loira', fa: 'فرانسه · پروانس و لوآر' },
    title: { en: 'Ferme pédagogique', es: 'Ferme pédagogique', fa: 'فرم پداگوژیک (مزرعهٔ آموزشی)' },
    summary: { en: 'Labelled French farm networks (Bienvenue à la ferme, Fermes de Gîtes de France) open marked discovery trails, workshops, tastings and farm-gate sales for day visitors.', es: 'Las redes francesas con etiqueta (Bienvenue à la ferme, Fermes de Gîtes de France) abren senderos señalizados, talleres, catas y venta directa para visitantes de día.', fa: 'شبکه‌های دارای نشان فرانسه (Bienvenue à la ferme، Fermes de Gîtes de France) مسیرهای کشف نشانه‌گذاری‌شده، کارگاه، چشیدن محصول و فروش مستقیم در مزرعه را برای بازدیدکنندگان روزانه باز می‌کنند.' },
    borrow: { en: 'Marked discovery trail, labelled plants, workshop and tasting counter, farm-gate shelf.', es: 'Sendero señalizado, carteles de plantas, taller y mostrador de cata, estantería de venta en el portón.', fa: 'مسیر کشف نشانه‌گذاری‌شده، برچسب گیاهان، کارگاه و پیشخوان چشیدن، قفسهٔ فروش در مزرعه.' },
    leave: { en: 'Gîte lodging and camping à la ferme.', es: 'Alojamiento en gîte y camping en la granja.', fa: 'اقامتگاه گییت و کمپینگ در مزرعه.' } },
  { id: 'bagh', scores: { working: 4, water: 3, cost: 2, appeal: 5, privacy: 5 },
    region: { en: 'Iran · Persian garden & بوم‌گردی', es: 'Irán · Jardín persa y بوم‌گردی', fa: 'ایران · باغ ایرانی و بوم‌گردی' },
    title: { en: 'Walled Persian garden', es: 'Jardín persa amurallado', fa: 'باغ ایرانیِ دیواردار' },
    summary: { en: 'The classical باغ ایرانی is a walled garden with a central water channel, a pavilion and a pool; chaharbagh divides planting into four quarters. Today’s بوم‌گردی hosts guests in rural homes with local food, craft and nature.', es: 'El باغ ایرانی clásico es un jardín amurallado con canal de agua central, pabellón y estanque; el chaharbagh divide la plantación en cuatro cuadrantes. El بوم‌گردی actual aloja visitantes en casas rurales con comida, artesanía y naturaleza locales.', fa: 'باغ ایرانیِ کلاسیک، باغی دیواردار با جوی آب مرکزی، کوشک و حوض است و چهارباغ، کِشت را چهار بخش می‌کند. بوم‌گردی امروز، مهمان را در خانه‌های روستایی با غذای محلی، صنایع دستی و طبیعت میزبانی می‌کند.' },
    borrow: { en: 'Walled garden, chaharbagh kitchen garden, central water rill and eyvan pavilion, pomegranate and fig trees, local hosting.', es: 'Jardín amurallado, huerta chaharbagh, canal central y pabellón eyván, granados e higueras, hospitalidad local.', fa: 'باغ دیواردار، باغچهٔ چهاربخشی، جوی آب مرکزی و ایوان، درختان انار و انجیر، میزبانی محلی.' },
    leave: { en: 'Guest rooms and ticketed events.', es: 'Habitaciones de huéspedes y eventos con entrada.', fa: 'اتاق‌های مهمان و رویدادهای بلیت‌دار.' } },
];

export const farmDesign = {
  label: { en: 'Design study', es: 'Estudio de diseño', fa: 'مطالعهٔ طراحی' },
  nav: { en: 'Design study', es: 'Estudio de diseño', fa: 'طرح‌های مقایسه‌شده' },
  title: { en: 'Four farm models, compared', es: 'Cuatro modelos de granja, comparados', fa: 'چهار الگوی مزرعه در مقایسه با هم' },
  intro: { en: 'Before redrawing the farm we studied how working farms host day guests in Spain, Italy, France and Iran, with benchmarks such as La Donaira, Spannocchia, Daylesford and Babylonstoren. Each model was scored 1–5 for this half-hectare site.', es: 'Antes de redibujar la granja estudiamos cómo reciben visitantes de día las granjas de España, Italia, Francia e Irán, con referencias como La Donaira, Spannocchia, Daylesford y Babylonstoren. Cada modelo se puntuó de 1 a 5 para esta parcela de media hectárea.', fa: 'پیش از بازطراحی مزرعه بررسی کردیم که مزرعه‌های فعال در اسپانیا، ایتالیا، فرانسه و ایران چگونه مهمان روزانه می‌پذیرند؛ همراه با نمونه‌هایی مانند La Donaira، Spannocchia، Daylesford و Babylonstoren. هر الگو برای همین زمین نیم‌هکتاری از ۱ تا ۵ امتیاز گرفته است.' },
  tableCaption: { en: 'How each model scores for this site', es: 'Puntuación de cada modelo para esta parcela', fa: 'امتیاز هر الگو برای این زمین' },
  schemeColumn: { en: 'Model', es: 'Modelo', fa: 'الگو' },
  borrowLabel: { en: 'What we borrow', es: 'Qué tomamos', fa: 'آنچه برمی‌داریم' },
  leaveLabel: { en: 'What we leave out', es: 'Qué dejamos fuera', fa: 'آنچه کنار می‌گذاریم' },
  chosenLabel: { en: 'Chosen direction', es: 'Dirección elegida', fa: 'مسیر برگزیده' },
  chosenTitle: { en: 'A cortijo–Persian garden hybrid', es: 'Un híbrido cortijo–jardín persa', fa: 'ترکیبی از کورتیخو و باغ ایرانی' },
  chosenBody: { en: 'The farm stays productive first (Italian model), with a walled arrival court and long table (Spanish cortijo), a four-quarter garden, water rill and eyvan (Persian garden) and a labelled discovery trail (French ferme pédagogique). No lodging: day visits only, as today.', es: 'La granja sigue siendo productiva ante todo (modelo italiano), con patio de llegada amurallado y mesa larga (cortijo español), huerta de cuatro cuadrantes, canal de agua y eyván (jardín persa) y sendero señalizado (ferme pédagogique francesa). Sin alojamiento: solo visitas de día.', fa: 'مزرعه همچنان در اولویت فعال می‌ماند (الگوی ایتالیایی)؛ کنارش حیاط ورودی دیواردار و سفرهٔ بلند (کورتیخوی اسپانیایی)، باغچهٔ چهاربخشی، جوی آب و ایوان (باغ ایرانی) و مسیر کشف نشانه‌گذاری‌شده (فرم پداگوژیک فرانسوی) قرار می‌گیرد. بدون اقامت: فقط بازدید روزانه.' },
  scoreLabel: { en: '{n} out of 5', es: '{n} de 5', fa: '{n} از ۵' },
} satisfies Record<string, Localized>;

// Physical entrances and the inputs the family must supply before a design is fixed.
export const farmGates: (FarmItem & { id: string })[] = [
  { id: 'guest',
    title: { en: 'Guest welcome gate', es: 'Portón de bienvenida de visitantes', fa: 'دروازهٔ خوشامد مهمانان' },
    detail: { en: 'On the existing road where possible: drop-off, a level accessible path to the arrival court, the welcome board and the day-visit route. No vehicles past this point.', es: 'En el camino existente si es posible: llegada, camino llano y accesible hasta el patio de llegada, panel de bienvenida y ruta de la visita. Sin vehículos más allá.', fa: 'در صورت امکان روی جادهٔ موجود: محل پیاده‌شدن، مسیر هموار و دسترس‌پذیر تا حیاط ورودی، تابلوی خوشامد و مسیر بازدید روزانه. خودرو از این نقطه به بعد وارد نمی‌شود.' } },
  { id: 'service',
    title: { en: 'Service gate', es: 'Portón de servicio', fa: 'دروازهٔ خدمات' },
    detail: { en: 'A separate lane for deliveries, feed, compost, tools and refuse. It never crosses the guest loop or passes the family house and kitchen.', es: 'Un carril aparte para entregas, pienso, compost, herramientas y residuos. Nunca cruza el recorrido de visitantes ni pasa por la casa y la cocina de la familia.', fa: 'مسیر جداگانه برای تحویل بار، خوراک ماکیان، کمپوست، ابزار و زباله. این مسیر هرگز از مسیر مهمانان عبور نمی‌کند و از خانه و آشپزخانهٔ خانواده نمی‌گذرد.' } },
  { id: 'family',
    title: { en: 'Family gate (private)', es: 'Portón de la familia (privado)', fa: 'دروازهٔ خانواده (خصوصی)' },
    detail: { en: 'The family keeps its own entrance, parking and garden. Guests never pass through private areas, and the family can close visits without blocking the farm day.', es: 'La familia conserva su entrada, aparcamiento y jardín. Los visitantes nunca cruzan zonas privadas y la familia puede cerrar las visitas sin parar el día de la granja.', fa: 'خانواده ورودی، پارکینگ و باغ خودش را نگه می‌دارد. مهمان هرگز از فضاهای خصوصی نمی‌گذرد و خانواده می‌تواند بازدید را بدون مختل‌کردن کار روزانهٔ مزرعه تعطیل کند.' } },
  { id: 'emergency',
    title: { en: 'Fire & emergency access', es: 'Acceso de bomberos y emergencias', fa: 'دسترسی آتش‌نشانی و اضطراری' },
    detail: { en: 'A clear, load-bearing route around the perimeter loop to the fire courtyard and play garden, with gate widths, turning space and water points confirmed with the local fire authority.', es: 'Un recorrido libre y resistente por el circuito perimetral hasta el patio del fuego y el jardín de juego, con anchos de portón, maniobra y puntos de agua confirmados con bomberos.', fa: 'مسیری باز و بارگذر (قابل عبور خودرو) دور مسیر پیرامونی تا حیاط آتشدان و باغ بازی، با عرض دروازه‌ها، فضای دورزدن و نقاط آب که با آتش‌نشانی محلی تأیید می‌شود.' } },
];

export const farmInputs: FarmItem[] = [
  { title: { en: 'Survey & levels', es: 'Levantamiento y niveles', fa: 'نقشه‌برداری و تراز' }, detail: { en: 'Boundaries, slope, drainage and existing trees; a recent site survey if one exists.', es: 'Límites, pendiente, drenaje y árboles existentes; un levantamiento reciente si lo hay.', fa: 'مرزها، شیب، زهکشی و درختان موجود؛ در صورت وجود، نقشه‌برداری تازهٔ زمین.' } },
  { title: { en: 'Water rights & dry-season yield', es: 'Derechos de agua y caudal en época seca', fa: 'حقابه و تأمین آب در فصل خشک' }, detail: { en: 'Well, mains or stored rainwater, legal limits, metering, quality tests and how much water is left in the driest month.', es: 'Pozo, red o agua de lluvia almacenada, límites legales, medición, análisis de calidad y agua disponible en el mes más seco.', fa: 'چاه، انشعاب شهری یا آب باران ذخیره‌شده، سهم مجاز، اندازه‌گیری، آزمایش کیفیت و مقدار آبی که در خشک‌ترین ماه باقی می‌ماند.' } },
  { title: { en: 'Soil & planting history', es: 'Suelo e historial de cultivos', fa: 'خاک و پیشینهٔ کشت' }, detail: { en: 'Soil tests, what has grown here before, and any salinity or contamination.', es: 'Análisis de suelo, qué se cultivó antes y cualquier salinidad o contaminación.', fa: 'آزمایش خاک، اینکه پیش‌تر چه چیزی کشت شده و آیا شوری یا آلودگی وجود دارد.' } },
  { title: { en: 'Existing structures & utilities', es: 'Construcciones y servicios existentes', fa: 'بناها و تأسیسات موجود' }, detail: { en: 'Current use of the buildings, power, septic or sewerage, the access road, parking and any shared walls.', es: 'Uso actual de los edificios, electricidad, fosa séptica o alcantarillado, camino de acceso, aparcamiento y muros compartidos.', fa: 'کاربری فعلی بناها، برق، چاه سپتیک یا فاضلاب، جادهٔ دسترسی، پارکینگ و هر دیوار مشترک.' } },
  { title: { en: 'Land-use & permits', es: 'Uso del suelo y permisos', fa: 'کاربری زمین و مجوزها' }, detail: { en: 'Deed and agricultural zoning, plus rules for structures, sports courts, night lighting, events, food service and open fire.', es: 'Escritura y calificación agrícola, y normas sobre construcciones, pistas deportivas, luz nocturna, eventos, comida y fuego.', fa: 'سند مالکیت و کاربری کشاورزی، به‌همراه قواعد ساخت‌وساز، زمین‌های ورزشی، نورپردازی شبانه، رویدادها، پذیرایی غذا و آتش.' } },
  { title: { en: 'Family boundaries', es: 'Límites de la familia', fa: 'مرزهای خانواده' }, detail: { en: 'Which parts stay private, the footprint of the family home, and who may be on site during visits.', es: 'Qué zonas siguen siendo privadas, la huella de la casa familiar y quién puede estar en la finca durante las visitas.', fa: 'کدام بخش‌ها خصوصی می‌ماند، محدودهٔ خانهٔ خانواده و اینکه در زمان بازدید چه کسانی می‌توانند در مزرعه باشند.' } },
  { title: { en: 'Budget & who runs it', es: 'Presupuesto y quién lo gestiona', fa: 'بودجه و مسئول اجرا' }, detail: { en: 'Capital and yearly budget, staff or family labour, opening hours, insurance and who signs off each stage.', es: 'Presupuesto inicial y anual, personal o mano de obra familiar, horario, seguro y quién aprueba cada fase.', fa: 'بودجهٔ اولیه و سالانه، کارکنان یا نیروی کار خانواده، ساعت کاری، بیمه و اینکه هر مرحله را چه کسی تأیید می‌کند.' } },
  { title: { en: 'Food & animal approvals', es: 'Permisos de comida y animales', fa: 'مجوزهای غذا و جانوران' }, detail: { en: 'Hygiene rules for the kitchen and eggs, animal welfare and veterinary records, waste and compost plans.', es: 'Normas de higiene para cocina y huevos, bienestar animal y registros veterinarios, planes de residuos y compost.', fa: 'ضوابط بهداشت آشپزخانه و تخم‌مرغ، رفاه جانوران و سوابق دامپزشکی، برنامهٔ زباله و کمپوست.' } },
];

export const farmAccess = {
  label: { en: 'Gates & getting ready', es: 'Accesos y preparación', fa: 'ورودی‌ها و آماده‌سازی' },
  nav: { en: 'Access & needs', es: 'Accesos y necesidades', fa: 'ورودی‌ها و نیازها' },
  title: { en: 'Four gates, and what we need before we start', es: 'Cuatro puertas y lo que necesitamos antes de empezar', fa: 'چهار دروازه، و آنچه پیش از شروع لازم داریم' },
  intro: { en: 'A working farm with guests needs separate entrances from day one. Below are the four gates shown on the map and the information we need from the family, the land and the authorities before drawing anything permanent.', es: 'Una granja productiva con visitantes necesita accesos separados desde el primer día. Abajo están las cuatro puertas del mapa y los datos que necesitamos de la familia, del terreno y de las administraciones antes de dibujar nada permanente.', fa: 'مزرعهٔ فعال با مهمان از روز نخست به ورودی‌های جداگانه نیاز دارد. در ادامه چهار دروازهٔ نقشه و اطلاعاتی آمده که پیش از ترسیم هر چیز دائمی، از خانواده، زمین و مراجع قانونی لازم داریم.' },
  gatesTitle: { en: 'Entrances on the map', es: 'Accesos en el mapa', fa: 'ورودی‌های روی نقشه' },
  inputsTitle: { en: 'Inputs we need first', es: 'Datos que necesitamos primero', fa: 'داده‌هایی که نخست لازم داریم' },
  inputsNote: { en: 'Practical inputs — not a permit application. The plan will be updated as each answer arrives.', es: 'Datos prácticos, no una solicitud de permiso. El plan se actualizará según lleguen las respuestas.', fa: 'این‌ها داده‌های عملی‌اند، نه درخواست مجوز. طرح با رسیدن هر پاسخ به‌روز می‌شود.' },
} satisfies Record<string, Localized>;

export const farmPlay = {
  label: { en: 'Play garden · concept', es: 'Jardín de juego · concepto', fa: 'باغ بازی · طرح مفهومی' },
  nav: { en: 'Play garden', es: 'Jardín de juego', fa: 'باغ بازی' },
  title: { en: 'Padel, one walkable maze, a competition rock and the fire at its centre', es: 'Pádel, un laberinto transitable, una roca de competición y el fogón en el centro', fa: 'پدل، هزارتوی پیوسته، صخرهٔ مسابقه‌ای و آتشدان در قلب آن' },
  intro: { en: 'A walled garden for active afternoons and slow evenings. One continuous hedge maze with walkable stone paths wraps the central fire courtyard — a single labyrinth, not separate hedge pieces — beside a fenced padel court, one large competition boulder and a planned volleyball lawn. The fish pond stays separate in the water court; the same fire courtyard also sits at the centre of the main farm background rendering.', es: 'Un jardín amurallado para tardes activas y noches tranquilas. Un único laberinto de setos continuo, con senderos de piedra transitables, rodea el patio central del fogón —un solo laberinto, no piezas de seto separadas— junto a una pista de pádel vallada, una gran roca de competición y una pista de voleibol prevista. El estanque de peces queda aparte en el patio del agua; el mismo patio del fuego aparece también en el centro de la imagen principal de fondo de la granja.', fa: 'باغی دیواردار برای بعدازظهرهای پرتحرک و شب‌های آرام. یک هزارتوی پیوسته از پرچین با مسیرهای سنگی قابل پیاده‌روی، دور حیاط مرکزی آتشدان می‌پیچد — یک هزارتوی واحد، نه تکه‌های جدا از هم — در کنار زمین محصور پدل، یک صخرهٔ بزرگ مسابقه‌ای و زمین والیبال پیشنهادی. حوضچهٔ ماهی جداگانه در حیاط آب می‌ماند؛ همین حیاط آتشدان در مرکز تصویر اصلی پس‌زمینهٔ مزرعه هم دیده می‌شود.' },
  note: { en: 'Illustrative rendering, not to scale and not a survey. This rendering shows the padel court, the one continuous walkable hedge maze and the central fire courtyard. The competition boulder and the planned volleyball lawn are concept additions not yet pictured; the fish pond is separate from the play garden. Lighting, noise, water use and fire rules need approval first.', es: 'Vista ilustrativa, sin escala; no es un levantamiento. Esta vista muestra la pista de pádel, el único laberinto de setos continuo y transitable y el patio central del fogón. La gran roca de competición y la pista de voleibol prevista son añadidos del concepto que aún no aparecen en la imagen; el estanque de peces está separado del jardín de juego. Iluminación, ruido, agua y fogón requieren aprobación previa.', fa: 'تصویر مفهومی، بدون مقیاس و نه نقشهٔ برداشت زمین. این تصویر زمین پدل، هزارتوی واحد پیوستهٔ قابل پیاده‌روی و حیاط مرکزی آتشدان را نشان می‌دهد. صخرهٔ بزرگ مسابقه‌ای و زمین والیبال پیشنهادی افزوده‌های طرح‌اند و هنوز در تصویر نیامده‌اند؛ حوضچهٔ ماهی از باغ بازی جداست. نورپردازی، سروصدا، مصرف آب و مقررات آتشدان اول باید تأیید شوند.' },
  imageAlt: { en: 'Walled garden at dusk with a fenced padel court, one continuous walkable hedge maze around the central circular fire courtyard, hanging lanterns and cypress trees.', es: 'Jardín amurallado al atardecer con pista de pádel vallada, un laberinto de setos continuo y transitable en torno al patio circular del fogón, farolillos colgantes y cipreses.', fa: 'باغ دیواردار در غروب با زمین محصور پدل، یک هزارتوی پیوستهٔ قابل پیاده‌روی دور حیاط دایره‌ای آتشدان، فانوس‌های آویزان و درختان سرو.' },
  notPictured: { en: 'Concept addition · not in this rendering', es: 'Añadido del concepto · no aparece en esta vista', fa: 'افزودهٔ طرح · در این تصویر نیست' },
  planned: { en: 'Planned', es: 'Previsto', fa: 'پیشنهادی' },
  fullSize: { en: 'Open full-size rendering', es: 'Abrir imagen a tamaño completo', fa: 'باز کردن تصویر در اندازهٔ کامل' },
} satisfies Record<string, Localized>;

// Positions are percentages of the square play-garden rendering.
// Only features visible in the supplied rendering carry x/y and an image marker;
// the competition boulder and volleyball lawn are concept additions not yet pictured.
export const farmPlayFeatures: (FarmItem & { id: string; x?: number; y?: number; planned?: boolean; pictured?: boolean })[] = [
  { id: 'padel', x: 73, y: 31, planned: false, pictured: true,
    title: { en: 'Padel court', es: 'Pista de pádel', fa: 'زمین پدل' },
    detail: { en: 'A fenced court beside the hedge maze, used by small groups and screened from the working farm and neighbours.', es: 'Pista vallada junto al laberinto, para grupos pequeños y aislada de la granja y de los vecinos.', fa: 'زمین محصور در کنار هزارتو، برای گروه‌های کوچک و جدا از بخش کاری مزرعه و همسایه‌ها.' } },
  { id: 'maze', x: 20, y: 82, planned: false, pictured: true,
    title: { en: 'One continuous walkable hedge maze', es: 'Un laberinto de setos continuo y transitable', fa: 'هزارتوی پیوسته و قابل پیاده‌روی' },
    detail: { en: 'A single connected hedge labyrinth with clear stone walking paths that wraps around the fire courtyard — not separate hedge blocks. Shaded seats sit along the way and the paths are lit for evening visits.', es: 'Un único laberinto de setos conectado, con senderos de piedra claros que rodean el patio del fogón —no bloques de seto separados—. Hay asientos a la sombra y caminos iluminados para las visitas de tarde.', fa: 'یک هزارتوی واحد و به‌هم‌پیوسته از پرچین با مسیرهای سنگی روشن برای پیاده‌روی که دور حیاط آتشدان می‌پیچد؛ نه تکه‌های جدا از هم. در طول راه نشیمن‌های سایه‌دار و سنگ‌فرش روشن برای بازدید عصرگاهی هست.' } },
  { id: 'rock', planned: false, pictured: false,
    title: { en: 'Competition boulder', es: 'Roca de competición', fa: 'صخرهٔ بزرگ مسابقه‌ای' },
    detail: { en: 'One large freestanding natural-stone boulder on a gravel pad for bouldering competitions — a single landmark rock, not a cluster of small stones.', es: 'Una única gran roca de piedra natural sobre una base de grava para competiciones de bloque; una sola roca emblemática, no un conjunto de piedras pequeñas.', fa: 'یک صخرهٔ بزرگ و یکپارچه از سنگ طبیعی روی بستری شنی برای مسابقات صخره‌نوردی (بولدرینگ)؛ یک صخرهٔ شاخص واحد، نه چند سنگ کوچک پراکنده.' } },
  { id: 'fire', x: 50, y: 58, planned: false, pictured: true,
    title: { en: 'Central fire courtyard', es: 'Patio central con fogón', fa: 'حیاط مرکزی آتشدان' },
    detail: { en: 'A large circular fire feature with stepped stone seating at the heart of the maze — the evening gathering point, subject to fire rules and seasonal restrictions.', es: 'Un gran fogón circular con gradas de piedra en el centro del laberinto; punto de encuentro al anochecer, sujeto a normativa y restricciones de temporada.', fa: 'آتشدان بزرگ دایره‌ای با نشیمن‌های پله‌ای سنگی در دل هزارتو؛ محل گردهمایی شبانه، مشروط به مقررات آتش و محدودیت‌های فصلی.' } },
  { id: 'volleyball', planned: true, pictured: false,
    title: { en: 'Volleyball lawn', es: 'Pista de voleibol', fa: 'زمین والیبال' },
    detail: { en: 'A removable net on the open garden lawn beside the court. The final position depends on the survey and a noise review.', es: 'Red extraíble en el césped abierto junto a la pista. La ubicación final depende del levantamiento y del estudio de ruido.', fa: 'تور جمع‌شدنی روی چمن باز کنار زمین. جای نهایی پس از نقشه‌برداری و بررسی سروصدا مشخص می‌شود.' } },
];

// ── Phase 1 equipment schedule ────────────────────────────────────────────────
// Thirty-six ordered lines, grouped in six systems. Quantities are indicative and
// follow the survey, the soil and water tests, and the dry-season water budget.
export type FarmEquipmentItem = { code: string; name: Localized; spec: Localized; qty: Localized };
export type FarmEquipmentSystem = { id: string; letter: string; title: Localized; note: Localized; items: FarmEquipmentItem[] };

export const farmPhaseOneSystems: FarmEquipmentSystem[] = [
  {
    id: 'water', letter: 'A',
    title: { en: 'Water capture & storage', es: 'Captación y almacenamiento de agua', fa: 'جمع‌آوری و ذخیرهٔ آب' },
    note: { en: 'Sized from the dry-season water budget — confirm tank volume after the water test.', es: 'Dimensionado según el presupuesto de agua de época seca; confirmar el volumen tras el análisis del agua.', fa: 'به‌اندازهٔ بودجهٔ آب فصل خشک؛ حجم مخزن پس از آزمایش آب نهایی می‌شود.' },
    items: [
      { code: 'A1', name: { en: 'Roof harvest kit', es: 'Equipo de recogida de cubierta', fa: 'کیت جمع‌آوری از بام' }, spec: { en: 'Gutter adapter, leaf screen and first-flush diverter on two roof faces', es: 'Adaptador de canalón, filtro de hojas y desvío de primeros lavados en dos faldones', fa: 'مبدل ناودان، توری برگ‌گیر و مسیر انحراف شست‌وشوی اولیه روی دو طرف بام' }, qty: { en: '2 sets', es: '2 juegos', fa: '۲ دست' } },
      { code: 'A2', name: { en: 'Storage tanks', es: 'Depósitos de almacenamiento', fa: 'مخازن ذخیره' }, spec: { en: '10 m³ UV-stable tanks on a gravel plinth, screened and locked', es: 'Depósitos de 10 m³ resistentes al UV sobre base de grava, cerrados con llave', fa: 'مخزن ۱۰ مترمکعبی مقاوم به آفتاب روی بستر شنی، محصور و قفل‌دار' }, qty: { en: '2', es: '2', fa: '۲ عدد' } },
      { code: 'A3', name: { en: 'Pump & pressure set', es: 'Equipo de bombeo y presión', fa: 'پمپ و ست فشار' }, spec: { en: '0.75 kW submersible pump, 24 L pressure vessel, float switch', es: 'Bomba sumergible de 0,75 kW, calderín de 24 L, interruptor de boya', fa: 'پمپ شناور ۰٫۷۵ کیلووات، مخزن تحت‌فشار ۲۴ لیتری، کلید شناور' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'A4', name: { en: 'Filtration & fertigation', es: 'Filtración y fertirriego', fa: 'فیلتراسیون و کودآبیاری' }, spec: { en: 'Disk filter, 1" venturi injector, non-return valve', es: 'Filtro de discos, inyector venturi de 1", válvula antirretorno', fa: 'فیلتر دیسکی، تزریق‌کنندهٔ ونتوری ۱ اینچ، شیر یک‌طرفه' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'A5', name: { en: 'Master & sub-meters', es: 'Contador general y secundarios', fa: 'کنتور اصلی و کنتورهای فرعی' }, spec: { en: 'Pulse-output master meter plus separate orchard and garden sub-meters', es: 'Contador general con salida de impulsos y contadores aparte para huerto y huerta', fa: 'کنتور اصلی با خروجی پالس، به‌همراه کنتور مجزای باغستان و باغچه' }, qty: { en: '3', es: '3', fa: '۳ عدد' } },
    ],
  },
  {
    id: 'irrigation', letter: 'B',
    title: { en: 'Drip irrigation', es: 'Riego por goteo', fa: 'آبیاری قطره‌ای' },
    note: { en: 'Four zones: orchard, garden quarters, nursery and one reserve line for Phase 2 planting.', es: 'Cuatro zonas: huerto, cuadrantes de la huerta, semillero y una línea de reserva para la plantación de la fase 2.', fa: 'چهار ناحیه: باغستان، بخش‌های باغچه، خزانه و یک خط ذخیره برای کاشت فاز ۲.' },
    items: [
      { code: 'B1', name: { en: 'Zone controller & valves', es: 'Programador y válvulas de zona', fa: 'کنترلر و شیرهای ناحیه' }, spec: { en: 'Four-station controller with rain sensor, 4 × 1" solenoid valves, one valve box', es: 'Programador de cuatro estaciones con sensor de lluvia, 4 electroválvulas de 1" y arqueta', fa: 'کنترلر چهار ایستگاهه با حسگر باران، ۴ شیر برقی ۱ اینچ و یک حوضچهٔ شیر' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'B2', name: { en: 'Mainline pipe', es: 'Tubería principal', fa: 'لولهٔ اصلی' }, spec: { en: 'HDPE Ø32 and Ø25 mm, bedded 40 cm deep', es: 'HDPE de 32 y 25 mm, enterrada a 40 cm', fa: 'پلی‌اتیلن Ø۳۲ و Ø۲۵ میلی‌متر، در عمق ۴۰ سانتی‌متری' }, qty: { en: '≈200 m', es: '≈200 m', fa: '≈۲۰۰ متر' } },
      { code: 'B3', name: { en: 'Orchard drip line', es: 'Línea de goteo del huerto', fa: 'خط قطره‌ای باغستان' }, spec: { en: 'Ø16 mm pressure-compensating line, two emitters per tree, rows at 5 m', es: 'Línea autocompensante de 16 mm, dos goteros por árbol, calles a 5 m', fa: 'خط ۱۶ میلی‌متری با قطره‌چکان‌های جبران‌کنندهٔ فشار، دو قطره‌چکان برای هر درخت، ردیف‌ها با فاصلهٔ ۵ متر' }, qty: { en: '600 m', es: '600 m', fa: '۶۰۰ متر' } },
      { code: 'B4', name: { en: 'Garden dripper line', es: 'Línea de goteo de la huerta', fa: 'خط قطره‌ای باغچه' }, spec: { en: 'Ø8 mm line serving the 16 beds and the nursery bench', es: 'Línea de 8 mm para los 16 bancales y la mesa del semillero', fa: 'خط ۸ میلی‌متری برای ۱۶ کرت و میز خزانه' }, qty: { en: '350 m', es: '350 m', fa: '۳۵۰ متر' } },
      { code: 'B5', name: { en: 'Fittings & stakes', es: 'Racores y estacas', fa: 'اتصالات و میخ‌ها' }, spec: { en: 'Elbows, tees, end caps, flush valves and 300 line stakes', es: 'Codos, tes, tapones, válvulas de purga y 300 estacas', fa: 'زانو، سه‌راهی، درپوش، شیر تخلیه و ۳۰۰ میخ نگه‌دارنده' }, qty: { en: '1 kit', es: '1 lote', fa: '۱ بسته' } },
      { code: 'B6', name: { en: 'Pressure gauges', es: 'Manómetros', fa: 'فشارسنج‌ها' }, spec: { en: 'One at the manifold and one at the end of each zone', es: 'Uno en el colector y uno al final de cada zona', fa: 'یکی روی کلکتور و یکی در انتهای هر ناحیه' }, qty: { en: '5', es: '5', fa: '۵ عدد' } },
    ],
  },
  {
    id: 'soil', letter: 'C',
    title: { en: 'Soil, compost & ground prep', es: 'Suelo, compost y preparación', fa: 'خاک، کمپوست و آماده‌سازی' },
    note: { en: 'No planting before the lab results are in; amendments are ordered from the numbers, not from habit.', es: 'Sin plantar hasta tener los análisis; las enmiendas se piden según los números, no por costumbre.', fa: 'تا آمدن جواب آزمایش‌ها کاشتی انجام نمی‌شود؛ اصلاح‌کننده‌ها بر اساس عدد سفارش داده می‌شوند، نه عادت.' },
    items: [
      { code: 'C1', name: { en: 'Soil & water lab tests', es: 'Análisis de suelo y agua', fa: 'آزمایش خاک و آب' }, spec: { en: 'Three composite soil samples (0–30 and 30–60 cm) and one water sample', es: 'Tres muestras compuestas de suelo (0–30 y 30–60 cm) y una de agua', fa: 'سه نمونهٔ مرکب خاک (۰ تا ۳۰ و ۳۰ تا ۶۰ سانتی‌متر) و یک نمونهٔ آب' }, qty: { en: '4 tests', es: '4 análisis', fa: '۴ آزمایش' } },
      { code: 'C2', name: { en: 'Three-bay compost station', es: 'Compostera de tres módulos', fa: 'ایستگاه کمپوست سه‌حجره‌ای' }, spec: { en: 'Pallet bays of 1.2 m³ on compacted gravel, thermometer and aerator', es: 'Módulos de palé de 1,2 m³ sobre grava compactada, termómetro y aireador', fa: 'حجره‌های پالتی ۱٫۲ مترمکعبی روی شن کوبیده، دماسنج و هواده' }, qty: { en: '1 station', es: '1 estación', fa: '۱ ایستگاه' } },
      { code: 'C3', name: { en: 'Compost, manure & mulch', es: 'Compost, estiércol y acolchado', fa: 'کمپوست، کود دامی و مالچ' }, spec: { en: 'Imported compost or aged manure 8 m³; straw mulch 12 m³', es: 'Compost o estiércol maduro comprado 8 m³; acolchado de paja 12 m³', fa: 'کمپوست یا کود دامی پوسیدهٔ خریداری‌شده ۸ مترمکعب؛ مالچ کاهی ۱۲ مترمکعب' }, qty: { en: '20 m³', es: '20 m³', fa: '۲۰ مترمکعب' } },
      { code: 'C4', name: { en: 'Cover crop seed', es: 'Semilla de abono verde', fa: 'بذر کشت پوششی' }, spec: { en: 'Clover–vetch mix for orchard alleys and empty beds', es: 'Mezcla de trébol y veza para calles del huerto y bancales vacíos', fa: 'مخلوط شبدر و ماشک برای میان‌ردیف‌های باغستان و کرت‌های خالی' }, qty: { en: '1,200 m²', es: '1.200 m²', fa: '۱۲۰۰ مترمربع' } },
      { code: 'C5', name: { en: 'Soil hand tools', es: 'Herramientas de suelo', fa: 'ابزار دستی خاک' }, spec: { en: 'Broadforks, wheelbarrows and soil rakes', es: 'Bieldos, carretillas y rastrillos de suelo', fa: 'بیلچهٔ چهارشاخه (برادفورک)، فرغون و شن‌کش' }, qty: { en: '2 each', es: '2 de cada', fa: 'هر کدام ۲' } },
    ],
  },
  {
    id: 'planting', letter: 'D',
    title: { en: 'Planting stock & beds', es: 'Material vegetal y bancales', fa: 'نهال و کرت‌ها' },
    note: { en: 'Species mix chosen for dry-climate resilience — swap only on the soil and water results.', es: 'Mezcla de especies elegida por su resistencia al clima seco; cambiar solo según los resultados de suelo y agua.', fa: 'ترکیب گونه‌ها برای تاب‌آوری در اقلیم کم‌آب انتخاب شده — تغییر تنها بر پایهٔ نتایج خاک و آب.' },
    items: [
      { code: 'D1', name: { en: 'Orchard trees', es: 'Árboles frutales', fa: 'درختان باغستان' }, spec: { en: 'Pomegranate 18, fig 14, olive 12, citrus 10, quince 6 — grafted, 2–3 years', es: 'Granado 18, higuera 14, olivo 12, cítricos 10, membrillo 6 — injertados, 2–3 años', fa: 'انار ۱۸، انجیر ۱۴، زیتون ۱۲، مرکبات ۱۰، به ۶ — پیوندی، ۲ تا ۳ ساله' }, qty: { en: '60 trees', es: '60 árboles', fa: '۶۰ اصله' } },
      { code: 'D2', name: { en: 'Stakes, guards & ties', es: 'Tutores, protectores y ataduras', fa: 'قیم، محافظ و بند' }, spec: { en: 'One stake, tree guard and soft tie set per tree', es: 'Un tutor, protector y atadura blanda por árbol', fa: 'برای هر درخت یک قیم، محافظ و بند نرم' }, qty: { en: '60 sets', es: '60 juegos', fa: '۶۰ دست' } },
      { code: 'D3', name: { en: 'Pollinator strips', es: 'Franjas para polinizadores', fa: 'نوارهای گرده‌افشان' }, spec: { en: 'Three 40 m strips of native forb seed and four bee hotels', es: 'Tres franjas de 40 m de herbáceas nativas y cuatro hoteles de abejas', fa: 'سه نوار ۴۰ متری از بذر گیاهان بومی و چهار هتل زنبور' }, qty: { en: '120 m² + 4', es: '120 m² + 4', fa: '۱۲۰ مترمربع + ۴' } },
      { code: 'D4', name: { en: 'Raised beds', es: 'Bancales elevados', fa: 'کرت‌های مرتفع' }, spec: { en: '16 beds of 1.2 × 6 m, four per quarter, filled with topsoil–compost mix', es: '16 bancales de 1,2 × 6 m, cuatro por cuadrante, con mezcla de tierra y compost', fa: '۱۶ کرت ۱٫۲ در ۶ متر، چهار عدد در هر بخش، پرشده با مخلوط خاک سطحی و کمپوست' }, qty: { en: '16 beds', es: '16 bancales', fa: '۱۶ کرت' } },
      { code: 'D5', name: { en: 'Shade nursery', es: 'Semillero de sombra', fa: 'خزانهٔ سایه‌دار' }, spec: { en: '3 × 4 m shade-net house, bench, 40 seedling trays and labels', es: 'Umbráculo de 3 × 4 m con malla, mesa, 40 bandejas y etiquetas', fa: 'خانهٔ تور سایه ۳ در ۴ متر، میز کار، ۴۰ سینی بذر و برچسب' }, qty: { en: '1', es: '1', fa: '۱' } },
      { code: 'D6', name: { en: 'Seed & seedlings', es: 'Semillas y planteles', fa: 'بذر و نشا' }, spec: { en: 'Four-season rotation for 700 m²: herbs, greens, roots and legumes', es: 'Rotación de cuatro estaciones para 700 m²: aromáticas, hojas, raíces y legumbres', fa: 'تناوب چهارفصلی برای ۷۰۰ مترمربع: گیاهان معطر، سبزی برگی، ریشه‌ای و حبوبات' }, qty: { en: '1 year', es: '1 año', fa: 'یک سال' } },
      { code: 'D7', name: { en: 'Windbreak & screen planting', es: 'Cortavientos y pantalla vegetal', fa: 'بادشکن و دیوار سبز' }, spec: { en: '22 cypress and 180 m of native hedge along the working boundaries', es: '22 cipreses y 180 m de seto autóctono en los linderos de trabajo', fa: '۲۲ سرو و ۱۸۰ متر پرچین بومی در مرزهای بخش کاری' }, qty: { en: '22 + 180 m', es: '22 + 180 m', fa: '۲۲ + ۱۸۰ متر' } },
    ],
  },
  {
    id: 'tools', letter: 'E',
    title: { en: 'Tools, workshop & harvest', es: 'Herramientas, taller y cosecha', fa: 'ابزار، کارگاه و برداشت' },
    note: { en: 'Kept in the existing workshop, in a locked cage away from the future guest route.', es: 'Guardado en el taller existente, en una jaula con llave fuera de la futura ruta de visitantes.', fa: 'در کارگاه موجود و در قفسه‌ای قفل‌دار، دور از مسیر آیندهٔ مهمانان نگهداری می‌شود.' },
    items: [
      { code: 'E1', name: { en: 'Lockable tool store', es: 'Almacén de herramientas con llave', fa: 'انبار قفل‌دار ابزار' }, spec: { en: 'Two shelving bays and a lockable chemical cabinet inside the existing workshop', es: 'Dos estanterías y armario de fitosanitarios con llave dentro del taller existente', fa: 'دو قفسه و کابینت قفل‌دار سموم درون کارگاه موجود' }, qty: { en: '2 bays', es: '2 módulos', fa: '۲ قفسه' } },
      { code: 'E2', name: { en: 'Hand tools', es: 'Herramientas de mano', fa: 'ابزار دستی' }, spec: { en: 'Spades 4, forks 2, hoes 4, rakes 2, secateurs 4, loppers 2, saws 2', es: 'Palas 4, horcas 2, azadas 4, rastrillos 2, tijeras 4, cizallas 2, sierras 2', fa: 'بیل ۴، چنگک ۲، کج‌بیل ۴، شن‌کش ۲، قیچی باغبانی ۴، قیچی بلند ۲، اره ۲' }, qty: { en: '20 pieces', es: '20 piezas', fa: '۲۰ عدد' } },
      { code: 'E3', name: { en: 'Trimmer & hedge shears', es: 'Desbrozadora y cortasetos', fa: 'علف‌زن و چدارزن' }, spec: { en: 'Battery string trimmer and hedge shears with two batteries and a charger', es: 'Desbrozadora de hilo y cortasetos a batería con dos baterías y cargador', fa: 'علف‌زن سیمی و چدارزن باتری‌دار با دو باتری و شارژر' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'E4', name: { en: 'Knapsack sprayer', es: 'Mochila pulverizadora', fa: 'سمپاش پشتی' }, spec: { en: '15 L sprayer with measuring jugs, labelled and kept locked', es: 'Pulverizador de 15 L con jarras medidoras, etiquetado y bajo llave', fa: 'سمپاش ۱۵ لیتری با پیمانه‌های اندازه‌گیری، برچسب‌دار و قفل‌شده' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'E5', name: { en: 'Harvest kit', es: 'Equipo de cosecha', fa: 'کیت برداشت' }, spec: { en: '20 vented crates, 6 harvest knives, scales and shade covers', es: '20 cajas ventiladas, 6 cuchillos de cosecha, báscula y fundas de sombra', fa: '۲۰ جعبهٔ تهویه‌دار، ۶ چاقوی برداشت، ترازو و پوشش سایه' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'E6', name: { en: 'Potting bench & hoses', es: 'Mesa de trasplante y mangueras', fa: 'میز نشاکاری و شلنگ‌ها' }, spec: { en: 'One potting bench, two 25 m hoses and four watering cans', es: 'Una mesa de trasplante, dos mangueras de 25 m y cuatro regaderas', fa: 'یک میز نشاکاری، دو شلنگ ۲۵ متری و چهار آبپاش دستی' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
    ],
  },
  {
    id: 'site', letter: 'F',
    title: { en: 'Access, hygiene & monitoring', es: 'Acceso, higiene y seguimiento', fa: 'دسترسی، بهداشت و پایش' },
    note: { en: 'No guest facilities in Phase 1 — this is the minimum to work safely and prove the numbers.', es: 'Sin instalaciones para visitantes en la fase 1: es el mínimo para trabajar con seguridad y demostrar los números.', fa: 'در فاز اول هیچ تأسیسات مهمانی ساخته نمی‌شود — این کمترین چیزی است که برای کار ایمن و اثبات اعداد لازم است.' },
    items: [
      { code: 'F1', name: { en: 'Service track', es: 'Pista de servicio', fa: 'مسیر خدماتی' }, spec: { en: '1.2 m stabilised gravel track from the temporary service gate to the water, hub and garden', es: 'Pista de grava estabilizada de 1,2 m desde el portón temporal de servicio al agua, el núcleo y la huerta', fa: 'مسیر ۱٫۲ متری شنیِ تثبیت‌شده از دروازهٔ موقت خدمات تا آب، مرکز کارگاه و باغچه' }, qty: { en: '≈320 m', es: '≈320 m', fa: '≈۳۲۰ متر' } },
      { code: 'F2', name: { en: 'Enclosure fence', es: 'Valla del recinto', fa: 'نردهٔ محوطه' }, spec: { en: '1.2 m weld-mesh around the nursery and compost, with one lockable gate', es: 'Malla electrosoldada de 1,2 m en torno al semillero y el compost, con portón con llave', fa: 'توری جوشی ۱٫۲ متری دور خزانه و کمپوست، با یک دروازهٔ قفل‌دار' }, qty: { en: '90 m', es: '90 m', fa: '۹۰ متر' } },
      { code: 'F3', name: { en: 'Handwash point', es: 'Lavamanos', fa: 'محل شست‌وشوی دست' }, spec: { en: '100 L tank, foot pump, soap and towel holder, greywater bed', es: 'Depósito de 100 L, bomba de pie, jabón y toallero, lecho de aguas grises', fa: 'مخزن ۱۰۰ لیتری، پمپ پایی، صابون و حوله‌گیر، بستر پساب خاکستری' }, qty: { en: '1', es: '1', fa: '۱' } },
      { code: 'F4', name: { en: 'Safety kit', es: 'Equipo de seguridad', fa: 'کیت ایمنی' }, spec: { en: 'Two first-aid kits, two fire extinguishers, safety signs and three “staff only” signs', es: 'Dos botiquines, dos extintores, señales de seguridad y tres carteles de «solo personal»', fa: 'دو جعبهٔ کمک‌های اولیه، دو کپسول آتش‌نشانی، تابلوهای ایمنی و سه تابلوی «فقط کارکنان»' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'F5', name: { en: 'Weather & soil monitoring', es: 'Control meteorológico y de suelo', fa: 'پایش هوا و خاک' }, spec: { en: 'Rain and temperature station, two soil-moisture probes, handheld pH/EC meter', es: 'Estación de lluvia y temperatura, dos sondas de humedad de suelo y medidor portátil de pH/CE', fa: 'ایستگاه باران و دما، دو کاوشگر رطوبت خاک، pH/ECسنج دستی' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'F6', name: { en: 'Labels & site board', es: 'Etiquetas y panel de parcela', fa: 'برچسب‌ها و تابلوی زمین' }, spec: { en: '30 plant labels, one site board and three boundary markers', es: '30 etiquetas de planta, un panel de parcela y tres mojones', fa: '۳۰ برچسب گیاه، یک تابلوی زمین و سه نشانهٔ مرزی' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
      { code: 'F7', name: { en: 'Records', es: 'Registros', fa: 'دفترچه‌ها و سوابق' }, spec: { en: 'Irrigation log, input ledger and tree register, started on day one', es: 'Libro de riego, registro de insumos y libro de árboles, desde el primer día', fa: 'دفتر آبیاری، دفتر نهاده‌ها و شناسنامهٔ درختان، از روز اول' }, qty: { en: '1 set', es: '1 juego', fa: '۱ دست' } },
    ],
  },
];

export const farmPhaseOneItemCount = farmPhaseOneSystems.reduce((total, system) => total + system.items.length, 0);

// Labels for the Phase 1 scaled drawing (SVG component reads only from here).
export const farmPhaseOneDrawingCopy: {
  orchard: Localized; orchardSub: Localized; garden: Localized; gardenSub: Localized;
  waterCourt: Localized; hub: Localized; workshop: Localized; workshopNote: Localized; yard: Localized;
  nursery: Localized; compost: Localized; weather: Localized;
  track: Localized; gate: Localized; arrival: Localized; arrivalSub: Localized; welcomeBoard: Localized; guestGate: Localized;
  hens: Localized; hensSub: Localized; coop: Localized;
  padel: Localized; boulder: Localized; volleyball: Localized;
  tablePavilion: Localized; openKitchen: Localized; poolLabel: Localized; p3Short: Localized;
  fire: Localized; fireSub: Localized; p3Title: Localized;
  legendP1: Localized; legendP2: Localized; legendP3: Localized; foldNote: Localized;
  notSurvey: Localized; north: Localized; dimX: Localized; dimY: Localized; area: Localized; scaleUnit: Localized;
} = {
  orchard: { en: 'Orchard · 1,200 m²', es: 'Huerto · 1.200 m²', fa: 'باغستان · ۱۲۰۰ م²' },
  orchardSub: { en: '48 × 25 m · 60 trees · 6 rows of 10 · drip line + pollinator strips', es: '48 × 25 m · 60 árboles · 6 filas de 10 · goteo y franjas de polinizadores', fa: '۴۸ در ۲۵ متر · ۶۰ درخت · ۶ ردیف ده‌تایی · قطره‌ای و نوار گرده‌افشان' },
  garden: { en: 'Four-quarter kitchen garden · 700 m²', es: 'Huerta de cuatro cuadrantes · 700 m²', fa: 'باغچهٔ چهاربخشی · ۷۰۰ م²' },
  gardenSub: { en: '28 × 25 m · 16 beds · watering channel · picking path', es: '28 × 25 m · 16 bancales · canal de riego · senda de recolección', fa: '۲۸ در ۲۵ متر · ۱۶ کرت · جویچهٔ آب · مسیر برداشت' },
  waterCourt: { en: 'Water court', es: 'Patio del agua', fa: 'حیاط آب' },
  hub: { en: 'Staff hub', es: 'Núcleo de personal', fa: 'مرکز کارکنان' },
  workshop: { en: 'Workshop', es: 'Taller', fa: 'کارگاه' },
  workshopNote: { en: '(existing)', es: '(existente)', fa: '(موجود)' },
  yard: { en: 'Service yard', es: 'Patio de servicio', fa: 'حیاط خدماتی' },
  nursery: { en: 'Nursery', es: 'Semillero', fa: 'خزانه' },
  compost: { en: 'Compost', es: 'Compost', fa: 'کمپوست' },
  weather: { en: 'Weather', es: 'Meteo', fa: 'هوا' },
  track: { en: 'Service track · Phase 1', es: 'Pista de servicio · fase 1', fa: 'مسیر خدماتی · فاز ۱' },
  gate: { en: 'Service gate (temp.)', es: 'Portón de servicio (temp.)', fa: 'دروازهٔ خدمات (موقت)' },
  arrival: { en: 'Arrival court · 300 m²', es: 'Patio de llegada · 300 m²', fa: 'حیاط ورودی · ۳۰۰ م²' },
  arrivalSub: { en: 'PHASE 2', es: 'FASE 2', fa: 'فاز ۲' },
  welcomeBoard: { en: 'Welcome board', es: 'Panel de bienvenida', fa: 'تختهٔ خوش‌آمد' },
  guestGate: { en: 'Guest gate', es: 'Portón de invitados', fa: 'دروازهٔ مهمان' },
  hens: { en: 'Poultry · 300 m²', es: 'Aves · 300 m²', fa: 'ماکیان · ۳۰۰ م²' },
  hensSub: { en: 'PHASE 2', es: 'FASE 2', fa: 'فاز ۲' },
  coop: { en: 'Hen house', es: 'Gallinero', fa: 'لانهٔ مرغ' },
  padel: { en: 'Padel court · 10 × 20 m', es: 'Pista de pádel · 10 × 20 m', fa: 'زمین پدل · ۱۰ در ۲۰ متر' },
  boulder: { en: 'Competition boulder', es: 'Roca de competición', fa: 'صخرهٔ مسابقه‌ای' },
  volleyball: { en: 'Volleyball lawn', es: 'Césped de voleibol', fa: 'زمین والیبال' },
  tablePavilion: { en: 'Table pavilion', es: 'Pabellón de la mesa', fa: 'پاویون سفره' },
  openKitchen: { en: 'Open kitchen · slatted terrace', es: 'Cocina abierta · terraza de listones', fa: 'آشپزخانهٔ باز · تراس چوبی' },
  poolLabel: { en: 'Plunge pool', es: 'Piscina', fa: 'استخر کوچک' },
  p3Short: { en: 'Phase 3 · 200 m²', es: 'Fase 3 · 200 m²', fa: 'فاز ۳ · ۲۰۰ م²' },
  fire: { en: 'Fire courtyard', es: 'Patio del fuego', fa: 'حیاط آتشدان' },
  fireSub: { en: 'Phase 3', es: 'Fase 3', fa: 'فاز ۳' },
  p3Title: { en: 'PHASE 3 · ONLY IF APPROVED', es: 'FASE 3 · SOLO CON APROBACIÓN', fa: 'فاز ۳ · فقط با تأیید' },
  legendP1: { en: 'Built in Phase 1', es: 'Construido en la fase 1', fa: 'ساخته‌شده در فاز ۱' },
  legendP2: { en: 'Phase 2', es: 'Fase 2', fa: 'فاز ۲' },
  legendP3: { en: 'Phase 3 · only if approved', es: 'Fase 3 · solo con aprobación', fa: 'فاز ۳ · فقط با تأیید' },
  foldNote: { en: 'The same 25 × 200 m strip, drawn in two 100 m lengths (west → east)', es: 'La misma franja de 25 × 200 m, dibujada en dos tramos de 100 m (oeste → este)', fa: 'همان نوار ۲۵ در ۲۰۰ متر، در دو قطعهٔ ۱۰۰ متری (غرب به شرق) کشیده شده' },
  notSurvey: { en: 'Indicative layout — not a survey', es: 'Trazado orientativo, no es un levantamiento', fa: 'چیدمان پیشنهادی — نقشه‌برداری نیست' },
  north: { en: 'N', es: 'N', fa: 'ش' },
  dimX: { en: '200 m', es: '200 m', fa: '۲۰۰ متر' },
  dimY: { en: '25 m', es: '25 m', fa: '۲۵ متر' },
  area: { en: '25 × 200 m site · 5,000 m²', es: 'Parcela de 25 × 200 m · 5.000 m²', fa: 'زمین ۲۵ در ۲۰۰ متر · ۵۰۰۰ م²' },
  scaleUnit: { en: 'm', es: 'm', fa: 'متر' },
};

// Numbered callouts on the Phase 1 drawing, each tied back to the schedule.
export const farmPhaseOneCallouts: { id: number; ref: string; label: Localized }[] = [
  { id: 1, ref: 'A2', label: { en: 'Two 10 m³ storage tanks', es: 'Dos depósitos de 10 m³', fa: 'دو مخزن ۱۰ مترمکعبی' } },
  { id: 2, ref: 'A3–A4', label: { en: 'Pump, filter & fertigation', es: 'Bomba, filtro y fertirriego', fa: 'پمپ، فیلتر و کودآبیاری' } },
  { id: 3, ref: 'A5 · B1', label: { en: 'Valve manifold & meters', es: 'Colector de válvulas y contadores', fa: 'کلکتور شیر و کنتورها' } },
  { id: 4, ref: 'B3', label: { en: 'Orchard drip line', es: 'Línea de goteo del huerto', fa: 'خط قطره‌ای باغستان' } },
  { id: 5, ref: 'B4 · D4', label: { en: 'Beds, channel & dripper line', es: 'Bancales, canal y línea de goteo', fa: 'کرت‌ها، جویچه و خط قطره‌ای' } },
  { id: 6, ref: 'D3', label: { en: 'Pollinator strip', es: 'Franja de polinizadores', fa: 'نوار گرده‌افشان' } },
  { id: 7, ref: 'D5', label: { en: 'Shade nursery', es: 'Semillero de sombra', fa: 'خزانهٔ سایه‌دار' } },
  { id: 8, ref: 'C2', label: { en: 'Three-bay compost station', es: 'Compostera de tres módulos', fa: 'ایستگاه کمپوست سه‌حجره‌ای' } },
  { id: 9, ref: 'E1 · E5', label: { en: 'Tool store & harvest kit', es: 'Almacén de herramientas y cosecha', fa: 'انبار ابزار و کیت برداشت' } },
  { id: 10, ref: 'F3', label: { en: 'Handwash point', es: 'Lavamanos', fa: 'محل شست‌وشوی دست' } },
  { id: 11, ref: 'F1', label: { en: 'Service track', es: 'Pista de servicio', fa: 'مسیر خدماتی' } },
  { id: 12, ref: 'F5', label: { en: 'Weather & soil monitoring', es: 'Control de tiempo y suelo', fa: 'پایش هوا و خاک' } },
  { id: 13, ref: 'Phase 2', label: { en: 'Arrival court — not in Phase 1', es: 'Patio de llegada — fuera de la fase 1', fa: 'حیاط ورودی — در فاز اول نیست' } },
  { id: 14, ref: 'Phase 2', label: { en: 'Poultry orchard — not in Phase 1', es: 'Huerto de aves — fuera de la fase 1', fa: 'باغ ماکیان — در فاز اول نیست' } },
  { id: 15, ref: 'Phase 3', label: { en: 'Pavilion, pool, play garden & fire court — only if approved', es: 'Pabellón, piscina, jardín de juego y fogón — solo con aprobación', fa: 'پاویون، استخر، باغ بازی و آتشدان — فقط با تأیید' } },
];
