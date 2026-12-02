import { Locale, Project, OfficeLocation, BlogPost, LegalDocType } from '../types/index.ts';
import { PROJECTS, OFFICES, BLOG_POSTS, LEGAL_TEXTS } from '../data/mockData.ts';

type ProjectLocalizedFields = Pick<
  Project,
  'status' | 'shortTagline' | 'description' | 'fullOverview' | 'completionDate' | 'highlights' | 'amenities'
> & {
  typologies: { name: string; bedrooms: string }[];
};

const PROJECT_LOCALIZATIONS: Partial<Record<Locale, Record<string, ProjectLocalizedFields>>> = {
  es: {
    'solaris-spiral-dubai': {
      status: 'En construcción',
      shortTagline: 'Silueta helicoidal de alta aerodinámica sobre Dubai Marina',
      description: 'Rascacielos de vanguardia mundial con fachada de vidrio electrocrómico y aleaciones de acero sueco, diseñado para vistas de 360° al Golfo Pérsico.',
      fullOverview: 'The Solaris Spiral Tower se alza como una cima de la ingeniería contemporánea en Oriente Medio. Con una torsión gradual de 1,2 grados por planta, disipa la fuerza del viento mientras optimiza la captura solar mediante células fotovoltaicas integradas.',
      completionDate: 'Q4 2027',
      highlights: [
        'Fachada de torsión progresiva con aislamiento térmico avanzado',
        'Helipuerto privado certificado en la planta 86',
        'Piscina infinita flotante a 320 metros de altitud',
        'Acceso preferente al puerto deportivo privado de Dubai Marina',
      ],
      typologies: [
        { name: 'Executive Sky Residence', bedrooms: '3 suites' },
        { name: 'Panoramic Grand Villa', bedrooms: '4 suites + servicio' },
        { name: 'Helical Imperial Penthouse', bedrooms: '6 suites + spa privado' },
      ],
      amenities: [
        'Conserjería bilingüe 24/7 con mayordomo privado',
        'Bodega climatizada para 10.000 botellas',
        'Centro deportivo de alto rendimiento y crioterapia',
        'Salones de reuniones diplomáticas',
      ],
    },
    'azure-waterfront-miami': {
      status: 'Entrega inminente',
      shortTagline: 'Minimalismo tropical y terrazas onduladas en Biscayne Bay',
      description: 'Residencias de alta cota en primera línea marítima de Biscayne Bay, con balcones orgánicos en voladizo y vistas ininterrumpidas al océano Atlántico.',
      fullOverview: 'Inspirado en las corrientes marinas del sur de Florida, Azure Residences cuenta con vidrios laminados resistentes a huracanes de categoría 5 y club náutico privado con 28 amarres para superyates.',
      completionDate: 'Q2 2027',
      highlights: [
        'Balcones continuos de 3 metros de profundidad en cada planta',
        'Marina privada con atraque para yates de hasta 130 pies',
        'Club de playa privado con transfer marítimo rápido',
        'Certificación de energía 100% renovable solar local',
      ],
      typologies: [
        { name: 'Bay View Residence', bedrooms: '2 suites' },
        { name: 'Ocean Flow Duplex', bedrooms: '4 suites' },
        { name: 'Sky Harbor Penthouse', bedrooms: '5 suites + terraza con piscina' },
      ],
      amenities: [
        'Piscina de agua salada en azotea con cabañas privadas',
        'Spa termal diseñado por especialistas suizos',
        'Simulador de golf profesional PGA',
        'Servicio de chef privado bajo demanda',
      ],
    },
    'zenith-roppongi-tokio': {
      status: 'En construcción',
      shortTagline: 'Ingeniería antisísmica de titanio y sky gardens zen en Minato-ku',
      description: 'Monumento a la precisión nipona y arquitectura asísmica de última generación, revestido con celosía de titanio y amortiguadores de masa activos.',
      fullOverview: 'Ubicada en Roppongi, Zenith Tower fusiona carpintería estructural japonesa con titanio aeroespacial. Su amortiguador de 1.200 toneladas reduce las oscilaciones en un 85%, con interiores en ciprés Hinoki y mármol de Carrara.',
      completionDate: 'Q1 2028',
      highlights: [
        'Exoesqueleto estructural de titanio con amortiguadores telescópicos',
        'Jardines zen suspendidos cada 15 plantas',
        'Vistas directas a la Torre de Tokio y al Monte Fuji',
        'Suministro eléctrico autónomo de 14 días',
      ],
      typologies: [
        { name: 'Komorebi Residence', bedrooms: '3 suites' },
        { name: 'Imperial Garden Duplex', bedrooms: '4 suites + salón de té' },
        { name: 'Zenith Apex Palace', bedrooms: '5 suites + onsen privado planta 73' },
      ],
      amenities: [
        'Baños termales japoneses (Onsen natural) en la planta 65',
        'Biblioteca de arte clásico japonés y ceremonia del té',
        'Seguridad biométrica por iris y patrulla privada',
        'Chófer privado en flota eléctrica',
      ],
    },
    'lumina-spire-miami': {
      status: 'Fase de cimentación',
      shortTagline: 'La aguja monumental del nuevo Downtown de Miami',
      description: 'Estructura esbelta de vidrio facetado que capta el amanecer sobre la bahía, con club privado en la planta 80 y observatorio astronómico.',
      fullOverview: 'Lumina Spire será el edificio más alto de la fachada marítima de Miami. Diseñada por BIG, su geometría prismática canaliza las brisas oceánicas e incluye restaurante privado 3 estrellas Michelin.',
      completionDate: 'Q3 2027',
      highlights: [
        'Aguja cónica iluminada como escultura urbana',
        'Observatorio astronómico a 350 metros de altura',
        'Acceso directo a dársena privada de yates',
        'Interiorismo a medida por Christian Liaigre y Minotti',
      ],
      typologies: [
        { name: 'Biscayne Horizon Suite', bedrooms: '3 suites' },
        { name: 'Coral Sky Duplex', bedrooms: '4 suites + cine privado' },
        { name: 'Celestial Crown Penthouse', bedrooms: '5 suites + piscina 360°' },
      ],
      amenities: [
        'Restaurante privado para propietarios con chef 3 estrellas',
        'Helipuerto certificado para aerotaxis eVTOL',
        'Pista de pádel panorámica en la planta 40',
        'Conserjería y custodia de colecciones de arte',
      ],
    },
    'aeris-imperial-dubai': {
      status: 'En construcción',
      shortTagline: 'Complejo vertical financiero y residencial en el corazón del DIFC',
      description: 'Magna torre que alberga sedes ejecutivas para fondos soberanos y palacios residenciales de doble altura en las plantas superiores.',
      fullOverview: 'Ubicada en el distrito financiero DIFC, Aeris Imperial genera el 38% de su electricidad mediante fachadas fotovoltaicas Net-Zero y culmina en la Imperial Crown reservada para grandes líderes.',
      completionDate: 'Q2 2028',
      highlights: [
        'Segunda torre más alta del distrito financiero de Dubái',
        'Planta solar integrada de 4,2 MW de potencia',
        'Auditorio privado para consejos en la planta 84',
        'Ascensor privado blindado hacia residencias imperiales',
      ],
      typologies: [
        { name: 'Diplomatic Suite', bedrooms: '3 suites + despacho ejecutivo' },
        { name: 'Regal Sky Estate', bedrooms: '5 suites + despacho presidencial' },
        { name: 'Imperial Crown Triplex', bedrooms: '7 suites + helipuerto privado' },
      ],
      amenities: [
        'Salones de negociación con aislamiento acústico Tempest',
        'Seguridad protocolaria y escolta ejecutiva',
        'Piscina olímpica suspendida a 350 metros',
        'Cava climatizada de añadas históricas',
      ],
    },
  },
  en: {
    'solaris-spiral-dubai': {
      status: 'Under Construction',
      shortTagline: 'High-aerodynamic helical silhouette rising over Dubai Marina',
      description: 'Cutting-edge supertall featuring electrochromic glass and Swedish steel alloys, engineered for 360° panoramic views across the Arabian Gulf.',
      fullOverview: 'The Solaris Spiral Tower stands as a pinnacle of contemporary Middle Eastern engineering. Rotating 1.2 degrees per floor, its helical profile dissipates wind loads while harvesting solar energy via facade-integrated photovoltaic cells.',
      completionDate: 'Q4 2027',
      highlights: [
        'Progressive twisting facade with advanced thermal insulation',
        'Certified private helipad on Level 86',
        'Floating infinity pool at 320 meters altitude',
        'Priority private marina berth access in Dubai Marina',
      ],
      typologies: [
        { name: 'Executive Sky Residence', bedrooms: '3 suites' },
        { name: 'Panoramic Grand Villa', bedrooms: '4 suites + staff quarters' },
        { name: 'Helical Imperial Penthouse', bedrooms: '6 suites + private spa' },
      ],
      amenities: [
        '24/7 multilingual concierge with private butler',
        'Climate-controlled 10,000-bottle wine vault',
        'High-performance fitness & cryotherapy suite',
        'Diplomatic-grade private boardrooms',
      ],
    },
    'azure-waterfront-miami': {
      status: 'Imminent Delivery',
      shortTagline: 'Tropical minimalism and undulating terraces on Biscayne Bay',
      description: 'Waterfront high-altitude residences along Biscayne Bay featuring organic cantilevered balconies and uninterrupted Atlantic Ocean horizons.',
      fullOverview: 'Inspired by South Florida ocean currents, Azure Residences integrates Category 5 hurricane-rated laminated glazing, MERV 16 hospital-grade air filtration, and a 28-slip private superyacht marina.',
      completionDate: 'Q2 2027',
      highlights: [
        'Continuous 3-meter deep cantilevered balconies on every floor',
        'Private marina accommodating yachts up to 130 feet',
        'Private beach club with express marine transfer',
        '100% renewable solar local grid certification',
      ],
      typologies: [
        { name: 'Bay View Residence', bedrooms: '2 suites' },
        { name: 'Ocean Flow Duplex', bedrooms: '4 suites' },
        { name: 'Sky Harbor Penthouse', bedrooms: '5 suites + private pool deck' },
      ],
      amenities: [
        'Rooftop saltwater pool with private cabanas',
        'Thermal hydrotherapy spa by Swiss specialists',
        'Pro-grade PGA golf simulator lounge',
        'On-demand private Michelin-trained chef service',
      ],
    },
    'zenith-roppongi-tokio': {
      status: 'Under Construction',
      shortTagline: 'Titanium seismic engineering and zen sky gardens in Minato-ku',
      description: 'A monument to Japanese precision and next-generation aseismic architecture, clad in a titanium diagrid lattice with active mass dampers.',
      fullOverview: 'Situated in Roppongi’s diplomatic enclave, Zenith Tower blends traditional Japanese joinery aesthetics with aerospace titanium engineering. A 1,200-ton tuned mass damper cuts sway by 85%, paired with natural Hinoki cypress interiors.',
      completionDate: 'Q1 2028',
      highlights: [
        'Titanium structural exoskeleton with telescopic dampers',
        'Suspended zen sky gardens every 15 floors',
        'Direct vistas of Tokyo Tower and Mount Fuji',
        '14-day autonomous emergency power bunker',
      ],
      typologies: [
        { name: 'Komorebi Residence', bedrooms: '3 suites' },
        { name: 'Imperial Garden Duplex', bedrooms: '4 suites + tea pavilion' },
        { name: 'Zenith Apex Palace', bedrooms: '5 suites + private onsen on 73F' },
      ],
      amenities: [
        'Natural Japanese thermal baths (Onsen) on Level 65',
        'Private tea ceremony room & classic art library',
        'Iris-recognition biometric security & patrol',
        'Chauffeured electric Century limousine fleet',
      ],
    },
    'lumina-spire-miami': {
      status: 'Foundation Phase',
      shortTagline: 'The monumental faceted spire of Miami’s new Downtown',
      description: 'Slender faceted glass spire capturing Biscayne Bay sunrise reflections, featuring an exclusive Level 80 owners club and astronomical observatory.',
      fullOverview: 'Lumina Spire is the tallest approved residential tower on Miami’s waterfront. Designed by BIG, its tapering prism geometry channels ocean breezes and houses a private three-Michelin-star dining club exclusively for residents.',
      completionDate: 'Q3 2027',
      highlights: [
        'Programmable sculptural illuminated conical spire',
        'Open-dome astronomical observatory at 350 meters',
        'Direct private yacht basin & water taxi dock',
        'Bespoke interiors by Christian Liaigre & Minotti',
      ],
      typologies: [
        { name: 'Biscayne Horizon Suite', bedrooms: '3 suites' },
        { name: 'Coral Sky Duplex', bedrooms: '4 suites + private cinema' },
        { name: 'Celestial Crown Penthouse', bedrooms: '5 suites + 360° sky pool' },
      ],
      amenities: [
        'Owners-only restaurant led by 3-star Michelin chef',
        'Certified eVTOL electric air-taxi helipad',
        'Panoramic padel court on Level 40',
        'Fine art concierge & climate-controlled vault',
      ],
    },
    'aeris-imperial-dubai': {
      status: 'Under Construction',
      shortTagline: 'Vertical financial & residential landmark in the heart of DIFC',
      description: 'Monumental tower uniting sovereign-fund headquarters at mid-elevation with double-height imperial sky palaces on the crown levels.',
      fullOverview: 'Positioned in the DIFC financial core, Aeris Imperial generates 38% of common operational power via photovoltaic curtain walls, achieving Net-Zero Energy certification alongside armored private-lift residences.',
      completionDate: 'Q2 2028',
      highlights: [
        'Second tallest tower in Dubai’s financial district',
        'Integrated 4.2 MW facade solar power plant',
        'Private board auditorium on Level 84',
        'Armored private elevator access to crown residences',
      ],
      typologies: [
        { name: 'Diplomatic Suite', bedrooms: '3 suites + executive study' },
        { name: 'Regal Sky Estate', bedrooms: '5 suites + presidential office' },
        { name: 'Imperial Crown Triplex', bedrooms: '7 suites + private helipad' },
      ],
      amenities: [
        'Tempest-shielded acoustic & electronic boardrooms',
        'Protocol security & diplomatic escort services',
        'Suspended Olympic lap pool at 350 meters',
        'Climate-controlled rare vintage cellar',
      ],
    },
  },
  ar: {
    'solaris-spiral-dubai': {
      status: 'قيد الإنشاء',
      shortTagline: 'تصميم حلزوني فائق الانسيابية يطل على دبي مارينا',
      description: 'ناطح سحاب رائد بواجهة زجاجية ذكية وسبائك فولاذية سويدية، مصمم لتوفير إطلالات بانورامية 360 درجة على الخليج العربي.',
      fullOverview: 'يرتفع برج سولاريس الحلزوني كأحد أبرز معالم الهندسة المعاصرة في الشرق الأوسط، مع التواء تدريجي يبدد قوة الرياح ويحصد الطاقة الشمسية عبر الواجهة.',
      completionDate: 'الربع الرابع 2027',
      highlights: [
        'واجهة ملتوية متدرجة بعزل حراري متطور',
        'مهبط طائرات خاص معتمد في الطابق 86',
        'مسبح لا متناهي معلق على ارتفاع 320 متراً',
        'دخول حصري إلى المرسى الخاص في دبي مارينا',
      ],
      typologies: [
        { name: 'جناح السماء التنفيذي', bedrooms: '3 أجنحة' },
        { name: 'فيلا بانورامية كبرى', bedrooms: '4 أجنحة + خدمة' },
        { name: 'بنتهاوس إمبريال الحلزوني', bedrooms: '6 أجنحة + سبا خاص' },
      ],
      amenities: [
        'خدمة كونسيرج وخادم خاص 24/7',
        'خزانة مبردة متخصصة',
        'مركز لياقة بدنية وعلاج بالتبريد',
        'قاعات اجتماعات دبلوماسية خاصة',
      ],
    },
    'azure-waterfront-miami': {
      status: 'تسليم وشيك',
      shortTagline: 'بساطة استوائية وشرفات متموجة على خليج بيسكين',
      description: 'مساكن شاهقة على الواجهة البحرية الأولى لخليج بيسكين بشرفات منحنية وإطلالات مباشرة على المحيط الأطلسي.',
      fullOverview: 'مستوحى من تيارات المحيط في جنوب فلوريدا، يتميز البرج بزجاج مقاوم لأعاصير الفئة الخامسة ومرسى خاص يتسع لـ 28 يختاً فاخراً.',
      completionDate: 'الربع الثاني 2027',
      highlights: [
        'شرفات متصلة بعمق 3 أمتار في كل طابق',
        'مرسى خاص لليخوت حتى طول 130 قدماً',
        'نادي شاطئي خاص مع نقل بحري سريع',
        'شهادة طاقة متجددة شمسية 100%',
      ],
      typologies: [
        { name: 'مسكن إطلالة الخليج', bedrooms: 'جناحان' },
        { name: 'دوبلكس تدفق المحيط', bedrooms: '4 أجنحة' },
        { name: 'بنتهاوس سكي هاربور', bedrooms: '5 أجنحة + مسبح خاص' },
      ],
      amenities: [
        'مسبح مياه مالحة على السطح',
        'سبا حراري بإشراف خبراء سويسريين',
        'محاكي غولف احترافي PGA',
        'خدمة طاهٍ خاص عند الطلب',
      ],
    },
    'zenith-roppongi-tokio': {
      status: 'قيد الإنشاء',
      shortTagline: 'هندسة تيتانيوم مضادة للزلازل وحدائق زن معلقة في ميناتو-كو',
      description: 'صرح للدقة اليابانية والعمارة المقاومة للزلازل مغلف بشبكة من التيتانيوم ومزود بمخمدات كتلة نشطة.',
      fullOverview: 'يقع برج زينيث في حي روبونغي الدبلوماسي ويدمج الحرفية اليابانية في خشب الهينوكي مع تقنيات التيتانيوم ومخمد كتلة بوزن 1200 طن.',
      completionDate: 'الربع الأول 2028',
      highlights: [
        'هيكل خارجي من التيتانيوم مع مخمدات تلسكوبية',
        'حدائق زن معلقة كل 15 طابقاً',
        'إطلالات مباشرة على برج طوكيو وجبل فوجي',
        'طاقة كهربائية مستقلة لمدة 14 يوماً',
      ],
      typologies: [
        { name: 'مسكن كوموريبي', bedrooms: '3 أجنحة' },
        { name: 'دوبلكس الحديقة الإمبراطورية', bedrooms: '4 أجنحة + جناح شاي' },
        { name: 'قصر قمة زينيث', bedrooms: '5 أجنحة + أونسن خاص' },
      ],
      amenities: [
        'ينابيع ساخنة يابانية (أونسن) في الطابق 65',
        'قاعة شاي تقليدية ومكتبة فنية',
        'أمان بيومتري ببصمة العين',
        'أسطول سيارات ليموزين كهربائية بسائق',
      ],
    },
    'lumina-spire-miami': {
      status: 'مرحلة الأساسات',
      shortTagline: 'القمة البلورية الشاهقة في قلب وسط مدينة ميامي الجديد',
      description: 'برج زجاجي رشيق متعدد الأوجه يعكس شروق الشمس على الخليج، مع نادٍ خاص في الطابق 80 ومرصد فلكي.',
      fullOverview: 'يمثل لومينا سباير أطول برج سكني معتمد على الواجهة البحرية لميامي بتصميم هندسي من مجموعة BIG ومطعم حصري بثلاث نجوم ميشلان.',
      completionDate: 'الربع الثالث 2027',
      highlights: [
        'قمة مخروطية مضاءة كمنحوتة حضرية',
        'مرصد فلكي مفتوح على ارتفاع 350 متراً',
        'وصول مباشر إلى حوض اليخوت الخاص',
        'تصميم داخلي من كريستيان لياغر ومينوتي',
      ],
      typologies: [
        { name: 'جناح أفق بيسكين', bedrooms: '3 أجنحة' },
        { name: 'دوبلكس كورال سكاي', bedrooms: '4 أجنحة + سينما خاصة' },
        { name: 'بنتهاوس التاج السماوي', bedrooms: '5 أجنحة + مسبح 360°' },
      ],
      amenities: [
        'مطعم خاص للملاك بإشراف طاهٍ حائز على 3 نجوم ميشلان',
        'مهبط معتمد للتاكسي الجوي الكهربائي eVTOL',
        'ملعب بادل بانورامي في الطابق 40',
        'خدمة حفظ المقتنيات الفنية النادرة',
      ],
    },
    'aeris-imperial-dubai': {
      status: 'قيد الإنشاء',
      shortTagline: 'مجمع مالي وسكني رأسي في قلب مركز دبي المالي العالمي DIFC',
      description: 'برج ضخم يضم مقرات تنفيذية لصناديق الثروة السيادية وقصوراً سكنية مزدوجة الارتفاع في الطوابق العليا.',
      fullOverview: 'يقع برج أيريس إمبريال في قلب DIFC ويولد 38% من احتياجاته الكهربائية عبر الواجهات الشمسية محققاً معيار Net-Zero.',
      completionDate: 'الربع الثاني 2028',
      highlights: [
        'ثاني أطول برج في الحي المالي بدبي',
        'محطة طاقة شمسية مدمجة بقدرة 4.2 ميجاواط',
        'قاعة مؤتمرات خاصة لمجالس الإدارة في الطابق 84',
        'مصاعد خاصة مصفحة للقصور السكنية',
      ],
      typologies: [
        { name: 'الجناح الدبلوماسي', bedrooms: '3 أجنحة + مكتب تنفيذي' },
        { name: 'قصر السماء الملكي', bedrooms: '5 أجنحة + مكتب رئاسي' },
        { name: 'تريبلكس التاج الإمبراطوري', bedrooms: '7 أجنحة + مهبط خاص' },
      ],
      amenities: [
        'قاعات تفاوض معزولة صوتياً وإلكترونياً',
        'حراسة بروتوكولية ومرافقة دبلوماسية',
        'مسبح أولمبي معلق على ارتفاع 350 متراً',
        'خزانة مبردة للمقتنيات النادرة',
      ],
    },
  },
  ja: {
    'solaris-spiral-dubai': {
      status: '建設中',
      shortTagline: 'ドバイマリーナに聳える高空力スパイラルシルエット',
      description: '調光ガラスファサードとスウェーデン製高張力鋼を採用し、ペルシャ湾の360度パノラマを望む最先端超高層タワー。',
      fullOverview: '各階1.2度ずつ回転する螺旋構造により風荷重を分散し、ファサード一体型太陽光発電パネルで発電を行う中東最高峰のエンジニアリング建築です。',
      completionDate: '2027年第4四半期',
      highlights: [
        '先進断熱性能を備えた漸進的ツイストファサード',
        '86階に認定プライベートヘリポートを完備',
        '地上320mのフローティング・インフィニティプール',
        'ドバイマリーナ専用バースへの優先アクセス権',
      ],
      typologies: [
        { name: 'エグゼクティブ・スカイレジデンス', bedrooms: '3スイート' },
        { name: 'パノラミック・グランドヴィラ', bedrooms: '4スイート + スタッフルーム' },
        { name: 'ヘリカル・インペリアル・ペントハウス', bedrooms: '6スイート + 専用スパ' },
      ],
      amenities: [
        '24時間多言語コンシェルジュ＆専属バトラー',
        '10,000本収容の空調管理ワインセラー',
        '高地トレーニング・クライオセラピー施設',
        '外交レベルの特別会議室',
      ],
    },
    'azure-waterfront-miami': {
      status: '引渡し間近',
      shortTagline: 'ビスケーン湾を望むトロピカル・ミニマリズムと波型テラス',
      description: '大西洋を一望する有機的キャンチレバーバルコニーを備えたマイアミ最前列のウォーターフロント超高層レジデンス。',
      fullOverview: 'カテゴリー5のハリケーン耐性ガラスと病院レベルの空気清浄システムを採用し、28隻分のスーパーヨット専用マリーナを併設しています。',
      completionDate: '2027年第2四半期',
      highlights: [
        '全フロアに奥行き3mの連続バルコニーを設置',
        '最大130フィートのヨットが接岸可能な専用マリーナ',
        '高速水上タクシー付きプライベートビーチクラブ',
        '100%再生可能エネルギー地域電力認証取得',
      ],
      typologies: [
        { name: 'ベイビュー・レジデンス', bedrooms: '2スイート' },
        { name: 'オーシャンフロー・デュプレックス', bedrooms: '4スイート' },
        { name: 'スカイハーバー・ペントハウス', bedrooms: '5スイート + プール付きテラス' },
      ],
      amenities: [
        '専用カバナ付き屋上ソルトウォータープール',
        'スイス専門家監修のサーマル・ハイドロセラピースパ',
        'PGA公認プロ仕様ゴルフシミュレーター',
        'オンデマンドのプライベートシェフサービス',
      ],
    },
    'zenith-roppongi-tokio': {
      status: '建設中',
      shortTagline: '港区・六本木に誕生するチタン制振構造と空中禅庭園',
      description: '航空宇宙グレードのチタン格子外骨格とアクティブ制振ダンパーを備えた次世代耐震建築の金字塔。',
      fullOverview: '東京大学との共同研究による1,200トン制振振り子により揺れを85%低減。内装には天然木曽檜とカララ大理石を採用しています。',
      completionDate: '2028年第1四半期',
      highlights: [
        '伸縮式ダンパーを備えたチタン製構造外骨格',
        '15階ごとに配置された空中日本庭園',
        '東京タワーと富士山を望むダイレクトビュー',
        '14日間の自立型非常用電源シェルター',
      ],
      typologies: [
        { name: '木漏れ日レジデンス', bedrooms: '3スイート' },
        { name: 'インペリアルガーデン・デュプレックス', bedrooms: '4スイート + 茶室' },
        { name: 'ゼニス・エイペックス・パレス', bedrooms: '5スイート + 73階専用温泉' },
      ],
      amenities: [
        '65階 天然温泉スパ（大浴場・露天風呂）',
        'プライベート茶室および日本古美術ライブラリー',
        '虹彩生体認証セキュリティ＆専任警備チーム',
        '電気リムジンによる専属ショーファー送迎',
      ],
    },
    'lumina-spire-miami': {
      status: '基礎工事中',
      shortTagline: 'マイアミ新ダウンタウンを象徴する多面体ガラス尖塔',
      description: '湾岸の朝日を映し出すスリムな多面体ガラス構造。80階にオーナー専用クラブと天文台を併設。',
      fullOverview: 'BIG設計によるマイアミ湾岸最高層の住宅タワー。先細りプリズム形状が海風を受け流し、3つ星シェフ監修の専用ダイニングを備えます。',
      completionDate: '2027年第3四半期',
      highlights: [
        '都市彫刻としてプログラム照明された円錐尖塔',
        '地上350mのオープン・ドーム天文台',
        '専用ヨットハーバー＆水上タクシー直結',
        'クリスチャン・リアグル＆ミノッティによる特注内装',
      ],
      typologies: [
        { name: 'ビスケーン・ホライゾン・スイート', bedrooms: '3スイート' },
        { name: 'コーラルスカイ・デュプレックス', bedrooms: '4スイート + 専用シアター' },
        { name: 'セレスティアル・クラウン・ペントハウス', bedrooms: '5スイート + 360度スカイプール' },
      ],
      amenities: [
        'ミシュラン3つ星シェフによるオーナー専用レストラン',
        '次世代電動エアタクシー（eVTOL）対応ヘリポート',
        '40階パノラマパデルコート',
        '美術品コンシェルジュ＆専用保管庫',
      ],
    },
    'aeris-imperial-dubai': {
      status: '建設中',
      shortTagline: 'DIFC中心部に位置する金融・居住一体型超高層ランドマーク',
      description: '中層階にソブリンファンド向けエグゼクティブ拠点、上層階に2層吹き抜けのインペリアル・スカイパレスを擁する堂々たる巨塔。',
      fullOverview: 'DIFC金融街の中枢に位置し、4.2MW太陽光発電カーテンウォールにより共用部消費電力の38%を自家発電するネットゼロ認証タワーです。',
      completionDate: '2028年第2四半期',
      highlights: [
        'ドバイ金融街で第2位の高さを誇る超高層タワー',
        '出力4.2MWのファサード一体型太陽光発電設備',
        '84階プライベート取締役会オーディトリアム',
        '装甲仕様の専用直通エレベーター',
      ],
      typologies: [
        { name: 'ディプロマティック・スイート', bedrooms: '3スイート + 役員執務室' },
        { name: 'リーガル・スカイ・エステート', bedrooms: '5スイート + プレジデンシャルオフィス' },
        { name: 'インペリアル・クラウン・トリプレックス', bedrooms: '7スイート + 専用ヘリポート' },
      ],
      amenities: [
        'TEMPEST防音・電磁遮蔽仕様の特別交渉室',
        'プロトコル警護および外交エスコートサービス',
        '地上350mのオリンピック規格温水プール',
        '希少ヴィンテージ専用の空調保管庫',
      ],
    },
  },
  fr: {
    'solaris-spiral-dubai': {
      status: 'En construction',
      shortTagline: 'Silhouette hélicoïdale aérodynamique dominant Dubaï Marina',
      description: 'Gratte-ciel d’avant-garde doté d’une façade en verre électrochrome et d’acier suédois offrant des vues à 360° sur le Golfe.',
      fullOverview: 'Avec une torsion progressive de 1,2 degré par étage, The Solaris Spiral Tower dissipe la force du vent tout en produisant de l’énergie solaire via sa façade photovoltaïque.',
      completionDate: 'T4 2027',
      highlights: [
        'Façade à torsion progressive haute isolation thermique',
        'Héliport privé certifié au 86e étage',
        'Piscine à débordement suspendue à 320 mètres',
        'Accès prioritaire à la marina privée de Dubaï Marina',
      ],
      typologies: [
        { name: 'Executive Sky Residence', bedrooms: '3 suites' },
        { name: 'Panoramic Grand Villa', bedrooms: '4 suites + service' },
        { name: 'Helical Imperial Penthouse', bedrooms: '6 suites + spa privé' },
      ],
      amenities: [
        'Conciergerie multilingue 24/7 avec majordome privé',
        'Cave climatisée de 10 000 bouteilles',
        'Centre sportif de haute performance & cryothérapie',
        'Salons diplomatiques de haute sécurité',
      ],
    },
    'azure-waterfront-miami': {
      status: 'Livraison imminente',
      shortTagline: 'Minimalisme tropical et terrasses ondulées sur Biscayne Bay',
      description: 'Résidences en front de mer sur Biscayne Bay dotées de balcons organiques en porte-à-faux face à l’océan Atlantique.',
      fullOverview: 'Inspirée par les courants marins de Floride, la tour intègre un vitrage anticyclonique de catégorie 5 et une marina privée de 28 emplacements pour superyachts.',
      completionDate: 'T2 2027',
      highlights: [
        'Balcons continus de 3 mètres de profondeur à chaque niveau',
        'Marina privée pour yachts jusqu’à 130 pieds',
        'Club de plage privé avec transfert maritime rapide',
        'Certification 100 % énergie solaire renouvelable',
      ],
      typologies: [
        { name: 'Bay View Residence', bedrooms: '2 suites' },
        { name: 'Ocean Flow Duplex', bedrooms: '4 suites' },
        { name: 'Sky Harbor Penthouse', bedrooms: '5 suites + piscine privée' },
      ],
      amenities: [
        'Piscine d’eau salée en toiture avec cabanas privées',
        'Spa thermal conçu par des spécialistes suisses',
        'Simulateur de golf professionnel PGA',
        'Service de chef privé sur demande',
      ],
    },
    'zenith-roppongi-tokio': {
      status: 'En construction',
      shortTagline: 'Ingénierie parasismique en titane et jardins zen à Minato-ku',
      description: 'Monument à la précision japonaise habillé d’un treillis en titane et équipé d’amortisseurs de masse actifs.',
      fullOverview: 'Implantée au cœur du quartier diplomatique de Roppongi, la tour associe bois de cyprès Hinoki et amortisseur sismique de 1 200 tonnes réduisant les oscillations de 85 %.',
      completionDate: 'T1 2028',
      highlights: [
        'Exosquelette structurel en titane avec amortisseurs',
        'Jardins zen suspendus tous les 15 étages',
        'Vues directes sur la Tour de Tokyo et le Mont Fuji',
        'Autonomie électrique de secours de 14 jours',
      ],
      typologies: [
        { name: 'Komorebi Residence', bedrooms: '3 suites' },
        { name: 'Imperial Garden Duplex', bedrooms: '4 suites + salon de thé' },
        { name: 'Zenith Apex Palace', bedrooms: '5 suites + onsen privé au 73e' },
      ],
      amenities: [
        'Bains thermaux japonais (Onsen) au 65e étage',
        'Salon de cérémonie du thé et bibliothèque d’art',
        'Sécurité biométrique par reconnaissance irienne',
        'Chauffeur privé en flotte de limousines électriques',
      ],
    },
    'lumina-spire-miami': {
      status: 'Phase de fondations',
      shortTagline: 'La flèche monumentale du nouveau Downtown de Miami',
      description: 'Tour élancée en verre facetté avec club privé au 80e étage et observatoire astronomique panoramique.',
      fullOverview: 'Conçue par le cabinet BIG, Lumina Spire devient la plus haute tour résidentielle du front de mer de Miami et abrite un restaurant privé trois étoiles Michelin.',
      completionDate: 'T3 2027',
      highlights: [
        'Flèche conique sculpturale à éclairage programmable',
        'Observatoire astronomique à 350 mètres d’altitude',
        'Accès direct au bassin privé de yachts et bateaux-taxis',
        'Architecture intérieure signée Christian Liaigre & Minotti',
      ],
      typologies: [
        { name: 'Biscayne Horizon Suite', bedrooms: '3 suites' },
        { name: 'Coral Sky Duplex', bedrooms: '4 suites + cinéma privé' },
        { name: 'Celestial Crown Penthouse', bedrooms: '5 suites + piscine 360°' },
      ],
      amenities: [
        'Restaurant réservé aux propriétaires par un chef 3 étoiles',
        'Héliport certifié pour taxis aériens électriques eVTOL',
        'Court de padel panoramique au 40e étage',
        'Conciergerie d’art et coffre climatisé',
      ],
    },
    'aeris-imperial-dubai': {
      status: 'En construction',
      shortTagline: 'Complexe vertical financier et résidentiel au cœur du DIFC',
      description: 'Tour monumentale réunissant sièges de fonds souverains et palais résidentiels en double hauteur aux niveaux supérieurs.',
      fullOverview: 'Située dans le quartier financier du DIFC, Aeris Imperial produit 38 % de son électricité grâce à sa peau photovoltaïque Net-Zero.',
      completionDate: 'T2 2028',
      highlights: [
        'Deuxième plus haute tour du district financier de Dubaï',
        'Centrale solaire intégrée de 4,2 MW',
        'Auditorium privé pour conseils d’administration au 84e étage',
        'Ascenseurs blindés privatifs vers les résidences impériales',
      ],
      typologies: [
        { name: 'Diplomatic Suite', bedrooms: '3 suites + bureau exécutif' },
        { name: 'Regal Sky Estate', bedrooms: '5 suites + bureau présidentiel' },
        { name: 'Imperial Crown Triplex', bedrooms: '7 suites + héliport privé' },
      ],
      amenities: [
        'Salons de négociation isolés acoustiquement Tempest',
        'Sécurité protocolaire et escortes exécutives',
        'Piscine olympique suspendue à 350 mètres',
        'Cave à cigares et grands crus historiques',
      ],
    },
  },
};

const OFFICE_LOCALIZATIONS: Partial<Record<Locale, Record<string, Pick<OfficeLocation, 'name' | 'address' | 'hours'>>>> = {
  es: {
    Dubai: { name: 'Sede Central Oriente Medio y Asia Meridional', address: 'Burj Daman Building, Suite 5401, DIFC, Dubái, EAU', hours: 'Lunes a Viernes: 09:00 - 19:00 (GST)' },
    Miami: { name: 'Sede Américas y Caribe', address: '801 Brickell Avenue, Suite 2200, Miami, FL 33131, EE. UU.', hours: 'Lunes a Viernes: 08:30 - 18:30 (EST)' },
    Tokio: { name: 'Sede Asia-Pacífico', address: 'Roppongi Hills Mori Tower, 45F, Minato-ku, Tokio 106-6108, Japón', hours: 'Lunes a Viernes: 09:00 - 18:00 (JST)' },
  },
  en: {
    Dubai: { name: 'Middle East & South Asia Headquarters', address: 'Burj Daman Building, Suite 5401, DIFC, Dubai, UAE', hours: 'Mon – Fri: 09:00 – 19:00 (GST)' },
    Miami: { name: 'Americas & Caribbean Headquarters', address: '801 Brickell Avenue, Suite 2200, Miami, FL 33131, USA', hours: 'Mon – Fri: 08:30 – 18:30 (EST)' },
    Tokio: { name: 'Asia-Pacific Headquarters', address: 'Roppongi Hills Mori Tower, 45F, Minato-ku, Tokyo 106-6108, Japan', hours: 'Mon – Fri: 09:00 – 18:00 (JST)' },
  },
  ar: {
    Dubai: { name: 'المقر الرئيسي للشرق الأوسط وجنوب آسيا', address: 'مبنى برج دامان، جناح 5401، مركز دبي المالي العالمي، دبي', hours: 'الإثنين إلى الجمعة: 09:00 - 19:00 (GST)' },
    Miami: { name: 'مقر الأمريكتين والكاريبي', address: '801 Brickell Avenue، جناح 2200، ميامي، فلوريدا، الولايات المتحدة', hours: 'الإثنين إلى الجمعة: 08:30 - 18:30 (EST)' },
    Tokio: { name: 'مقر آسيا والمحيط الهادئ', address: 'برج موري روبونغي هيلز، الطابق 45، ميناتو-كو، طوكيو، اليابان', hours: 'الإثنين إلى الجمعة: 09:00 - 18:00 (JST)' },
  },
  ja: {
    Dubai: { name: '中東・南アジア統括本社', address: 'Burj Daman Building, Suite 5401, DIFC, ドバイ（UAE）', hours: '月〜金: 09:00 - 19:00 (GST)' },
    Miami: { name: '米州・カリブ海統括本部', address: '801 Brickell Avenue, Suite 2200, マイアミ, FL 33131（米国）', hours: '月〜金: 08:30 - 18:30 (EST)' },
    Tokio: { name: 'アジア太平洋統括本部', address: '六本木ヒルズ森タワー 45F, 港区六本木 6-10-1, 東京 106-6108', hours: '月〜金: 09:00 - 18:00 (JST)' },
  },
  fr: {
    Dubai: { name: 'Siège Moyen-Orient & Asie du Sud', address: 'Burj Daman Building, Suite 5401, DIFC, Dubaï, EAU', hours: 'Lundi au Vendredi : 09:00 - 19:00 (GST)' },
    Miami: { name: 'Siège Amériques & Caraïbes', address: '801 Brickell Avenue, Suite 2200, Miami, FL 33131, États-Unis', hours: 'Lundi au Vendredi : 08:30 - 18:30 (EST)' },
    Tokio: { name: 'Siège Asie-Pacifique', address: 'Roppongi Hills Mori Tower, 45F, Minato-ku, Tokyo 106-6108, Japon', hours: 'Lundi au Vendredi : 09:00 - 18:00 (JST)' },
  },
};

const BLOG_LOCALIZATIONS: Partial<Record<Locale, Record<string, Omit<BlogPost, 'id' | 'imagePath'>>>> = {
  es: {
    'dubai-real-estate-trends': {
      title: 'Tendencias de rentabilidad en activos verticales de lujo en Dubai Marina 2026-2030',
      category: 'Análisis de Mercado',
      date: '3 de Marzo de 2026',
      readTime: '6 min de lectura',
      excerpt: 'Cómo la demanda de rascacielos autosuficientes con eficiencia energética neta impulsa un incremento medio del 14,8% anual en el valor del suelo aéreo del Golfo Pérsico.',
      content: [
        'El mercado inmobiliario de alta cota en Dubái ha evolucionado hacia una disciplina financiera y arquitectónica de altísimo nivel. Los fondos soberanos y patrimonios privados buscan activos con seguridad patrimonial y rendimientos netos sostenidos.',
        'Según datos recientes del Departamento de Tierras de Dubái (DLD), los edificios de más de 300 metros con tecnologías fotovoltaicas experimentan una prima del 22% en el precio por metro cuadrado.',
        'En The Solaris Spiral Tower, la autogeneración solar cubre el 35% del gasto energético comunitario, situando el ROI neto estimado para alquiler corporativo en el 8,4% anual.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Director de Estrategia de Inversión en Oriente Medio' },
    },
    'tokyo-earthquake-engineering': {
      title: 'Innovación antisísmica en los rascacielos megatall de Tokio: la ingeniería detrás de Zenith Tower',
      category: 'Ingeniería Estructural',
      date: '18 de Febrero de 2026',
      readTime: '8 min de lectura',
      excerpt: 'Examen técnico sobre amortiguadores de masa líquida sincronizada y el exoesqueleto de titanio que resisten sismos de magnitud 9,0 sin daños.',
      content: [
        'Construir un rascacielos de más de 340 metros en Tokio exige vencer dos fuerzas extremas: los grandes terremotos del Pacífico y los tifones de otoño.',
        'En Zenith Roppongi Tower, nuestro equipo colaboró con la Universidad de Tokio para desarrollar un péndulo de inercia de 1.200 toneladas acoplado a cilindros hidráulicos controlados por sensores de milisegundo.',
        'El resultado es una rigidez dinámica que hace prácticamente imperceptible la oscilación para los residentes incluso ante vientos superiores a 220 km/h.',
      ],
      author: { name: 'Dra. Yoko Takahashi', role: 'Ingeniera Jefe de Estructuras y Sismología' },
    },
    'miami-biscayne-waterfront': {
      title: 'El impacto de la bahía de Miami en la valorización de rascacielos con muelle privado',
      category: 'Inversión Patrimonial',
      date: '28 de Enero de 2026',
      readTime: '5 min de lectura',
      excerpt: 'Por qué la combinación de amarre para superyates y acceso directo a Brickell convierte Biscayne Bay en la fachada marítima más cotizada de EE. UU.',
      content: [
        'Miami se ha consolidado como la capital financiera del sur de Estados Unidos tras la llegada masiva de firmas de private equity y family offices.',
        'Los rascacielos que integran puertos deportivos privados registran un ritmo de comercialización un 60% más rápido que la media del mercado.',
        'Con Azure Waterfront Residences y Lumina Spire, Royal Skyline Global garantiza amarres reservados a perpetuidad para los propietarios.',
      ],
      author: { name: 'Marcus Vance', role: 'Vicepresidente de Desarrollo para Norteamérica' },
    },
    'tokyo-minato-prime-office-demand': {
      title: 'Demanda institucional y suelo aéreo en Minato-ku: perspectivas de Tokio 2026–2030',
      category: 'Análisis de Mercado',
      date: '14 de Enero de 2026',
      readTime: '7 min de lectura',
      excerpt: 'La escasez de parcelas edificables en Roppongi y la exigencia de certificación CASBEE S-Rank impulsan las rentas prime japonesas a máximos históricos.',
      content: [
        'El distrito de Minato-ku concentra más del 65% de las sedes multinacionales tecnológicas y financieras en Japón. La limitada disponibilidad de suelo urbano impulsa el crecimiento vertical.',
        'Las torres de nueva generación con certificación CASBEE S-Rank alcanzan tasas de ocupación del 98,4%, muy por encima de los edificios anteriores a 2015.',
        'Para inversores internacionales, la seguridad jurídica nipona consolida a Tokio como refugio estratégico a largo plazo.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Director de Estrategia de Inversión Global' },
    },
    'miami-brickell-institutional-inflows': {
      title: 'Flujos de capital de Family Offices hacia el nuevo skyline financiero de Brickell',
      category: 'Análisis de Mercado',
      date: '4 de Enero de 2026',
      readTime: '5 min de lectura',
      excerpt: 'Análisis cuantitativo de cómo el corredor Brickell–Downtown ha captado más de 12.000 millones de dólares en activos de alta cota.',
      content: [
        'Más de 140 gestoras patrimoniales de Europa, Latinoamérica y Nueva York han trasladado su operativa principal al corredor de Brickell Avenue.',
        'Esta concentración prioriza edificios con helipuerto preparado para movilidad eVTOL, seguridad diplomática y salas privadas.',
        'Royal Skyline proyecta una revalorización acumulada del 28% para las entregas previstas entre 2027 y 2028.',
      ],
      author: { name: 'Marcus Vance', role: 'Vicepresidente de Desarrollo para Norteamérica' },
    },
    'dubai-helical-aerodynamics-wind': {
      title: 'Aerodinámica helicoidal: reduciendo un 38% la carga del viento en Dubai Marina',
      category: 'Ingeniería Estructural',
      date: '19 de Diciembre de 2025',
      readTime: '7 min de lectura',
      excerpt: 'Cómo la geometría de torsión progresiva de The Solaris Spiral Tower rompe los vórtices eólicos por encima de los 400 metros.',
      content: [
        'A partir de los 350 metros de altura, el reto clave de un rascacielos es mitigar los vórtices laterales generados por el viento continuo.',
        'Mediante ensayos en túnel de viento a escala 1:250, calibramos una rotación de 1,2 grados por planta que reduce las fuerzas laterales en un 38%.',
        'Esta geometría optimiza los pilares de acero de alta resistencia y permite plantas diáfanas de 360 grados.',
      ],
      author: { name: 'Dra. Yoko Takahashi', role: 'Ingeniera Jefe de Estructuras y Sismología' },
    },
    'miami-category5-hurricane-glazing': {
      title: 'Fachadas marítimas blindadas: vidrios laminados para huracanes categoría 5 en Miami',
      category: 'Ingeniería Estructural',
      date: '2 de Diciembre de 2025',
      readTime: '6 min de lectura',
      excerpt: 'Especificaciones multicapa, juntas pasivas y filtración atmosférica MERV 16 aplicadas en Azure Waterfront y Lumina Spire.',
      content: [
        'La primera línea de Biscayne Bay requiere una envolvente capaz de resistir rachas superiores a 280 km/h sin perder hermeticidad.',
        'Nuestros módulos integran triple vidrio templado con lámina de ionómero rígido que bloquea el 76% de la radiación infrarroja.',
        'La presurización interior y filtración clínica MERV 16 garantizan confort acústico y aire puro incluso bajo temporales atlánticos.',
      ],
      author: { name: 'Dra. Yoko Takahashi', role: 'Ingeniera Jefe de Estructuras y Sismología' },
    },
    'dubai-difc-escrow-golden-visa': {
      title: 'Estructuración fiduciaria en el DIFC y acceso al Golden Visa mediante activos Net-Zero',
      category: 'Inversión Patrimonial',
      date: '17 de Noviembre de 2025',
      readTime: '6 min de lectura',
      excerpt: 'Guía práctica para inversores internacionales sobre cuentas escrow reguladas por el DLD y residencia de larga duración en EAU.',
      content: [
        'Adquirir un activo en Dubái bajo el marco regulador del DIFC ofrece seguridad jurídica plena y régimen de propiedad freehold.',
        'Todos los depósitos del 5% se ingresan en cuentas escrow auditadas localmente, liberándose únicamente tras certificaciones de obra.',
        'Cada unidad residencial en Aeris Imperial o Solaris Spiral habilita directamente la tramitación del Golden Visa de 10 años.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Director de Estrategia de Inversión en Oriente Medio' },
    },
    'fractional-supertall-family-offices': {
      title: 'Participación fiduciaria fraccionada: diversificación global para Family Offices',
      category: 'Inversión Patrimonial',
      date: '29 de Octubre de 2025',
      readTime: '5 min de lectura',
      excerpt: 'Cómo los vehículos de coinversión desde 180.000 € permiten participar simultáneamente en torres icónicas de tres continentes.',
      content: [
        'Tradicionalmente, la inversión directa en rascacielos icónicos estaba reservada a grandes fondos soberanos.',
        'Mediante la participación fraccionada de Royal Skyline Global, los Family Offices diversifican capital entre Dubái, Miami y Tokio.',
        'Cada vehículo combina rendimientos periódicos por alquiler corporativo con plusvalía patrimonial a la entrega.',
      ],
      author: { name: 'Marcus Vance', role: 'Vicepresidente de Desarrollo para Norteamérica' },
    },
  },
  en: {
    'dubai-real-estate-trends': {
      title: 'Yield Trends in Luxury Vertical Assets across Dubai Marina 2026–2030',
      category: 'Market Analysis',
      date: 'March 3, 2026',
      readTime: '6 min read',
      excerpt: 'How demand for net-zero energy supertalls is driving an average 14.8% annual appreciation in Arabian Gulf prime air-rights real estate.',
      content: [
        'High-altitude real estate in Dubai has matured into an institutional asset class defined by engineering rigor and long-term capital preservation.',
        'According to recent Dubai Land Department (DLD) benchmarks, towers exceeding 300 meters with integrated photovoltaic curtain walls command a 22% price-per-square-foot premium.',
        'At The Solaris Spiral Tower, facade solar generation offsets 35% of common operational energy, lifting projected net corporate lease yields to 8.4% annually.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Director of Middle East Investment Strategy' },
    },
    'tokyo-earthquake-engineering': {
      title: 'Seismic Innovation in Tokyo Supertalls: The Engineering Behind Zenith Tower',
      category: 'Structural Engineering',
      date: 'February 18, 2026',
      readTime: '8 min read',
      excerpt: 'A deep technical look at synchronized liquid mass dampers and titanium exoskeletons engineered to withstand magnitude 9.0 seismic events.',
      content: [
        'Building above 340 meters in Tokyo requires mastering two extreme forces: major Pacific Rim seismic events and seasonal coastal typhoons.',
        'At Zenith Roppongi Tower, our structural engineers partnered with University of Tokyo researchers to deploy a 1,200-ton hybrid inertia pendulum coupled to millisecond hydraulic actuators.',
        'The result reduces lateral oscillation by 85%, ensuring seamless resident comfort even during 220 km/h typhoon gusts.',
      ],
      author: { name: 'Dr. Yoko Takahashi', role: 'Chief Engineer of Structures & Seismology' },
    },
    'miami-biscayne-waterfront': {
      title: 'How Biscayne Bay Private Marinas Drive Miami Skyscraper Appreciation',
      category: 'Wealth Investment',
      date: 'January 28, 2026',
      readTime: '5 min read',
      excerpt: 'Why pairing superyacht dockage with direct Brickell financial district access makes Biscayne Bay America’s premier waterfront asset class.',
      content: [
        'Miami has firmly established itself as the financial hub of the southern United States following sustained migration of private equity and family office capital.',
        'Towers incorporating deep-water private marinas experience absorption rates 60% faster than comparable landlocked luxury developments.',
        'Across Azure Waterfront Residences and Lumina Spire, Royal Skyline Global secures deeded yacht slips directly beneath residential elevators.',
      ],
      author: { name: 'Marcus Vance', role: 'VP of North America Development' },
    },
    'tokyo-minato-prime-office-demand': {
      title: 'Institutional Demand & Air Rights in Minato-ku: Tokyo Outlook 2026–2030',
      category: 'Market Analysis',
      date: 'January 14, 2026',
      readTime: '7 min read',
      excerpt: 'Scarce development land in Roppongi and strict CASBEE S-Rank standards are driving prime Japanese supertall yields to record highs.',
      content: [
        'Minato-ku concentrates over 65% of multinational tech and finance headquarters in Japan, accelerating vertical expansion under stringent seismic rules.',
        'Next-generation CASBEE S-Rank towers consistently achieve 98.4% occupancy, outperforming pre-2015 Grade-A stock.',
        'For global capital, Japan’s rule of law and currency spread anchor Tokyo as a premier defensive allocation.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Director of Global Investment Strategy' },
    },
    'miami-brickell-institutional-inflows': {
      title: 'Family Office Capital Inflows Shaping Brickell’s New Financial Skyline',
      category: 'Market Analysis',
      date: 'January 4, 2026',
      readTime: '5 min read',
      excerpt: 'Quantitative breakdown of how the Brickell–Downtown corridor captured $12B+ in new ultra-prime vertical real estate commitments.',
      content: [
        'Over the past 36 months, more than 140 wealth managers and private equity firms have anchored primary operations along Brickell Avenue.',
        'Institutional buyers prioritize eVTOL-ready helipads, diplomatic privacy, and dedicated high-altitude conference floors.',
        'Internal benchmarks project 28% cumulative appreciation across 2027–2028 waterfront deliveries.',
      ],
      author: { name: 'Marcus Vance', role: 'VP of North America Development' },
    },
    'dubai-helical-aerodynamics-wind': {
      title: 'Helical Aerodynamics: Cutting Wind Load by 38% at Dubai Marina',
      category: 'Structural Engineering',
      date: 'December 19, 2025',
      readTime: '7 min read',
      excerpt: 'How progressive 1.2-degree floor twisting at The Solaris Spiral Tower disrupts vortex shedding above 400 meters.',
      content: [
        'Above 350 meters, a supertall’s primary engineering constraint shifts from vertical dead load to lateral wind-induced vortex shedding.',
        'Using 1:250 wind-tunnel testing, Royal Skyline engineers calibrated a 1.2-degree per-floor twist that cuts lateral wind forces by 38%.',
        'This geometry allows leaner high-strength steel columns and uninterrupted 360-degree column-free residences.',
      ],
      author: { name: 'Dr. Yoko Takahashi', role: 'Chief Engineer of Structures & Seismology' },
    },
    'miami-category5-hurricane-glazing': {
      title: 'Armored Waterfront Envelopes: Category 5 Hurricane Glazing in Miami',
      category: 'Structural Engineering',
      date: 'December 2, 2025',
      readTime: '6 min read',
      excerpt: 'Structural multilayer specs, passive expansion joints, and MERV 16 air filtration engineered for Azure Waterfront and Lumina Spire.',
      content: [
        'Biscayne Bay front-row towers require facade assemblies tested beyond 280 km/h gusts and high-energy debris impacts.',
        'Our curtain walls integrate triple tempered glazing with rigid ionomer interlayers blocking 76% of infrared heat gain.',
        'Interior positive pressurization and MERV 16 hospital-grade filtration preserve acoustic serenity during Atlantic storms.',
      ],
      author: { name: 'Dr. Yoko Takahashi', role: 'Chief Engineer of Structures & Seismology' },
    },
    'dubai-difc-escrow-golden-visa': {
      title: 'DIFC Fiduciary Structuring & UAE Golden Visa Access via Net-Zero Towers',
      category: 'Wealth Investment',
      date: 'November 17, 2025',
      readTime: '6 min read',
      excerpt: 'Practical guide for international investors on DLD-regulated escrow accounts, deposit protection, and 10-year residency eligibility.',
      content: [
        'Acquiring prime property under DIFC legal frameworks provides full freehold title clarity and tax-neutral structuring.',
        'All 5% reservation deposits enter locally audited bank escrow accounts, released strictly upon certified construction milestones.',
        'Residences across Aeris Imperial and Solaris Spiral qualify buyers and families for renewable 10-year UAE Golden Visas.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Director of Middle East Investment Strategy' },
    },
    'fractional-supertall-family-offices': {
      title: 'Fractional Fiduciary Participation: Global Diversification for Family Offices',
      category: 'Wealth Investment',
      date: 'October 29, 2025',
      readTime: '5 min read',
      excerpt: 'How regulated co-investment tickets starting at €180,000 unlock corporate lease yields across Dubai, Miami, and Tokyo simultaneously.',
      content: [
        'Direct exposure to landmark supertalls was historically restricted to sovereign consortia and whole-unit cash acquisitions.',
        'Through Royal Skyline’s fractional fiduciary tranches, Family Offices allocate across three global capitals with institutional governance.',
        'Investors earn quarterly corporate lease distributions alongside capital appreciation upon project completion.',
      ],
      author: { name: 'Marcus Vance', role: 'VP of North America Development' },
    },
  },
  ar: {
    'dubai-real-estate-trends': {
      title: 'اتجاهات العائد في الأصول الرأسية الفاخرة بدبي مارينا 2026-2030',
      category: 'تحليل السوق',
      date: '3 مارس 2026',
      readTime: '6 دقائق قراءة',
      excerpt: 'كيف يدفع الطلب على ناطحات السحاب ذات الكفاءة الصافية للطاقة نمواً سنوياً بنسبة 14.8% في قيمة العقارات الشاهقة.',
      content: [
        'تطور سوق العقارات الفاخرة في دبي نحو انضباط مالي ومعماري رفيع المستوى تبحث فيه الصناديق السيادية عن أصول مستدامة وعوائد صافية مستقرة.',
        'وفقاً لأحدث بيانات دائرة الأراضي والأملاك في دبي، تحقق الأبراج فوق 300 متر المزودة بتقنيات شمسية علاوة سعرية بنسبة 22%.',
        'في برج سولاريس الحلزوني، تغطي الطاقة الشمسية 35% من استهلاك المرافق، مما يرفع صافي العائد الإيجاري المتوقع إلى 8.4% سنوياً.',
      ],
      author: { name: 'خالد آل مكتوم', role: 'مدير استراتيجية الاستثمار بالشرق الأوسط' },
    },
    'tokyo-earthquake-engineering': {
      title: 'الابتكار المضاد للزلازل في ناطحات طوكيو: الهندسة خلف برج زينيث',
      category: 'الهندسة الإنشائية',
      date: '18 فبراير 2026',
      readTime: '8 دقائق قراءة',
      excerpt: 'دراسة تقنية لمخمدات الكتلة السائلة المتزامنة وهياكل التيتانيوم المصممة لتحمل زلازل بقوة 9.0 درجات.',
      content: [
        'يتطلب البناء فوق ارتفاع 340 متراً في طوكيو التغلب على قوتين طبيعيتين: زلازل المحيط الهادئ والأعاصير الموسمية.',
        'تعاون مهندسونا مع جامعة طوكيو لتطوير نظام تخميد هجين بكتلة 1200 طن مرتبطة بأسطوانات هيدروليكية فائقة السرعة.',
        'تقلل هذه التقنية الاهتزازات بنسبة 85% لضمان راحة تامة للسكان حتى أثناء الرياح التي تتجاوز 220 كم/ساعة.',
      ],
      author: { name: 'د. يوكو تاكاهاشي', role: 'كبيرة مهندسي الهياكل والزلازل' },
    },
    'miami-biscayne-waterfront': {
      title: 'تأثير خليج ميامي في ارتفاع قيمة الأبراج المزودة بمرسى خاص',
      category: 'استثمار الثروات',
      date: '28 يناير 2026',
      readTime: '5 دقائق قراءة',
      excerpt: 'لماذا يجعل الجمع بين مراسي اليخوت الفاخرة والقرب من حي بريكل المالي خليج بيسكين الواجهة الأعلى طلباً.',
      content: [
        'رسخت ميامي مكانتها كعاصمة مالية في جنوب الولايات المتحدة مع تدفق شركات الأسهم الخاصة والمكاتب العائلية.',
        'تحقق الأبراج التي تضم مراسي خاصة لليخوت سرعة بيع تفوق متوسط السوق بنسبة 60%.',
        'في أزور ولومينا سباير، تضمن رويال سكاي لاين العالمية أرصفة رسو دائمة للملاك.',
      ],
      author: { name: 'ماركوس فانس', role: 'نائب الرئيس للتطوير في أمريكا الشمالية' },
    },
    'tokyo-minato-prime-office-demand': {
      title: 'الطلب المؤسسي في ميناتو-كو: آفاق سوق طوكيو 2026–2030',
      category: 'تحليل السوق',
      date: '14 يناير 2026',
      readTime: '7 دقائق قراءة',
      excerpt: 'ندرة الأراضي في روبونغي ومعايير CASBEE S-Rank تدفع عوائد الأبراج اليابانية إلى مستويات قياسية.',
      content: [
        'يضم حي ميناتو-كو أكثر من 65% من المقرات الإقليمية للشركات العالمية في اليابان، مما يعزز التوسع الرأسي المتطور.',
        'تحقق الأبراج المعتمدة بمعيار CASBEE S-Rank نسبة إشغال تصل إلى 98.4% متفوقة على المباني التقليدية.',
        'يمثل الاستقرار القانوني الياباني ملاذاً استثمارياً طويل الأمد ضمن محفظة رويال سكاي لاين.',
      ],
      author: { name: 'خالد آل مكتوم', role: 'مدير استراتيجية الاستثمار العالمي' },
    },
    'miami-brickell-institutional-inflows': {
      title: 'تدفقات رؤوس أموال المكاتب العائلية نحو أفق بريكل المالي في ميامي',
      category: 'تحليل السوق',
      date: '4 يناير 2026',
      readTime: '5 دقائق قراءة',
      excerpt: 'دراسة كمية حول استقطاب محور بريكل لأكثر من 12 مليار دولار من الاستثمارات العقارية الشاهقة.',
      content: [
        'نقلت أكثر من 140 شركة إدارة ثروات وصندوق استثمار خاص عملياتها الرئيسية إلى محيط شارع بريكل.',
        'تركز هذه المؤسسات على الأبراج المزودة بمهبط eVTOL وأنظمة أمان دبلوماسية وقاعات اجتماعات خاصة.',
        'تشير التوقعات إلى نمو تراكمي بنسبة 28% للأصول التي سيتم تسليمها بين عامي 2027 و2028.',
      ],
      author: { name: 'ماركوس فانس', role: 'نائب الرئيس للتطوير في أمريكا الشمالية' },
    },
    'dubai-helical-aerodynamics-wind': {
      title: 'الديناميكا الهوائية الحلزونية: خفض أحمال الرياح بنسبة 38% في دبي مارينا',
      category: 'الهندسة الإنشائية',
      date: '19 ديسمبر 2025',
      readTime: '7 دقائق قراءة',
      excerpt: 'كيف يكسر الالتواء التدريجي في برج سولاريس الحلزوني دوامات الرياح على ارتفاع يتجاوز 400 متر.',
      content: [
        'فوق ارتفاع 350 متراً، يصبح تقليل ضغط الرياح الجانبية التحدي الهندسي الأبرز في ناطحات السحاب.',
        'عبر اختبارات نفق الرياح، اعتمدنا زاوية التفاف 1.2 درجة لكل طابق لتقليص القوى الجانبية بنسبة 38%.',
        'تسمح هذه الهندسة بتصميم طوابق بانورامية مفتوحة بالكامل بزاوية 360 درجة دون أعمدة داخلية.',
      ],
      author: { name: 'د. يوكو تاكاهاشي', role: 'كبيرة مهندسي الهياكل والزلازل' },
    },
    'miami-category5-hurricane-glazing': {
      title: 'الواجهات البحرية المصفحة: زجاج مقاوم لأعاصير الفئة الخامسة في ميامي',
      category: 'الهندسة الإنشائية',
      date: '2 ديسمبر 2025',
      readTime: '6 دقائق قراءة',
      excerpt: 'المواصفات الإنشائية متعددة الطبقات وتنقية الهواء MERV 16 في مشروعي أزور ولومينا سباير.',
      content: [
        'تتطلب الواجهة البحرية لخليج بيسكين أغلفة معمارية تتحمل رياحاً تتجاوز 280 كم/ساعة بأمان تام.',
        'تدمج الواجهات زجاجاً مقوى ثلاثي الطبقات يعزل 76% من الحرارة الشمسية ويحافظ على العزل الصوتي.',
        'تضمن أنظمة الضغط الداخلي وتنقية الهواء MERV 16 بيئة نقية وهادئة في جميع الأحوال الجوية.',
      ],
      author: { name: 'د. يوكو تاكاهاشي', role: 'كبيرة مهندسي الهياكل والزلازل' },
    },
    'dubai-difc-escrow-golden-visa': {
      title: 'الهيكلة الائتمانية في DIFC والإقامة الذهبية عبر أصول Net-Zero',
      category: 'استثمار الثروات',
      date: '17 نوفمبر 2025',
      readTime: '6 دقائق قراءة',
      excerpt: 'دليل عملي للمستثمرين الدوليين حول حسابات الضمان المنظمة وحماية الودائع والإقامة طويلة الأمد.',
      content: [
        'يوفر الاستثمار تحت مظلة مركز دبي المالي العالمي DIFC وضوحاً قانونياً كاملاً وحقوق تملك حر.',
        'تودع جميع دفعات الحجز البالغة 5% في حسابات ضمان مصرفية مدققة لا تُصرف إلا وفق مراحل الإنجاز.',
        'تؤهل جميع الوحدات السكنية في أيريس إمبريال وسولاريس للحصول على الإقامة الذهبية لمدة 10 سنوات.',
      ],
      author: { name: 'خالد آل مكتوم', role: 'مدير استراتيجية الاستثمار بالشرق الأوسط' },
    },
    'fractional-supertall-family-offices': {
      title: 'المشاركة الائتمانية الجزئية: تنويع عالمي للمكاتب العائلية',
      category: 'استثمار الثروات',
      date: '29 أكتوبر 2025',
      readTime: '5 دقائق قراءة',
      excerpt: 'كيف تتيح الاستثمارات المشتركة بدءاً من 180,000 يورو المشاركة في أبراج دبي وميامي وطوكيو معاً.',
      content: [
        'كان الاستثمار في ناطحات السحاب الأيقونية مقتصراً تقليدياً على الصناديق السيادية الكبرى.',
        'توفر رويال سكاي لاين حصصاً ائتمانية منظمة تمكّن المكاتب العائلية من التنويع عبر ثلاث عواصم مالية.',
        'يجمع هذا النموذج بين عوائد الإيجار المؤسسي المنتظمة ونمو القيمة الرأسمالية عند التسليم.',
      ],
      author: { name: 'ماركوس فانس', role: 'نائب الرئيس للتطوير في أمريكا الشمالية' },
    },
  },
  ja: {
    'dubai-real-estate-trends': {
      title: 'ドバイマリーナ高級超高層資産の収益性トレンド 2026–2030',
      category: '市場分析',
      date: '2026年3月3日',
      readTime: '読了目安 6分',
      excerpt: 'ネットゼロエネルギー対応タワーへの需要が、ペルシャ湾岸の超高層不動産価値を年平均14.8%押し上げています。',
      content: [
        'ドバイの最高級不動産市場は、ソブリンファンドや富裕層が求める持続的収益性と資産保全を兼ね備えた機関投資家クラスへと成熟しました。',
        'ドバイ土地局（DLD）の最新指標によれば、太陽光発電ガラスを備えた300m超タワーは坪単価で22%のプレミアムを記録しています。',
        'Solaris Spiral Towerでは共用部電力の35%を自家発電し、法人賃貸の想定純利回りは年率8.4%に達します。',
      ],
      author: { name: 'ハリド・アル・マクトゥーム', role: '中東投資戦略ディレクター' },
    },
    'tokyo-earthquake-engineering': {
      title: '東京の超高層免震イノベーション：Zenith Towerを支える構造技術',
      category: '構造エンジニアリング',
      date: '2026年2月18日',
      readTime: '読了目安 8分',
      excerpt: 'マグニチュード9.0の地震に耐えうる同調液体質量ダンパーとチタン外骨格の技術詳細を解説します。',
      content: [
        '東京で340m超の超高層ビルを建設するには、巨大地震と秋の台風という二つの極限環境を克服する必要があります。',
        'Zenith Roppongi Towerでは東京大学と協働し、ミリ秒単位で制御される1,200トンのハイブリッド制振振り子を開発しました。',
        '風速60mを超える強風下でも揺れを85%低減し、高層階での静謐な居住性を実現しています。',
      ],
      author: { name: '高橋 陽子 博士', role: '構造・地震学チーフエンジニア' },
    },
    'miami-biscayne-waterfront': {
      title: '専用マリーナ付き超高層レジデンスがマイアミの資産価値を牽引する理由',
      category: '資産投資',
      date: '2026年1月28日',
      readTime: '読了目安 5分',
      excerpt: 'スーパーヨット係留権とブリッケル金融街への直結が、ビスケーン湾を米国屈指の資産エリアに押し上げています。',
      content: [
        'マイアミはプライベートエクイティやファミリーオフィスの相次ぐ移転により、米国南部の金融中枢としての地位を確立しました。',
        '深水専用マリーナを併設する超高層物件は、通常の高級物件と比較して販売スピードが60%速い傾向にあります。',
        'AzureおよびLumina Spireでは、オーナー向けの恒久的なヨットバース係留権を保証しています。',
      ],
      author: { name: 'マーカス・ヴァンス', role: '北米開発担当副社長' },
    },
    'tokyo-minato-prime-office-demand': {
      title: '港区の機関投資家需要と空中権：東京市場展望 2026–2030',
      category: '市場分析',
      date: '2026年1月14日',
      readTime: '読了目安 7分',
      excerpt: '六本木エリアの希少な開発用地とCASBEE Sランク認証への高い需要が、東京の超高層収益性を記録的水準へ押し上げています。',
      content: [
        '港区には外資系テクノロジー・金融企業の65%以上が集積し、厳格な耐震基準の下での高層開発が進んでいます。',
        '最新のCASBEE Sランク認証タワーは稼働率98.4%を維持し、築年数の経過した物件を大きく上回ります。',
        '日本の法的安定性は、Royal Skylineの世界ポートフォリオにおける中核的な長期資産となっています。',
      ],
      author: { name: 'ハリド・アル・マクトゥーム', role: 'グローバル投資戦略ディレクター' },
    },
    'miami-brickell-institutional-inflows': {
      title: 'マイアミ・ブリッケル金融街へ流入するファミリーオフィス資本',
      category: '市場分析',
      date: '2026年1月4日',
      readTime: '読了目安 5分',
      excerpt: 'ブリッケルからダウンタウンにかけて120億ドル超の超高層投資が集まった構造的要因を定量分析します。',
      content: [
        '過去3年間で140社以上の資産運用会社やプライベートエクイティがブリッケル通り周辺に拠点を新設しました。',
        'eVTOL対応ヘリポートや外交レベルのセキュリティ、専用会議フロアを備えた物件に投資が集中しています。',
        '2027〜2028年引渡し予定のウォーターフロント案件では累積28%の資産価値上昇が見込まれます。',
      ],
      author: { name: 'マーカス・ヴァンス', role: '北米開発担当副社長' },
    },
    'dubai-helical-aerodynamics-wind': {
      title: '螺旋空力設計：ドバイマリーナで風荷重を38%削減した構造解',
      category: '構造エンジニアリング',
      date: '2025年12月19日',
      readTime: '読了目安 7分',
      excerpt: 'Solaris Spiral Towerの1.2度ずつ回転する幾何学形状が、高度400m超でのカルマン渦を抑制する仕組みを解説します。',
      content: [
        '地上350mを超えると、超高層建築における最大の構造課題は鉛直荷重ではなく横風による渦励振となります。',
        '1/250スケールの風洞実験により各階1.2度の捻りを最適化し、横方向の風圧力を38%低減しました。',
        'この技術により高張力鋼柱を細身化し、柱のない360度パノラマフロアを実現しています。',
      ],
      author: { name: '高橋 陽子 博士', role: '構造・地震学チーフエンジニア' },
    },
    'miami-category5-hurricane-glazing': {
      title: '耐ハリケーン外装技術：カテゴリー5対応ラミネートガラス仕様',
      category: '構造エンジニアリング',
      date: '2025年12月2日',
      readTime: '読了目安 6分',
      excerpt: 'AzureおよびLumina Spireに採用された複層ガラス構造と医療グレードMERV 16空気清浄システムの詳細。',
      content: [
        'ビスケーン湾最前列の立地では、時速280kmを超える突風や飛来物に耐える外装ファサードが不可欠です。',
        '硬質アイオノマー中間膜を挟んだ三重強化ガラスが赤外線の76%を遮断し、極めて高い遮音性を確保します。',
        '館内正圧制御とMERV 16空調により、大西洋の嵐の中でも静謐で清浄な居住環境を守ります。',
      ],
      author: { name: '高橋 陽子 博士', role: '構造・地震学チーフエンジニア' },
    },
    'dubai-difc-escrow-golden-visa': {
      title: 'DIFC信託スキームとNet-Zero資産によるUAEゴールデンビザ取得',
      category: '資産投資',
      date: '2025年11月17日',
      readTime: '読了目安 6分',
      excerpt: 'ドバイ土地局（DLD）監督下のエスクロー口座保全と10年間長期居住ビザの制度概要を解説します。',
      content: [
        'DIFCの法域に基づく不動産取得は、完全所有権（フリーホールド）と透明性の高い法務保全を保証します。',
        '5%の予約保証金は地元銀行の監査済みエスクロー口座に預託され、工程認証に応じて段階的に充当されます。',
        'Aeris ImperialおよびSolaris Spiralの全住戸が10年間更新可能なUAEゴールデンビザの対象となります。',
      ],
      author: { name: 'ハリド・アル・マクトゥーム', role: '中東投資戦略ディレクター' },
    },
    'fractional-supertall-family-offices': {
      title: '信託小口共同投資：ファミリーオフィスのための3大陸分散戦略',
      category: '資産投資',
      date: '2025年10月29日',
      readTime: '読了目安 5分',
      excerpt: '18万ユーロからの規制小口スキームにより、ドバイ・マイアミ・東京の象徴的タワーへ同時投資する手法を紹介。',
      content: [
        '従来、象徴的な超高層ビルへの直接投資は政府系ファンドや一棟取得層に限られていました。',
        'Royal Skylineの信託小口スキームでは、3大金融都市へ計画的に資本を分散配分できます。',
        '法人賃貸による安定配当と竣工時の資産価値上昇の双方を享受できる設計です。',
      ],
      author: { name: 'マーカス・ヴァンス', role: '北米開発担当副社長' },
    },
  },
  fr: {
    'dubai-real-estate-trends': {
      title: 'Tendances de rentabilité des actifs verticaux de luxe à Dubaï Marina 2026–2030',
      category: 'Analyse de Marché',
      date: '3 Mars 2026',
      readTime: '6 min de lecture',
      excerpt: 'Comment la demande de tours Net-Zero génère une hausse moyenne de 14,8 % par an de la valeur foncière verticale dans le Golfe.',
      content: [
        'L’immobilier de très haut standing à Dubaï privilégie désormais la rigueur financière, l’efficacité énergétique et la préservation patrimoniale.',
        'Selon le Dubai Land Department (DLD), les tours de plus de 300 m dotées de façades solaires affichent une prime de 22 % au mètre carré.',
        'Dans The Solaris Spiral Tower, la production solaire couvre 35 % des besoins communs, portant le rendement locatif net estimé à 8,4 % par an.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Directeur Stratégie d’Investissement Moyen-Orient' },
    },
    'tokyo-earthquake-engineering': {
      title: 'Innovation parasismique à Tokyo : l’ingénierie derrière la Zenith Tower',
      category: 'Ingénierie Structurelle',
      date: '18 Février 2026',
      readTime: '8 min de lecture',
      excerpt: 'Analyse technique des amortisseurs de masse synchronisés et de l’exosquelette en titane résistant aux séismes de magnitude 9,0.',
      content: [
        'Construire au-delà de 340 mètres à Tokyo impose de maîtriser les grands séismes du Pacifique et les typhons côtiers.',
        'En partenariat avec l’Université de Tokyo, nos ingénieurs ont conçu un pendule d’inertie hybride de 1 200 tonnes piloté à la milliseconde.',
        'Ce dispositif réduit les oscillations de 85 %, garantissant un confort imperceptible même sous des rafales à 220 km/h.',
      ],
      author: { name: 'Dr Yoko Takahashi', role: 'Ingénieure en Chef Structures & Sismologie' },
    },
    'miami-biscayne-waterfront': {
      title: 'L’impact des marinas privées sur la valorisation des tours de Biscayne Bay à Miami',
      category: 'Investissement Patrimonial',
      date: '28 Janvier 2026',
      readTime: '5 min de lecture',
      excerpt: 'Pourquoi l’alliance de l’amarrage pour superyachts et de l’accès direct à Brickell fait de Biscayne Bay le littoral le plus prisé.',
      content: [
        'Miami s’est imposée comme le pôle financier du sud des États-Unis avec l’arrivée massive de fonds et de family offices.',
        'Les gratte-ciels dotés de marinas privées affichent un rythme de commercialisation 60 % plus rapide que la moyenne.',
        'Avec Azure et Lumina Spire, Royal Skyline Global garantit des postes d’amarrage privatifs à perpétuité.',
      ],
      author: { name: 'Marcus Vance', role: 'Vice-Président Développement Amérique du Nord' },
    },
    'tokyo-minato-prime-office-demand': {
      title: 'Demande institutionnelle à Minato-ku : perspectives du marché de Tokyo 2026–2030',
      category: 'Analyse de Marché',
      date: '14 Janvier 2026',
      readTime: '7 min de lecture',
      excerpt: 'La rareté foncière à Roppongi et la norme CASBEE S-Rank portent les rendements prime japonais à des niveaux records.',
      content: [
        'Minato-ku concentre plus de 65 % des sièges régionaux technologiques et financiers au Japon, accélérant la verticalité.',
        'Les tours certifiées CASBEE S-Rank affichent un taux d’occupation de 98,4 %, surclassant le parc antérieur à 2015.',
        'La stabilité juridique japonaise positionne Tokyo comme un pilier défensif du portefeuille Royal Skyline.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Directeur Stratégie d’Investissement Global' },
    },
    'miami-brickell-institutional-inflows': {
      title: 'Flux des Family Offices vers la nouvelle skyline financière de Brickell à Miami',
      category: 'Analyse de Marché',
      date: '4 Janvier 2026',
      readTime: '5 min de lecture',
      excerpt: 'Analyse quantitative des 12 milliards de dollars investis dans le corridor résidentiel et financier Brickell–Downtown.',
      content: [
        'Plus de 140 sociétés de gestion de patrimoine et fonds de private equity ont implanté leurs opérations sur Brickell Avenue.',
        'Les investisseurs privilégient les tours dotées d’héliports eVTOL, de sécurité diplomatique et de salons privés.',
        'Nos projections estiment une valorisation cumulée de 28 % pour les livraisons prévues en 2027–2028.',
      ],
      author: { name: 'Marcus Vance', role: 'Vice-Président Développement Amérique du Nord' },
    },
    'dubai-helical-aerodynamics-wind': {
      title: 'Aérodynamique hélicoïdale : réduire de 38 % la pression du vent à Dubaï Marina',
      category: 'Ingénierie Structurelle',
      date: '19 Décembre 2025',
      readTime: '7 min de lecture',
      excerpt: 'Comment la torsion progressive de The Solaris Spiral Tower brise les tourbillons éoliens au-delà de 400 mètres.',
      content: [
        'Au-delà de 350 mètres, le principal défi structurel réside dans la maîtrise des tourbillons générés par le vent latéral.',
        'Nos essais en soufflerie à l’échelle 1:250 ont calibré une rotation de 1,2 degré par étage réduisant la charge latérale de 38 %.',
        'Cette géométrie libère des plateaux panoramiques à 360 degrés entièrement dépourvus de colonnes intérieures.',
      ],
      author: { name: 'Dr Yoko Takahashi', role: 'Ingénieure en Chef Structures & Sismologie' },
    },
    'miami-category5-hurricane-glazing': {
      title: 'Façades maritimes blindées : vitrage anticyclonique catégorie 5 à Miami',
      category: 'Ingénierie Structurelle',
      date: '2 Décembre 2025',
      readTime: '6 min de lecture',
      excerpt: 'Spécifications multicouches et filtration atmosphérique MERV 16 appliquées aux tours Azure Waterfront et Lumina Spire.',
      content: [
        'Le front de mer de Biscayne Bay exige une enveloppe capable de résister à des rafales de plus de 280 km/h.',
        'Nos façades intègrent un triple vitrage trempé avec intercalaire ionomère rigide bloquant 76 % du rayonnement infrarouge.',
        'La surpression contrôlée et la filtration MERV 16 garantissent un silence absolu durant les tempêtes atlantiques.',
      ],
      author: { name: 'Dr Yoko Takahashi', role: 'Ingénieure en Chef Structures & Sismologie' },
    },
    'dubai-difc-escrow-golden-visa': {
      title: 'Structuration fiduciaire au DIFC et accès au Golden Visa via des tours Net-Zero',
      category: 'Investissement Patrimonial',
      date: '17 Novembre 2025',
      readTime: '6 min de lecture',
      excerpt: 'Guide pratique sur les comptes séquestres réglementés par le DLD, la sécurité juridique et la résidence de 10 ans aux EAU.',
      content: [
        'L’acquisition sous le cadre réglementaire du DIFC garantit une pleine propriété (freehold) et une sécurité juridique optimale.',
        'Les dépôts de 5 % sont placés sur des comptes séquestres audités, débloqués uniquement selon l’avancement certifié.',
        'Chaque résidence d’Aeris Imperial ou Solaris Spiral ouvre l’éligibilité directe au Golden Visa de 10 ans.',
      ],
      author: { name: 'Khalid Al-Maktoum', role: 'Directeur Stratégie d’Investissement Moyen-Orient' },
    },
    'fractional-supertall-family-offices': {
      title: 'Participation fiduciaire fractionnée : diversification mondiale pour Family Offices',
      category: 'Investissement Patrimonial',
      date: '29 Octobre 2025',
      readTime: '5 min de lecture',
      excerpt: 'Comment des tickets régulés dès 180 000 € ouvrent l’accès aux rendements locatifs et plus-values sur trois continents.',
      content: [
        'L’accès direct aux tours emblématiques était historiquement réservé aux fonds souverains et acquisitions unitaires majeures.',
        'Grâce au fractionnement fiduciaire de Royal Skyline Global, les Family Offices répartissent leur capital entre Dubaï, Miami et Tokyo.',
        'Chaque tranche associe distribution locative trimestrielle et potentiel de plus-value patrimoniale à la livraison.',
      ],
      author: { name: 'Marcus Vance', role: 'Vice-Président Développement Amérique du Nord' },
    },
  },
};

const LEGAL_LOCALIZATIONS: Partial<Record<Locale, typeof LEGAL_TEXTS>> = {
  es: {
    terms: {
      title: 'Aviso Legal y Condiciones Generales de Uso',
      updated: 'Noviembre 2026',
      sections: [
        { heading: '1. Datos Identificativos', body: 'Royal Skyline Global S.L. & Royal Highrise Investments Ltd., con sede corporativa en Burj Daman Building, Suite 5401, DIFC, Dubái (EAU), y sucursales en Miami y Tokio.' },
        { heading: '2. Objeto de la Plataforma', body: 'Presentación corporativa, catalogación de activos inmobiliarios de gran altura y gestión de solicitudes de reserva en Dubái, Miami y Tokio.' },
        { heading: '3. Régimen de Reserva Escrow', body: 'Los importes de reserva permanecerán depositados en una cuenta fiduciaria (escrow) garantizada hasta el otorgamiento de escritura pública.' },
      ],
    },
    privacy: {
      title: 'Política de Privacidad y Protección de Datos',
      updated: 'Noviembre 2026',
      sections: [
        { heading: '1. Responsable del Tratamiento', body: 'Departamento de Relaciones con Inversores de Royal Skyline Global, conforme al RGPD europeo y normativas vigentes en EAU, EE. UU. y Japón.' },
        { heading: '2. Finalidad', body: 'Los datos de los formularios se emplean exclusivamente para gestionar su consulta operativa o solicitud de dossier sin cesión a terceros.' },
        { heading: '3. Derechos', body: 'Puede ejercer sus derechos de acceso, rectificación o supresión escribiendo a dpo@royalskyline.com.' },
      ],
    },
    cookies: {
      title: 'Política de Cookies',
      updated: 'Noviembre 2026',
      sections: [
        { heading: '1. Uso de Cookies', body: 'Pequeños archivos que almacenan preferencias de navegación como la región, el idioma seleccionado y los filtros de catálogo.' },
        { heading: '2. Tipología', body: 'Utilizamos exclusivamente cookies técnicas esenciales para el correcto funcionamiento de la plataforma.' },
        { heading: '3. Configuración', body: 'Puede gestionar o deshabilitar las cookies desde los ajustes de su navegador en cualquier momento.' },
      ],
    },
  },
  en: {
    terms: {
      title: 'Legal Notice & General Terms of Use',
      updated: 'November 2026',
      sections: [
        { heading: '1. Corporate Identification', body: 'Royal Skyline Global S.L. & Royal Highrise Investments Ltd., headquartered at Burj Daman Building, Suite 5401, DIFC, Dubai (UAE), with regional offices in Miami and Tokyo.' },
        { heading: '2. Scope of the Platform', body: 'Corporate showcase, high-altitude real estate catalog, and reservation request management for developments in Dubai, Miami, and Tokyo.' },
        { heading: '3. Fiduciary Escrow Terms', body: 'Reservation deposits are strictly held in an independent regulated bank escrow account until public deed execution.' },
      ],
    },
    privacy: {
      title: 'Privacy Policy & Client Data Protection',
      updated: 'November 2026',
      sections: [
        { heading: '1. Data Controller', body: 'Royal Skyline Global Investor Relations Department, compliant with EU GDPR and applicable regulations in the UAE, United States, and Japan.' },
        { heading: '2. Purpose of Processing', body: 'Contact and reservation data are used solely to process operational inquiries and requested dossiers without third-party disclosure.' },
        { heading: '3. Data Subject Rights', body: 'You may exercise access, rectification, or deletion rights anytime by writing to dpo@royalskyline.com.' },
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      updated: 'November 2026',
      sections: [
        { heading: '1. What Are Cookies?', body: 'Small text files stored by your browser to remember session preferences such as selected region, language, and catalog filters.' },
        { heading: '2. Categories Used', body: 'We use strictly necessary technical cookies to guarantee platform navigation and optimal asset rendering.' },
        { heading: '3. Management', body: 'You may configure or disable cookies at any time via your browser preferences.' },
      ],
    },
  },
  ar: {
    terms: {
      title: 'الإشعار القانوني وشروط الاستخدام العامة',
      updated: 'نوفمبر 2026',
      sections: [
        { heading: '1. بيانات الشركة', body: 'رويال سكاي لاين العالمية، المقر الرئيسي في مركز دبي المالي العالمي (DIFC) مع فروع في ميامي وطوكيو.' },
        { heading: '2. نطاق المنصة', body: 'عرض المشاريع العقارية الشاهقة وإدارة طلبات الحجز المبدئي في دبي وميامي وطوكيو.' },
        { heading: '3. حساب الضمان Escrow', body: 'تُحفظ جميع مبالغ الحجز في حساب ضمان مصرفي مستقل حتى إتمام التوثيق الرسمي.' },
      ],
    },
    privacy: {
      title: 'سياسة الخصوصية وحماية البيانات',
      updated: 'نوفمبر 2026',
      sections: [
        { heading: '1. مسؤول المعالجة', body: 'إدارة علاقات المستثمرين في رويال سكاي لاين العالمية وفق أعلى معايير حماية البيانات الدولية.' },
        { heading: '2. الغرض', body: 'تُستخدم البيانات حصرياً لمعالجة استفساراتكم التشغيلية وطلبات الحجز دون مشاركتها مع أطراف ثالثة.' },
        { heading: '3. حقوقكم', body: 'يمكنكم طلب تعديل أو حذف بياناتكم في أي وقت عبر البريد dpo@royalskyline.com.' },
      ],
    },
    cookies: {
      title: 'سياسة ملفات تعريف الارتباط',
      updated: 'نوفمبر 2026',
      sections: [
        { heading: '1. التعريف', body: 'ملفات نصية صغيرة تحفظ تفضيلات التصفح مثل اللغة والمنطقة المختارة.' },
        { heading: '2. الاستخدام', body: 'نستخدم ملفات تقنية ضرورية فقط لضمان عمل المنصة بكفاءة.' },
        { heading: '3. التحكم', body: 'يمكنكم تعطيل ملفات تعريف الارتباط من إعدادات المتصفح في أي وقت.' },
      ],
    },
  },
  ja: {
    terms: {
      title: '法的通知および利用規約',
      updated: '2026年11月',
      sections: [
        { heading: '1. 法人情報', body: 'Royal Skyline Global S.L.（ドバイDIFC本社、マイアミおよび東京拠点）が運営するコーポレートプラットフォームです。' },
        { heading: '2. プラットフォームの目的', body: 'ドバイ・マイアミ・東京における超高層開発プロジェクトの紹介および予約申込窓口を提供します。' },
        { heading: '3. エスクロー保全', body: '予約保証金は公証契約締結まで独立した規制銀行エスクロー口座にて安全に保管されます。' },
      ],
    },
    privacy: {
      title: 'プライバシーポリシー',
      updated: '2026年11月',
      sections: [
        { heading: '1. 管理責任者', body: 'Royal Skyline Global 投資家広報部門がGDPRおよび各国法規に基づき厳格に管理します。' },
        { heading: '2. 利用目的', body: 'ご提供いただいた情報は、お問い合わせ対応および資料送付のみに使用し、第三者への提供は行いません。' },
        { heading: '3. お問い合わせ窓口', body: 'データの開示・訂正・削除のご請求は dpo@royalskyline.com までご連絡ください。' },
      ],
    },
    cookies: {
      title: 'Cookieポリシー',
      updated: '2026年11月',
      sections: [
        { heading: '1. Cookieについて', body: '選択された地域や言語設定などの閲覧環境を記憶するための小さなテキストファイルです。' },
        { heading: '2. 使用区分', body: 'サイトの正常な動作に必要な技術的Cookieのみを使用しています。' },
        { heading: '3. 設定変更', body: 'ブラウザの設定によりいつでもCookieを無効化できます。' },
      ],
    },
  },
  fr: {
    terms: {
      title: 'Mentions Légales et Conditions Générales',
      updated: 'Novembre 2026',
      sections: [
        { heading: '1. Identification de l’Entité', body: 'Royal Skyline Global S.L., siège social au Burj Daman Building, DIFC, Dubaï (EAU), avec bureaux à Miami et Tokyo.' },
        { heading: '2. Objet', body: 'Présentation corporate, catalogue d’actifs immobiliers de prestige et gestion des demandes de réservation.' },
        { heading: '3. Régime Séquestre Escrow', body: 'Les acomptes de réservation sont conservés sur un compte séquestre bancaire indépendant jusqu’à l’acte notarié.' },
      ],
    },
    privacy: {
      title: 'Politique de Confidentialité',
      updated: 'Novembre 2026',
      sections: [
        { heading: '1. Responsable du Traitement', body: 'Département Relations Investisseurs de Royal Skyline Global, conforme au RGPD et aux lois des Émirats, États-Unis et Japon.' },
        { heading: '2. Finalité', body: 'Les données recueillies servent exclusivement au traitement de vos demandes opérationnelles sans cession à des tiers.' },
        { heading: '3. Vos Droits', body: 'Vous pouvez exercer vos droits d’accès et de suppression à l’adresse dpo@royalskyline.com.' },
      ],
    },
    cookies: {
      title: 'Politique de Cookies',
      updated: 'Novembre 2026',
      sections: [
        { heading: '1. Définition', body: 'Petits fichiers texte mémorisant vos préférences de région et de langue lors de votre navigation.' },
        { heading: '2. Finalité Technique', body: 'Nous utilisons exclusivement des cookies techniques nécessaires au bon fonctionnement du site.' },
        { heading: '3. Gestion', body: 'Vous pouvez paramétrer ou désactiver les cookies à tout moment depuis votre navigateur.' },
      ],
    },
  },
};

export function getLocalizedProjects(locale: Locale): Project[] {
  const map = PROJECT_LOCALIZATIONS[locale];
  if (!map) return PROJECTS;
  return PROJECTS.map((proj) => {
    const loc = map[proj.id];
    if (!loc) return proj;
    return {
      ...proj,
      status: loc.status,
      shortTagline: loc.shortTagline,
      description: loc.description,
      fullOverview: loc.fullOverview,
      completionDate: loc.completionDate,
      highlights: loc.highlights,
      amenities: loc.amenities,
      typologies: proj.typologies.map((typ, idx) => ({
        ...typ,
        name: loc.typologies[idx]?.name ?? typ.name,
        bedrooms: loc.typologies[idx]?.bedrooms ?? typ.bedrooms,
      })),
    };
  });
}

export function getLocalizedOffices(locale: Locale): OfficeLocation[] {
  const map = OFFICE_LOCALIZATIONS[locale];
  if (!map) return OFFICES;
  return OFFICES.map((office) => {
    const loc = map[office.city];
    if (!loc) return office;
    return { ...office, ...loc };
  });
}

export function getLocalizedBlogPosts(locale: Locale): BlogPost[] {
  const map = BLOG_LOCALIZATIONS[locale];
  if (!map) return BLOG_POSTS;
  return BLOG_POSTS.map((post) => {
    const loc = map[post.id];
    if (!loc) return post;
    return { ...post, ...loc };
  });
}

export function getLocalizedLegalTexts(locale: Locale): Record<LegalDocType, typeof LEGAL_TEXTS.terms> {
  return LEGAL_LOCALIZATIONS[locale] ?? LEGAL_TEXTS;
}
