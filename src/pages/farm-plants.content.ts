import type { Localized } from './farm.content';

const text = (fa: string, en: string, es: string): Localized => ({ fa, en, es });

export const plantsCopy = {
  label: text('دفتر کشت · فاز اول', 'Planting journal · Phase 1', 'Cuaderno de cultivo · Fase 1'),
  title: text('چه چیزی در مزرعه می‌کاریم؟', 'What will we grow on the farm?', '¿Qué cultivaremos en la granja?'),
  intro: text('از آلوئه‌ورا در خزانهٔ آزمایشی تا درختان میوه و سبزی‌های سفرهٔ مزرعه؛ هر گروه جای خودش را دارد و انتخاب نهایی به شرایط زمین بستگی دارد.', 'From aloe vera in the trial nursery to fruit trees and greens for the farm table, each group has a place. Final choices depend on site conditions.', 'Desde el aloe vera en el semillero de ensayo hasta los frutales y las verduras para la mesa, cada grupo tiene su lugar. La selección final depende del terreno.'),
  aloeTitle: text('آلوئه‌ورا؛ اول آزمایش، بعد گسترش', 'Aloe vera: trial first, expand later', 'Aloe vera: primero probar, luego ampliar'),
  aloeIntro: text('پیشنهاد فاز اول: چند گلدان برچسب‌دار در بخش آفتاب‌گیر و قابل‌حفاظت کنار خزانهٔ موجود در طرح. این آزمایش نه کرت تازه‌ای به نقشه اضافه می‌کند و نه از سهم باغستان کم می‌کند.', 'Phase 1 proposal: start with a few labelled pots in a sunny, sheltered spot beside the planned nursery. This adds no beds to the plan and takes no land from the orchard.', 'Propuesta para la fase 1: empezar con unas macetas etiquetadas en un lugar soleado y protegido junto al semillero previsto. No añade bancales ni resta terreno al huerto frutal.'),
  aloeNote: text('این بخش برای تکثیر و نمایش گیاه است، نه مصرف خوراکی یا فرآوری ژل.', 'This trial is for propagation and display, not for food or gel processing.', 'Este ensayo es para propagación y exhibición, no para consumo ni elaboración de gel.'),
  photoNote: text('تصاویر مفهومی موجود؛ عکس برداشت‌شده از مزرعه یا نمونهٔ شناسایی گیاه نیستند.', 'Existing concept renderings, not site photographs or plant identification images.', 'Vistas conceptuales existentes; no son fotos del terreno ni imágenes para identificar plantas.'),
  orchardTitle: text('باغستان پیشنهادی · ۶۰ اصله', 'Proposed orchard · 60 trees', 'Huerto frutal propuesto · 60 árboles'),
  orchardNote: text('تعدادها از برنامهٔ فاز اول آمده‌اند؛ رقم و پایهٔ درخت پس از بررسی اقلیم، آب و خاک انتخاب می‌شود.', 'Counts follow the Phase 1 schedule; choose cultivars and rootstocks after reviewing climate, water and soil.', 'Las cantidades siguen el programa de la fase 1; las variedades y los portainjertos se eligen tras revisar el clima, el agua y el suelo.'),
  bedsTitle: text('باغچهٔ چهاربخشی · ۱۶ کرت', 'Four-quarter garden · 16 beds', 'Huerta de cuatro cuadrantes · 16 bancales'),
  bedsNote: text('چهار کرت در هر بخش؛ این گروه‌بندی نمونهٔ یک چرخه است، نه تخصیص دائمی یا تقویم قطعی کاشت.', 'Four beds per quarter. This is one example rotation, not a permanent allocation or fixed planting calendar.', 'Cuatro bancales por cuadrante. Es un ejemplo de rotación, no una asignación permanente ni un calendario fijo.'),
  habitat: text('کنار کرت‌ها، نوار گل‌های بومی برای گرده‌افشان‌ها در نظر گرفته شده؛ گونه‌ها پس از شناخت پوشش گیاهی محل انتخاب می‌شوند.', 'Native flowering strips beside the beds are planned for pollinators; species will be chosen after reviewing local vegetation.', 'Se prevén franjas de flores autóctonas junto a los bancales para polinizadores; las especies se elegirán tras revisar la vegetación local.'),
  planLink: text('دیدن جانمایی خزانه، کرت‌ها و باغستان در فاز اول', 'Locate the nursery, beds and orchard in Phase 1', 'Ubicar el semillero, los bancales y el huerto frutal en la fase 1'),
};

export const aloeSteps = [
  { title: text('۱. جای مناسب', '1. Choose the spot', '1. Elegir el lugar'), detail: text('آفتاب را تدریجی بیشتر کنید؛ برای شب‌های سرد و یخبندان، امکان جابه‌جایی گلدان‌ها را در نظر بگیرید.', 'Increase sun exposure gradually and keep pots movable for cold nights and frost.', 'Aumentar el sol gradualmente y prever el traslado de las macetas en noches frías o con heladas.') },
  { title: text('۲. آب جداگانه', '2. Water separately', '2. Regar por separado'), detail: text('گلدان زهکش‌دار و بستر سبک؛ فقط پس از خشک‌شدن بستر آبیاری کنید، نه طبق برنامهٔ سبزی‌های برگی.', 'Use pots with drainage and a free-draining mix. Water once the mix dries, not on the leafy greens’ schedule.', 'Usar macetas con drenaje y sustrato poroso. Regar cuando se seque, no con el calendario de las hortalizas de hoja.') },
  { title: text('۳. ثبت نتیجه', '3. Record results', '3. Registrar resultados'), detail: text('مصرف آب، رشد پاجوش‌ها و آسیب سرما یا پوسیدگی را ثبت کنید. گسترش فقط پس از دیدن عملکرد در گرما و سرما.', 'Log water use, offset growth and any cold damage or rot. Expand only after seeing how plants handle heat and cold.', 'Registrar consumo de agua, brotes, daños por frío y pudrición. Ampliar solo tras observar la respuesta al calor y al frío.') },
];

// Match the Phase 1 D1 schedule; the test guards the shared total.
export const orchardMix = [
  { id: 'pomegranate', count: 18, name: text('انار', 'Pomegranate', 'Granado') },
  { id: 'fig', count: 14, name: text('انجیر', 'Fig', 'Higuera') },
  { id: 'olive', count: 12, name: text('زیتون', 'Olive', 'Olivo') },
  { id: 'citrus', count: 10, name: text('مرکبات', 'Citrus', 'Cítricos') },
  { id: 'quince', count: 6, name: text('به', 'Quince', 'Membrillero') },
];

export const gardenQuarters = [
  { title: text('سبزی برگی', 'Leafy greens', 'Hojas'), detail: text('کاهو و برگ چغندر', 'Lettuce and chard', 'Lechuga y acelga') },
  { title: text('ریشه‌ای', 'Roots', 'Raíces'), detail: text('هویج و تربچه', 'Carrots and radishes', 'Zanahoria y rábano') },
  { title: text('حبوبات', 'Legumes', 'Leguminosas'), detail: text('نخودفرنگی یا لوبیا، بسته به فصل', 'Peas or beans, depending on season', 'Guisantes o judías, según la estación') },
  { title: text('گیاهان معطر', 'Culinary herbs', 'Aromáticas'), detail: text('جعفری، گشنیز و ریحان در فصل مناسب', 'Parsley, coriander and basil in suitable seasons', 'Perejil, cilantro y albahaca en su temporada') },
];
