const ASSETS = {
  sunflowerHoop: 'site-images/pexels-atai-anarbek-2160540497-38262904.jpg',
  giftSetting: 'site-images/pexels-firdevs-3490736-30249110.jpg',
  bridalHoop: 'site-images/pexels-jonathanborba-19882190.jpg',
  coupleHoop: 'site-images/pexels-mlkbnl-10074873.jpg',
  personalizedNames: 'site-images/pexels-bruno-mattos-2148523065-30206388.jpg',
  stitching: 'site-images/pexels-nhavan-36930598.jpg',
  keepsake: 'site-images/pexels-rebornfilmes-30138395.jpg',
  bridalDetail: 'site-images/pexels-rebornfilmes-40521590.jpg',
  floralHoop: 'site-images/pexels-saliha-nur-sogutlu-1892471882-35360709.jpg',
  embroideredLinen: 'site-images/pexels-sena-124841843-14181283.jpg'
};

const AZALEA = {
  name: 'AZALEA — NORHAN MAGDI',
  logo: document.querySelector('.brand-logo').getAttribute('src'),
  whatsapp: '+201063119142',
  currency: 'EGP',
  specialEmbroideryFee: 100,
  fallbackImage: ASSETS.sunflowerHoop,
  categories: [
    { id: 'wedding', name: { ar: 'الزفاف والخطوبة', en: 'Weddings & engagements' }, subcategories: ['wedding-handkerchiefs', 'engagement-gifts'] },
    { id: 'personalized', name: { ar: 'الأسماء والأحرف', en: 'Names & initials' }, subcategories: ['personalized-handkerchiefs', 'name-and-date', 'initials'] },
    { id: 'gifts', name: { ar: 'هدايا مطرزة', en: 'Embroidered gifts' }, subcategories: ['custom-gifts'] }
  ],
  occasions: [
    { id: 'wedding', name: { ar: 'الزفاف', en: 'Wedding' } },
    { id: 'engagement', name: { ar: 'الخطوبة', en: 'Engagement' } },
    { id: 'gift', name: { ar: 'هدية', en: 'Gift' } }
  ]
};

const products = [
  {
    id: 'wedding-handkerchief',
    name: { ar: 'منديل زفاف مطرز', en: 'Wedding Embroidered Handkerchief' },
    category: 'wedding',
    subcategory: 'wedding-handkerchiefs',
    occasions: ['wedding', 'gift'],
    image: ASSETS.bridalHoop,
    gallery: [
      ASSETS.bridalHoop,
      ASSETS.keepsake
    ],
    price: 500,
    featured: true,
    isNew: true,
    description: { ar: 'قطعة تذكارية مخصصة لمناسبة الزفاف. يمكن طلب تطريز اسم أو تاريخ؛ تُؤكَّد تفاصيل التصميم والتوفر قبل التنفيذ.', en: 'A keepsake request for a wedding occasion. Name or date embroidery may be requested; design details and availability are confirmed before making.' },
    personalization: { name: true, initials: true, dateOrText: true },
    threadColors: [],
    designStyles: [],
    colors: [],
    sizes: [],
    giftPackaging: null,
    preparationTime: null
  },
  {
    id: 'personalized-names',
    name: { ar: 'منديل الأسماء الشخصية', en: 'Personalized Name Handkerchief' },
    category: 'personalized',
    subcategory: 'personalized-handkerchiefs',
    occasions: ['gift'],
    image: ASSETS.personalizedNames,
    gallery: [
      ASSETS.coupleHoop,
      ASSETS.embroideredLinen
    ],
    price: 400,
    featured: true,
    isNew: false,
    description: { ar: 'منديل يمكن تخصيصه باسم أو أحرف تختارينها. يُنسّق شكل التطريز معك قبل البدء.', en: 'A handkerchief request that can be personalized with a chosen name or initials. The embroidery details are agreed with you before work begins.' },
    personalization: { name: true, initials: true, dateOrText: true },
    threadColors: [],
    designStyles: [],
    colors: [],
    sizes: [],
    giftPackaging: null,
    preparationTime: null
  },
  {
    id: 'engagement-gift',
    name: { ar: 'هدية خطوبة مطرزة', en: 'Embroidered Engagement Gift' },
    category: 'wedding',
    subcategory: 'engagement-gifts',
    occasions: ['engagement', 'gift'],
    image: ASSETS.bridalDetail,
    gallery: [
      ASSETS.bridalDetail,
      ASSETS.bridalHoop
    ],
    price: 500,
    featured: true,
    isNew: true,
    description: { ar: 'فكرة هدية لمناسبة الخطوبة مع إمكانية طلب تفاصيل شخصية. تُراجع الخيارات والتفاصيل مع أزاليا قبل التأكيد.', en: 'A gift idea for an engagement, with personalization available by request. Options and details are confirmed with AZALEA before proceeding.' },
    personalization: { name: true, initials: true, dateOrText: true },
    threadColors: [],
    designStyles: [],
    colors: [],
    sizes: [],
    giftPackaging: null,
    preparationTime: null
  },
  {
    id: 'names-dates',
    name: { ar: 'تطريز اسم وتاريخ', en: 'Name & Date Embroidery' },
    category: 'personalized',
    subcategory: 'name-and-date',
    occasions: ['wedding', 'gift'],
    image: ASSETS.stitching,
    gallery: [
      ASSETS.stitching,
      ASSETS.floralHoop
    ],
    price: 350,
    featured: false,
    isNew: false,
    description: { ar: 'طلب شخصي يجمع اسماً وتاريخاً على قطعة قماشية. تُؤكَّد القطعة والتفاصيل المتاحة قبل التنفيذ.', en: 'A personalized request combining a name and a date on an embroidered fabric piece. The piece and available details are confirmed before making.' },
    personalization: { name: true, initials: true, dateOrText: true },
    threadColors: [],
    designStyles: [],
    colors: [],
    sizes: [],
    giftPackaging: null,
    preparationTime: null
  },
  {
    id: 'custom-gift',
    name: { ar: 'هدية تطريز حسب الطلب', en: 'Custom Embroidered Gift' },
    category: 'gifts',
    subcategory: 'custom-gifts',
    occasions: ['gift'],
    image: ASSETS.giftSetting,
    gallery: [
      ASSETS.giftSetting,
      ASSETS.keepsake
    ],
    price: 500,
    featured: false,
    isNew: true,
    description: { ar: 'شاركي فكرة هديتك والنص أو الأحرف التي ترغبين بها. نوع القطعة والتفاصيل والتوفر تُناقش مباشرة قبل التأكيد.', en: 'Share your gift idea and the text or initials you have in mind. The item, details and availability are discussed directly before confirmation.' },
    personalization: { name: true, initials: true, dateOrText: true },
    threadColors: [],
    designStyles: [],
    colors: [],
    sizes: [],
    giftPackaging: null,
    preparationTime: null
  },
  {
    id: 'initial-monogram',
    name: { ar: 'تطريز الأحرف الأولى', en: 'Initial Monogram' },
    category: 'personalized',
    subcategory: 'initials',
    occasions: ['gift'],
    image: ASSETS.floralHoop,
    gallery: [
      ASSETS.floralHoop,
      ASSETS.embroideredLinen
    ],
    price: 300,
    featured: true,
    isNew: false,
    description: { ar: 'طلب تطريز بالأحرف الأولى كهدية أو قطعة شخصية. يُتفق على شكل التنفيذ والتوفر قبل البدء.', en: 'An initial embroidery request for a personal piece or gift. The execution details and availability are agreed before work begins.' },
    personalization: { name: false, initials: true, dateOrText: false },
    threadColors: [],
    designStyles: [],
    colors: [],
    sizes: [],
    giftPackaging: null,
    preparationTime: null
  }
];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.warn(`Unable to read ${key} from localStorage.`, error);
    return fallback;
  }
}

const getProduct = id => products.find(product => product.id === id);

const state = {
  lang: localStorage.getItem('azalea-lang') || 'ar',
  theme: localStorage.getItem('azalea-theme') || 'light',
  favorites: readStorage('azalea-favorites', []),
  cart: readStorage('azalea-cart', []),
  filter: 'all',
  occasion: '',
  subcategory: '',
  search: '',
  sort: 'featured',
  currentPath: '',
  currentHash: '',
  ribbonsPaused: false
};
if (!Array.isArray(state.favorites)) state.favorites = [];
if (!Array.isArray(state.cart)) state.cart = [];
state.cart = state.cart.filter(item => item && getProduct(item.id));
if (state.lang !== 'en' && state.lang !== 'ar') state.lang = 'ar';
if (state.theme !== 'dark' && state.theme !== 'light') state.theme = 'light';

const $main = $('#mainContent');
const t = (ar, en) => state.lang === 'ar' ? ar : en;
const escapeHTML = value => String(value == null ? '' : value).replace(/[&<>'"]/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
}[char]));
const localized = value => value && value[state.lang] ? value[state.lang] : '';
const allLanguages = value => value && typeof value === 'object'
  ? Object.values(value).filter(part => typeof part === 'string').join(' ')
  : String(value || '');
let assistantMessageSequence = 0;
function subcategoryLabel(id) {
  const names = {
    'wedding-handkerchiefs': { ar: 'مناديل الزفاف', en: 'Wedding handkerchiefs' },
    'engagement-gifts': { ar: 'هدايا الخطوبة', en: 'Engagement gifts' },
    'personalized-handkerchiefs': { ar: 'مناديل شخصية', en: 'Personalized handkerchiefs' },
    'name-and-date': { ar: 'اسم وتاريخ', en: 'Name & date' },
    initials: { ar: 'الأحرف الأولى', en: 'Initials' },
    'custom-gifts': { ar: 'هدايا حسب الطلب', en: 'Custom gifts' }
  };
  return localized(names[id]) || id;
}
const formatPrice = amount => `${escapeHTML(AZALEA.currency)} ${Number(amount).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-EG')}`;
const normalizedQuantity = value => Math.min(99, Math.max(1, Number(value) || 1));
const productOrderTotal = (product, quantity, specialEmbroidery) => product.price * normalizedQuantity(quantity)
  + (specialEmbroidery ? AZALEA.specialEmbroideryFee * normalizedQuantity(quantity) : 0);
const price = product => product.price != null
  ? formatPrice(product.price)
  : t('السعر عند الاستفسار', 'Price on inquiry');
const waNumber = () => AZALEA.whatsapp.replace(/\D/g, '');

function whatsappLink(lines) {
  if (/X/i.test(AZALEA.whatsapp) || !/^[+\d\s().-]+$/.test(AZALEA.whatsapp.trim())) return null;
  const number = waNumber();
  if (number.length < 8 || number.length > 15) return null;
  const recipient = number.charAt(0) === '0' ? `2${number}` : number;
  return `https://wa.me/${recipient}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function applyLocale() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('arabic', state.lang === 'ar');
  document.body.classList.toggle('theme-dark', state.theme === 'dark');
  document.body.classList.toggle('theme-light', state.theme === 'light');
  $('.language-toggle span').text(state.lang === 'ar' ? 'EN' : 'ع');
  $('.language-toggle').attr('aria-label', t('التبديل إلى الإنجليزية', 'Switch to Arabic'));
  $('.theme-toggle').text(state.theme === 'dark' ? '☼' : '◐');
  $('.theme-toggle').attr('aria-label', t('تفعيل الوضع الداكن', 'Toggle dark mode'));
  $('.menu-toggle').attr('aria-label', t('فتح القائمة', 'Open menu'));
  $('.mobile-close').attr('aria-label', t('إغلاق القائمة', 'Close menu'));
  $('.assistant-reopen').attr('aria-label', t('فتح مساعد أزاليا', 'Open AZALEA assistant'));
  $('.assistant-minimize').attr('aria-label', t('تصغير المساعد', 'Minimize assistant'));
  $('.assistant-close').attr('aria-label', t('إغلاق المساعد', 'Close assistant'));
  $('.assistant').attr('aria-label', t('مساعد تسوق أزاليا', 'AZALEA shopping assistant'));
  $('.search-toggle').attr('aria-label', t('فتح البحث', 'Open site search'));
  $('#siteSearchResults').attr('aria-label', t('نتائج البحث', 'Search results'));
  $('.site-search-clear').attr('aria-label', t('مسح البحث', 'Clear search'));
  $('#siteSearchInput').attr({
    placeholder: t('ابحثي عن قطعة أو مناسبة أو صفحة', 'Search pieces, occasions or pages'),
    'aria-label': t('البحث في كل محتوى الموقع', 'Search all site content')
  });
  $('#assistantInput').attr({
    placeholder: t('اكتبي سؤالك هنا…', 'Type your question here…'),
    'aria-label': t('اكتبي سؤالك لمساعد أزاليا', 'Ask the AZALEA assistant')
  });
  $('#assistantForm button[type="submit"]').attr('aria-label', t('إرسال السؤال', 'Send question'));
  $('[data-motion-toggle]').attr('aria-label', state.ribbonsPaused ? t('تشغيل حركة الصور', 'Play image motion') : t('إيقاف حركة الصور', 'Pause image motion'));
  $('[data-motion-toggle]').attr('aria-pressed', String(state.ribbonsPaused)).text(state.ribbonsPaused ? '▶' : 'Ⅱ');
  $('.desktop-nav, .mobile-menu nav').attr('aria-label', t('التنقل الرئيسي', 'Main navigation'));
  $('.favorite-count').text(state.favorites.length);
  $('.cart-count').text(state.cart.reduce((sum, item) => sum + Number(item.qty || 1), 0));
  $('.cart-toggle').attr('aria-label', t('فتح سلة التسوق', 'Open shopping cart'));
  $('.cart-close').attr('aria-label', t('إغلاق سلة التسوق', 'Close shopping cart'));
  $('.cart-head strong').text(t('سلة التسوق', 'Shopping cart'));
  $('.cart-footer p').text(t('راجعي القطع المختارة ثم تابعي إلى نموذج الطلب لإضافة بيانات التواصل والتسليم.', 'Review your selected pieces, then continue to the order form to add contact and delivery details.'));
  $('.cart-checkout').text(t('متابعة إلى نموذج الطلب', 'Continue to order form'));
  $('[data-i18n-ar][data-i18n-en]').each(function () {
    $(this).text(state.lang === 'ar' ? $(this).data('i18n-ar') : $(this).data('i18n-en'));
  });
}

function breadcrumb(parts) {
  return `<div class="breadcrumbs"><a href="#/">${t('الرئيسية', 'Home')}</a>${parts.map(part => `<span> / ${escapeHTML(part)}</span>`).join('')}</div>`;
}

function normalizeSearch(value) {
  return String(value || '').toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .trim();
}

function siteSearchEntries() {
  const entries = [
    { type: 'page', title: { ar: 'الرئيسية', en: 'Home' }, description: { ar: 'تعرّفي على أزاليا والمجموعات والقطع المختارة وطريقة الطلب.', en: 'Discover AZALEA, collections, featured pieces and how to order.' }, keywords: 'azalea brand home welcome الرئيسية أزاليا العلامة' , href: '#/' },
    { type: 'page', title: { ar: 'المجموعات والقطع', en: 'Collections & pieces' }, description: { ar: 'ابحثي وتصفحي المنتجات والتصنيفات حسب النوع أو المناسبة.', en: 'Search and browse products and filter by category or occasion.' }, keywords: 'catalog collections category products browse search المجموعات القطع المنتجات التصنيفات بحث كتالوج' , href: '#/collections?category=all' },
    { type: 'page', title: { ar: 'التطريز الخاص', en: 'Custom embroidery' }, description: { ar: 'جهّزي طلباً مخصصاً وشاركي الاسم أو الأحرف والتفاصيل.', en: 'Prepare a custom request with a name, initials and details.' }, keywords: 'custom embroidery personalization name initials date thread design studio التطريز تخصيص اسم احرف تاريخ خيط نقش' , href: '#/custom' },
    { type: 'page', title: { ar: 'المناسبات والهدايا', en: 'Occasions & gifts' }, description: { ar: 'اكتشفي القطع المرتبطة بالزفاف والخطوبة والهدايا.', en: 'Discover pieces associated with weddings, engagements and gifts.' }, keywords: 'occasion gifts wedding engagement present مناسبات هدايا زفاف خطوبة' , href: '#/occasions' },
    { type: 'page', title: { ar: 'قصتنا', en: 'Our story' }, description: { ar: 'اقرئي عن أزاليا نورهان مجدي وفلسفة الحرفة والتخصيص.', en: 'Learn about AZALEA NORHAN MAGDI, craftsmanship and personalization.' }, keywords: 'story craftsmanship handmade about philosophy قصتنا حرفة صناعة يدوية من نحن' , href: '#/story' },
    { type: 'page', title: { ar: 'المعرض البصري', en: 'Visual gallery' }, description: { ar: 'صور إلهامية من أجواء أزاليا. الصور المعروضة إلهامية وليست توثيقاً للمنتجات.', en: 'Inspirational AZALEA imagery; displayed images are illustrative, not product documentation.' }, keywords: 'gallery photos images visual inspiration pictures صور معرض بصري' , href: '#/gallery' },
    { type: 'page', title: { ar: 'الطلب والتواصل', en: 'Contact & orders' }, description: { ar: 'جهزي رسالة تتضمن الاسم والهاتف والقطعة والكمية ومنطقة التسليم ثم راجعيها في واتساب.', en: 'Prepare a message with your name, phone, piece, quantity and delivery area to review in WhatsApp.' }, keywords: 'contact order whatsapp phone delivery name form request تواصل طلب واتساب هاتف تسليم منطقة توصيل' , href: '#/contact' },
    { type: 'page', title: { ar: 'طريقة الطلب', en: 'How to order' }, description: { ar: 'اختاري قطعة، أرسلي تفاصيلك، وراجعي رسالة واتساب للتأكيد. لا يحفظ الموقع الطلب.', en: 'Choose a piece, share details and review your WhatsApp message. This site does not store orders.' }, keywords: 'how order steps order form whatsapp choose confirm طريقة كيف أطلب خطوات' , href: '#/contact' }
  ];
  AZALEA.categories.forEach(category => {
    entries.push({
      type: 'collection',
      title: category.name,
      description: { ar: `استعرضي مجموعة ${category.name.ar} ضمن كتالوج أزاليا.`, en: `Explore the ${category.name.en} collection in the AZALEA catalog.` },
      keywords: `${category.name.ar} ${category.name.en} ${category.subcategories.join(' ')}`,
      href: `#/collections?category=${encodeURIComponent(category.id)}`
    });
  });
  products.forEach(product => {
    const category = AZALEA.categories.find(item => item.id === product.category);
    const occasions = product.occasions.map(id => AZALEA.occasions.find(occasion => occasion.id === id)).filter(Boolean);
    entries.push({
      type: 'product',
      title: product.name,
      description: product.description,
      keywords: `${allLanguages(category && category.name)} ${occasions.map(occasion => allLanguages(occasion.name)).join(' ')} ${product.subcategory} ${product.personalization.name ? 'name اسم' : ''} ${product.personalization.initials ? 'initials الأحرف' : ''} ${product.personalization.dateOrText ? 'date التاريخ' : ''}`,
      href: `#/product/${encodeURIComponent(product.id)}`
    });
  });
  return entries;
}

function searchSite(query) {
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) return [];
  const tokens = normalizedQuery.split(/\s+/).filter(token => token.length > 1);
  return siteSearchEntries().map(entry => {
    const title = normalizeSearch(allLanguages(entry.title));
    const searchable = normalizeSearch(`${allLanguages(entry.description)} ${entry.keywords}`);
    const score = tokens.reduce((total, token) => total +
      (title.includes(token) ? 5 : 0) +
      (searchable.includes(token) ? 1 : 0), 0);
    return { entry, score };
  }).filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(result => result.entry);
}

function renderSiteSearch(query) {
  const results = $('#siteSearchResults');
  const field = $('#siteSearchInput');
  const value = String(query || '').trim();
  $('.site-search-clear').prop('hidden', !value);
  if (!value) {
    results.prop('hidden', true).empty();
    field.attr('aria-expanded', 'false');
    return;
  }
  const matches = searchSite(value);
  const typeNames = {
    page: t('صفحة', 'PAGE'),
    collection: t('مجموعة', 'COLLECTION'),
    product: t('قطعة', 'PIECE')
  };
  results.html(matches.length
    ? matches.map((entry, index) => `<a class="site-search-result" role="option" id="site-search-result-${index}" href="${entry.href}"><span class="search-result-type">${typeNames[entry.type]}</span><span class="search-result-copy"><strong>${escapeHTML(localized(entry.title))}</strong><small>${escapeHTML(localized(entry.description))}</small></span><span class="search-result-arrow" aria-hidden="true">↗</span></a>`).join('')
    : `<div class="site-search-empty" role="status">${t('لا توجد نتائج مطابقة. جرّبي كلمة أخرى.', 'No matching results. Try a different search.')}</div>`);
  results.prop('hidden', false);
  field.attr('aria-expanded', 'true');
}

function assistantAnswer(question) {
  const query = normalizeSearch(question);
  const unknown = t('لا أعرف. يمكنكِ التواصل معنا مباشرة للتأكد من هذه المعلومة.', "I don't know. Please contact us directly to confirm.");
  if (/^(hi|hello|hey|hiya|good morning|good afternoon|good evening|مرحبا|اهلا|السلام عليكم|صباح الخير|مساء الخير)[!.؟?\s]*$/i.test(query)) {
    return { text: t('أهلاً بكِ في أزاليا. كيف أساعدك اليوم؟ يمكنكِ سؤالي عن القطع أو التخصيص أو طريقة الطلب.', 'Hello and welcome to AZALEA. How can I help today? Ask about pieces, personalization or how to order.') };
  }
  if (/^(how are you|how are things|how is it going|how's it going|ازيك|ازيك عاملة ايه|كيف حالك)[!.؟?\s]*$/i.test(query)) {
    return { text: t('أنا بخير، شكراً لسؤالك. كيف أساعدك في أزاليا؟', "I'm doing well, thank you for asking. How can I help with AZALEA?") };
  }
  if (/^(thanks|thank you|شكرا|شكراً|تسلمي|مع السلامه|وداعا)[!.؟?\s]*$/i.test(query)) {
    return { text: t('على الرحب والسعة. يسعدني مساعدتك في أي وقت.', "You're very welcome. I'm happy to help whenever you need.") };
  }
  if (/(shipping|delivery|payment|material|fabric|cotton|silk|preparation|turnaround|address|hours|شحن|توصيل|دفع|خامة|قماش|قطن|حرير|مدة التجهيز|وقت التجهيز|عنوان|مواعيد)/i.test(query)) {
    return { text: unknown };
  }
  if (/(what can you do|what can you help|how can you help|what can i ask|site about|this website|this site|help me|help|ايه هو الموقع|عن الموقع|موقع أزاليا|الموقع ده|ساعديني|تساعديني|المساعدة)/i.test(query)) {
    return {
      text: t('أساعدك في اكتشاف القطع والهدايا، شرح خيارات التخصيص المتاحة، العثور على صفحات الموقع، وتجهيز رسالة استفسار. اسأليني عن أي منها:', 'I can help you discover pieces and gifts, explain listed personalization options, navigate the site and prepare an enquiry. Ask me about any of these:'),
      links: [
        { label: t('المجموعات', 'Collections'), href: '#/collections?category=all' },
        { label: t('التطريز الخاص', 'Custom embroidery'), href: '#/custom' },
        { label: t('طريقة الطلب', 'How to order'), href: '#/contact' }
      ]
    };
  }
  if (/(contact|talk to|reach you|message you|تواصل|اتواصل|اكلمكم|كلمكم|كلموني)/i.test(query)) {
    return {
      text: t('يمكنكِ استخدام صفحة الطلب والتواصل، أو فتح صفحة الطلب لتجهيز رسالة واتساب ومراجعتها قبل إرسالها. لا تُرسل الرسالة أو تُحفظ تلقائياً.', 'Visit Contact & Orders to prepare a WhatsApp message and review it before sending. Messages are not sent or saved automatically.'),
      links: [{ label: t('الطلب والتواصل', 'Contact & orders'), href: '#/contact' }]
    };
  }
  if (/(where|navigate|navigation|direction|guide me|how do i get|take me to|menu|find a page|site pages|website|فين|اين|أين|ازاي.*(اروح|اوصل)|كيف اصل|كيف اذهب|فين اروح|دليل|اتنقل|التنقل|القائمة|الصفحات)/i.test(query)) {
    const destinations = [
      { label: t('الرئيسية', 'Home'), href: '#/' },
      { label: t('المجموعات', 'Collections'), href: '#/collections?category=all' },
      { label: t('التطريز الخاص', 'Custom embroidery'), href: '#/custom' },
      { label: t('المناسبات والهدايا', 'Occasions & gifts'), href: '#/occasions' },
      { label: t('قصتنا', 'Our story'), href: '#/story' },
      { label: t('المعرض', 'Gallery'), href: '#/gallery' },
      { label: t('الطلب والتواصل', 'Contact & orders'), href: '#/contact' }
    ];
    let destination = null;
    if (/(home|homepage|الرئيسية|الصفحة الرئيسية)/i.test(query)) destination = destinations[0];
    else if (/(collection|catalog|products|المجموعات|المنتجات|الكتالوج)/i.test(query)) destination = destinations[1];
    else if (/(custom|personalization|embroidery|تطريز|تخصيص)/i.test(query)) destination = destinations[2];
    else if (/(occasion|gift|wedding|engagement|مناسبة|هدية|زفاف|خطوبة)/i.test(query)) destination = destinations[3];
    else if (/(story|about|قصتنا|حكايتنا)/i.test(query)) destination = destinations[4];
    else if (/(gallery|images|photos|المعرض|الصور)/i.test(query)) destination = destinations[5];
    else if (/(contact|order|whatsapp|تواصل|طلب|واتساب)/i.test(query)) destination = destinations[6];
    return destination
      ? { text: t(`يمكنكِ الوصول إلى ${destination.label} من القائمة الرئيسية، أو فتحها مباشرة من هنا:`, `You can find ${destination.label} in the main menu, or open it directly here:`), links: [destination] }
      : { text: t('ستجدين روابط جميع الصفحات في القائمة الرئيسية: الرئيسية، المجموعات، التطريز الخاص، المناسبات والهدايا، قصتنا، المعرض، والطلب والتواصل.', 'The main menu links to Home, Collections, Custom Embroidery, Occasions & Gifts, Our Story, Gallery and Contact & Orders.'), links: destinations };
  }
  if (/(price|pricing|cost|how much|السعر|الاسعار|بكام|كم سعر)/i.test(query)) {
    return { text: t('لا توجد أسعار منشورة في الكتالوج حالياً. السعر يُؤكَّد عند الاستفسار عن القطعة.', 'Prices are not currently listed in the catalog. Please enquire about a piece to confirm its price.'), links: [{ label: t('الاستفسار عن قطعة', 'Enquire about a piece'), href: '#/collections?category=all' }] };
  }
  if (/(what do you sell|what products|what do you offer|what is available|products offered|what categories|what types|what kinds|ايه المنتجات|بتبيعوا|ماذا تقدم|المنتجات المتاحة|تصنيفات|انواع المنتجات)/i.test(query)) {
    return { text: t('يضم الكتالوج حالياً مناديل مطرزة للزفاف، وقطعاً شخصية بالأسماء والأحرف والتواريخ، وهدايا تطريز حسب الطلب. التفاصيل والتوفر تُؤكَّد معك مباشرة.', 'The current catalog includes wedding handkerchiefs, personalized name/initial/date pieces and custom embroidered gifts. Details and availability are confirmed directly with you.'), links: [{ label: t('تصفحي كل المجموعات', 'Browse all collections'), href: '#/collections?category=all' }] };
  }
  if (/(personal|custom|customi[sz]|initial|monogram|embroidery|thread|design|name|date|تخصيص|مخصص|تفصيل|حروف|احرف|خيط|نمط|اسم|تاريخ|تطريز)/i.test(query)) {
    return { text: t('حسب بيانات القطعة، يمكن طلب الاسم أو الأحرف الأولى أو تاريخ أو نص قصير عند إتاحته. ألوان الخيوط والأنماط والتغليف غير المدرجة تحتاج إلى تأكيد مباشر؛ لا توجد معاينة تطريز رقمية.', 'Depending on the piece, you can request a name, initials, or a date/short text where available. Unlisted thread colors, styles and gift packaging need direct confirmation; there is no digital embroidery preview.'), links: [{ label: t('استوديو التطريز الخاص', 'Custom embroidery studio'), href: '#/custom' }] };
  }
  if (/(gift|wedding|engagement|زفاف|خطوبة|هدية|مناسبات)/i.test(query)) {
    const occasion = /(wedding|زفاف)/i.test(query) ? 'wedding' : /(engagement|خطوبة)/i.test(query) ? 'engagement' : 'gift';
    const matches = products.filter(product => product.occasions.includes(occasion));
    if (matches.length) return {
      text: t('إليكِ قطعاً مرتبطة بهذه المناسبة في الكتالوج الحالي. التفاصيل والتوفر تُؤكَّد عند الاستفسار:', 'Here are current catalog pieces associated with that occasion. Details and availability are confirmed when you enquire:'),
      links: matches.slice(0, 3).map(product => ({ label: localized(product.name), href: `#/product/${encodeURIComponent(product.id)}` }))
    };
  }
  if (/(azalea|brand|norhan magdi|who made|من هي|أزاليا|نورهان|العلامة|قصتنا)/i.test(query)) {
    return { text: t('أزاليا — نورهان مجدي علامة للتطريز الشخصي والهدايا المطرزة، وتدور فكرتها حول العناية بالتفاصيل واللحظات التي تستحق أن تُحفظ.', 'AZALEA — NORHAN MAGDI is a personalized embroidery and gift brand centered on thoughtful details and moments worth keeping.'), links: [{ label: t('اقرئي قصتنا', 'Read our story'), href: '#/story' }] };
  }
  if (/(testimonial|review|customer|reviews|تقييم|آراء|عميلات|العملاء)/i.test(query)) {
    return { text: t('النص المعروض ضمن قسم الآراء على الصفحة الرئيسية مُعرّف بوضوح على أنه نموذج تجريبي، وليس تقييماً حقيقياً من عميلة.', 'The testimonial text on the homepage is clearly identified as illustrative demo content, not a real customer review.') };
  }
  if (/(gallery|photos|pictures|images|gallery|صور|معرض|picture|photo)/i.test(query)) {
    return { text: t('يوجد معرض بصري في صفحة المعرض. الصور الحالية إلهامية فقط وليست توثيقاً لمنتجات أزاليا.', 'The Gallery page contains a visual gallery. Its current images are inspirational and do not document AZALEA products.'), links: [{ label: t('زيارة المعرض', 'Visit the gallery'), href: '#/gallery' }] };
  }
  if (/(order|ordering|how do i order|buy|purchase|whatsapp|طلب|اطلب|اشتري|شراء|واتساب)/i.test(query)) {
    return { text: t('اختاري قطعة من المجموعات، ثم جهّزي رسالة طلبك في صفحة الطلب والتواصل. بعد التحقق من الحقول يفتح واتساب لمراجعة الرسالة وإرسالها بنفسك؛ الموقع لا يحفظ الطلب ولا يؤكده.', 'Choose a piece from Collections, then prepare a request on Contact & Orders. Once the form is validated, WhatsApp opens for you to review and send the message; this site does not store or confirm orders.'), links: [{ label: t('الطلب والتواصل', 'Contact & orders'), href: '#/contact' }, { label: t('استعراض القطع', 'Browse pieces'), href: '#/collections?category=all' }] };
  }
  const ignoredTerms = new Set(['what', 'which', 'show', 'find', 'looking', 'about', 'please', 'product', 'products', 'piece', 'pieces', 'available', 'have', 'this', 'that', 'with', 'some', 'tell', 'اقدر', 'ممكن', 'عايز', 'عاوزه', 'اريد', 'عايزة', 'ما', 'هل', 'عن', 'من', 'في', 'على', 'ايه', 'اي', 'دي', 'ده', 'المنتجات', 'القطع', 'قطعة']);
  const tokens = query.split(/\s+/).filter(token => token.length > 2 && !ignoredTerms.has(token));
  const matches = products.map(product => {
    const category = AZALEA.categories.find(item => item.id === product.category);
    const occasionNames = product.occasions.map(id => AZALEA.occasions.find(occasion => occasion.id === id)).filter(Boolean).map(occasion => allLanguages(occasion.name)).join(' ');
    const title = normalizeSearch(allLanguages(product.name));
    const details = normalizeSearch(`${allLanguages(product.description)} ${allLanguages(category && category.name)} ${occasionNames}`);
    const score = tokens.reduce((total, token) => total + (title.includes(token) ? 4 : 0) + (details.includes(token) ? 1 : 0), 0);
    return { product, score };
  }).filter(item => item.score >= 4).sort((a, b) => b.score - a.score).slice(0, 3);
  if (matches.length) {
    return {
      text: t('هذه القطع من الكتالوج الحالي تبدو مرتبطة بسؤالك:', 'These current catalog pieces seem related to your question:'),
      links: matches.map(({ product }) => ({ label: localized(product.name), href: `#/product/${encodeURIComponent(product.id)}` }))
    };
  }
  if (/(collection|browse|catalog|مجموع|كتالوج|القطع)/i.test(query)) {
    return { text: t('يمكنكِ استخدام بحث الموقع في الأعلى، أو تصفح الكتالوج والتصفية حسب المجموعة والمناسبة.', 'Use the site search above, or browse the catalog and filter by collection or occasion.'), links: [{ label: t('فتح المجموعات', 'Open collections'), href: '#/collections?category=all' }] };
  }
  return { text: unknown };
}

function submitAssistantQuestion(question) {
  const value = String(question || '').trim();
  if (!value) return;
  const responseId = ++assistantMessageSequence;
  const messages = $('.assistant-messages');
  messages.append(`<div class="assistant-message user">${escapeHTML(value)}</div><div class="assistant-message bot assistant-typing" data-assistant-response="${responseId}" role="status">${t('أفكر…', 'Thinking…')} <span aria-hidden="true">···</span></div>`);
  messages.scrollTop(messages[0] ? messages[0].scrollHeight : 0);
  const answer = assistantAnswer(value);
  window.setTimeout(() => {
    const links = (answer.links || []).map(link => `<a class="assistant-product-link" href="${link.href}">${escapeHTML(link.label)} ↗</a>`).join('');
    $(`[data-assistant-response="${responseId}"]`).replaceWith(`<div class="assistant-message bot">${escapeHTML(answer.text)}${links}</div>`);
    messages.scrollTop(messages[0] ? messages[0].scrollHeight : 0);
  }, 1400);
}

function collectionCard(category, title, image) {
  return `<a class="collection-card reveal" href="#/collections?category=${encodeURIComponent(category)}"><img loading="lazy" src="${image}" alt="${escapeHTML(title)}"><div class="collection-overlay"><span>${t('مجموعة', 'Collection')}</span><h3>${escapeHTML(title)}</h3></div></a>`;
}

function productCard(product) {
  const favorite = state.favorites.includes(product.id);
  return `<article class="product-card reveal">
    <div class="product-media">
      <a href="#/product/${encodeURIComponent(product.id)}" aria-label="${t('عرض تفاصيل', 'View details')}: ${escapeHTML(localized(product.name))}">
        <img loading="lazy" src="${product.image}" alt="${escapeHTML(localized(product.name))}">
      </a>
      ${product.isNew ? `<span class="product-tag">${t('جديد', 'NEW')}</span>` : product.featured ? `<span class="product-tag">${t('مختار', 'SELECTED')}</span>` : ''}
      <button class="favorite-btn ${favorite ? 'active' : ''}" type="button" data-favorite="${escapeHTML(product.id)}" aria-pressed="${favorite}" aria-label="${favorite ? t('إزالة من المفضلة', 'Remove from favorites') : t('إضافة إلى المفضلة', 'Add to favorites')}">${favorite ? '♥' : '♡'}</button>
    </div>
    <div class="product-info"><h3><a href="#/product/${encodeURIComponent(product.id)}">${escapeHTML(localized(product.name))}</a></h3>
      <div class="product-meta"><span>${price(product)}</span><a href="#/product/${encodeURIComponent(product.id)}">${t('التفاصيل', 'Details')} →</a></div>
      <div class="product-card-actions"><button class="btn btn-secondary" type="button" data-add-cart="${escapeHTML(product.id)}">${t('أضيفي للسلة', 'Add to cart')}</button></div>
    </div>
  </article>`;
}

function heroPage() {
  const featured = products.filter(product => product.featured).slice(0, 4);
  const craftImages = [ASSETS.stitching, ASSETS.floralHoop, ASSETS.embroideredLinen];
  const heroSlides = [
    { image: ASSETS.bridalHoop, caption: t('حكاية تُطرز لتبقى', 'A story stitched to be kept'), alt: t('عروس تحمل طوقاً مطرزاً بالزهور', 'A bride holding a floral embroidery hoop') },
    { image: ASSETS.stitching, caption: t('كل غرزة لها حكاية', 'Every stitch has a story'), alt: t('تطريز يدوي داخل طوق أصفر', 'Hand embroidery in a yellow hoop') },
    { image: ASSETS.bridalDetail, caption: t('لليوم الذي لا يُنسى', 'For a day worth remembering'), alt: t('حذاء زفاف وتفاصيل مطرزة', 'Wedding shoes with embroidered details') },
    { image: ASSETS.floralHoop, caption: t('حديقة صغيرة من الخيوط', 'A little garden in thread'), alt: t('طوق تطريز بأزهار ملونة', 'An embroidery hoop with colorful flowers') },
    { image: ASSETS.coupleHoop, caption: t('ذكرى يشاركها اثنان', 'A keepsake made to be shared'), alt: t('شخصان يحملان قطعة تطريز', 'Two people holding an embroidered keepsake') },
    { image: ASSETS.embroideredLinen, caption: t('لمسات يدوية، بهدوء', 'Hand-finished, quietly personal'), alt: t('قماش أبيض بتفاصيل تطريز زهرية', 'White fabric with floral embroidery details') },
    { image: ASSETS.sunflowerHoop, caption: t('زهر يرافق الذكرى', 'Flowers to mark a moment'), alt: t('تطريز عباد الشمس داخل طوق', 'Sunflower embroidery inside a hoop') },
    { image: ASSETS.giftSetting, caption: t('لحظة هادئة من عالم أزاليا', 'A quiet moment from AZALEA'), alt: t('أكواب شاي مرتبة على صينية منسوجة', 'Teacups arranged on a woven tray') },
    { image: ASSETS.keepsake, caption: t('تفاصيل تحتفظ بمعناها', 'Details that hold their meaning'), alt: t('يدان تمسكان بخاتم فوق قماش أبيض', 'Hands holding a ring over white fabric') }
  ];
  const slideWidth = 100 / (heroSlides.length * 2);
  const heroSlideMarkup = (slide, index, duplicate) => `<div class="hero-slide" style="flex:0 0 ${slideWidth}%" role="group" aria-roledescription="${t('شريحة', 'slide')}" aria-label="${index + 1} ${t('من', 'of')} ${heroSlides.length}"${duplicate ? ' aria-hidden="true"' : ''}>
    <img ${index === 0 && !duplicate ? 'fetchpriority="high"' : ''} loading="eager" decoding="async" src="${slide.image}" alt="${duplicate ? '' : escapeHTML(slide.alt)}">
    <span class="handwritten-caption" dir="${state.lang === 'ar' ? 'rtl' : 'ltr'}">${escapeHTML(slide.caption)}</span>
  </div>`;
  const ribbonImages = Object.values(ASSETS);
  return `<div class="page">
    <section class="hero">
      <div class="hero-copy reveal"><img class="hero-logo" src="${AZALEA.logo}" alt="AZALEA — NORHAN MAGDI"><span class="eyebrow">${t('AZALEA — تطريز يدوي', 'AZALEA — HAND EMBROIDERY')}</span>
        <h1>${t('ذكريات تُطرز<br>بعناية', 'Memories stitched<br>with care')}</h1>
        <p>${t('قطع قماش أنيقة بتفاصيل يدوية وأحرف وأسماء وتواريخ تخصك أنت أو شخص تحبه.', 'Thoughtful embroidered keepsakes, made personal with the names, initials and dates that matter to you.')}</p>
        <div class="hero-actions"><a class="btn btn-primary" href="#/collections">${t('اكتشفي المجموعات', 'Explore collections')}</a><a class="btn btn-secondary" href="#/custom">${t('اطلبي تطريزاً خاصاً', 'Request custom embroidery')}</a></div>
      </div>
      <div class="hero-gallery reveal" role="region" aria-roledescription="${t('معرض صور متحرك', 'carousel')}" aria-label="${t('حكاية أزاليا بالصور', 'AZALEA in pictures')}">
        <div class="hero-gallery-viewport"><div class="hero-gallery-track" style="width:${heroSlides.length * 200}%">${heroSlides.map((slide, index) => heroSlideMarkup(slide, index, false)).join('')}${heroSlides.map((slide, index) => heroSlideMarkup(slide, index, true)).join('')}</div></div>
        <div class="hero-gallery-controls"><span class="hero-gallery-counter" aria-hidden="true"><i></i></span><button class="motion-toggle" type="button" data-motion-toggle aria-pressed="${state.ribbonsPaused}" aria-label="${state.ribbonsPaused ? t('تشغيل حركة الصور', 'Play image motion') : t('إيقاف حركة الصور', 'Pause image motion')}">${state.ribbonsPaused ? '▶' : 'Ⅱ'}</button></div>
        <div class="hero-badge">${t('يدوي<br>وشخصي', 'HANDMADE<br>& PERSONAL')}</div>
      </div>
    </section>
    <section class="section"><div class="section-heading reveal"><div><span class="eyebrow">${t('اختاري مناسبتك', 'Find your moment')}</span><h2 class="section-title">${t('مجموعات أزاليا', 'The collections')}</h2></div><a class="text-link" href="#/collections">${t('عرض الكل', 'View all')}</a></div>
      <div class="collections-grid">${collectionCard('wedding', t('الزفاف والخطوبة', 'Weddings & engagements'), ASSETS.bridalHoop)}${collectionCard('personalized', t('الأسماء والأحرف', 'Names & initials'), ASSETS.coupleHoop)}${collectionCard('gifts', t('الهدايا الشخصية', 'Personal gifts'), ASSETS.giftSetting)}</div>
    </section>
    <section class="section"><div class="section-heading reveal"><div><span class="eyebrow">${t('مختارة بعناية', 'Selected with care')}</span><h2 class="section-title">${t('قطع مميزة', 'Featured pieces')}</h2></div><a class="text-link" href="#/collections">${t('تصفحي الكتالوج', 'Browse the catalog')}</a></div><div class="product-grid">${featured.map(productCard).join('')}</div></section>
    <section class="editorial-grid reveal"><div class="editorial-image"><img loading="lazy" src="${ASSETS.stitching}" alt="${t('تطريز يدوي داخل طوق', 'Hand embroidery in a hoop')}"></div><div class="editorial-copy"><span class="eyebrow" style="color:#dbaab1">${t('حسب الطلب', 'MADE PERSONAL')}</span><h2>${t('معنى في كل غرزة', 'Meaning in every stitch')}</h2><p>${t('نحوّل الاسم أو التاريخ أو الأحرف إلى تفاصيل يدوية هادئة. الخيارات والتصميم النهائي يُؤكّدان معك قبل التنفيذ.', 'A name, date or initials become a thoughtful keepsake. Available choices and the final design are confirmed with you before making.')}</p><a class="btn" href="#/custom">${t('ابدئي طلبك الخاص', 'Begin a custom request')}</a></div></section>
    <section class="section"><div class="section-heading reveal"><div><span class="eyebrow">${t('من يدي إلى يدك', 'From hand to hand')}</span><h2 class="section-title">${t('حكاية الحرفة', 'The care behind the craft')}</h2></div></div><div class="craft-grid">${craftImages.map((src, index) => `<div class="craft-item reveal"><img loading="lazy" src="${src}" alt="${t('تفاصيل حرفية', 'Craft detail')} ${index + 1}"></div>`).join('')}</div></section>
    <section class="story-strip reveal"><div class="story-strip-image"><img loading="lazy" src="${ASSETS.embroideredLinen}" alt="${t('تفاصيل تطريز على قماش أبيض', 'Embroidery details on white fabric')}"></div><div class="story-strip-copy"><span class="eyebrow">${t('حكايتنا', 'OUR STORY')}</span><h2>${t('تقدير هادئ للجمال', 'A quiet celebration of beauty')}</h2><p>${t('أزاليا — نورهان مجدي علامة تطريز تحتفي بالحرفية والتخصيص واللحظات التي تستحق أن تُحفظ.', 'AZALEA — NORHAN MAGDI celebrates craftsmanship, thoughtful personalization and the moments worth keeping.')}</p><a class="text-link" href="#/story">${t('اكتشفي قصتنا', 'Discover our story')}</a></div></section>
    <section class="section"><div class="section-heading"><div><span class="eyebrow">${t('ثلاث خطوات بسيطة', 'A simple three-step process')}</span><h2 class="section-title">${t('كيف تطلبين', 'How to order')}</h2></div></div><div class="how-grid"><div class="how-step"><span>01</span><h3>${t('اختاري', 'Choose')}</h3><p>${t('تصفحي القطع أو ابدئي بطلب تطريز خاص.', 'Browse the pieces or start a custom request.')}</p></div><div class="how-step"><span>02</span><h3>${t('شاركي فكرتك', 'Make it personal')}</h3><p>${t('أرسلي الاسم أو الأحرف والتفاصيل التي تهمك.', 'Share the name, initials and details that matter to you.')}</p></div><div class="how-step"><span>03</span><h3>${t('أكّدي عبر واتساب', 'Confirm on WhatsApp')}</h3><p>${t('تُجهّز رسالة بطلبك لتراجعيها وتتواصلي مباشرة. لا يحفظ الموقع الطلب.', 'Review your prepared request and continue the conversation directly. The website does not save orders.')}</p></div></div></section>
    <section class="quote-section reveal"><span class="eyebrow">${t('نص تجريبي للمعاينة', 'DEMO CONTENT')}</span><blockquote>${t('لحظة صغيرة تتحول إلى قطعة يحتفظ بها القلب.', 'A small moment becomes a keepsake held close.')}</blockquote><small>${t('نموذج تجريبي — ليس مراجعة حقيقية من عميلة', 'Illustrative demo content — not a real customer review')}</small></section>
    <section class="newsletter reveal"><span class="eyebrow" style="color:#dbaab1">${t('مع أزاليا', 'WITH AZALEA')}</span><h2>${t('لنتحدث عن فكرتك', 'Let’s talk about your idea')}</h2><p>${t('جهزي تفاصيلك وأرسليها مباشرة عبر واتساب. لا يتم حفظ الطلب على الموقع.', 'Prepare your details and send them directly on WhatsApp. Requests are not stored on this website.')}</p><a href="#/contact">${t('تجهيز طلب', 'Prepare a request')} →</a></section>
    <section class="visual-ribbon-section" aria-label="${t('شريط الصور الإلهامية', 'Inspirational image ribbon')}">
      <div class="ribbon-heading"><div><span class="eyebrow">${t('من عالم أزاليا', 'A GLIMPSE OF AZALEA')}</span><h2 class="section-title">${t('تفاصيل تروي حكاية', 'Details that tell a story')}</h2></div><button class="motion-toggle ribbon-motion-toggle" type="button" data-motion-toggle aria-pressed="${state.ribbonsPaused}" aria-label="${state.ribbonsPaused ? t('تشغيل حركة الصور', 'Play image motion') : t('إيقاف حركة الصور', 'Pause image motion')}">${state.ribbonsPaused ? '▶' : 'Ⅱ'}</button></div>
      <div class="instagram-strip"><div class="instagram-track">${ribbonImages.concat(ribbonImages).map((src, index) => {
        const duplicate = index >= ribbonImages.length;
        const imageIndex = index % ribbonImages.length;
        return `<a href="#/gallery" ${duplicate ? 'tabindex="-1" aria-hidden="true"' : `aria-label="${t('استكشفي معرض الصور', 'Explore the visual gallery')} ${imageIndex + 1}"`}><img loading="lazy" src="${src}" alt="${duplicate ? '' : `${t('صورة إلهامية من عالم أزاليا', 'Inspirational image from AZALEA')} ${imageIndex + 1}`}"></a>`;
      }).join('')}</div></div>
    </section>
  </div>`;
}

function filteredProducts() {
  let result = products.slice();
  if (state.filter === 'favorites') result = result.filter(product => state.favorites.includes(product.id));
  else if (state.filter !== 'all') result = result.filter(product => product.category === state.filter);
  if (state.subcategory) result = result.filter(product => product.subcategory === state.subcategory);
  if (state.occasion) result = result.filter(product => product.occasions.includes(state.occasion));
  if (state.search.trim()) {
    const query = state.search.trim().toLocaleLowerCase();
    result = result.filter(product => `${product.name.ar} ${product.name.en} ${product.description.ar} ${product.description.en}`.toLocaleLowerCase().includes(query));
  }
  if (state.sort === 'name') result.sort((a, b) => localized(a.name).localeCompare(localized(b.name)));
  if (state.sort === 'new') result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  if (state.sort === 'price') result.sort((a, b) => {
    if (a.price == null) return b.price == null ? 0 : 1;
    if (b.price == null) return -1;
    return a.price - b.price;
  });
  if (state.sort === 'featured') result.sort((a, b) => Number(b.featured) - Number(a.featured));
  return result;
}

function renderCatalogResults() {
  const result = filteredProducts();
  const category = AZALEA.categories.find(item => item.id === state.filter);
  const subcategories = category ? category.subcategories : [];
  $('#productCount').text(`${result.length} ${t('قطعة', 'pieces')}`);
  $('#catalogSubcategory').html(`<option value="">${t('كل التصنيفات الفرعية', 'All subcategories')}</option>${subcategories.map(id => `<option value="${id}">${escapeHTML(subcategoryLabel(id))}</option>`).join('')}`);
  $('#catalogGrid').html(result.length
    ? result.map(productCard).join('')
    : `<div class="empty-state"><h3>${t('لا توجد قطع مطابقة', 'No matching pieces')}</h3><p>${t('جرّبي تغيير البحث أو التصفية.', 'Try changing your search or filters.')}</p><button class="btn btn-secondary" type="button" data-clear-filters>${t('مسح التصفية', 'Clear filters')}</button></div>`);
  $('.filter-chip').removeClass('active').filter(function () {
    return $(this).data('filter') === state.filter;
  }).addClass('active');
  $('#catalogSubcategory').val(state.subcategory);
  $('#catalogOccasion').val(state.occasion);
  bindFavoriteButtons();
  bindImageFallbacks('#catalogGrid');
  revealElements();
}

function collectionsPage() {
  const categories = [['all', t('الكل', 'All')], ['favorites', t('المفضلة', 'Favorites')], ...AZALEA.categories.map(category => [category.id, localized(category.name)])];
  const currentCategory = AZALEA.categories.find(category => category.id === state.filter);
  const subcategories = currentCategory ? currentCategory.subcategories : [];
  const result = filteredProducts();
  return `<div class="page">${breadcrumb([t('المجموعات', 'Collections')])}<section class="section">
    <div class="section-heading"><div><span class="eyebrow">${t('الكتالوج', 'THE CATALOG')}</span><h1 class="section-title">${t('مجموعات وقطع', 'Collections & pieces')}</h1></div><span id="productCount">${result.length} ${t('قطعة', 'pieces')}</span></div>
    <p class="catalog-image-note">${t('الصور المعروضة إلهامية وليست توثيقاً للقطع النهائية. تُؤكَّد تفاصيل كل قطعة عند الطلب.', 'Images are illustrative and do not document finished pieces. Final product details are confirmed when you enquire.')}</p>
    <div class="product-toolbar"><label class="search-box"><span aria-hidden="true">⌕</span><input id="productSearch" type="search" value="${escapeHTML(state.search)}" placeholder="${t('ابحثي عن قطعة…', 'Search pieces…')}" aria-label="${t('البحث في المنتجات', 'Search products')}"></label>
      <div class="filters">${categories.map(([id, name]) => `<button class="filter-chip ${state.filter === id ? 'active' : ''}" type="button" data-filter="${escapeHTML(id)}">${escapeHTML(name)}</button>`).join('')}
        <select class="select-control" id="catalogSubcategory" aria-label="${t('التصنيف الفرعي', 'Subcategory')}"><option value="">${t('كل التصنيفات الفرعية', 'All subcategories')}</option>${subcategories.map(id => `<option value="${id}" ${state.subcategory === id ? 'selected' : ''}>${escapeHTML(subcategoryLabel(id))}</option>`).join('')}</select>
        <select class="select-control" id="catalogOccasion" aria-label="${t('المناسبة', 'Occasion')}"><option value="">${t('كل المناسبات', 'All occasions')}</option>${AZALEA.occasions.map(occasion => `<option value="${occasion.id}" ${state.occasion === occasion.id ? 'selected' : ''}>${escapeHTML(localized(occasion.name))}</option>`).join('')}</select>
        <select class="select-control" id="sortProducts" aria-label="${t('ترتيب المنتجات', 'Sort products')}"><option value="featured" ${state.sort === 'featured' ? 'selected' : ''}>${t('مختارة', 'Featured')}</option><option value="new" ${state.sort === 'new' ? 'selected' : ''}>${t('الأحدث', 'Newest')}</option><option value="name" ${state.sort === 'name' ? 'selected' : ''}>${t('الاسم', 'Name')}</option><option value="price" ${state.sort === 'price' ? 'selected' : ''}>${t('السعر', 'Price')}</option></select>
        <button class="filter-chip clear-filters" type="button" data-clear-filters>${t('مسح التصفية', 'Clear filters')}</button>
      </div></div>
    <div class="product-grid" id="catalogGrid">${result.length ? result.map(productCard).join('') : `<div class="empty-state"><h3>${t('لا توجد قطع مطابقة', 'No matching pieces')}</h3><p>${t('جرّبي تغيير البحث أو التصفية.', 'Try changing your search or filters.')}</p><button class="btn btn-secondary" type="button" data-clear-filters>${t('مسح التصفية', 'Clear filters')}</button></div>`}</div>
  </section></div>`;
}

function productPage(id) {
  const product = getProduct(id);
  if (!product) return `<div class="page">${breadcrumb([t('غير موجود', 'Not found')])}<section class="section empty-state"><h1>${t('القطعة غير موجودة', 'Piece not found')}</h1><a class="text-link" href="#/collections">${t('العودة للمجموعات', 'Back to collections')}</a></section></div>`;
  const gallery = product.gallery.length ? product.gallery : [product.image];
  const fields = [];
  if (product.personalization.name) fields.push(`<label>${t('الاسم', 'Name')}<input id="detailName" maxlength="40" placeholder="${t('اختياري — يُؤكَّد قبل التنفيذ', 'Optional — confirmed before making')}"></label>`);
  if (product.personalization.initials) fields.push(`<label>${t('الأحرف الأولى', 'Initials')}<input id="detailInitials" maxlength="8" placeholder="${t('اختياري', 'Optional')}"></label>`);
  if (product.personalization.dateOrText) fields.push(`<label>${t('تاريخ أو نص قصير', 'Date or short text')}<input id="detailDate" maxlength="60" placeholder="${t('اختياري — يُؤكَّد قبل التنفيذ', 'Optional — confirmed before making')}"></label>`);
  if (product.threadColors.length) fields.push(`<label>${t('لون الخيط المتاح', 'Available thread color')}<select id="detailThread"><option value="">${t('اختاري', 'Choose')}</option>${product.threadColors.map(color => `<option value="${escapeHTML(color)}">${escapeHTML(color)}</option>`).join('')}</select></label>`);
  if (product.designStyles.length) fields.push(`<label>${t('النمط المتاح', 'Available design style')}<select id="detailStyle"><option value="">${t('اختاري', 'Choose')}</option>${product.designStyles.map(style => `<option value="${escapeHTML(style)}">${escapeHTML(style)}</option>`).join('')}</select></label>`);
  if (product.colors.length) fields.push(`<label>${t('اللون', 'Color')}<select id="detailColor"><option value="">${t('اختاري', 'Choose')}</option>${product.colors.map(color => `<option value="${escapeHTML(color)}">${escapeHTML(color)}</option>`).join('')}</select></label>`);
  if (product.sizes.length) fields.push(`<label>${t('المقاس', 'Size')}<select id="detailSize"><option value="">${t('اختاري', 'Choose')}</option>${product.sizes.map(size => `<option value="${escapeHTML(size)}">${escapeHTML(size)}</option>`).join('')}</select></label>`);
  if (product.giftPackaging === true) fields.push(`<label class="option-check"><input id="detailGift" type="checkbox"> ${t('أضيفي تغليف هدية', 'Add gift packaging')}</label>`);
  const related = products.filter(item => item.id !== product.id && item.category === product.category).concat(products.filter(item => item.id !== product.id && item.category !== product.category)).slice(0, 4);
  return `<div class="page">${breadcrumb([t('المجموعات', 'Collections'), localized(product.name)])}<section class="product-detail">
    <div class="gallery-column"><div class="thumbs">${gallery.map((image, index) => `<button type="button" class="${index === 0 ? 'active' : ''}" data-gallery="${escapeHTML(image)}" aria-label="${t('عرض الصورة', 'View image')} ${index + 1}"><img loading="${index ? 'lazy' : 'eager'}" src="${image}" alt="${escapeHTML(localized(product.name))} ${index + 1}"></button>`).join('')}</div>
      <button class="main-image" id="openProductImage" type="button" aria-label="${t('عرض الصورة بحجم كامل', 'View full-size image')}"><img id="detailMainImage" src="${gallery[0]}" alt="${escapeHTML(localized(product.name))}"></button>
    </div>
    <div class="detail-info"><span class="eyebrow">${t('قطعة أزاليا', 'AN AZALEA PIECE')}</span><h1>${escapeHTML(localized(product.name))}</h1><div class="price">${price(product)}</div><p class="price-estimate">${t('الإجمالي التقديري', 'Estimated total')}: <strong id="detailTotal" aria-live="polite">${formatPrice(product.price)}</strong></p><p class="price-note">${t('يشمل السعر التخصيص الأساسي. التغليف وأي طلب خاص غير مدرج يحتاج إلى تأكيد.', 'Price includes standard personalization. Packaging and unlisted custom requests need confirmation.')}</p><p class="detail-description">${escapeHTML(localized(product.description))}</p>
      ${fields.length ? `<div class="detail-options">${fields.join('')}</div>` : ''}
      <p class="availability-note">${t('الصورة إلهامية وليست توثيقاً للقطعة النهائية. تفاصيل اللون والتغليف والتنفيذ تُؤكَّد عند الاستفسار.', 'This image is illustrative and does not document the finished piece. Color, packaging and execution details are confirmed when you enquire.')}</p>
      <div class="detail-options"><label class="full">${t('ملاحظات إضافية', 'Additional notes')}<textarea id="detailNotes" rows="3" placeholder="${t('شاركينا فكرتك أو أي تفاصيل أخرى', 'Share your idea or any other details')}"></textarea></label></div>
      <div class="detail-actions"><div class="qty-control"><button type="button" data-detail-qty="-1" aria-label="${t('تقليل الكمية', 'Decrease quantity')}">−</button><span id="detailQty">1</span><button type="button" data-detail-qty="1" aria-label="${t('زيادة الكمية', 'Increase quantity')}">+</button></div><button class="btn btn-secondary detail-add-cart" id="detailAddCart" type="button">${t('أضيفي للسلة', 'Add to cart')}</button><button class="btn btn-primary" id="productWhatsApp" type="button">${t('استفسري عبر واتساب', 'Enquire on WhatsApp')}</button></div>
      <p class="order-disclaimer">${t('يفتح واتساب برسالة جاهزة للمراجعة. لا يتم تأكيد الطلب أو حفظه على الموقع.', 'Opens WhatsApp with a prepared message for review. The website does not confirm or save your order.')}</p>
    </div></section>
    <section class="section"><div class="section-heading"><div><span class="eyebrow">${t('قد يعجبك أيضاً', 'YOU MAY ALSO LIKE')}</span><h2 class="section-title">${t('قطع ذات صلة', 'Related pieces')}</h2></div></div><div class="product-grid">${related.map(productCard).join('')}</div></section></div>`;
}

function customPage() {
  return `<div class="page">${breadcrumb([t('التطريز الخاص', 'Custom embroidery')])}<section class="section">
    <div class="section-heading"><div><span class="eyebrow">${t('استوديو أزاليا', 'THE AZALEA STUDIO')}</span><h1 class="section-title">${t('اجعلي الفكرة لكِ', 'Make it personal')}</h1></div></div>
    <p class="studio-intro">${t('اختاري قطعة وشاركي تفاصيل طلبك. الخيارات غير المحددة في الكتالوج تُعامل كطلبات خاصة تحتاج إلى تأكيد؛ لا توجد معاينة رقمية للتطريز.', 'Choose a piece and share your request. Options not listed in the catalog are treated as custom requests and need confirmation; no digital embroidery preview is generated.')}</p>
    <div class="custom-layout"><form class="studio-form" id="customForm">
      <label class="field">${t('القطعة', 'Piece')}<select id="customProduct" required><option value="">${t('اختاري قطعة', 'Choose a piece')}</option>${products.map(product => `<option value="${product.id}">${escapeHTML(localized(product.name))}</option>`).join('')}</select></label>
      <label class="field">${t('الكمية', 'Quantity')}<input id="customQty" type="number" min="1" max="99" value="1" required></label>
      <label class="field" data-custom-option="name">${t('الاسم', 'Name')}<input id="customName" maxlength="40" placeholder="${t('اختياري', 'Optional')}"></label>
      <label class="field" data-custom-option="initials">${t('الأحرف الأولى', 'Initials')}<input id="customInitials" maxlength="8" placeholder="${t('اختياري', 'Optional')}"></label>
      <label class="field" data-custom-option="dateOrText">${t('تاريخ أو نص قصير', 'Date or short text')}<input id="customDate" maxlength="60" placeholder="${t('اختياري', 'Optional')}"></label>
      <label class="field" data-custom-option="thread">${t('لون الخيط المقترح', 'Suggested thread color')}<input id="customThread" maxlength="40" placeholder="${t('طلب خاص — يحتاج تأكيداً', 'Custom request — confirmation needed')}"></label>
      <label class="field" data-custom-option="style">${t('نمط التصميم المقترح', 'Suggested design style')}<input id="customStyle" maxlength="60" placeholder="${t('طلب خاص — يحتاج تأكيداً', 'Custom request — confirmation needed')}"></label>
      <label class="field option-check" data-custom-option="specialEmbroidery"><input id="customSpecialEmbroidery" type="checkbox"> ${t('تطريز خاص', 'Special embroidery')} (+${formatPrice(AZALEA.specialEmbroideryFee)} ${t('للقطعة', 'per item')})</label>
      <label class="field full">${t('ملاحظات إضافية', 'Additional notes')}<textarea id="customNotes" rows="4" maxlength="500" placeholder="${t('المناسبة أو تفضيلاتك أو أي تفاصيل أخرى', 'Occasion, preferences or other details')}"></textarea></label>
      <label class="field option-check" data-custom-option="gift"><input id="customGift" type="checkbox"> ${t('أرغب بتغليف هدية إن توفر', 'Request gift packaging if available')} <small>${t('يحتاج تأكيد التوفر', 'Availability to be confirmed')}</small></label>
      <div class="field full"><button type="submit" class="btn btn-primary">${t('مراجعة الرسالة في واتساب', 'Review request in WhatsApp')}</button></div>
    </form>
    <aside class="summary-card"><span class="eyebrow" style="color:#dbaab1">${t('ملخص الطلب', 'REQUEST SUMMARY')}</span><h2>${t('تفاصيلك', 'Your details')}</h2>
      <div class="summary-row"><span>${t('القطعة', 'Piece')}</span><strong id="sumProduct">—</strong></div>
      <div class="summary-row"><span>${t('الاسم / الأحرف', 'Name / initials')}</span><strong id="sumName">—</strong></div>
      <div class="summary-row"><span>${t('التاريخ / النص', 'Date / text')}</span><strong id="sumDate">—</strong></div>
      <div class="summary-row"><span>${t('لون الخيط', 'Thread color')}</span><strong id="sumThread">${t('غير محدد', 'Not specified')}</strong></div>
      <div class="summary-row"><span>${t('النمط', 'Design style')}</span><strong id="sumStyle">${t('غير محدد', 'Not specified')}</strong></div>
      <div class="summary-row"><span>${t('الكمية', 'Quantity')}</span><strong id="sumQty">1</strong></div>
      <div class="summary-row"><span>${t('سعر القطعة', 'Unit price')}</span><strong id="sumUnitPrice">—</strong></div>
      <div class="summary-row"><span>${t('التطريز الخاص', 'Special embroidery')}</span><strong id="sumSpecialEmbroidery">${t('لا', 'No')}</strong></div>
      <div class="summary-row summary-total"><span>${t('الإجمالي التقديري', 'Estimated total')}</span><strong id="sumTotal" aria-live="polite">—</strong></div>
      <div class="summary-row"><span>${t('تغليف هدية', 'Gift packaging')}</span><strong id="sumGift">${t('لا', 'No')}</strong></div>
      <div class="summary-row"><span>${t('ملاحظات', 'Notes')}</span><strong id="sumNotes">—</strong></div>
      <p class="summary-note">${t('السعر يشمل التخصيص الأساسي. يضاف رسم التطريز الخاص لكل قطعة عند اختياره. التغليف وأي تفاصيل غير مسعّرة تحتاج إلى تأكيد منفصل.', 'Standard personalization is included. The special embroidery fee is added per item when selected. Packaging and unlisted custom work need separate confirmation.')}</p>
    </aside></div>
  </section></div>`;
}

function occasionsPage() {
  const cards = [
    ['wedding', t('الزفاف', 'Weddings'), ASSETS.bridalHoop],
    ['engagement', t('الخطوبة', 'Engagements'), ASSETS.bridalDetail],
    ['gift', t('الهدايا الشخصية', 'Personal gifts'), ASSETS.giftSetting]
  ];
  return `<div class="page">${breadcrumb([t('المناسبات والهدايا', 'Occasions & gifts')])}<section class="section">
    <div class="section-heading"><div><span class="eyebrow">${t('احتفاء بمعانيك', 'CELEBRATE WHAT MATTERS')}</span><h1 class="section-title">${t('هدايا تحمل معنى', 'Gifts with meaning')}</h1></div></div>
    <p class="studio-intro">${t('استكشفي القطع المرتبطة بمناسبتك. كل طلب وتفاصيله يخضعان لتأكيد التوفر قبل التنفيذ.', 'Explore pieces for your occasion. Every request and its details are subject to availability confirmation.')}</p>
    <div class="occasion-grid">${cards.map(([occasion, title, image]) => `<a class="occasion-card reveal" href="#/collections?occasion=${occasion}"><img loading="lazy" src="${image}" alt="${escapeHTML(title)}"><div><span>${t('اكتشفي القطع المناسبة', 'EXPLORE THE PIECES')}</span><h2>${escapeHTML(title)}</h2></div></a>`).join('')}</div>
    <div class="quote-section"><blockquote>${t('هدية تحمل اسمًا أو تاريخًا قد تصبح ذكرى عزيزة لسنوات.', 'A gift carrying a name or date can become a keepsake for years to come.')}</blockquote></div>
  </section></div>`;
}

function storyPage() {
  return `<div class="page">${breadcrumb([t('قصتنا', 'Our story')])}<section class="story-strip">
    <div class="story-strip-image"><img loading="lazy" src="${ASSETS.floralHoop}" alt="${t('تطريز زهور ملونة داخل طوق', 'Colorful floral embroidery in a hoop')}"></div>
    <div class="story-strip-copy"><span class="eyebrow">${t('أزاليا — نورهان مجدي', 'AZALEA — NORHAN MAGDI')}</span><h1>${t('تطريز يحفظ اللحظة', 'Embroidery that keeps a moment')}</h1>
      <p>${t('أزاليا مساحة للتفاصيل الشخصية والهدايا المطرزة. نؤمن أن الاسم والتاريخ ليسا مجرد كلمات؛ فلكل منهما حكاية تستحق أن تُصاغ بعناية.', 'AZALEA is a home for personal details and embroidered gifts. A name or date is more than a word: it holds a story worth treating with care.')}</p>
      <p>${t('تُناقش تفاصيل كل طلب وتُؤكَّد الخيارات المتاحة قبل البدء، لتبقى تجربتك واضحة وشخصية.', 'The details of each request are discussed and available options confirmed before work begins, keeping your experience clear and personal.')}</p>
      <a class="btn btn-secondary" href="#/custom">${t('شاركي فكرتك', 'Share your idea')}</a>
    </div></section><section class="section craft-note"><span class="eyebrow">${t('عناية بالتفاصيل', 'CARE IN THE DETAILS')}</span><h2 class="section-title">${t('صُنعت لتُهدى وتُحتفظ بها', 'Made to be given and treasured')}</h2><p>${t('كل قطعة تبدأ بمحادثة حول المناسبة والتخصيص، ثم تُؤكَّد التفاصيل والتوفر مباشرة مع أزاليا.', 'Every piece begins with a conversation about the occasion and personalization, followed by direct confirmation of details and availability.')}</p></section></div>`;
}

function galleryPage() {
  const images = Object.values(ASSETS);
  return `<div class="page">${breadcrumb([t('المعرض', 'Gallery')])}<section class="section">
    <div class="section-heading"><div><span class="eyebrow">${t('تفاصيل أزاليا', 'THE AZALEA MOOD')}</span><h1 class="section-title">${t('معرض بصري', 'A visual journal')}</h1></div></div>
    <p class="studio-intro">${t('صور إلهامية للتعبير عن أجواء العلامة وليست توثيقاً لمنتجات أو أعمال أزاليا.', 'Inspirational imagery to express the brand mood; these images do not document AZALEA products or commissioned work.')}</p>
    <div class="gallery-masonry">${images.map((image, index) => `<button type="button" class="gallery-image reveal" data-gallery="${image}" aria-label="${t('عرض الصورة بحجم كامل', 'View full-size image')}"><img loading="lazy" src="${image}" alt="${t('صورة إلهامية من معرض أزاليا', 'Inspirational AZALEA mood image')} ${index + 1}"></button>`).join('')}</div>
  </section></div>`;
}

function contactPage() {
  return `<div class="page">${breadcrumb([t('الطلب والتواصل', 'Contact & orders')])}<section class="section">
    <div class="section-heading"><div><span class="eyebrow">${t('تواصل مباشر', 'A PERSONAL CONVERSATION')}</span><h1 class="section-title">${t('جهزي طلبك', 'Prepare your request')}</h1></div></div>
    <div class="order-layout"><form class="order-form" id="orderForm">
      <label class="field">${t('الاسم', 'Your name')}<input name="name" autocomplete="name" maxlength="80" required placeholder="${t('اسمك', 'Your name')}"></label>
      <label class="field">${t('رقم الهاتف', 'Phone number')}<input name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="20" required placeholder="${t('رقم الهاتف', 'Phone number')}"></label>
      <label class="field full" id="orderSingleProductField">${t('القطعة المختارة', 'Selected piece')}<select name="product" required><option value="">${t('اختاري قطعة', 'Choose a piece')}</option>${products.map(product => `<option value="${product.id}">${escapeHTML(localized(product.name))}</option>`).join('')}</select></label>
      <label class="field" id="orderSingleQuantityField">${t('الكمية', 'Quantity')}<input name="qty" type="number" min="1" max="99" value="1" required></label>
      <label class="field option-check full" data-order-special><input id="orderSpecialEmbroidery" name="specialEmbroidery" type="checkbox"> ${t('تطريز خاص', 'Special embroidery')} (+${formatPrice(AZALEA.specialEmbroideryFee)} ${t('للقطعة', 'per item')})</label>
      <div class="field full order-cart-summary" id="orderCartSummary" hidden></div>
      <label class="field">${t('منطقة التسليم', 'Delivery area')}<input name="area" maxlength="100" required placeholder="${t('المدينة والمنطقة', 'City and area')}"></label>
      <label class="field full">${t('تفاصيل التخصيص', 'Personalization details')}<textarea name="details" maxlength="500" rows="4" placeholder="${t('الاسم أو الأحرف أو التاريخ أو فكرتك', 'Name, initials, date or your idea')}"></textarea></label>
      <label class="field full">${t('ملاحظات إضافية', 'Additional notes')}<textarea name="notes" maxlength="500" rows="3"></textarea></label>
      <button type="submit" class="btn btn-primary full">${t('مراجعة الرسالة في واتساب', 'Review message in WhatsApp')}</button>
    </form><aside class="order-note"><span class="eyebrow">${t('خطوة واضحة', 'A CLEAR NEXT STEP')}</span><h2>${t('رسالتك جاهزة للمراجعة', 'Your message, ready to review')}</h2>
      <div class="order-price-summary"><p><span id="orderUnitLabel">${t('سعر القطعة', 'Unit price')}</span>: <strong id="orderUnitPrice">—</strong></p><p data-order-special-summary>${t('التطريز الخاص', 'Special embroidery')}: <strong id="orderSpecialPrice">${t('لا', 'No')}</strong></p><p class="order-total">${t('الإجمالي التقديري', 'Estimated total')}: <strong id="orderTotal" aria-live="polite">—</strong></p></div>
      <p>${t('بعد التحقق من الحقول، تُفتح رسالة واتساب بالتفاصيل والتقدير المعروض لتراجعيها بنفسك. الموقع لا يرسل الطلب ولا يحفظه؛ السعر النهائي والتوفر يُؤكَّدان مباشرة.', 'After validation, WhatsApp opens with your details and the displayed estimate for you to review. This site does not send or save the request; final price and availability are confirmed directly.')}</p>
      <p class="whatsapp-config-note">${t('ستُجهّز الرسالة للإرسال إلى رقم أزاليا:', 'Your message will be prepared for AZALEA at:')} <a href="https://wa.me/${waNumber()}" target="_blank" rel="noopener noreferrer" dir="ltr"><strong>+20 10 6311 9142</strong></a></p>
    </aside></div>
  </section></div>`;
}

function renderRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0] || '/';
  const params = new URLSearchParams(hash.split('?')[1] || '');
  if (path === '/collections' && hash !== state.currentHash) {
    if (params.has('category')) state.filter = params.get('category');
    else if (params.has('occasion') || state.currentPath !== '/collections') state.filter = 'all';
    if (params.has('occasion')) state.occasion = params.get('occasion');
    else state.occasion = '';
    if (params.has('subcategory')) state.subcategory = params.get('subcategory');
    else state.subcategory = '';
    if (state.currentPath !== '/collections') {
      state.subcategory = '';
      state.search = '';
    }
  }
  let html;
  if (path === '/') html = heroPage();
  else if (path === '/collections') html = collectionsPage();
  else if (path.startsWith('/product/')) html = productPage(decodeURIComponent(path.split('/')[2] || ''));
  else if (path === '/custom') html = customPage();
  else if (path === '/occasions') html = occasionsPage();
  else if (path === '/story') html = storyPage();
  else if (path === '/gallery') html = galleryPage();
  else if (path === '/contact') html = contactPage();
  else html = `<div class="page section empty-state"><h1>${t('الصفحة غير موجودة', 'Page not found')}</h1><a class="text-link" href="#/">${t('العودة للرئيسية', 'Back home')}</a></div>`;
  $main.html(html);
  $('.desktop-nav a').removeClass('active');
  const routeName = path === '/' ? 'home' : path.slice(1);
  $('.desktop-nav [data-route]').filter(function () {
    return $(this).data('route') === routeName;
  }).addClass('active');
  bindDynamic();
  revealElements();
  state.currentPath = path;
  state.currentHash = hash;
  const activeProduct = path.startsWith('/product/') ? getProduct(decodeURIComponent(path.split('/')[2] || '')) : null;
  const routeTitles = {
    '/': t('تطريز يدوي فاخر', 'Luxury hand embroidery'),
    '/collections': t('المجموعات', 'Collections'),
    '/custom': t('استوديو التطريز الخاص', 'Custom embroidery studio'),
    '/occasions': t('المناسبات والهدايا', 'Occasions & gifts'),
    '/story': t('قصتنا', 'Our story'),
    '/gallery': t('المعرض', 'Gallery'),
    '/contact': t('الطلب والتواصل', 'Contact & orders')
  };
  const title = activeProduct ? localized(activeProduct.name) : routeTitles[path] || t('الصفحة غير موجودة', 'Page not found');
  document.title = `${t('أزاليا — نورهان مجدي', 'AZALEA — NORHAN MAGDI')} | ${title}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = activeProduct
    ? `${localized(activeProduct.description)} ${t('السعر والتوفر عند الاستفسار.', 'Price and availability on enquiry.')}`
    : path === '/'
      ? t('أزاليا — نورهان مجدي: قطع تطريز شخصية وهدايا يدوية تُصمم بعناية. استكشفي المجموعات أو جهزي طلبك عبر واتساب.', 'AZALEA — NORHAN MAGDI: personal embroidered pieces and handmade gifts, made with care. Explore collections or prepare a WhatsApp request.')
      : `${title} — ${t('أزاليا — نورهان مجدي، تطريز يدوي وتخصيص حسب الطلب.', 'AZALEA — NORHAN MAGDI, hand embroidery and personalized requests.')}`;
}

function revealElements() {
  document.querySelectorAll('.reveal').forEach(element => {
    if (element.getBoundingClientRect().top < window.innerHeight - 24) element.classList.add('visible');
  });
}

function bindImageFallbacks(root) {
  $(root).find('img').off('error').on('error', function () {
    if (this.getAttribute('src') !== AZALEA.fallbackImage) this.src = AZALEA.fallbackImage;
    else this.style.visibility = 'hidden';
  });
}

function bindFavoriteButtons() {
  $('[data-favorite]').off('click').on('click', function () {
    const id = $(this).data('favorite');
    state.favorites = state.favorites.includes(id) ? state.favorites.filter(item => item !== id) : state.favorites.concat(id);
    localStorage.setItem('azalea-favorites', JSON.stringify(state.favorites));
    applyLocale();
    if (location.hash.indexOf('/collections') === 1) renderCatalogResults();
    else {
      $(this).toggleClass('active', state.favorites.includes(id)).attr('aria-pressed', state.favorites.includes(id)).text(state.favorites.includes(id) ? '♥' : '♡');
      $(this).attr('aria-label', state.favorites.includes(id) ? t('إزالة من المفضلة', 'Remove from favorites') : t('إضافة إلى المفضلة', 'Add to favorites'));
    }
    showToast(t('تم تحديث المفضلة', 'Favorites updated'));
  });
}

function productOrderLines(product, quantity) {
  const total = productOrderTotal(product, quantity, false);
  return [
    `*${AZALEA.name} — ${t('استفسار منتج', 'Product inquiry')}*`,
    `${t('القطعة', 'Piece')}: ${localized(product.name)}`,
    `${t('الكمية', 'Quantity')}: ${normalizedQuantity(quantity)}`,
    `${t('سعر القطعة', 'Unit price')}: ${price(product)}`,
    `${t('الإجمالي التقديري', 'Estimated total')}: ${formatPrice(total)}`
  ];
}

function selectedOrderLines(product, quantity) {
  const lines = productOrderLines(product, quantity);
  const values = [
    ['#detailName', t('الاسم', 'Name')],
    ['#detailInitials', t('الأحرف الأولى', 'Initials')],
    ['#detailDate', t('تاريخ أو نص قصير', 'Date or short text')],
    ['#detailThread', t('لون الخيط', 'Thread color')],
    ['#detailStyle', t('النمط', 'Design style')],
    ['#detailColor', t('اللون', 'Color')],
    ['#detailSize', t('المقاس', 'Size')]
  ];
  values.forEach(([selector, label]) => {
    const value = $(selector).val();
    if (value) lines.push(`${label}: ${value}`);
  });
  if ($('#detailGift').length) lines.push(`${t('تغليف هدية', 'Gift packaging')}: ${$('#detailGift').is(':checked') ? t('مطلوب', 'Requested') : t('غير مطلوب', 'Not requested')}`);
  const notes = $('#detailNotes').val();
  if (notes) lines.push(`${t('ملاحظات', 'Notes')}: ${notes}`);
  if (product.giftPackaging === null) lines.push(t('التغليف: يرجى تأكيد التوفر', 'Packaging: please confirm availability'));
  return lines;
}

function saveCart() {
  localStorage.setItem('azalea-cart', JSON.stringify(state.cart));
  applyLocale();
  renderCart();
}

function cartOptionsSignature(options) {
  return JSON.stringify(options || {});
}

function addToCart(product, quantity, options) {
  if (!product) return;
  const qty = Math.min(99, Math.max(1, Number(quantity) || 1));
  const cleanOptions = options || {};
  const signature = cartOptionsSignature(cleanOptions);
  const existing = state.cart.find(item => item.id === product.id && cartOptionsSignature(item.options) === signature);
  if (existing) existing.qty = Math.min(99, (Number(existing.qty) || 1) + qty);
  else state.cart.push({ id: product.id, qty, options: cleanOptions });
  saveCart();
  openCart();
  showToast(t('أُضيفت القطعة إلى السلة', 'Added to your cart'));
}

function cartSelectedOptions() {
  const options = {};
  [['#detailName', t('الاسم', 'Name')], ['#detailInitials', t('الأحرف الأولى', 'Initials')], ['#detailDate', t('التاريخ أو النص', 'Date or text')], ['#detailThread', t('لون الخيط', 'Thread color')], ['#detailStyle', t('النمط', 'Style')], ['#detailColor', t('اللون', 'Color')], ['#detailSize', t('المقاس', 'Size')]].forEach(([selector, label]) => {
    const value = $(selector).val();
    if (value) options[label] = value;
  });
  if ($('#detailGift').length) options[t('تغليف هدية', 'Gift packaging')] = $('#detailGift').is(':checked') ? t('مطلوب', 'Requested') : t('غير مطلوب', 'Not requested');
  const notes = $('#detailNotes').val();
  if (notes) options[t('ملاحظات', 'Notes')] = notes;
  return options;
}

function openCart() {
  $('.cart-drawer').addClass('open').attr('aria-hidden', 'false');
  $('.cart-backdrop').addClass('open').attr('aria-hidden', 'false');
  document.body.classList.add('cart-open');
}

function closeCart() {
  $('.cart-drawer').removeClass('open').attr('aria-hidden', 'true');
  $('.cart-backdrop').removeClass('open').attr('aria-hidden', 'true');
  document.body.classList.remove('cart-open');
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + normalizedQuantity(item.qty), 0);
  $('.cart-count').text(count);
  if (!state.cart.length) {
    $('.cart-items').html(`<div class="cart-empty"><h3>${t('السلة فارغة', 'Your cart is empty')}</h3><p>${t('اختاري قطعة وأضيفيها هنا للتجهيز.', 'Choose a piece and add it here for preparation.')}</p></div>`);
    $('.cart-checkout').prop('disabled', true);
    $('#cartTotal').text(formatPrice(0));
    updateOrderSummary();
    return;
  }
  $('.cart-checkout').prop('disabled', false);
  $('.cart-items').html(state.cart.map((item, index) => {
    const product = getProduct(item.id);
    if (!product) return '';
    const quantity = normalizedQuantity(item.qty);
    const optionText = Object.entries(item.options || {}).map(([key, value]) => `${escapeHTML(key)}: ${escapeHTML(value)}`).join('<br>');
    return `<article class="cart-item" data-cart-index="${index}"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(localized(product.name))}"><div><h4>${escapeHTML(localized(product.name))}</h4><small>${t('سعر القطعة', 'Unit price')}: ${price(product)}</small><small class="cart-line-total">${t('الإجمالي', 'Subtotal')}: ${formatPrice(productOrderTotal(product, quantity, false))}</small>${optionText ? `<small>${optionText}</small>` : ''}<div class="cart-qty"><button type="button" data-cart-qty="-1" aria-label="${t('تقليل الكمية', 'Decrease quantity')}">−</button><span>${quantity}</span><button type="button" data-cart-qty="1" aria-label="${t('زيادة الكمية', 'Increase quantity')}">+</button></div></div><button class="cart-remove" type="button" data-cart-remove aria-label="${t('إزالة القطعة', 'Remove piece')}">×</button></article>`;
  }).join(''));
  const total = state.cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? productOrderTotal(product, item.qty, false) : 0);
  }, 0);
  $('#cartTotal').text(formatPrice(total));
  updateOrderSummary();
}

function cartOrderItems() {
  return state.cart.reduce((items, item) => {
    const product = getProduct(item.id);
    if (!product) return items;
    const quantity = normalizedQuantity(item.qty);
    items.push({
      product,
      quantity,
      options: item.options || {},
      total: productOrderTotal(product, quantity, false)
    });
    return items;
  }, []);
}

function isCartCheckout() {
  const hash = location.hash.replace(/^#/, '');
  return new URLSearchParams(hash.split('?')[1] || '').get('source') === 'cart';
}

function continueToOrderForm() {
  if (!cartOrderItems().length) return;
  closeCart();
  location.hash = '#/contact?source=cart';
}

function updateProductWhatsApp() {
  const id = decodeURIComponent((location.hash.split('?')[0].split('/')[2]) || '');
  const product = getProduct(id);
  if (!product) return;
  const quantity = normalizedQuantity($('#detailQty').text());
  $('#detailTotal').text(formatPrice(productOrderTotal(product, quantity, false)));
  return selectedOrderLines(product, quantity);
}

function updateCustomProductOptions() {
  const product = getProduct($('#customProduct').val());
  const personalization = product ? product.personalization : {};
  $('[data-custom-option="name"]').toggle(Boolean(personalization.name));
  $('[data-custom-option="initials"]').toggle(Boolean(personalization.initials));
  $('[data-custom-option="dateOrText"]').toggle(Boolean(personalization.dateOrText));
  $('[data-custom-option="thread"]').toggle(Boolean(product));
  $('[data-custom-option="style"]').toggle(Boolean(product));
  $('[data-custom-option="gift"]').toggle(Boolean(product && product.giftPackaging !== false));
  $('[data-custom-option="specialEmbroidery"]').toggle(Boolean(product));
  if (!product) $('#customSpecialEmbroidery').prop('checked', false);
  if (!personalization.name) $('#customName').val('');
  if (!personalization.initials) $('#customInitials').val('');
  if (!personalization.dateOrText) $('#customDate').val('');
  if (product && product.threadColors.length && !$('#customThread').is('select')) {
    $('#customThread').replaceWith(`<select id="customThread"><option value="">${t('اختاري لون الخيط', 'Choose a thread color')}</option>${product.threadColors.map(color => `<option value="${escapeHTML(color)}">${escapeHTML(color)}</option>`).join('')}</select>`);
  } else if ($('#customThread').is('select')) {
    if (product && product.threadColors.length) {
      $('#customThread').html(`<option value="">${t('اختاري لون الخيط', 'Choose a thread color')}</option>${product.threadColors.map(color => `<option value="${escapeHTML(color)}">${escapeHTML(color)}</option>`).join('')}`);
    } else {
      $('#customThread').replaceWith(`<input id="customThread" maxlength="40" placeholder="${t('طلب خاص — يحتاج تأكيداً', 'Custom request — confirmation needed')}">`);
    }
  }
  if (product && product.designStyles.length && !$('#customStyle').is('select')) {
    $('#customStyle').replaceWith(`<select id="customStyle"><option value="">${t('اختاري النمط', 'Choose a style')}</option>${product.designStyles.map(style => `<option value="${escapeHTML(style)}">${escapeHTML(style)}</option>`).join('')}</select>`);
  } else if ($('#customStyle').is('select')) {
    if (product && product.designStyles.length) {
      $('#customStyle').html(`<option value="">${t('اختاري النمط', 'Choose a style')}</option>${product.designStyles.map(style => `<option value="${escapeHTML(style)}">${escapeHTML(style)}</option>`).join('')}`);
    } else {
      $('#customStyle').replaceWith(`<input id="customStyle" maxlength="60" placeholder="${t('طلب خاص — يحتاج تأكيداً', 'Custom request — confirmation needed')}">`);
    }
  }
  if (!product || product.giftPackaging === false) $('#customGift').prop('checked', false);
}

function updateCustomSummary() {
  const product = getProduct($('#customProduct').val());
  const quantity = normalizedQuantity($('#customQty').val());
  const specialEmbroidery = $('#customSpecialEmbroidery').is(':checked');
  const personalization = [$('#customName').val(), $('#customInitials').val()].filter(Boolean).join(' / ');
  $('#sumProduct').text(product ? localized(product.name) : '—');
  $('#sumName').text(personalization || '—');
  $('#sumDate').text($('#customDate').val() || '—');
  $('#sumThread').text($('#customThread').val() || t('غير محدد', 'Not specified'));
  $('#sumStyle').text($('#customStyle').val() || t('غير محدد', 'Not specified'));
  $('#sumQty').text(quantity);
  $('#sumUnitPrice').text(product ? price(product) : '—');
  $('#sumSpecialEmbroidery').text(specialEmbroidery ? `${formatPrice(AZALEA.specialEmbroideryFee)} × ${quantity}` : t('لا', 'No'));
  $('#sumTotal').text(product ? formatPrice(productOrderTotal(product, quantity, specialEmbroidery)) : '—');
  $('#sumGift').text($('#customGift').is(':checked') ? t('مطلوب إن توفر', 'Requested if available') : t('لا', 'No'));
  $('#sumNotes').text($('#customNotes').val() || '—');
}

function updateOrderSummary() {
  const form = document.querySelector('#orderForm');
  if (!form) return;
  const cartCheckout = isCartCheckout();
  $('#orderSingleProductField').prop('hidden', cartCheckout).find('select').prop('disabled', cartCheckout);
  $('#orderSingleQuantityField').prop('hidden', cartCheckout).find('input').prop('disabled', cartCheckout);
  $('[data-order-special]').prop('hidden', cartCheckout).find('input').prop('disabled', cartCheckout);
  $('[data-order-special-summary]').prop('hidden', cartCheckout);
  $('#orderCartSummary').prop('hidden', !cartCheckout);

  if (cartCheckout) {
    const items = cartOrderItems();
    const total = items.reduce((sum, item) => sum + item.total, 0);
    $('#orderUnitLabel').text(t('عدد القطع', 'Items'));
    $('#orderUnitPrice').text(items.length ? items.reduce((sum, item) => sum + item.quantity, 0) : '—');
    $('#orderCartSummary').html(items.length
      ? `<strong>${t('القطع المختارة من السلة', 'Selected cart items')}</strong>${items.map(item => {
        const options = Object.entries(item.options).map(([key, value]) => `<small>${escapeHTML(key)}: ${escapeHTML(value)}</small>`).join('');
        return `<div class="order-cart-item"><span>${escapeHTML(localized(item.product.name))} × ${item.quantity}</span><strong>${formatPrice(item.total)}</strong>${options}</div>`;
      }).join('')}`
      : `<p>${t('السلة فارغة. عودي إلى المجموعات لاختيار القطع.', 'Your cart is empty. Return to Collections to choose items.')}</p>`);
    $('#orderTotal').text(items.length ? formatPrice(total) : '—');
    return;
  }

  $('#orderUnitLabel').text(t('سعر القطعة', 'Unit price'));
  const product = getProduct(form.elements.product.value);
  const quantity = normalizedQuantity(form.elements.qty.value);
  const specialEmbroidery = $('#orderSpecialEmbroidery').is(':checked');
  $('#orderUnitPrice').text(product ? price(product) : '—');
  $('#orderSpecialPrice').text(specialEmbroidery ? `${formatPrice(AZALEA.specialEmbroideryFee)} × ${quantity}` : t('لا', 'No'));
  $('#orderTotal').text(product ? formatPrice(productOrderTotal(product, quantity, specialEmbroidery)) : '—');
}

function openWhatsApp(lines) {
  const link = whatsappLink(lines);
  if (!link) {
    showToast(t('تعذّر تجهيز رابط واتساب. يرجى التحقق من إعدادات رقم التواصل.', 'Unable to prepare a WhatsApp link. Please check the contact number settings.'));
    return;
  }
  window.open(link, '_blank', 'noopener,noreferrer');
}

function submitCustomRequest() {
  const product = getProduct($('#customProduct').val());
  const quantity = normalizedQuantity($('#customQty').val());
  const specialEmbroidery = $('#customSpecialEmbroidery').is(':checked');
  const form = document.querySelector('#customForm');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  if (!product) {
    $('#customProduct').trigger('focus');
    return;
  }
  const lines = [
    `*${AZALEA.name} — ${t('طلب تطريز خاص', 'Custom embroidery request')}*`,
    `${t('القطعة', 'Piece')}: ${localized(product.name)}`,
    `${t('الكمية', 'Quantity')}: ${quantity}`,
    `${t('سعر القطعة', 'Unit price')}: ${price(product)}`,
    ...(specialEmbroidery ? [`${t('التطريز الخاص', 'Special embroidery')}: ${formatPrice(AZALEA.specialEmbroideryFee)} × ${quantity}`] : []),
    `${t('الإجمالي التقديري', 'Estimated total')}: ${formatPrice(productOrderTotal(product, quantity, specialEmbroidery))}`,
    `${t('ملاحظات', 'Notes')}: ${$('#customNotes').val() || '—'}`
  ];
  if (product.personalization.name) lines.push(`${t('الاسم', 'Name')}: ${$('#customName').val() || t('غير محدد', 'Not specified')}`);
  if (product.personalization.initials) lines.push(`${t('الأحرف الأولى', 'Initials')}: ${$('#customInitials').val() || t('غير محدد', 'Not specified')}`);
  if (product.personalization.dateOrText) lines.push(`${t('التاريخ أو النص', 'Date or short text')}: ${$('#customDate').val() || t('غير محدد', 'Not specified')}`);
  if ($('#customThread').val()) lines.push(`${t('لون الخيط المقترح', 'Suggested thread color')}: ${$('#customThread').val()} (${t('يحتاج تأكيداً', 'confirmation needed')})`);
  if ($('#customStyle').val()) lines.push(`${t('نمط التصميم المقترح', 'Suggested design style')}: ${$('#customStyle').val()} (${t('يحتاج تأكيداً', 'confirmation needed')})`);
  if ($('#customGift').is(':checked')) lines.push(`${t('تغليف هدية', 'Gift packaging')}: ${t('مطلوب، والسعر والتوفر يحتاجان إلى تأكيد', 'Requested; availability and price to be confirmed')}`);
  if (product.giftPackaging !== false) lines.push(`${t('تغليف الهدية', 'Gift packaging')}: ${$('#customGift').is(':checked') ? t('مطلوب — يرجى تأكيد التوفر', 'Requested — please confirm availability') : t('غير مطلوب', 'Not requested')}`);
  openWhatsApp(lines);
}

function submitOrderRequest() {
  const form = document.querySelector('#orderForm');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = new FormData(form);
  const phone = String(data.get('phone') || '');
  const phoneField = form.elements.phone;
  const nameField = form.elements.name;
  const areaField = form.elements.area;
  if (!String(data.get('name') || '').trim()) {
    nameField.setCustomValidity(t('يرجى إدخال الاسم.', 'Please enter your name.'));
    form.reportValidity();
    nameField.setCustomValidity('');
    return;
  }
  const normalizedPhone = phone.replace(/[\u0660-\u0669\u06f0-\u06f9]/g, digit => {
    const code = digit.charCodeAt(0);
    return String.fromCharCode(code - (code <= 0x0669 ? 0x0660 : 0x06f0));
  });
  if (normalizedPhone.replace(/\D/g, '').length < 7) {
    phoneField.setCustomValidity(t('يرجى إدخال رقم هاتف صحيح.', 'Enter a valid phone number.'));
    form.reportValidity();
    phoneField.setCustomValidity('');
    return;
  }
  if (!String(data.get('area') || '').trim()) {
    areaField.setCustomValidity(t('يرجى إدخال منطقة التسليم.', 'Please enter a delivery area.'));
    form.reportValidity();
    areaField.setCustomValidity('');
    return;
  }
  const cartCheckout = isCartCheckout();
  const items = cartCheckout ? cartOrderItems() : [];
  if (cartCheckout && !items.length) {
    showToast(t('السلة فارغة. اختاري قطعة قبل متابعة الطلب.', 'Your cart is empty. Choose a piece before continuing.'));
    return;
  }
  const product = cartCheckout ? null : getProduct(data.get('product'));
  if (!cartCheckout && !product) {
    form.elements.product.focus();
    return;
  }
  const quantity = cartCheckout ? 0 : normalizedQuantity(data.get('qty'));
  const specialEmbroidery = !cartCheckout && $('#orderSpecialEmbroidery').is(':checked');
  const lines = [
    `*${AZALEA.name} — ${t('طلب جديد للتأكيد', 'Order request for confirmation')}*`,
    `${t('الاسم', 'Name')}: ${data.get('name')}`,
    `${t('الهاتف', 'Phone')}: ${data.get('phone')}`
  ];
  if (cartCheckout) {
    let total = 0;
    lines.push('', `${t('القطع المختارة', 'Selected items')}:`);
    items.forEach((item, index) => {
      total += item.total;
      lines.push(`${index + 1}. ${localized(item.product.name)}`, `${t('الكمية', 'Quantity')}: ${item.quantity}`, `${t('سعر القطعة', 'Unit price')}: ${price(item.product)}`, `${t('الإجمالي', 'Subtotal')}: ${formatPrice(item.total)}`);
      Object.entries(item.options).forEach(([key, value]) => lines.push(`${key}: ${value}`));
    });
    lines.push(`${t('الإجمالي التقديري', 'Estimated total')}: ${formatPrice(total)}`);
  } else {
    lines.push(
      `${t('القطعة', 'Product')}: ${localized(product.name)}`,
      `${t('الكمية', 'Quantity')}: ${quantity}`,
      `${t('سعر القطعة', 'Unit price')}: ${price(product)}`,
      ...(specialEmbroidery ? [`${t('التطريز الخاص', 'Special embroidery')}: ${formatPrice(AZALEA.specialEmbroideryFee)} × ${quantity}`] : []),
      `${t('الإجمالي التقديري', 'Estimated total')}: ${formatPrice(productOrderTotal(product, quantity, specialEmbroidery))}`
    );
  }
  lines.push(
    `${t('منطقة التسليم', 'Delivery area')}: ${data.get('area')}`,
    `${t('تفاصيل التخصيص', 'Personalization')}: ${data.get('details') || '—'}`,
    `${t('ملاحظات', 'Notes')}: ${data.get('notes') || '—'}`,
    t('هذه رسالة لطلب التأكيد وليست طلباً محفوظاً على الموقع.', 'This is a request for confirmation, not an order stored on the website.')
  );
  openWhatsApp(lines);
}

function openModal(image) {
  if (!$('.modal').length) $('body').append(`<div class="modal" role="dialog" aria-modal="true" aria-label="${t('عرض الصورة', 'Image viewer')}"><button class="modal-close" type="button" aria-label="${t('إغلاق', 'Close')}">×</button><img alt=""></div>`);
  $('.modal img').attr({ src: image, alt: t('صورة مكبرة', 'Enlarged image') });
  $('.modal').addClass('open');
  $('.modal-close').trigger('focus');
}

function showToast(message) {
  $('.toast').stop(true, true).text(message).addClass('show');
  window.setTimeout(() => $('.toast').removeClass('show'), 2200);
}

function bindDynamic() {
  $('#productSearch').off('input').on('input', function () {
    state.search = $(this).val();
    renderCatalogResults();
  });
  $('.filter-chip[data-filter]').off('click').on('click', function () {
    state.filter = $(this).data('filter');
    state.subcategory = '';
    state.occasion = '';
    renderCatalogResults();
  });
  $('#catalogSubcategory').off('change').on('change', function () {
    state.subcategory = $(this).val();
    renderCatalogResults();
  });
  $('#catalogOccasion').off('change').on('change', function () {
    state.occasion = $(this).val();
    renderCatalogResults();
  });
  $('#sortProducts').off('change').on('change', function () {
    state.sort = $(this).val();
    renderCatalogResults();
  });
  $('[data-clear-filters]').off('click').on('click', function () {
    state.filter = 'all';
    state.occasion = '';
    state.subcategory = '';
    state.search = '';
    $('#productSearch').val('');
    state.sort = 'featured';
    $('#sortProducts').val('featured');
    renderCatalogResults();
  });
  bindFavoriteButtons();
  $('[data-add-cart]').off('click').on('click', function () {
    const product = getProduct($(this).data('add-cart'));
    addToCart(product, 1, {});
  });
  $('#detailAddCart').off('click').on('click', function () {
    const id = decodeURIComponent((location.hash.split('?')[0].split('/')[2]) || '');
    addToCart(getProduct(id), Number($('#detailQty').text()) || 1, cartSelectedOptions());
  });
  $('.thumbs button').off('click').on('click', function () {
    $('.thumbs button').removeClass('active');
    $(this).addClass('active');
    $('#detailMainImage').attr('src', $(this).data('gallery'));
  });
  $('#openProductImage').off('click').on('click', () => openModal($('#detailMainImage').attr('src')));
  $('[data-detail-qty]').off('click').on('click', function () {
    const quantity = Math.min(99, Math.max(1, (Number($('#detailQty').text()) || 1) + Number($(this).data('detail-qty'))));
    $('#detailQty').text(quantity);
    updateProductWhatsApp();
  });
  $('#productWhatsApp').off('click').on('click', function () {
    openWhatsApp(updateProductWhatsApp());
  });
  $('#customForm').off('input change', 'input, select, textarea').on('input change', 'input, select, textarea', updateCustomSummary);
  $('#orderForm').off('input change', 'input, select, textarea').on('input change', 'input, select, textarea', updateOrderSummary);
  $('#customProduct').off('change').on('change', function () {
    updateCustomProductOptions();
    updateCustomSummary();
  });
  updateCustomProductOptions();
  updateOrderSummary();
  $('#customForm').off('submit').on('submit', function (event) {
    event.preventDefault();
    submitCustomRequest();
  });
  $('#orderForm').off('submit').on('submit', function (event) {
    event.preventDefault();
    submitOrderRequest();
  });
  $('.gallery-image').off('click').on('click', function () {
    openModal($(this).find('img').attr('src') || $(this).attr('data-gallery'));
  });
  bindImageFallbacks($main);
}

$('.language-toggle').on('click', function () {
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('azalea-lang', state.lang);
  $('.assistant-messages .assistant-message').not(':first').remove();
  applyLocale();
  renderRoute();
});
$('.theme-toggle').on('click', function () {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('azalea-theme', state.theme);
  applyLocale();
});
$('.cart-toggle').on('click', openCart);
$('.cart-close, .cart-backdrop').on('click', closeCart);
$(document).on('click', '[data-cart-remove]', function () {
  const index = Number($(this).closest('.cart-item').data('cart-index'));
  state.cart.splice(index, 1);
  saveCart();
});
$(document).on('click', '[data-cart-qty]', function () {
  const item = $(this).closest('.cart-item');
  const index = Number(item.data('cart-index'));
  const change = Number($(this).data('cart-qty'));
  state.cart[index].qty = Math.min(99, Math.max(1, (Number(state.cart[index].qty) || 1) + change));
  saveCart();
});
$('.cart-checkout').on('click', continueToOrderForm);
$('#siteSearchInput').on('input', function () {
  renderSiteSearch($(this).val());
});
$('#siteSearchForm').on('submit', function (event) {
  event.preventDefault();
  renderSiteSearch($('#siteSearchInput').val());
  const firstResult = $('#siteSearchResults a').get(0);
  if (firstResult) firstResult.click();
  else $('#siteSearchInput').trigger('focus');
});
$('.site-search-clear').on('click', function () {
  $('#siteSearchInput').val('').trigger('input').trigger('focus');
});
$('.search-toggle').on('click', function () {
  const search = $('.header-search');
  const open = !search.hasClass('mobile-search-open');
  search.toggleClass('mobile-search-open', open);
  $(this).attr('aria-expanded', String(open));
  if (open) $('#siteSearchInput').trigger('focus');
  else {
    $('#siteSearchInput').val('');
    renderSiteSearch('');
  }
});
$('.header-search').on('click', '.site-search-result', function () {
  $('.site-search-results').prop('hidden', true);
  $('#siteSearchInput').attr('aria-expanded', 'false');
  $('.header-search').removeClass('mobile-search-open');
  $('.search-toggle').attr('aria-expanded', 'false');
});
$(document).on('click', function (event) {
  if (!event.target.closest('.header-search')) {
    $('.site-search-results').prop('hidden', true);
    $('#siteSearchInput').attr('aria-expanded', 'false');
  }
});
$(document).on('keydown', function (event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    $('.header-search').addClass('mobile-search-open');
    $('.search-toggle').attr('aria-expanded', 'true');
    $('#siteSearchInput').trigger('focus');
  }
});
$(document).on('click', '[data-motion-toggle]', function () {
  state.ribbonsPaused = !state.ribbonsPaused;
  document.body.classList.toggle('ribbons-paused', state.ribbonsPaused);
  applyLocale();
});
$('[data-action="favorites"]').on('click', function () {
  state.filter = 'favorites';
  state.search = '';
  state.occasion = '';
  state.subcategory = '';
  location.hash = '/collections?category=favorites';
  if (location.hash.replace(/^#/, '') === '/collections?category=favorites' && state.currentPath === '/collections') renderRoute();
});
$('.desktop-nav a[href^="#/collections"], .mobile-menu nav a[href^="#/collections"], .footer-grid a[href^="#/collections"]').on('click', function () {
  const target = $(this).attr('href').replace(/^#/, '');
  if (state.currentPath !== '/collections') return;
  state.search = '';
  $('#productSearch').val('');
  if (location.hash.replace(/^#/, '') !== target) return;
  const params = new URLSearchParams(target.split('?')[1] || '');
  state.filter = params.get('category') || 'all';
  state.occasion = params.get('occasion') || '';
  state.subcategory = params.get('subcategory') || '';
  renderCatalogResults();
});
$('.menu-toggle').on('click', function () {
  const open = $('.mobile-menu').toggleClass('open').hasClass('open');
  $('.mobile-menu').attr('aria-hidden', String(!open));
  $(this).attr('aria-expanded', String(open));
});
$('.mobile-close, .mobile-menu a').on('click', function () {
  $('.mobile-menu').removeClass('open').attr('aria-hidden', 'true');
  $('.menu-toggle').attr('aria-expanded', 'false');
});
$('.footer-wa').on('click', () => openWhatsApp([`*${AZALEA.name} — ${t('استفسار عام', 'General inquiry')}*`, t('مرحباً، أود الاستفسار عن قطع أزاليا.', 'Hello, I would like to enquire about AZALEA pieces.')]));
$('.assistant-reopen').on('click', function () {
  $('.assistant').addClass('open').removeClass('minimized');
  $('.assistant').attr('aria-hidden', 'false');
  $(this).removeClass('show');
  $(this).attr('aria-expanded', 'true');
  $('#assistantInput').trigger('focus');
});
$('.assistant-close').on('click', function () {
  $('.assistant').removeClass('open minimized');
  $('.assistant').attr('aria-hidden', 'true');
  $('.assistant-reopen').addClass('show');
  $('.assistant-reopen').attr('aria-expanded', 'false');
});
$('.assistant-minimize').on('click', function () {
  const minimized = !$('.assistant').hasClass('minimized');
  $('.assistant').toggleClass('minimized', minimized);
  $(this).text(minimized ? '□' : '−').attr('aria-label', minimized ? t('استعادة المساعد', 'Restore assistant') : t('تصغير المساعد', 'Minimize assistant'));
});
$('.assistant-form').on('submit', function (event) {
event.preventDefault();
const input = $('#assistantInput');
submitAssistantQuestion(input.val());
input.val('').trigger('focus');
});
$('.assistant-options button').on('click', function () {
  const type = $(this).data('assistant');
const prompts = {
  gift: t('أبحث عن هدية', 'Find a gift'),
  wedding: t('أبحث عن هدايا الزفاف والخطوبة', 'Show wedding and engagement gifts'),
  custom: t('ما خيارات التخصيص المتاحة؟', 'What personalization options are available?'),
  order: t('كيف أجهز طلباً؟', 'How do I prepare an order?'),
  collections: t('كيف أستعرض المجموعات؟', 'How do I browse collections?'),
  contact: t('كيف أتواصل مع أزاليا؟', 'How do I contact AZALEA?')
};
submitAssistantQuestion(prompts[type] || $(this).text());
});
$(document).on('click', '.modal-close, .modal', function (event) {
  if (event.target === this || $(event.target).hasClass('modal-close')) $('.modal').removeClass('open');
});
$(document).on('keydown', function (event) {
  if (event.key === 'Escape') {
    $('.modal').removeClass('open');
    $('.mobile-menu').removeClass('open').attr('aria-hidden', 'true');
    $('.menu-toggle').attr('aria-expanded', 'false');
    $('.site-search-results').prop('hidden', true);
    $('#siteSearchInput').attr('aria-expanded', 'false');
    $('.header-search').removeClass('mobile-search-open');
    $('.search-toggle').attr('aria-expanded', 'false');
    $('.assistant').removeClass('open minimized').attr('aria-hidden', 'true');
    $('.assistant-reopen').addClass('show').attr('aria-expanded', 'false');
    closeCart();
  }
});
$(window).on('hashchange', renderRoute);
$(window).on('scroll', revealElements);
$('#year').text(new Date().getFullYear());
applyLocale();
renderCart();
renderRoute();
