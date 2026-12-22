import type { CabinetPreset } from '../cabinet.schema';

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Centre+Cardiologie+Al+Amal+Chlef';

/** Example preset: cardiology specialist with muted champagne accent. */
const specialistPreset: CabinetPreset = {
  identity: {
    name: 'Centre Cardiologie Al Amal',
    category: 'Cardiology clinic',
    specialty: {
      fr: 'Cardiologie & exploration cardiovasculaire',
      ar: 'أمراض القلب والفحص القلبي الوعائي',
      en: 'Cardiology & cardiovascular assessment',
    },
    headline: {
      fr: 'Prendre soin de votre cœur, avec précision et calme.',
      ar: 'اعتنِ بقلبك بدقة وهدوء.',
      en: 'Heart care delivered with precision and calm.',
    },
    subheadline: {
      fr: 'Consultations, échocardiographie et suivi de l’hypertension à Chlef. Réservez directement sur WhatsApp.',
      ar: 'استشارات وتصوير بالصدى ومتابعة ارتفاع ضغط الدم في الشلف. احجز مباشرة عبر واتساب.',
      en: 'Consultations, echocardiography and hypertension follow-up in Chlef. Book directly on WhatsApp.',
    },
    logo: { monogram: 'CA' },
    address: 'Cité Essalem, Chlef 02000, Algérie',
    mapsUrl,
    embed: { lat: 36.1647, lng: 1.334, zoom: 15 },
    jsonLdType: 'MedicalClinic',
  },
  contact: {
    rawPhone: '0550 22 33 44',
    whatsappDisplay: '0550 22 33 44',
    workingHours: [
      { day: 'sun', open: '08:00', close: '16:30' },
      { day: 'mon', open: '08:00', close: '16:30' },
      { day: 'tue', open: '08:00', close: '16:30' },
      { day: 'wed', open: '08:00', close: '16:30' },
      { day: 'thu', open: '08:00', close: '16:30' },
      { day: 'sat', open: '09:00', close: '13:00' },
      { day: 'fri', closed: true },
    ],
  },
  proof: {
    rating: 4.8,
    reviewCount: 41,
    googleReviewsUrl: mapsUrl,
  },
  theme: { accentColor: '#8A6A3B' },
  services: [
    {
      id: 'consultation-cardiologie',
      title: 'Consultation de cardiologie',
      shortDesc: 'Examen clinique, lecture de l’ECG et explication claire de votre risque cardiovasculaire.',
      duration: '30 min',
      icon: 'stethoscope',
      translations: {
        ar: {
          title: 'استشارة أمراض القلب',
          shortDesc: 'فحص سريري وقراءة تخطيط القلب وشرح واضح لخطورة أمراض القلب لديك.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Cardiology consultation',
          shortDesc: 'Clinical exam, ECG review and a clear explanation of your cardiovascular risk.',
          duration: '30 min',
        },
      },
    },
    {
      id: 'echocardiographie',
      title: 'Échocardiographie & Doppler',
      shortDesc: 'Échographie du cœur et des valves pour évaluer la fonction cardiaque.',
      duration: '30 min',
      icon: 'scan',
      translations: {
        ar: {
          title: 'تصوير القلب بالصدى ودوبلر',
          shortDesc: 'تصوير القلب والصمامات بالصدى لتقييم وظيفة القلب.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Echocardiography & Doppler',
          shortDesc: 'Ultrasound of the heart and valves to assess cardiac function.',
          duration: '30 min',
        },
      },
    },
    {
      id: 'ecg-effort',
      title: 'ECG & épreuve d’effort',
      shortDesc: 'Enregistrement du rythme et test à l’effort sur tapis, avec compte rendu immédiat.',
      duration: '45 min',
      icon: 'heart-pulse',
      translations: {
        ar: {
          title: 'تخطيط القلب واختبار الجهد',
          shortDesc: 'تسجيل النظم القلبي واختبار الجهد على treadmill مع تقرير فوري.',
          duration: '45 دقيقة',
        },
        en: {
          title: 'ECG & stress test',
          shortDesc: 'Rhythm recording and treadmill stress test with an immediate report.',
          duration: '45 min',
        },
      },
    },
    {
      id: 'suivi-hypertension',
      title: 'Suivi de l’hypertension & du cholestérol',
      shortDesc: 'Ajustement du traitement, objectifs partagés et rappels de contrôle.',
      duration: '20 min',
      icon: 'clipboard-list',
      translations: {
        ar: {
          title: 'متابعة ارتفاع الضغط والكوليسترول',
          shortDesc: 'تعديل العلاج وأهداف مشتركة وتذكيرات بالمراقبة.',
          duration: '20 دقيقة',
        },
        en: {
          title: 'Hypertension & cholesterol follow-up',
          shortDesc: 'Treatment adjustment, shared targets and check-up reminders.',
          duration: '20 min',
        },
      },
    },
  ],
};

export default specialistPreset;
