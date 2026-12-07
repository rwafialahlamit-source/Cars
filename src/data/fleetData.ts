import { BlogArticle, CarVehicle } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_cairo_night_drive_1796644917017.jpg';

export const CAIRO_LOCATIONS = [
  { id: 'cai-t3', en: 'Cairo International Airport (Terminal 3)', ar: 'مطار القاهرة الدولي (مبنى الركاب ٣)' },
  { id: 'cai-t2', en: 'Cairo International Airport (Terminal 2)', ar: 'مطار القاهرة الدولي (مبنى الركاب ٢)' },
  { id: 'spx', en: 'Sphinx International Airport (SPX)', ar: 'مطار سفنكس الدولي' },
  { id: 'new-cairo', en: 'New Cairo — Fifth Settlement', ar: 'القاهرة الجديدة — التجمع الخامس' },
  { id: 'zamalek', en: 'Zamalek — Nile Island', ar: 'الزمالك — وسط القاهرة' },
  { id: 'maadi', en: 'Maadi — Degla', ar: 'المعادي — دجلة' },
  { id: 'nasr-city', en: 'Nasr City — City Stars', ar: 'مدينة نصر — سيتي ستارز' },
  { id: 'sheikh-zayed', en: 'Sheikh Zayed — Arkan Plaza', ar: 'الشيخ زايد — أركان بلازا' },
  { id: 'giza', en: 'Giza — Pyramids Plateau Area', ar: 'الجيزة — منطقة الأهرامات' },
];

export const FLEET_VEHICLES: CarVehicle[] = [
  {
    id: 'toyota-corolla-2025',
    brand: 'Toyota',
    model: 'Corolla',
    modelAr: 'كورولا',
    year: 2025,
    category: 'Economy',
    transmission: 'Automatic',
    seats: 5,
    fuelType: 'Petrol',
    luggage: 2,
    dailyPriceUsd: 39,
    chauffeurExtraUsd: 25,
    image: '/src/assets/images/car_toyota_corolla_1796644918269.jpg',
    isAirportFeatured: true,
    descriptionEn:
      'Fuel-efficient, dependable, and effortless to maneuver through Cairo boulevards. Ideal for daily business errands, solo travelers, and city visits.',
    descriptionAr:
      'سيارة اقتصادية موفرة للوقود وعملية في شوارع القاهرة. مثالية للتنقل اليومي ورحلات العمل والزيارات السياحية.',
    featuresEn: ['Apple CarPlay & Android Auto', 'Dual-Zone Climate Control', 'Rear Parking Camera', '250 km Daily Allowance'],
    featuresAr: ['Apple CarPlay و Android Auto', 'تكييف ثنائي المناطق', 'كاميرا خلفية', '٢٥٠ كم يومياً'],
  },
  {
    id: 'kia-sportage-2025',
    brand: 'Kia',
    model: 'Sportage',
    modelAr: 'سبورتاج',
    year: 2025,
    category: 'SUV',
    transmission: 'Automatic',
    seats: 5,
    fuelType: 'Petrol',
    luggage: 4,
    dailyPriceUsd: 68,
    chauffeurExtraUsd: 30,
    image: '/src/assets/images/car_kia_sportage_1796644917188.jpg',
    isAirportFeatured: true,
    descriptionEn:
      'Elevated cabin visibility, generous trunk capacity, and smooth suspension built for family trips across Cairo, Alexandria, and the North Coast.',
    descriptionAr:
      'مساحة واسعة ورؤية مرتفعة مع ثبات ممتاز للطرق السريعة، مناسبة للعائلات والسفر من القاهرة إلى الإسكندرية والساحل.',
    featuresEn: ['Panoramic Sunroof', '360° Surround View Camera', '4-Suitcase Cargo Bay', 'Cruise Control & Lane Assist'],
    featuresAr: ['فتحة سقف بانوراما', 'كاميرا ٣٦٠ درجة', 'حقيبة أمتعة تتسع لـ ٤ حقائب', 'مثبت سرعة ومساعد مسار'],
  },
  {
    id: 'mercedes-e200-2025',
    brand: 'Mercedes-Benz',
    model: 'E200 AMG',
    modelAr: 'مرسيدس E200 AMG',
    year: 2025,
    category: 'Sedan',
    transmission: 'Automatic',
    seats: 5,
    fuelType: 'Petrol',
    luggage: 3,
    dailyPriceUsd: 145,
    chauffeurExtraUsd: 40,
    image: '/src/assets/images/car_mercedes_eclass_1796644918773.jpg',
    isAirportFeatured: true,
    isWeddingReady: true,
    descriptionEn:
      'Executive composure with Burmester acoustics and ambient cabin lighting. Preferred by corporate executives, diplomatic guests, and airport VIP arrivals.',
    descriptionAr:
      'سيارة تنفيذية فاخرة بمقصورة هادئة وإضاءة محيطية، الخيار الأول لرجال الأعمال واستقبالات كبار الشخصيات من المطار.',
    featuresEn: ['Nappa Leather Interior', '64-Color Ambient Lighting', 'Complimentary Airport Meet & Greet', 'Self-Drive or Uniformed Chauffeur'],
    featuresAr: ['مقصورة جلد نابا طبيعي', 'إضاءة محيطية ٦٤ لون', 'استقبال مجاني في المطار', 'قيادة ذاتية أو سائق محترف'],
  },
  {
    id: 'range-rover-vogue-2025',
    brand: 'Range Rover',
    model: 'Vogue HSE',
    modelAr: 'رينج روفر فوج HSE',
    year: 2025,
    category: 'SUV',
    transmission: 'Automatic',
    seats: 5,
    fuelType: 'Petrol',
    luggage: 4,
    dailyPriceUsd: 290,
    chauffeurExtraUsd: 55,
    image: '/src/assets/images/car_range_rover_1796644919656.jpg',
    isWeddingReady: true,
    descriptionEn:
      'Commanding luxury SUV presence crafted for VIP road travel, high-level delegations, and grand Nile-side hotel arrivals.',
    descriptionAr:
      'سيارة دفع رباعي فاخرة بحضور مهيب ومقصورة فائقة الراحة، مثالية للوفود الرسمية وحفلات الزفاف والفنادق الكبرى.',
    featuresEn: ['Air Suspension Comfort', 'Executive Rear Seating', 'Meridian Surround Audio', 'Priority Chauffeur Dispatch'],
    featuresAr: ['نظام تعليق هوائي فائق الراحة', 'مقاعد خلفية تنفيذية', 'نظام صوتي محيطي Meridian', 'أولوية توفير سائق خاص'],
  },
  {
    id: 'mercedes-s500-2025',
    brand: 'Mercedes-Benz',
    model: 'S500 Maybach Line',
    modelAr: 'مرسيدس S500 الفئة الفاخرة',
    year: 2025,
    category: 'Luxury',
    transmission: 'Automatic',
    seats: 5,
    fuelType: 'Hybrid',
    luggage: 3,
    dailyPriceUsd: 340,
    chauffeurExtraUsd: 60,
    image: '/src/assets/images/car_mercedes_sclass_1796644919346.jpg',
    isWeddingReady: true,
    isAirportFeatured: true,
    descriptionEn:
      'Flagship pearl-white S-Class delivering whisper-quiet hybrid refinement for Cairo weddings, red-carpet galas, and private chauffeur journeys.',
    descriptionAr:
      'أيقونة الفخامة باللون الأبيض اللؤلؤي لحفلات الزفاف والمناسبات الخاصة والتنقلات الملكية مع سائق محترف.',
    featuresEn: ['Reclining Rear Lounge Seats', 'Optional Bridal Floral Styling', 'Dedicated English/Arabic Chauffeur', 'Chilled Bottled Water & Wi-Fi'],
    featuresAr: ['مقاعد خلفية قابلة للإمالة', 'تجهيز وتزيين زفاف اختياري', 'سائق خاص ثنائي اللغة', 'مياه مبردة وخدمة واي فاي'],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'cairo-airport-arrival-guide',
    categoryEn: 'Airport Guide',
    categoryAr: 'دليل المطار',
    dateEn: 'November 2026',
    dateAr: 'نوفمبر ٢٠٢٦',
    readTimeEn: '4 min read',
    readTimeAr: '٤ دقائق قراءة',
    titleEn: 'Navigating Cairo International Airport: Terminal Pickup to Your Hotel in Minutes',
    titleAr: 'دليل الاستقبال من مطار القاهرة الدولي: من صالة الوصول إلى فندقك في دقائق',
    excerptEn:
      'How flight-tracked terminal delivery works at Terminals 2 and 3, what documents to keep handy, and typical drive times to Zamalek and New Cairo.',
    excerptAr:
      'كيف تعمل خدمة تتبع الرحلات والتسليم الفوري في مباني الركاب ٢ و٣، والمستندات المطلوبة وأوقات القيادة المتوقعة.',
    bodyEn: [
      'Arriving at Cairo International Airport (CAI) after a long international flight should feel seamless. With Kayan Car Rent, our airport dispatch team tracks your flight number in real time—adjusting automatically if your arrival shifts earlier or later.',
      'For self-drive bookings, your vehicle is staged in the short-term terminal parking zone directly outside Terminals 2 and 3. A Kayan representative meets you at the arrivals gate with your pre-prepared rental agreement so you bypass shuttle queues.',
      'Typical evening drive times from CAI: 20 minutes to Heliopolis and Nasr City, 25 minutes to New Cairo Fifth Settlement via the Ring Road, and 35 minutes to Zamalek or Downtown Nile hotels.',
    ],
    bodyAr: [
      'الوصول إلى مطار القاهرة الدولي بعد رحلة طويلة يجب أن يكون مريحاً وسلساً. يقوم فريق كيان بتتبع رقم رحلتك لحظة بلحظة لضبط موعد التسليم تلقائياً في حال تأخر أو تبكير الطائرة.',
      'بالنسبة لحجوزات القيادة الذاتية، يتم تجهيز السيارة في ساحة الانتظار القريبة أمام مباني الركاب ٢ و٣، مع مندوب يستقبلك عند بوابة الوصول لإتمام الاستلام في دقائق دون انتظار.',
      'متوسط زمن الرحلة من المطار: ٢٠ دقيقة إلى مصر الجديدة ومدينة نصر، ٢٥ دقيقة إلى التجمع الخامس بالقاهرة الجديدة، و٣٥ دقيقة إلى فنادق الزمالك ووسط البلد.',
    ],
    image: '/src/assets/images/car_mercedes_eclass_1796644918773.jpg',
  },
  {
    id: 'self-drive-vs-chauffeur-cairo',
    categoryEn: 'Travel Advice',
    categoryAr: 'نصائح السفر',
    dateEn: 'October 2026',
    dateAr: 'أكتوبر ٢٠٢٦',
    readTimeEn: '5 min read',
    readTimeAr: '٥ دقائق قراءة',
    titleEn: 'Self-Drive vs. Private Chauffeur in Cairo: Which Fits Your Itinerary?',
    titleAr: 'القيادة الذاتية أم السائق الخاص في القاهرة: أيهما يناسب رحلتك؟',
    excerptEn:
      'A practical breakdown of Cairo traffic patterns, parking convenience, and cost efficiency between renting self-drive and booking a Kayan chauffeur.',
    excerptAr:
      'مقارنة عملية بين استئجار سيارة بدون سائق أو بسائق خاص في القاهرة من حيث الراحة والتكلفة ومواعيد الاجتماعات.',
    bodyEn: [
      'Cairo is a vibrant metropolis with wide modern expressways linking New Cairo, Sheikh Zayed, and the New Administrative Capital, alongside historic neighborhoods like Zamalek and Garden City.',
      'Choose Self-Drive if you already know Cairo roads, are staying in gated compounds or New Cairo with private parking, or plan multi-day coastal drives to Ain Sokhna or El Gouna.',
      'Choose Kayan Chauffeur Service if you have back-to-back corporate meetings, prefer to work or take calls in the rear cabin, or want stress-free drop-offs directly at restaurant and museum entrances.',
    ],
    bodyAr: [
      'تتمتع القاهرة بشبكة طرق ومحاور حديثة تربط بين القاهرة الجديدة والشيخ زايد والعاصمة الإدارية، إلى جانب أحياء وسط البلد والزمالك التاريخية.',
      'اختر القيادة الذاتية إذا كنت معتاداً على القيادة في القاهرة وتقيم في التجمع الخامس أو الشيخ زايد أو تخطط لرحلة طويلة إلى العين السخنة أو الساحل الشمالي.',
      'واختر خدمة السائق الخاص من كيان إذا كان جدولك مزدحماً باجتماعات العمل أو تفضل الاسترخاء وإنجاز مكالماتك في المقعد الخلفي دون القلق بشأن أماكن الانتظار.',
    ],
    image: '/src/assets/images/car_kia_sportage_1796644917188.jpg',
  },
  {
    id: 'planning-luxury-wedding-motorcade',
    categoryEn: 'Weddings & Events',
    categoryAr: 'حفلات الزفاف',
    dateEn: 'September 2026',
    dateAr: 'سبتمبر ٢٠٢٦',
    readTimeEn: '3 min read',
    readTimeAr: '٣ دقائق قراءة',
    titleEn: 'Planning Your Cairo Wedding Car: Timing, Styling & Photography Coordination',
    titleAr: 'دليلك لاختيار سيارة الزفاف في القاهرة: التوقيت والتزيين والتصوير',
    excerptEn:
      'Essential tips for booking a pearl-white Mercedes S-Class or Range Rover for Nile hotel weddings, photo sessions, and smooth Zaffa scheduling.',
    excerptAr:
      'نصائح مهمة لحجز مرسيدس S-Class أو رينج روفر لحفل زفافك في فنادق النيل وجلسات التصوير.',
    bodyEn: [
      'Your wedding car appears in the very first arrival portraits and accompanies you between the bridal suite, outdoor photo session, and evening reception hall.',
      'We recommend reserving your vehicle at least 3 to 4 weeks ahead for Thursday and Friday evenings in peak Cairo wedding seasons (April–November).',
      'Every Kayan wedding reservation includes arrival 30 minutes prior to your schedule, a formal suited chauffeur, and optional silk ribbon or fresh white floral hood styling coordinated with your planner.',
    ],
    bodyAr: [
      'تظهر سيارة الزفاف في أجمل لقطات التصوير الأولى وترافقكما طوال اليوم بين الفندق وجلسة التصوير وقاعة الحفل.',
      'ننصح بحجز سيارة الزفاف قبل الموعد بـ ٣ إلى ٤ أسابيع خاصة في عطلات نهاية الأسبوع خلال مواسم الأفراح بالقاهرة.',
      'تشمل كل باقة زفاف من كيان وصول السائق قبل الموعد بـ ٣٠ دقيقة بزي رسمي أنيق، مع إمكانية تنسيق شرائط الساتان أو الزهور البيضاء الطبيعية بالتنسيق مع منظم الحفل.',
    ],
    image: '/src/assets/images/car_mercedes_sclass_1796644919346.jpg',
  },
];
