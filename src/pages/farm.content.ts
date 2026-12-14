import type { Locale } from '@/types';

type Localized = Record<Locale, string>;
type FarmItem = { title: Localized; detail: Localized };

export const farmZones: (FarmItem & { id: string; area: number; color: string })[] = [
  { id: 'orchard', area: 1400, color: 'bg-[#526247]',
    title: { en: 'Family orchard', es: 'Huerto frutal familiar', fa: 'باغ میوهٔ خانوادگی' },
    detail: { en: 'Seasonal fruit from trees chosen for the local climate, with drip irrigation and flowering borders for pollinators.', es: 'Fruta de temporada de árboles adaptados al clima local, con riego por goteo y bordes florales para los polinizadores.', fa: 'میوهٔ فصلی از درختان سازگار با اقلیم محلی، با آبیاری قطره‌ای و حاشیه‌های گل‌دار برای گرده‌افشان‌ها.' } },
  { id: 'garden', area: 650, color: 'bg-[#718052]',
    title: { en: 'Kitchen garden', es: 'Huerto de cocina', fa: 'باغ سبزی و گیاهان معطر' },
    detail: { en: 'Rotating vegetable beds, herbs and a small nursery. The harvest would guide what’s served at the table.', es: 'Bancales de hortalizas en rotación, aromáticas y un pequeño vivero. La cosecha marcaría el menú.', fa: 'کرت‌های سبزی با تناوب کشت، گیاهان معطر و یک نهالستان کوچک؛ برداشت فصل تعیین می‌کند چه چیزی سر سفره بیاید.' } },
  { id: 'hens', area: 400, color: 'bg-[#a56846]',
    title: { en: 'Laying hens', es: 'Gallinas ponedoras', fa: 'مرغ‌های تخم‌گذار' },
    detail: { en: 'A protected coop and rotating outdoor runs for fresh eggs, with dedicated staff access and handwashing.', es: 'Gallinero protegido y corrales exteriores rotativos para huevos frescos, con acceso de servicio y lavamanos.', fa: 'مرغدانی ایمن و محوطه‌های بازِ چرخشی برای تولید تخم‌مرغ تازه، با دسترسی جداگانهٔ کارکنان و محل شست‌وشوی دست.' } },
  { id: 'fish', area: 350, color: 'bg-[#537875]',
    title: { en: 'Freshwater fish pilot', es: 'Piloto de acuicultura de agua dulce', fa: 'طرح آزمایشی پرورش ماهی آب شیرین' },
    detail: { en: 'Space reserved for a small, fenced fish system. It goes ahead only if water supply, operating costs and local approvals make it viable.', es: 'Espacio reservado para un pequeño sistema vallado. Solo avanzará si el suministro de agua, los costes y los permisos lo permiten.', fa: 'فضایی برای یک سامانهٔ کوچک و محصور؛ اجرا تنها در صورت تأمین آب، توجیه هزینه‌های بهره‌برداری و دریافت مجوزهای محلی.' } },
  { id: 'retreat', area: 600, color: 'bg-[#c3a268]',
    title: { en: 'Retreat pavilion & farm table', es: 'Pabellón de retiro y mesa de la granja', fa: 'پاویون آرامش و سفرهٔ مزرعه' },
    detail: { en: 'A shaded space for movement, a shared table, a kitchen and accessible toilets. The first visits would be day-only.', es: 'Un espacio sombreado para moverse, una mesa común, cocina y aseos accesibles. Las primeras visitas serían de día, sin alojamiento.', fa: 'فضای سایه‌دار برای حرکات آرام، سفره‌ای جمعی، آشپزخانه و سرویس بهداشتی دسترس‌پذیر. بازدیدهای نخست فقط روزانه‌اند.' } },
  { id: 'systems', area: 450, color: 'bg-[#665c4d]',
    title: { en: 'Water, compost & service', es: 'Agua, compost y servicios', fa: 'آب، کمپوست و خدمات' },
    detail: { en: 'Rainwater storage for permitted uses, controlled composting, tools and a separate route for deliveries.', es: 'Almacenamiento de lluvia para usos autorizados, compostaje controlado, herramientas y acceso separado de carga.', fa: 'ذخیرهٔ آب باران برای مصارف مجاز، کمپوست کنترل‌شده، انبار ابزار و مسیر جداگانه برای تحویل بار.' } },
  { id: 'trails', area: 650, color: 'bg-[#90946f]',
    title: { en: 'Perimeter running loop & habitat', es: 'Circuito perimetral y hábitat', fa: 'مسیر دو پیرامونی و زیستگاه' },
    detail: { en: 'A continuous running and walking loop with shaded rest stops and native planting between guests and working areas.', es: 'Un circuito continuo para correr o caminar, con descansos a la sombra y vegetación autóctona que separa las áreas de trabajo.', fa: 'مسیر پیوسته برای دویدن و پیاده‌روی با استراحتگاه‌های سایه‌دار و گیاهان بومی، جدا از محدودهٔ کاری مزرعه.' } },
  { id: 'pool', area: 300, color: 'bg-[#387588]',
    title: { en: 'Swimming pool & deck', es: 'Piscina y terraza', fa: 'استخر شنا و عرشه' },
    detail: { en: 'A fenced guest pool and shaded deck, separate from the fish system; subject to water and safety review.', es: 'Piscina vallada y terraza sombreada, independientes de la acuicultura y sujetas a revisión de agua y seguridad.', fa: 'استخر محصور مهمانان و عرشهٔ سایه‌دار، جدا از سامانهٔ پرورش ماهی و مشروط به بررسی آب و ایمنی.' } },
  { id: 'fire', area: 200, color: 'bg-[#925742]',
    title: { en: 'Central fire courtyard', es: 'Patio central con fogón', fa: 'حیاط مرکزی آتشدان' },
    detail: { en: 'A large circular gathering space with stone seating and a contained fire feature, subject to fire approvals and seasonal restrictions.', es: 'Un gran círculo de encuentro con bancos de piedra y un fogón contenido, sujeto a permisos y restricciones de temporada.', fa: 'محوطهٔ گردهمایی بزرگ و دایره‌ای با نشیمن سنگی و آتشدان محصور، مشروط به مجوز و محدودیت‌های فصلی.' } },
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
  intro: { en: 'We’re planning a small day retreat on our half-hectare family farm. An orchard, kitchen garden and fresh eggs would feed a seasonal table, with a small freshwater fish pilot only if the land and water can support it.', es: 'Proyectamos un retiro de día en nuestra granja familiar de media hectárea. El frutal, las hortalizas y los huevos frescos abastecerían una mesa de temporada. Solo se estudiará un piloto de acuicultura si el terreno y el agua lo permiten.', fa: 'در مزرعهٔ نیم‌هکتاری خانواده‌مان، یک خلوتگاه کوچک روزانه طراحی می‌کنیم. میوهٔ باغ، سبزی و تخم‌مرغ تازه به سفرهٔ فصلی می‌رسند؛ پرورش آزمایشی ماهی تنها در صورت ظرفیت مناسب زمین و آب بررسی می‌شود.' },
  status: { en: 'Concept stage · No dates on sale', es: 'En proyecto · Sin fechas a la venta', fa: 'در مرحلهٔ طراحی · بدون فروش بلیت' },
  imageNote: { en: 'Garden inspiration, not a photo of the farm.', es: 'Inspiración de jardín, no es una foto de la granja.', fa: 'نمای الهام‌بخش باغ؛ عکس مزرعه نیست.' },
  plan: { en: 'The farm plan', es: 'El plan de la granja', fa: 'طرح مزرعه' },
  planTitle: { en: 'Nine spaces, one working farm', es: 'Nueve espacios, una granja productiva', fa: 'نه فضا، یک مزرعهٔ فعال' },
  planNote: { en: 'Indicative land allocation, not a site survey. Access, water, soil, existing structures and required setbacks will shape the final plan.', es: 'Reparto orientativo, no un levantamiento del terreno. El acceso, el agua, el suelo, las construcciones existentes y las distancias obligatorias definirán el plan final.', fa: 'تقسیم‌بندی پیشنهادی مساحت است، نه نقشه‌برداری زمین. راه دسترسی، آب، خاک، بناهای موجود و حریم‌های قانونی طرح نهایی را تعیین می‌کنند.' },
  day: { en: 'A day on the farm', es: 'Un día en la granja', fa: 'یک روز در مزرعه' },
  phases: { en: 'How we’ll start', es: 'Cómo empezaremos', fa: 'از کجا شروع می‌کنیم' },
  enquiry: { en: 'Ask about the farm', es: 'Consulta sobre la granja', fa: 'پرس‌وجو دربارهٔ مزرعه' },
  enquiryNote: { en: 'Tell us how you’d like to visit. This is an enquiry, not a reservation or payment.', es: 'Cuéntanos cómo te gustaría visitarnos. Es una consulta, no una reserva ni un pago.', fa: 'بگویید چه بازدیدی در نظر دارید. این پیام صرفاً پرس‌وجو است، نه رزرو یا پرداخت.' },
} satisfies Record<string, Localized>;

export const farmDay: FarmItem[] = [
  { title: { en: 'Arrive & slow down', es: 'Llegar y bajar el ritmo', fa: 'رسیدن و آرام گرفتن' }, detail: { en: 'Start in the shade with tea and optional gentle movement.', es: 'Empieza a la sombra con té y una sesión opcional de movimiento suave.', fa: 'روز را در سایه با چای و در صورت تمایل با حرکات آرام آغاز کنید.' } },
  { title: { en: 'Walk the growing loop', es: 'Recorrer los cultivos', fa: 'قدم‌زدن میان کشتزارها' }, detail: { en: 'See what is in season on a guided orchard and garden walk; working animal areas stay staff-only.', es: 'Descubre la temporada en un paseo guiado; las zonas de animales quedan reservadas al personal.', fa: 'با راهنما از باغ و سبزی‌کاری دیدن کنید؛ ورود به محل نگهداری جانوران فقط برای کارکنان است.' } },
  { title: { en: 'Share the harvest', es: 'Compartir la cosecha', fa: 'نشستن کنار سفرهٔ برداشت' }, detail: { en: 'Sit down to a seasonal lunch, using farm produce when available and named local suppliers to fill gaps.', es: 'Comparte un almuerzo de temporada con productos de la granja cuando los haya y de proveedores locales identificados.', fa: 'ناهار فصلی را کنار هم میل کنید؛ از محصولات مزرعه در زمان برداشت و از تولیدکنندگان محلی شناخته‌شده در زمان کمبود استفاده می‌شود.' } },
];

export const farmPhases: FarmItem[] = [
  { title: { en: 'Survey, water & planting', es: 'Estudio, agua y plantación', fa: 'بررسی زمین، آب و کاشت' }, detail: { en: 'Map existing uses, test soil and water, and check dry-season supply before planting orchard trees and trial beds.', es: 'Cartografiar usos, analizar suelo y agua y comprobar el suministro en época seca antes de plantar frutales y bancales de prueba.', fa: 'پیش از کاشت درختان و کرت‌های آزمایشی، کاربری‌های موجود را مشخص می‌کنیم، خاک و آب را می‌سنجیم و تأمین آب فصل خشک را بررسی می‌کنیم.' } },
  { title: { en: 'Eggs & small day visits', es: 'Huevos y pequeñas visitas de día', fa: 'تخم‌مرغ و بازدیدهای کوچک روزانه' }, detail: { en: 'Add hens once care and egg handling are in place. Host small groups only after access, sanitation and food service are ready and approved.', es: 'Incorporar gallinas con un plan de cuidado y manejo de huevos. Recibir grupos pequeños solo con accesos, saneamiento y servicio de comidas aprobados.', fa: 'پس از آماده‌شدن برنامهٔ مراقبت و نگهداری تخم‌مرغ، مرغ‌ها اضافه می‌شوند. پذیرش گروه‌های کوچک به آمادگی و تأیید دسترسی، بهداشت و پذیرایی بستگی دارد.' } },
  { title: { en: 'Fish only if feasible', es: 'Peces solo si es viable', fa: 'ماهی، فقط در صورت امکان‌سنجی مثبت' }, detail: { en: 'Assess water, energy, welfare and discharge with a specialist before stocking. Keep the area planted if the pilot doesn’t make sense.', es: 'Evaluar con un especialista el agua, la energía, el bienestar y los vertidos antes de introducir peces. Mantener el área plantada si no es viable.', fa: 'پیش از ماهی‌ریزی، آب، انرژی، رفاه جانوران و دفع پساب با متخصص بررسی می‌شود. اگر طرح توجیه نداشته باشد، زمین زیر پوشش گیاهی می‌ماند.' } },
];
