import { Project, OfficeLocation, BlogPost } from '../types/index.ts';
import heroSkylineImg from '../assets/images/hero_skyline_panoramic_1794250451803.jpg';
import aboutStudioImg from '../assets/images/about_executive_studio_1794855081983.jpg';
import aboutFacadeImg from '../assets/images/about_facade_engineering_1794855081106.jpg';
import towerDubaiSolarisImg from '../assets/images/tower_dubai_solaris_1794250455565.jpg';
import towerMiamiAzureImg from '../assets/images/tower_miami_azure_1794250453603.jpg';
import towerTokyoZenithImg from '../assets/images/tower_tokyo_zenith_1794250454635.jpg';
import towerMiamiLuminaImg from '../assets/images/tower_miami_lumina_1794250454114.jpg';
import blogDubaiMarinaImg from '../assets/images/blog_dubai_marina_1794855081531.jpg';
import blogTokyoEngineeringImg from '../assets/images/blog_tokyo_engineering_1794855082470.jpg';
import blogMiamiWaterfrontImg from '../assets/images/blog_miami_waterfront_1794855082747.jpg';

export const HERO_IMAGE = heroSkylineImg;

export const ABOUT_IMAGES = {
  studio: aboutStudioImg,
  facade: aboutFacadeImg,
};

export const PROJECTS: Project[] = [
  {
    id: 'solaris-spiral-dubai',
    name: 'The Solaris Spiral Tower',
    city: 'Dubai',
    heightMeters: 428,
    floors: 88,
    status: 'En construcció',
    shortTagline: 'Silueta helicoïdal d’alta aerodinàmica sobre Dubai Marina',
    description: 'Gratacels d’avantguarda mundial amb façana de vidre electrocròmic i aliatges d’acer suec, dissenyat per suportar vents tèrmics i oferir vistes panoràmiques de 360° al Golf Pèrsic.',
    fullOverview: 'The Solaris Spiral Tower s’alça com un dels cims de l’enginyeria contemporània a l’Orient Mitjà. Amb una torsió gradual de 1,2 graus per planta, l’edifici dissipa la força del vent mentre optimitza la captura d’energia solar mitjançant cèl·lules fotovoltaiques integrades a la façana. Cada residència disposa d’accés directe per ascensor pressuritzat d’alta velocitat (12 m/s) i terrassa perimetral amb microclima refrescant.',
    priceRange: '4.250.000 € – 18.500.000 €',
    startingPriceNumeric: 4250000,
    fractionalStartingPrice: '250.000 €',
    availableUnits: 14,
    completionDate: 'Q4 2027',
    architect: 'Foster & Kere International Atelier',
    certification: 'LEED Platinum & WiredScore Platinum',
    imagePath: towerDubaiSolarisImg,
    highlights: [
      'Façana de torsió progressiva amb aïllament tèrmic avançat',
      'Heliport privat certificat a la planta 86',
      'Piscina infinita flotant a 320 metres d’altitud',
      'Accés preferent al port esportiu privat de Dubai Marina'
    ],
    typologies: [
      { name: 'Executive Sky Residence', area: '240 m²', bedrooms: '3 suites', price: '4.250.000 €', priceNumeric: 4250000, available: 7 },
      { name: 'Panoramic Grand Villa', area: '410 m²', bedrooms: '4 suites + servei', price: '8.100.000 €', priceNumeric: 8100000, available: 5 },
      { name: 'Helical Imperial Penthouse', area: '850 m²', bedrooms: '6 suites + spa privat', price: '18.500.000 €', priceNumeric: 18500000, available: 2 }
    ],
    amenities: [
      'Consergeria bilingüe 24/7 amb servei de majordom privat',
      'Celler privat climatitzat amb capacitat per a 10.000 ampolles',
      'Centre d’alt rendiment esportiu i crioteràpia',
      'Salons de reunions d’alta seguretat diplomàtica'
    ]
  },
  {
    id: 'azure-waterfront-miami',
    name: 'Azure Waterfront Residences',
    city: 'Miami',
    heightMeters: 292,
    floors: 64,
    status: 'Lliurament imminent',
    shortTagline: 'Minimalisme tropical i terrasses ondulades a Biscayne Bay',
    description: 'Residències d’alta cota en primera línia marítima de Biscayne Bay, amb balcons en voladís orgànics que ofereixen ombra passiva i vistes ininterrompudes de l’oceà Atlàntic.',
    fullOverview: 'Inspirat en les corrents marines del sud de Florida, Azure Residences redefineix el luxe davant del mar a Miami. L’estructura compta amb vidres laminats d’alta resistència als huracans de categoria 5 i sistemes de filtració d’aire hospitalari MERV 16. La base de la torre allotja un club nàutic privat amb 28 amarratges per a superiots i servei directe d’hidroavió.',
    priceRange: '3.150.000 € – 14.200.000 €',
    startingPriceNumeric: 3150000,
    fractionalStartingPrice: '180.000 €',
    availableUnits: 22,
    completionDate: 'Q2 2027',
    architect: 'Arquitectonica Studio & Zaha Associates',
    certification: 'WELL Gold & LEED Gold Certified',
    imagePath: towerMiamiAzureImg,
    highlights: [
      'Balcons continus de 3 metres de profunditat en cada planta',
      'Marina privada amb atracador per a iots de fins a 130 peus',
      'Club de platja privat amb transfer marítim ràpid',
      'Certificació d’energia 100% renovable mitjançant xarxa solar local'
    ],
    typologies: [
      { name: 'Bay View Residence', area: '195 m²', bedrooms: '2 suites', price: '3.150.000 €', priceNumeric: 3150000, available: 11 },
      { name: 'Ocean Flow Duplex', area: '360 m²', bedrooms: '4 suites', price: '6.900.000 €', priceNumeric: 6900000, available: 8 },
      { name: 'Sky Harbor Penthouse', area: '720 m²', bedrooms: '5 suites + terrassa amb piscina', price: '14.200.000 €', priceNumeric: 14200000, available: 3 }
    ],
    amenities: [
      'Piscina d’aigua salada a la coberta amb cabanyes privades',
      'Spa d’hidroteràpia termal dissenyat per especialistes suïssos',
      'Simulador de golf professional amb traçats PGA',
      'Servei de càtering i xef privat sota demanda'
    ]
  },
  {
    id: 'zenith-roppongi-tokio',
    name: 'Zenith Roppongi Tower',
    city: 'Tokio',
    heightMeters: 345,
    floors: 74,
    status: 'En construcció',
    shortTagline: 'Enginyeria antisísmica de titani i sky gardens zen a Minato-ku',
    description: 'Monument a la precisió nipona i l’arquitectura asísmica d’última generació. Revestit amb una bresca de titani que absorbeix moviments oscil·latoris amb amortidors de massa actius.',
    fullOverview: 'Situada en una de les parcel·les més cobejades del barri diplomàtic de Roppongi a Tòquio, la Zenith Tower fusiona la mil·lenària tradició de fusteria estructural japonesa amb la tecnologia metal·lúrgica del titani aeroespacial. La torre integra un amortidor de massa de 1.200 tones a la cúpula que redueix el balanceig en un 85%. Als interiors, la fusta de xiprer Hinoki natural es combina amb marbre de Carrara i sistemes de purificació d’aigua per osmosi inversa.',
    priceRange: '5.600.000 € – 24.000.000 €',
    startingPriceNumeric: 5600000,
    fractionalStartingPrice: '350.000 €',
    availableUnits: 9,
    completionDate: 'Q1 2028',
    architect: 'Kengo Kuma Associated Architects',
    certification: 'CASBEE S-Rank (Màxim Estàndard Japonès) & LEED Platinum',
    imagePath: towerTokyoZenithImg,
    highlights: [
      'Exoesquelet estructural de titani amb amortidors telescòpics',
      'Jardins zen suspesos cada 15 plantes amb espècies autòctones',
      'Vistes directes a la Torre de Tòquio i al Mont Fuji',
      'Búnquer de seguretat privat i subministrament elèctric autònom de 14 dies'
    ],
    typologies: [
      { name: 'Komorebi Residence', area: '210 m²', bedrooms: '3 suites', price: '5.600.000 €', priceNumeric: 5600000, available: 4 },
      { name: 'Imperial Garden Duplex', area: '430 m²', bedrooms: '4 suites + teahouse interior', price: '11.800.000 €', priceNumeric: 11800000, available: 3 },
      { name: 'Zenith Apex Palace', area: '910 m²', bedrooms: '5 suites + onsen privat a la planta 73', price: '24.000.000 €', priceNumeric: 24000000, available: 2 }
    ],
    amenities: [
      'Banys termals japonesos (Onsen natural) a la planta 65',
      'Cerimònia del te privada i biblioteca d’art clàssic japonès',
      'Seguretat biomètrica de reconeixement d’iris i patrulla privada',
      'Xòfer privat en flota de limusines elèctriques Century'
    ]
  },
  {
    id: 'lumina-spire-miami',
    name: 'Lumina Spire & Private Residences',
    city: 'Miami',
    heightMeters: 362,
    floors: 82,
    status: 'Fase de fonamentació',
    shortTagline: 'L’agulla monumental del nou Downtown de Miami',
    description: 'Estructura esvelta de vidre facetat que capta les tonalitats daurades de l’alba sobre la badia. Compta amb club privat exclusiu per a residents a la planta 80 i observatori astronòmic.',
    fullOverview: 'Lumina Spire representa l’edifici més alt aprovat a la façana marítima de Miami. Dissenyada pel prestigiós estudi danès BIG, la torre utilitza una geometria de prisma que s’estreny cap al cel per canalitzar les brises oceàniques i reduir la càrrega estructural. Disposa d’un restaurant amb tres estrelles Michelin reservat exclusivament per als titulars de les 82 residències privades i els seus convidats.',
    priceRange: '3.950.000 € – 19.800.000 €',
    startingPriceNumeric: 3950000,
    fractionalStartingPrice: '220.000 €',
    availableUnits: 16,
    completionDate: 'Q3 2027',
    architect: 'BIG - Bjarke Ingels Group',
    certification: 'LEED Platinum & Microclimate Adaptive Shield',
    imagePath: towerMiamiLuminaImg,
    highlights: [
      'Agulla cònica d’il·luminació programable amb estètica d’escultura urbana',
      'Observatori astronòmic de cúpula oberta a 350 metres',
      'Accés directe a la dársena privada per a iots i taxis aquàtics',
      'Interiorisme a mida per Christian Liaigre i Minotti'
    ],
    typologies: [
      { name: 'Biscayne Horizon Suite', area: '225 m²', bedrooms: '3 suites', price: '3.950.000 €', priceNumeric: 3950000, available: 8 },
      { name: 'Coral Sky Duplex', area: '390 m²', bedrooms: '4 suites + cinema privat', price: '7.800.000 €', priceNumeric: 7800000, available: 6 },
      { name: 'Celestial Crown Penthouse', area: '810 m²', bedrooms: '5 suites + terrassa amb piscina 360°', price: '19.800.000 €', priceNumeric: 19800000, available: 2 }
    ],
    amenities: [
      'Restaurant privat per a propietaris dirigit per xef 3 estrelles Michelin',
      'Heliport certificat per a aerotaxis elèctrics de tecnologia eVTOL',
      'Pista de pàdel panoràmica a la planta 40',
      'Consergeria d’art i custòdia de col·leccions d’alta gamma'
    ]
  },
  {
    id: 'aeris-imperial-dubai',
    name: 'Aeris Imperial Skyscraper',
    city: 'Dubai',
    heightMeters: 456,
    floors: 96,
    status: 'En construcció',
    shortTagline: 'Complex vertical financer i residencial al cor del DIFC',
    description: 'Magna torre que allotja seus executives per a fons sobirans a les cotes mitjanes i palaus residencials de doble alçada a les plantes superiors, amb sala de consell a 400 metres.',
    fullOverview: 'Situada al districte financer més influent de la regió (DIFC), Aeris Imperial Skyscraper uneix el dinamisme corporatiu global amb la màxima intimitat residencial. La seva pell arquitectònica compta amb filtres fotovoltàics d’última generació que generen el 38% de l’electricitat que consumeix el gratacel, aconseguint l’estàndard Net-Zero Energy en operacions comunes. Les plantes 90 a 96 formen l’Imperial Crown, concebuda per a caps d’estat i grans líders empresarials.',
    priceRange: '6.400.000 € – 32.000.000 €',
    startingPriceNumeric: 6400000,
    fractionalStartingPrice: '500.000 €',
    availableUnits: 8,
    completionDate: 'Q2 2028',
    architect: 'SOM (Skidmore, Owings & Merrill) & Aura Atelier',
    certification: 'LEED Platinum Net-Zero Energy & SmartScore Platinum',
    imagePath: heroSkylineImg,
    highlights: [
      'Segona torre més alta del districte financer de Dubai',
      'Planta d’energia solar integrada de 4,2 MW de potència',
      'Auditori privat per a consells d’administració a la planta 84',
      'Residències imperials amb accés per ascensor privat blindat'
    ],
    typologies: [
      { name: 'Diplomatic Suite', area: '290 m²', bedrooms: '3 suites + despatx executiu', price: '6.400.000 €', priceNumeric: 6400000, available: 4 },
      { name: 'Regal Sky Estate', area: '510 m²', bedrooms: '5 suites + despatx de presidència', price: '13.500.000 €', priceNumeric: 13500000, available: 3 },
      { name: 'Imperial Crown Triplex', area: '1.200 m²', bedrooms: '7 suites + heliport privat', price: '32.000.000 €', priceNumeric: 32000000, available: 1 }
    ],
    amenities: [
      'Salons privats de negociació amb aïllament acústic i electrònic Tempest',
      'Servei de seguretat armada i escortes de trànsit protocol·lari',
      'Piscina olímpica climatitzada suspesa a 350 metres',
      'Cava de puros climatitzada i celler d’anyades històriques'
    ]
  }
];

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Dubai',
    name: 'Seu Central Orient Mitjà & Àsia Meridional',
    address: 'Burj Daman Building, Suite 5401, DIFC, Dubai, Emirats Àrabs Units',
    phone: '+971 4 829 0100',
    email: 'dubai@royalskyline.com',
    hours: 'Dilluns a Divendres: 09:00 - 19:00 (GST)',
    timezone: 'UTC+4 (GST)'
  },
  {
    city: 'Miami',
    name: 'Seu Amèriques & Carib',
    address: '801 Brickell Avenue, Suite 2200, Miami, FL 33131, Estats Units',
    phone: '+1 (305) 942-8800',
    email: 'miami@royalskyline.com',
    hours: 'Dilluns a Divendres: 08:30 - 18:30 (EST)',
    timezone: 'UTC-5 (EST)'
  },
  {
    city: 'Tokio',
    name: 'Seu Àsia-Pacífic',
    address: 'Roppongi Hills Mori Tower, 45F, 6-10-1 Roppongi, Minato-ku, Tòquio 106-6108, Japó',
    phone: '+81 3 5410 7700',
    email: 'tokyo@royalskyline.com',
    hours: 'Dilluns a Divendres: 09:00 - 18:00 (JST)',
    timezone: 'UTC+9 (JST)'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'dubai-real-estate-trends',
    title: 'Tendències de rendibilitat en actius verticals de luxe a Dubai Marina 2026-2030',
    category: 'Anàlisi de Mercat',
    date: '3 de Març de 2026',
    readTime: '6 min de lectura',
    imagePath: blogDubaiMarinaImg,
    excerpt: 'Com la demanda de gratacels autosuficients amb eficiència energètica neta està impulsant un increment mitjà del 14,8% anual en el valor del sòl aeri del Golf Pèrsic.',
    content: [
      'El mercat immobiliari d’alta cota a Dubai ha evolucionat des de l’ostentació inicial cap a una disciplina financera i arquitectònica d’altíssim nivell. Els fons sobirans i les fortunes privades busquen avui actius que ofereixin alhora seguretat patrimonial, eficiència energètica i rendiments nets sostinguts.',
      'Segons les dades recents del Departament del Sòl de Dubai (DLD), els edificis de més de 300 metres d’alçada que incorporen tecnologies fotovoltaiques d’última generació han experimentat una prima del 22% en el preu per metre quadrat respecte a construccions convencionals.',
      'A The Solaris Spiral Tower, el sistema d’autogeneració solar cobreix el 35% de la despesa energètica comunitària, reduint les despeses operatives en un 40% i situant el ROI mitjà estimat per lloguer corporatiu en el 8,4% net anual.'
    ],
    author: {
      name: 'Khalid Al-Maktoum',
      role: 'Director d’Estratègia d’Inversió a l’Orient Mitjà'
    }
  },
  {
    id: 'tokyo-earthquake-engineering',
    title: 'Innovació antisísmica en els gratacels megatall de Tòquio: l’enginyeria darrera del Zenith Tower',
    category: 'Enginyeria Estructural',
    date: '18 de Febrer de 2026',
    readTime: '8 min de lectura',
    imagePath: blogTokyoEngineeringImg,
    excerpt: 'Un examen tècnic profund sobre els amortidors de massa líquida sincronitzada i l’exoesquelet de titani que permeten resistir sismes de magnitud 9,0 sense danys estructurals.',
    content: [
      'Construir un gratacels de més de 340 metres a Tòquio requereix vèncer dues forces naturals extremes: els terratrèmols de gran intensitat provocats per la falla del Pacífic i els tifons que assoten la badia de Tòquio durant la tardor.',
      'A la Zenith Roppongi Tower, el nostre equip d’enginyers estructurals va col·laborar amb la Universitat de Tòquio per desenvolupar un sistema híbrid de dissipació sísmica basat en un pèndul d’inèrcia de 1.200 tones acoblat a cilindres hidràulics controlats per sensors de mil·lisegon.',
      'El resultat és una rigidesa dinàmica que no només garanteix la integritat estructural absoluta, sinó que fa gairebé imperceptible l’oscil·lació per als ocupants de les suites residencials fins i tot durant tempestes de vent de més de 220 km/h.'
    ],
    author: {
      name: 'Dra. Yoko Takahashi',
      role: 'Enginyera Cap d’Estructures i Sismologia'
    }
  },
  {
    id: 'miami-biscayne-waterfront',
    title: 'L’impacte de la badia de Miami en la valorització dels gratacels residencials amb moll privat',
    category: 'Inversió Patrimonial',
    date: '28 de Gener de 2026',
    readTime: '5 min de lectura',
    imagePath: blogMiamiWaterfrontImg,
    excerpt: 'Per què la combinació d’amarratge per a superiots i accessibilitat directa als centres financers de Brickell converteix Biscayne Bay en la façana marítima més cotitzada dels Estats Units.',
    content: [
      'Miami s’ha consolidat definitivament com la capital financera del sud dels Estats Units. La migració massiva de firmes de private equity, gestores de patrimoni familiar i fons tecnològics des de Nova York i Califòrnia ha disparat la demanda de residències d’alta gamma.',
      'No obstant això, el veritable factor diferencial en la valorització a llarg termini rau en l’accés nàutic directe. Els gratacels que integren ports esportius privats capaços d’acollir embarcacions de gran eslora registren un temps de venda un 60% inferior a la mitjana del mercat.',
      'Amb Azure Waterfront Residences i Lumina Spire, Royal Skyline Global garanteix amarratges reservats a perpetuïtat per als propietaris, combinant el plaer nàutic amb la mobilitat marítima ràpida que evita qualsevol congestió de trànsit terrestre.'
    ],
    author: {
      name: 'Marcus Vance',
      role: 'Vicepresident de Desenvolupament per a Amèrica del Nord'
    }
  },
  {
    id: 'tokyo-minato-prime-office-demand',
    title: 'Demanda institucional i sòl aeri a Minato-ku: perspectives del mercat de Tòquio 2026–2030',
    category: 'Anàlisi de Mercat',
    date: '14 de Gener de 2026',
    readTime: '7 min de lectura',
    imagePath: towerTokyoZenithImg,
    excerpt: 'L’escassetat de parcel·les edificables a Roppongi i l’exigència de certificació CASBEE S-Rank impulsen les rendes prime japoneses a màxims històrics.',
    content: [
      'El districte de Minato-ku concentra més del 65% de les seus multinacionals tecnològiques i financeres establertes al Japó. La limitada disponibilitat de sòl urbà força el creixement vertical amb estàndards ambientals i sísmics estrictes.',
      'Les torres de nova generació amb certificació CASBEE S-Rank i autonomia energètica assoleixen taxes d’ocupació del 98,4%, molt per sobre del parc immobiliari construït abans del 2015.',
      'Per als inversors internacionals, l’estabilitat jurídica nipona i el diferencial de tipus d’interès fan de Tòquio un refugi estratègic de llarg termini dins la cartera global de Royal Skyline.'
    ],
    author: {
      name: 'Khalid Al-Maktoum',
      role: 'Director d’Estratègia d’Inversió Global'
    }
  },
  {
    id: 'miami-brickell-institutional-inflows',
    title: 'Fluxos de capital dels Family Offices cap al nou skyline financer de Brickell',
    category: 'Anàlisi de Mercat',
    date: '4 de Gener de 2026',
    readTime: '5 min de lectura',
    imagePath: towerMiamiLuminaImg,
    excerpt: 'Anàlisi quantitativa de com el corredor Brickell–Downtown ha captat més de 12.000 milions de dòlars en nous actius residencials i corporatius d’alta cota.',
    content: [
      'Durant els darrers trenta-sis mesos, més de 140 gestores patrimonials d’Europa, Amèrica Llatina i el nord-est dels Estats Units han traslladat la seva operativa principal a l’entorn de Brickell Avenue.',
      'Aquesta concentració de capital ha redefinit els llindars arquitectònics del centre de Miami, prioritzant edificis amb heliport preparat per a mobilitat eVTOL, seguretat diplomàtica i zones de reunions privades.',
      'Les projeccions internes de Royal Skyline estimen una revalorització acumulada del 28% per als actius lliurats entre 2027 i 2028 davant la reduïda oferta de parcel·les en primera línia.'
    ],
    author: {
      name: 'Marcus Vance',
      role: 'Vicepresident de Desenvolupament per a Amèrica del Nord'
    }
  },
  {
    id: 'dubai-helical-aerodynamics-wind',
    title: 'Aerodinàmica helicoïdal: reduint un 38% la càrrega del vent a Dubai Marina',
    category: 'Enginyeria Estructural',
    date: '19 de Desembre de 2025',
    readTime: '7 min de lectura',
    imagePath: towerDubaiSolarisImg,
    excerpt: 'Com la geometria de torsió progressiva a The Solaris Spiral Tower trenca els vòrtexs eòlics a més de 400 metres i millora el rendiment estructural.',
    content: [
      'A partir dels 350 metres d’alçada, el principal repte d’un gratacels no és el pes vertical sinó la formació de vòrtexs de von Kármán generats pel vent lateral continu.',
      'Mitjançant assajos en túnel de vent a escala 1:250, l’equip tècnic de Royal Skyline va calibrar una rotació d’1,2 graus per planta que desorienta la pressió eòlica i redueix les forces laterals un 38%.',
      'Aquesta geometria permet optimitzar la secció dels pilars d’acer d’alta resistència i alliberar plantes panoràmiques sense columnes interiors.'
    ],
    author: {
      name: 'Dra. Yoko Takahashi',
      role: 'Enginyera Cap d’Estructures i Sismologia'
    }
  },
  {
    id: 'miami-category5-hurricane-glazing',
    title: 'Façanes marítimes blindades: vidres laminats per a huracans de categoria 5 a Miami',
    category: 'Enginyeria Estructural',
    date: '2 de Desembre de 2025',
    readTime: '6 min de lectura',
    imagePath: aboutFacadeImg,
    excerpt: 'Especificacions de multicapa estructural, juntes d’expansió passiva i filtració atmosfèrica MERV 16 aplicades a Azure Waterfront i Lumina Spire.',
    content: [
      'La primera línia de Biscayne Bay exigeix una envolupant arquitectònica capaç de resistir ràfegues superiors a 280 km/h i impactes d’alta energia sense perdre hermeticitat.',
      'Els nostres mòduls de façana integren triple vidre temperat amb làmina intermèdia de ionòmer rígid i recobriment de control solar espectral que bloqueja el 76% de la radiació infraroja.',
      'A més, els sistemes de pressurització interior i filtració MERV 16 garanteixen una qualitat d’aire clínica i un confort acústic absolut fins i tot sota temporals atlàntics.'
    ],
    author: {
      name: 'Dra. Yoko Takahashi',
      role: 'Enginyera Cap d’Estructures i Sismologia'
    }
  },
  {
    id: 'dubai-difc-escrow-golden-visa',
    title: 'Estructuració fiduciària al DIFC i accés al Golden Visa mitjançant actius Net-Zero',
    category: 'Inversió Patrimonial',
    date: '17 de Novembre de 2025',
    readTime: '6 min de lectura',
    imagePath: heroSkylineImg,
    excerpt: 'Guia pràctica per a inversors internacionals sobre comptes de garantia regulats pel DLD, protecció jurídica de dipòsits i residència de llarga durada als EAU.',
    content: [
      'Adquirir un actiu immobiliari de gran valor a Dubai ofereix un marc fiscal i jurídic altament competitiu, especialment sota el paraigua regulador del DIFC i les lleis de propietat plena (freehold).',
      'Tots els dipòsits inicials de reserva del 5% s’ingressen en comptes escrow auditats per entitats bancàries locals, alliberant-se únicament contra certificacions d’avanç d’obra verificades.',
      'Simultàniament, l’adquisició de qualsevol unitat residencial a Aeris Imperial o Solaris Spiral habilita directament la tramitació del Golden Visa renovable de 10 anys per al titular i la seva família.'
    ],
    author: {
      name: 'Khalid Al-Maktoum',
      role: 'Director d’Estratègia d’Inversió a l’Orient Mitjà'
    }
  },
  {
    id: 'fractional-supertall-family-offices',
    title: 'Participació fiduciària fraccionada: diversificació global per a Family Offices',
    category: 'Inversió Patrimonial',
    date: '29 d’Octubre de 2025',
    readTime: '5 min de lectura',
    imagePath: aboutStudioImg,
    excerpt: 'Com els vehicles de coinversió des de 180.000 € permeten participar simultàniament en la renda corporativa i revalorització de torres a tres continents.',
    content: [
      'Tradicionalment, la inversió directa en gratacels megatall icònics quedava restringida a grans consorcis sobirans o adquisicions d’unitats individuals multimilionàries.',
      'Mitjançant la participació fiduciària fraccionada de Royal Skyline Global, els Family Offices poden distribuir capital entre Dubai, Miami i Tòquio amb tiquets d’entrada regulats i liquiditat programada.',
      'Cada vehicle combina fluxos periòdics derivats del lloguer corporatiu a seus diplomàtiques amb el potencial de plusvàlua patrimonial en el moment del lliurament.'
    ],
    author: {
      name: 'Marcus Vance',
      role: 'Vicepresident de Desenvolupament per a Amèrica del Nord'
    }
  }
];

export const COMPANY_STATS = [
  { value: '+4.800 M€', label: 'Valor d’actius en desenvolupament' },
  { value: '3 Capitals', label: 'Seus a Dubai, Miami i Tòquio' },
  { value: '100% Neta', label: 'Compromís energètic net-zero' },
  { value: '5 Premis', label: 'Reconeixements internacionals d’arquitectura' }
];

export const LEGAL_TEXTS = {
  terms: {
    title: 'Avís Legal i Condicions Generals d’Ús',
    updated: 'Novembre 2026',
    sections: [
      {
        heading: '1. Dades Identificatives de l’Entitat',
        body: 'Royal Skyline Global S.L. & Royal Highrise Investments Ltd., amb domicili social corporatiu a Burj Daman Building, Suite 5401, DIFC, Dubai (EAU), i sucursals executives a Miami (EUA) i Tòquio (Japó). Inscrita en el Registre Mercantil Internacional de Serveis Immobiliaris amb número d’identificació fiscal global W-984210984.'
      },
      {
        heading: '2. Objecte i Abast de la Plataforma',
        body: 'Aquesta plataforma té per objecte la presentació corporativa, catalogació d’actius immobiliaris de gran alçada i gestió de sol·licituds de reserva d’unitats residencials i comercials en les promocions de Dubai, Miami i Tòquio. Les imatges i simulacions reflecteixen amb precisió el projecte arquitectònic visat i estan subjectes als plecs tècnics de cadascuna de les obres.'
      },
      {
        heading: '3. Règim d’Adquisició i Dipòsit de Reserva',
        body: 'La sol·licitud de reserva d’una unitat mitjançant la plataforma no constitueix compravenda en ferm fins a la signatura formal del contracte privat davant de fedatari públic reconegut en la jurisdicció corresponent. Els imports de reserva romandran en un compte fiduciari (escrow) garantit per bancs de primera línia internacional fins a l’elevació a escriptura pública.'
      }
    ]
  },
  privacy: {
    title: 'Política de Privacitat i Protecció de Dades de Clients',
    updated: 'Novembre 2026',
    sections: [
      {
        heading: '1. Responsable del Tractament',
        body: 'El responsable del tractament de les vostres dades personals és el Departament de Relacions amb Inversors de Royal Skyline Global. Ens comprometem a garantir la màxima confidencialitat de conformitat amb el Reglament General de Protecció de Dades (RGPD) de la Unió Europea i les normatives vigents als Emirats Àrabs Units, Estats Units i Japó.'
      },
      {
        heading: '2. Finalitat i Base Jurídica',
        body: 'Les dades facilitades mitjançant els formularis de contacte, dossiers de sol·licitud i reserves d’unitats seran utilitzades exclusivament per a gestionar la vostra consulta operativa, validar la capacitat inversora si s’escau, i tramitar la documentació contractual sol·licitada. No se cediran dades a tercers sense el vostre consentiment exprés previ.'
      },
      {
        heading: '3. Drets de l’Interessat',
        body: 'Teniu dret a sol·licitar l’accés, rectificació, supressió, limitació del tractament i portabilitat de les vostres dades en qualsevol moment escrivint al nostre Delegat de Protecció de Dades a dpo@royalskyline.com.'
      }
    ]
  },
  cookies: {
    title: 'Política de Cookies i Tecnologies de Traçat',
    updated: 'Novembre 2026',
    sections: [
      {
        heading: '1. Què són les Cookies?',
        body: 'Una cookie és un petit fitxer de text que s’emmagatzema al vostre navegador en visitar la plataforma web per tal de recordar les vostres preferències de navegació (com ara la moneda seleccionada, la llengua o les unitats d’interès prèviament consultades).'
      },
      {
        heading: '2. Tipus de Cookies Utilitzades',
        body: 'Utilitzem exclusivament cookies tècniques estrictament necessàries per a la navegació i l’operativitat del catàleg, així com cookies analítiques anònimes de primer nivell per mesurar el rendiment de càrrega dels actius 3D i les imatges d’alta resolució.'
      },
      {
        heading: '3. Gestió i Configuració',
        body: 'Podeu rebutjar o configurar en qualsevol moment l’emmagatzematge de cookies a través de les opcions de configuració del vostre navegador web.'
      }
    ]
  }
};
