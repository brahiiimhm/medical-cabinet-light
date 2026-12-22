import type { CabinetPreset } from '../cabinet.schema';

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Cabinet+Dentaire+Atlas+Chlef';

/** Example preset: dental studio with clinical teal accent. Merge over cabinetConfig via applyPreset(). */
const dentalPreset: CabinetPreset = {
  identity: {
    name: 'Cabinet Dentaire Atlas',
    category: 'Dental clinic',
    specialty: {
      fr: 'Dentisterie familiale & esthétique',
      ar: 'طب أسنان عائلي وتجميلي',
      en: 'Family & aesthetic dentistry',
    },
    headline: {
      fr: 'Un sourire soigné, dans un cadre apaisant.',
      ar: 'ابتسامة تُعتنى بها في أجواء مطمئنة.',
      en: 'Considered dental care in a calming setting.',
    },
    subheadline: {
      fr: 'Soins conservateurs, prophylaxie et esthétique du sourire à Chlef. Réservez directement sur WhatsApp.',
      ar: 'علاجات محافظة ووقاية وتجميل الابتسامة في الشلف. احجز مباشرة عبر واتساب.',
      en: 'Conservative care, prevention and smile aesthetics in Chlef. Book directly on WhatsApp.',
    },
    logo: { monogram: 'DA' },
    address: 'Cité des Citronniers, Chlef 02000, Algérie',
    mapsUrl,
    embed: { lat: 36.1647, lng: 1.334, zoom: 15 },
    jsonLdType: 'Dentist',
  },
  contact: {
    rawPhone: '0550 12 34 56',
    whatsappDisplay: '0550 12 34 56',
    email: 'contact@cabinet-atlas.dz',
    workingHours: [
      { day: 'sun', open: '09:00', close: '18:00' },
      { day: 'mon', open: '09:00', close: '18:00' },
      { day: 'tue', open: '09:00', close: '18:00' },
      { day: 'wed', open: '09:00', close: '18:00' },
      { day: 'thu', open: '09:00', close: '18:00' },
      { day: 'sat', open: '09:00', close: '13:00' },
      { day: 'fri', closed: true },
    ],
  },
  proof: {
    rating: 4.7,
    reviewCount: 64,
    googleReviewsUrl: mapsUrl,
  },
  theme: { accentColor: '#0F766E' },
  services: [
    {
      id: 'consultation-dentaire',
      title: 'Consultation & bilan bucco-dentaire',
      shortDesc: 'Examen complet, radiographie si besoin et plan de traitement chiffré.',
      duration: '20 min',
      icon: 'clipboard-list',
      translations: {
        ar: {
          title: 'استشارة وفحص شامل للفم والأسنان',
          shortDesc: 'فحص كامل وأشعة عند الحاجة وخطة علاج بتكلفة واضحة.',
          duration: '20 دقيقة',
        },
        en: {
          title: 'Consultation & full dental check-up',
          shortDesc: 'Complete exam, X-ray if needed and a costed treatment plan.',
          duration: '20 min',
        },
      },
    },
    {
      id: 'detartrage',
      title: 'Détartrage & prophylaxie',
      shortDesc: 'Nettoyage en douceur, polissage et conseils d’hygiène personnalisés.',
      duration: '30 min',
      icon: 'shield-check',
      translations: {
        ar: {
          title: 'إزالة الجير والوقاية',
          shortDesc: 'تنظيف لطيف وتلميع ونصائح شخصية للعناية بالفم.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Scaling & prevention',
          shortDesc: 'Gentle cleaning, polishing and personalised hygiene advice.',
          duration: '30 min',
        },
      },
    },
    {
      id: 'soins-caries',
      title: 'Soins des caries & composites',
      shortDesc: 'Restaurations esthétiques de la teinte de la dent, sous anesthésie locale.',
      duration: '40 min',
      icon: 'bandage',
      translations: {
        ar: {
          title: 'علاج التسوس والحشوات التجميلية',
          shortDesc: 'ترميم تجميلي بلون السن تحت تخدير موضعي.',
          duration: '40 دقيقة',
        },
        en: {
          title: 'Fillings & composite care',
          shortDesc: 'Tooth-coloured aesthetic restorations under local anaesthesia.',
          duration: '40 min',
        },
      },
    },
    {
      id: 'blanchiment',
      title: 'Blanchiment dentaire',
      shortDesc: 'Éclaircissement progressif au fauteuil, avec protection des gencives.',
      duration: '45 min',
      icon: 'sparkles',
      translations: {
        ar: {
          title: 'تبييض الأسنان',
          shortDesc: 'تبييض تدريجي في العيادة مع حماية اللثة.',
          duration: '45 دقيقة',
        },
        en: {
          title: 'Teeth whitening',
          shortDesc: 'Gradual in-chair whitening with gum protection.',
          duration: '45 min',
        },
      },
    },
    {
      id: 'orthodontie',
      title: 'Orthodontie & alignement',
      shortDesc: 'Bilan orthodontique et suivi régulier pour enfants et adultes.',
      duration: '30 min',
      icon: 'scan',
      translations: {
        ar: {
          title: 'تقويم الأسنان وترتيبها',
          shortDesc: 'تشخيص تقويمي ومتابعة منتظمة للأطفال والبالغين.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Orthodontics & alignment',
          shortDesc: 'Orthodontic assessment and regular follow-up for children and adults.',
          duration: '30 min',
        },
      },
    },
    {
      id: 'urgence-dentaire',
      title: 'Urgence dentaire',
      shortDesc: 'Douleur aiguë, dent cassée ou abcès : créneau prioritaire le jour même.',
      duration: '15–30 min',
      icon: 'phone',
      translations: {
        ar: {
          title: 'حالة طوارئ للأسنان',
          shortDesc: 'ألم حاد أو سن مكسور أو خراج: موعد ذو أولوية في نفس اليوم.',
          duration: '15–30 دقيقة',
        },
        en: {
          title: 'Dental emergency',
          shortDesc: 'Acute pain, broken tooth or abscess: priority same-day slot.',
          duration: '15–30 min',
        },
      },
    },
  ],
};

export default dentalPreset;
