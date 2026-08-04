import { Facility, Ambulance, Governorate } from '../types';

export const INITIAL_FACILITIES: Facility[] = [
  {
    id: 'fac-damascus-1',
    name: 'مشفى المواساة الجامعي',
    type: 'hospital',
    governorate: 'دمشق',
    coordinates: [33.5112, 36.2645],
    totalBeds: 450,
    occupiedBeds: 418, // 92.8% -> RED
    availableBeds: 32,
    occupancyRatio: 0.928,
    status: 'RED',
    phone: '+963 11 2133000',
    director: 'د. عمار السعيد',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-damascus-2',
    name: 'مشفى المجتهد (دمشق المركزي)',
    type: 'hospital',
    governorate: 'دمشق',
    coordinates: [33.5015, 36.2912],
    totalBeds: 380,
    occupiedBeds: 310, // 81.5% -> GREEN
    availableBeds: 70,
    occupancyRatio: 0.815,
    status: 'GREEN',
    phone: '+963 11 2215500',
    director: 'د. سامر الخاطر',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-damascus-3',
    name: 'مستوصف المزة الصحي',
    type: 'clinic',
    governorate: 'دمشق',
    coordinates: [33.5042, 36.2480],
    totalBeds: 45,
    occupiedBeds: 28,
    availableBeds: 17,
    occupancyRatio: 0.622,
    status: 'GREEN',
    phone: '+963 11 6124430',
    director: 'د. ريما العلي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-damascus-4',
    name: 'نقطة الميدان الطبية الطارئة',
    type: 'field_point',
    governorate: 'دمشق',
    coordinates: [33.4890, 36.2990],
    totalBeds: 20,
    occupiedBeds: 19, // 95% -> RED
    availableBeds: 1,
    occupancyRatio: 0.950,
    status: 'RED',
    phone: '+963 11 8812200',
    director: 'د. خالد الحمصي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-rif-dimashq-1',
    name: 'مشفى دوما الوطني',
    type: 'hospital',
    governorate: 'ريف دمشق',
    coordinates: [33.5714, 36.4020],
    totalBeds: 210,
    occupiedBeds: 198, // 94.2% -> RED
    availableBeds: 12,
    occupancyRatio: 0.942,
    status: 'RED',
    phone: '+963 11 5712200',
    director: 'د. مأمون الشامي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-rif-dimashq-2',
    name: 'مشفى التل المركزي',
    type: 'hospital',
    governorate: 'ريف دمشق',
    coordinates: [33.6120, 36.3110],
    totalBeds: 160,
    occupiedBeds: 120, // 75% -> GREEN
    availableBeds: 40,
    occupancyRatio: 0.750,
    status: 'GREEN',
    phone: '+963 11 5913300',
    director: 'د. طارق مراد',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-aleppo-1',
    name: 'مشفى حلب الجامعي',
    type: 'hospital',
    governorate: 'حلب',
    coordinates: [36.2155, 37.1265],
    totalBeds: 520,
    occupiedBeds: 495, // 95.1% -> RED
    availableBeds: 25,
    occupancyRatio: 0.951,
    status: 'RED',
    phone: '+963 21 2641000',
    director: 'د. أنس الحلبي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-aleppo-2',
    name: 'مشفى الرازي الحكومي',
    type: 'hospital',
    governorate: 'حلب',
    coordinates: [36.2040, 37.1420],
    totalBeds: 300,
    occupiedBeds: 240, // 80% -> GREEN
    availableBeds: 60,
    occupancyRatio: 0.800,
    status: 'GREEN',
    phone: '+963 21 2234500',
    director: 'د. صفاء مرعشي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-aleppo-3',
    name: 'مستوصف الحمدانية الصحي',
    type: 'clinic',
    governorate: 'حلب',
    coordinates: [36.1790, 37.1050],
    totalBeds: 35,
    occupiedBeds: 20, // 57.1% -> GREEN
    availableBeds: 15,
    occupancyRatio: 0.571,
    status: 'GREEN',
    phone: '+963 21 5110900',
    director: 'د. فادي نجاري',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-homs-1',
    name: 'مشفى حمص الوطني',
    type: 'hospital',
    governorate: 'حمص',
    coordinates: [34.7310, 36.7130],
    totalBeds: 320,
    occupiedBeds: 298, // 93.1% -> RED
    availableBeds: 22,
    occupancyRatio: 0.931,
    status: 'RED',
    phone: '+963 31 2221100',
    director: 'د. غسان السليمان',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-homs-2',
    name: 'مشفى الباسل التخصصي',
    type: 'hospital',
    governorate: 'حمص',
    coordinates: [34.7480, 36.6850],
    totalBeds: 250,
    occupiedBeds: 185, // 74% -> GREEN
    availableBeds: 65,
    occupancyRatio: 0.740,
    status: 'GREEN',
    phone: '+963 31 2456000',
    director: 'د. لما السباعي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-hama-1',
    name: 'مشفى حماة الوطني',
    type: 'hospital',
    governorate: 'حماة',
    coordinates: [35.1320, 36.7560],
    totalBeds: 280,
    occupiedBeds: 235, // 83.9% -> GREEN
    availableBeds: 45,
    occupancyRatio: 0.839,
    status: 'GREEN',
    phone: '+963 33 2218800',
    director: 'د. ياسر العواد',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-latakia-1',
    name: 'مشفى تشرين الجامعي باللاذقية',
    type: 'hospital',
    governorate: 'اللاذقية',
    coordinates: [35.5340, 35.7920],
    totalBeds: 480,
    occupiedBeds: 442, // 92.08% -> RED
    availableBeds: 38,
    occupancyRatio: 0.9208,
    status: 'RED',
    phone: '+963 41 4230000',
    director: 'د. زياد درويش',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-latakia-2',
    name: 'مشفى اللاذقية الوطني',
    type: 'hospital',
    governorate: 'اللاذقية',
    coordinates: [35.5180, 35.7800],
    totalBeds: 340,
    occupiedBeds: 260, // 76.4% -> GREEN
    availableBeds: 80,
    occupancyRatio: 0.764,
    status: 'GREEN',
    phone: '+963 41 2419000',
    director: 'د. نبيل يونس',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-tartus-1',
    name: 'مشفى طرطوس الوطني',
    type: 'hospital',
    governorate: 'طرطوس',
    coordinates: [34.8890, 35.8870],
    totalBeds: 310,
    occupiedBeds: 230, // 74.1% -> GREEN
    availableBeds: 80,
    occupancyRatio: 0.741,
    status: 'GREEN',
    phone: '+963 43 312200',
    director: 'د. وسيم غانم',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-idlib-1',
    name: 'مشفى إدلب المركزي',
    type: 'hospital',
    governorate: 'إدلب',
    coordinates: [35.9310, 36.6340],
    totalBeds: 180,
    occupiedBeds: 168, // 93.3% -> RED
    availableBeds: 12,
    occupancyRatio: 0.933,
    status: 'RED',
    phone: '+963 23 212340',
    director: 'د. عبد الله الشيخ',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-daraa-1',
    name: 'مشفى درعا الوطني',
    type: 'hospital',
    governorate: 'درعا',
    coordinates: [32.6250, 36.1040],
    totalBeds: 200,
    occupiedBeds: 155, // 77.5% -> GREEN
    availableBeds: 45,
    occupancyRatio: 0.775,
    status: 'GREEN',
    phone: '+963 15 221000',
    director: 'د. بسام الزعبي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-deir-1',
    name: 'مشفى دير الزور المركزي',
    type: 'hospital',
    governorate: 'دير الزور',
    coordinates: [35.3350, 40.1410],
    totalBeds: 220,
    occupiedBeds: 205, // 93.1% -> RED
    availableBeds: 15,
    occupancyRatio: 0.931,
    status: 'RED',
    phone: '+963 51 314400',
    director: 'د. وليد البدر',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-raqqa-1',
    name: 'مشفى الرقة الوطني',
    type: 'hospital',
    governorate: 'الرقة',
    coordinates: [35.9520, 39.0080],
    totalBeds: 190,
    occupiedBeds: 130, // 68.4% -> GREEN
    availableBeds: 60,
    occupancyRatio: 0.684,
    status: 'GREEN',
    phone: '+963 22 231100',
    director: 'د. حميد الرقادي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-hasakah-1',
    name: 'مشفى القامشلي الوطني',
    type: 'hospital',
    governorate: 'الحسكة',
    coordinates: [37.0480, 41.2210],
    totalBeds: 260,
    occupiedBeds: 195, // 75% -> GREEN
    availableBeds: 65,
    occupancyRatio: 0.750,
    status: 'GREEN',
    phone: '+963 52 425500',
    director: 'د. جوان حسين',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-suwayda-1',
    name: 'مشفى السويداء الوطني',
    type: 'hospital',
    governorate: 'السويداء',
    coordinates: [32.7090, 36.5680],
    totalBeds: 230,
    occupiedBeds: 170, // 73.9% -> GREEN
    availableBeds: 60,
    occupancyRatio: 0.739,
    status: 'GREEN',
    phone: '+963 16 312200',
    director: 'د. رامي سلام',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'fac-quneitra-1',
    name: 'مشفى ممدوح أباظة بالقنيطرة',
    type: 'hospital',
    governorate: 'القنيطرة',
    coordinates: [33.1250, 35.8210],
    totalBeds: 140,
    occupiedBeds: 110, // 78.5% -> GREEN
    availableBeds: 30,
    occupancyRatio: 0.785,
    status: 'GREEN',
    phone: '+963 14 221100',
    director: 'د. علي الأحمد',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  }
];

export const INITIAL_AMBULANCES: Ambulance[] = [
  {
    id: 'amb-damascus-01',
    callsign: 'إسعاف-101 (دمشق)',
    governorate: 'دمشق',
    coordinates: [33.5180, 36.2750],
    status: 'available',
    speedKmh: 65,
    driverName: 'عصام منصور',
    paramedicName: 'د. فراس النجار',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'amb-damascus-02',
    callsign: 'إسعاف-102 (دمشق)',
    governorate: 'دمشق',
    coordinates: [33.4950, 36.2820],
    status: 'available',
    speedKmh: 60,
    driverName: 'ماهر الكردي',
    paramedicName: 'ممرض أيهم الشيخ',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'amb-rif-01',
    callsign: 'إسعاف-201 (ريف دمشق)',
    governorate: 'ريف دمشق',
    coordinates: [33.5500, 36.3800],
    status: 'available',
    speedKmh: 70,
    driverName: 'جهاد حسن',
    paramedicName: 'د. وسيم مرعي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'amb-aleppo-01',
    callsign: 'إسعاف-301 (حلب)',
    governorate: 'حلب',
    coordinates: [36.2200, 37.1350],
    status: 'available',
    speedKmh: 65,
    driverName: 'وليد صباغ',
    paramedicName: 'ممرضة خديجة الحلبي',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'amb-aleppo-02',
    callsign: 'إسعاف-302 (حلب)',
    governorate: 'حلب',
    coordinates: [36.1950, 37.1100],
    status: 'available',
    speedKmh: 60,
    driverName: 'محمد البابلي',
    paramedicName: 'د. حمزة القاسم',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'amb-homs-01',
    callsign: 'إسعاف-401 (حمص)',
    governorate: 'حمص',
    coordinates: [34.7200, 36.7000],
    status: 'available',
    speedKmh: 72,
    driverName: 'خالد السباعي',
    paramedicName: 'ممرض سمير طه',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'amb-latakia-01',
    callsign: 'إسعاف-501 (اللاذقية)',
    governorate: 'اللاذقية',
    coordinates: [35.5450, 35.8000],
    status: 'available',
    speedKmh: 68,
    driverName: 'باسم إسماعيل',
    paramedicName: 'د. مريم عيسى',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'amb-idlib-01',
    callsign: 'إسعاف-601 (إدلب)',
    governorate: 'إدلب',
    coordinates: [35.9200, 36.6200],
    status: 'available',
    speedKmh: 65,
    driverName: 'مصطفى الأحمد',
    paramedicName: 'د. يحيى خليل',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  },
  {
    id: 'amb-deir-01',
    callsign: 'إسعاف-701 (دير الزور)',
    governorate: 'دير الزور',
    coordinates: [35.3200, 40.1300],
    status: 'available',
    speedKmh: 75,
    driverName: 'عمر الفراتي',
    paramedicName: 'ممرض صالح العبدالله',
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  }
];

export const GOVERNORATES_LIST: Governorate[] = [
  'دمشق',
  'ريف دمشق',
  'حلب',
  'حمص',
  'حماة',
  'اللاذقية',
  'طرطوس',
  'إدلب',
  'درعا',
  'دير الزور',
  'الرقة',
  'الحسكة',
  'السويداء',
  'القنيطرة'
];
