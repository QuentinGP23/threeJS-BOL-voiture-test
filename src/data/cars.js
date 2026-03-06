const cars = [
  {
    id: "buick-gnx",
    name: "1987 Buick Grand National GNX",
    price: 45000,
    description:
      "Le légendaire GNX, produit à seulement 547 exemplaires. Surnommé « Darth Vader's Car », ce muscle car turbo V6 de 276 ch a marqué l'histoire automobile américaine. Un collector rare et recherché.",
    modelPath: "/models/buick-gnx/scene.gltf",
    specs: {
      year: 1987,
      engine: "3.8L Turbo V6",
      power: "276 ch",
      transmission: "Automatique 4 vitesses",
    },
    colors: ["#1a1a1a", "#8B0000", "#1e3a5f", "#f5f5f5", "#2d4a2d"],
    annotations: [
      { position: [0, 0.8, 1.8], label: "Moteur", description: "V6 3.8L Turbo intercooled développant 276 ch et 475 Nm de couple." },
      { position: [1.2, 0.3, 0], label: "Roues", description: "Jantes 16 pouces spécifiques GNX en aluminium forgé." },
      { position: [0, 0.6, -1.8], label: "Échappement", description: "Double sortie d'échappement sport avec catalyseur haute performance." },
    ],
  },
  {
    id: "mazda-rx7",
    name: "1987 Mazda RX-7 FC",
    price: 35000,
    description:
      "La deuxième génération de la RX-7, équipée du mythique moteur rotatif 13B. Design épuré, châssis équilibré et sensation de conduite unique grâce à son moteur Wankel. Une icône JDM.",
    modelPath: "/models/mazda-rx7/scene.gltf",
    specs: {
      year: 1987,
      engine: "1.3L Rotatif 13B",
      power: "146 ch",
      transmission: "Manuelle 5 vitesses",
    },
    colors: ["#c0392b", "#f5f5f5", "#2c3e50", "#f39c12", "#1a1a1a"],
    annotations: [
      { position: [0, 0.6, 1.5], label: "Moteur Rotatif", description: "Bicylindre rotatif Wankel 13B de 1308 cm³, un chef-d'œuvre d'ingénierie." },
      { position: [1, 0.4, -0.5], label: "Design", description: "Lignes aérodynamiques caractéristiques de la génération FC, Cx de 0.31." },
      { position: [0, 0.3, -1.5], label: "Phares", description: "Phares escamotables emblématiques des années 80." },
    ],
  },
  {
    id: "toyota-avalon",
    name: "2023 Toyota Avalon Hybrid Limited",
    price: 42000,
    description:
      "La berline premium de Toyota dans sa version hybride. Confort luxueux, technologie avancée et efficacité énergétique remarquable. L'élégance japonaise au quotidien.",
    modelPath: "/models/toyota-avalon/scene.gltf",
    specs: {
      year: 2023,
      engine: "2.5L Hybride",
      power: "215 ch combinés",
      transmission: "CVT",
    },
    colors: ["#f5f5f5", "#1a1a1a", "#1e3a5f", "#5c0a0a", "#3d3d3d"],
    annotations: [
      { position: [0, 0.8, 2], label: "Hybride", description: "Système hybride Toyota de 4e génération, 215 ch combinés, 5.3L/100km." },
      { position: [1.3, 0.5, 0], label: "Sécurité", description: "Toyota Safety Sense 2.5+ de série avec freinage automatique d'urgence." },
      { position: [0, 0.5, -2], label: "Confort", description: "Sièges cuir ventilés, toit ouvrant panoramique, JBL 14 haut-parleurs." },
    ],
  },
  {
    id: "lamborghini-countach",
    name: "1978 Lamborghini Countach LP400S",
    price: 850000,
    description:
      "L'icône absolue du design automobile. La Countach LP400S avec ses lignes angulaires signées Bertone et son V12 atmosphérique reste l'une des supercars les plus emblématiques jamais créées.",
    modelPath: "/models/lamborghini-countach/scene.gltf",
    specs: {
      year: 1978,
      engine: "4.0L V12",
      power: "353 ch",
      transmission: "Manuelle 5 vitesses",
    },
    colors: ["#f5f5f5", "#e74c3c", "#1a1a1a", "#f1c40f", "#2980b9"],
    annotations: [
      { position: [0, 0.6, 1.5], label: "V12", description: "Moteur V12 atmosphérique 4.0L monté en position centrale arrière." },
      { position: [1.2, 0.4, 0], label: "Design Bertone", description: "Lignes angulaires révolutionnaires signées Marcello Gandini chez Bertone." },
      { position: [0, 0.5, -1.5], label: "Portes", description: "Portes en élytre (scissor doors), signature iconique de la Countach." },
    ],
  },
  {
    id: "buick-avista",
    name: "2016 Buick Avista Concept",
    price: 65000,
    description:
      "Le concept car Avista de Buick, un coupé grand tourisme au design sculptural. Lignes fluides, technologie de pointe et motorisation twin-turbo V6. La vision du luxe américain moderne.",
    modelPath: "/models/buick-avista/scene.gltf",
    specs: {
      year: 2016,
      engine: "3.0L Twin-Turbo V6",
      power: "400 ch",
      transmission: "Automatique 8 vitesses",
    },
    colors: ["#8B4513", "#1a1a1a", "#c0c0c0", "#2c3e50", "#f5f5f5"],
    annotations: [
      { position: [0, 0.7, 1.5], label: "Moteur", description: "V6 3.0L twin-turbo développant 400 ch, propulsion arrière." },
      { position: [1, 0.5, 0], label: "Design", description: "Silhouette de coupé GT avec toit panoramique en verre." },
      { position: [0, 0.4, -1.5], label: "Technologie", description: "Écran OLED intégré, système d'infodivertissement nouvelle génération." },
    ],
  },
  {
    id: "bmw-x5",
    name: "2024 BMW X5 xDrive40i",
    price: 78000,
    description:
      "Le SUV premium de référence. Le X5 combine puissance, luxe et polyvalence avec son six cylindres en ligne turbo et ses technologies de conduite semi-autonome de dernière génération.",
    modelPath: "/models/bmw-x5/scene.gltf",
    specs: {
      year: 2024,
      engine: "3.0L Turbo I6",
      power: "375 ch",
      transmission: "Automatique 8 vitesses",
    },
    colors: ["#1a1a1a", "#f5f5f5", "#1e3a5f", "#3d3d3d", "#4a0e0e"],
    annotations: [
      { position: [0, 0.9, 2], label: "Moteur", description: "Six cylindres en ligne 3.0L turbo mild-hybrid 48V, 375 ch." },
      { position: [1.3, 0.6, 0], label: "xDrive", description: "Transmission intégrale intelligente xDrive avec répartition variable." },
      { position: [0, 0.6, -2], label: "Coffre", description: "Volume de coffre de 650 à 1870 litres, hayon motorisé." },
    ],
  },
  {
    id: "gmc-sierra",
    name: "2024 GMC Sierra 1500 AT4X",
    price: 82000,
    description:
      "Le pickup ultime pour l'aventure. Le Sierra AT4X avec ses suspensions Multimatic DSSV, son différentiel arrière à verrouillage électronique et son V8 offre des capacités tout-terrain exceptionnelles.",
    modelPath: "/models/gmc-sierra/scene.gltf",
    specs: {
      year: 2024,
      engine: "6.2L V8",
      power: "420 ch",
      transmission: "Automatique 10 vitesses",
    },
    colors: ["#1a1a1a", "#8B0000", "#f5f5f5", "#2d4a2d", "#3d3d3d"],
    annotations: [
      { position: [0, 1, 2.5], label: "V8", description: "V8 6.2L atmosphérique de 420 ch avec désactivation des cylindres." },
      { position: [1.5, 0.5, 0], label: "Suspension", description: "Amortisseurs Multimatic DSSV, technologie issue de la course." },
      { position: [0, 0.8, -2.5], label: "Benne", description: "Benne CarbonPro en fibre de carbone, hayon MultiPro à 6 positions." },
    ],
  },
  {
    id: "hongqi-h5",
    name: "2024 Hongqi H5 Ousado 40TD",
    price: 38000,
    description:
      "La berline de luxe chinoise Hongqi. Design élégant inspiré de la tradition impériale, motorisation turbo performante et équipement technologique complet. Le renouveau du luxe asiatique.",
    modelPath: "/models/hongqi-h5/scene.gltf",
    specs: {
      year: 2024,
      engine: "2.0L Turbo",
      power: "252 ch",
      transmission: "Automatique 7 vitesses DCT",
    },
    colors: ["#1a1a1a", "#8B0000", "#f5f5f5", "#1e3a5f", "#3d3d3d"],
    annotations: [
      { position: [0, 0.8, 2], label: "Moteur", description: "Quatre cylindres 2.0L turbo de 252 ch, injection directe." },
      { position: [1.2, 0.5, 0], label: "Design", description: "Calandre verticale Hongqi signature, lignes fluides et modernes." },
      { position: [0, 0.5, -2], label: "Intérieur", description: "Double écran incurvé, sellerie cuir Nappa, ambiance lumineuse 64 couleurs." },
    ],
  },
  {
    id: "nissan-gtr35",
    name: "Nissan GT-R35 LB-Silhouette",
    price: 195000,
    description:
      "La Godzilla ultime. Ce GT-R R35 préparé par Liberty Walk arbore le kit LB-Silhouette Works avec des ailes élargies spectaculaires. Le V6 biturbo 3.8L propulse cette bête sur route et circuit.",
    modelPath: "/models/nissan-gtr35/scene.gltf",
    specs: {
      year: 2020,
      engine: "3.8L Twin-Turbo V6",
      power: "565 ch",
      transmission: "Automatique 6 vitesses DCT",
    },
    colors: ["#1a1a1a", "#c0c0c0", "#e74c3c", "#2c3e50", "#f5f5f5"],
    annotations: [
      { position: [0, 0.7, 1.8], label: "VR38DETT", description: "V6 3.8L biturbo VR38DETT, 565 ch et 637 Nm de couple." },
      { position: [1.3, 0.4, 0], label: "Liberty Walk", description: "Kit carrosserie LB-Silhouette Works avec ailes rivetées élargies." },
      { position: [0, 0.5, -1.8], label: "ATTESA", description: "Transmission intégrale ATTESA E-TS avec répartition variable du couple." },
    ],
  },
];

export default cars;
