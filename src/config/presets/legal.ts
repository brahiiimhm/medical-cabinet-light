import type { CabinetPreset } from '../cabinet.schema';

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=El+Amane+Avocats+Chlef';

/** Example preset: legal & accounting cabinet with champagne accent and tailored copy. */
const legalPreset: CabinetPreset = {
  identity: {
    name: 'Cabinet El Amane — Droit & Fiscalité',
    category: 'Legal & accounting firm',
    specialty: {
      fr: 'Droit des affaires, fiscalité & comptabilité',
      ar: 'قانون الأعمال والجباية والمحاسبة',
      en: 'Business law, tax & accounting',
    },
    headline: {
      fr: 'Des décisions claires, dans un cadre juridique maîtrisé.',
      ar: 'قرارات واضحة في إطار قانوني محكم.',
      en: 'Clear decisions, within a sound legal framework.',
    },
    subheadline: {
      fr: 'Conseil juridique, contentieux et accompagnement comptable à Chlef. Réservez un premier échange sur WhatsApp.',
      ar: 'استشارة قانونية ونزاعات ومواكبة محاسبية في الشلف. احجز لقاءً أوليًا عبر واتساب.',
      en: 'Legal advice, litigation and accounting support in Chlef. Book a first exchange on WhatsApp.',
    },
    logo: { monogram: 'EA' },
    address: 'Boulevard Emir Abdelkader, Chlef 02000, Algérie',
    mapsUrl,
    embed: { lat: 36.165, lng: 1.334, zoom: 15 },
    jsonLdType: 'LegalService',
  },
  contact: {
    rawPhone: '0550 98 76 54',
    whatsappDisplay: '0550 98 76 54',
    email: 'contact@el-amane.dz',
    workingHours: [
      { day: 'sun', open: '08:30', close: '16:30' },
      { day: 'mon', open: '08:30', close: '16:30' },
      { day: 'tue', open: '08:30', close: '16:30' },
      { day: 'wed', open: '08:30', close: '16:30' },
      { day: 'thu', open: '08:30', close: '16:30' },
      { day: 'fri', closed: true },
      { day: 'sat', closed: true },
    ],
  },
  proof: {
    rating: 4.8,
    reviewCount: 31,
    googleReviewsUrl: mapsUrl,
  },
  theme: { accentColor: '#8A6A3B' },
  services: [
    {
      id: 'consultation-juridique',
      title: 'Consultation juridique',
      shortDesc: 'Analyse de votre situation, options possibles et recommandation écrite.',
      duration: '30 min',
      icon: 'scale',
      translations: {
        ar: {
          title: 'استشارة قانونية',
          shortDesc: 'تحليل وضعيتك والخيارات الممكنة وتوصية مكتوبة.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Legal consultation',
          shortDesc: 'Review of your situation, available options and a written recommendation.',
          duration: '30 min',
        },
      },
    },
    {
      id: 'creation-societe',
      title: 'Création & structuration de société',
      shortDesc: 'Choix de la forme juridique, statuts et démarches d’immatriculation.',
      duration: '45 min',
      icon: 'building-2',
      translations: {
        ar: {
          title: 'إنشاء الشركة وهيكلتها',
          shortDesc: 'اختيار الشكل القانوني والقانون الأساسي وإجراءات التسجيل.',
          duration: '45 دقيقة',
        },
        en: {
          title: 'Company formation & structuring',
          shortDesc: 'Choice of legal form, articles of association and registration steps.',
          duration: '45 min',
        },
      },
    },
    {
      id: 'recouvrement',
      title: 'Contentieux & recouvrement de créances',
      shortDesc: 'Mise en demeure, négociation et suivi de la procédure devant les juridictions.',
      duration: '45 min',
      icon: 'file-text',
      translations: {
        ar: {
          title: 'النزاعات وتحصيل الديون',
          shortDesc: 'إنذار وتفاوض ومتابعة الإجراءات أمام الجهات القضائية.',
          duration: '45 دقيقة',
        },
        en: {
          title: 'Litigation & debt recovery',
          shortDesc: 'Formal notice, negotiation and court procedure follow-up.',
          duration: '45 min',
        },
      },
    },
    {
      id: 'fiscalite',
      title: 'Assistance fiscale & comptable',
      shortDesc: 'Déclarations, contrôle fiscal et tenue comptable pour indépendants et PME.',
      duration: '30 min',
      icon: 'calculator',
      translations: {
        ar: {
          title: 'المواكبة الجبائية والمحاسبية',
          shortDesc: 'التصريحات والرقابة الجبائية والمسك المحاسبي للمستقلين والمؤسسات الصغيرة.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Tax & accounting support',
          shortDesc: 'Returns, tax audits and bookkeeping for freelancers and SMEs.',
          duration: '30 min',
        },
      },
    },
  ],
  i18n: {
    fr: {
      sections: {
        hours: {
          eyebrow: 'Horaires du cabinet',
          title: 'Jours de présence',
          subtitle: 'Horaires indicatifs, heure d’Alger. Le statut se met à jour automatiquement.',
        },
        services: {
          eyebrow: 'Domaines d’intervention',
          title: 'Nos prestations',
          subtitle: 'Pour prendre rendez-vous, précisez votre besoin dans votre message WhatsApp.',
        },
        cta: {
          title: 'Un dossier à confier ?',
          subtitle: 'Premier échange sur WhatsApp : nous vous indiquons les pièces à préparer.',
        },
      },
      footer: {
        disclaimer:
          'Ce site fournit des informations générales et ne constitue pas un conseil juridique personnalisé. En cas d’urgence, contactez les services compétents.',
        rights: 'Tous droits réservés.',
      },
      messages: {
        general: 'Bonjour {cabinet}, je souhaite prendre rendez-vous.',
      },
    },
    ar: {
      sections: {
        hours: {
          eyebrow: 'مواعيد المكتب',
          title: 'أيام الحضور',
          subtitle: 'مواعيد إرشادية بتوقيت الجزائر. تُحدَّث حالة الفتح تلقائيًا.',
        },
        services: {
          eyebrow: 'مجالات التدخل',
          title: 'خدماتنا',
          subtitle: 'لحجز موعد، اذكر حاجتك في رسالة واتساب.',
        },
        cta: {
          title: 'لديك ملف تريد إيداعه؟',
          subtitle: 'تواصل أولي عبر واتساب: ندلك على الوثائق التي يجب تحضيرها.',
        },
      },
      footer: {
        disclaimer:
          'يقدم هذا الموقع معلومات عامة ولا يشكل استشارة قانونية شخصية. في حالة الاستعجال توجه إلى الجهات المختصة.',
      },
      messages: {
        general: 'مرحبًا {cabinet}، أود حجز موعد.',
      },
    },
    en: {
      sections: {
        hours: {
          eyebrow: 'Office hours',
          title: 'Days of attendance',
          subtitle: 'Indicative hours in Algiers time. The open status updates automatically.',
        },
        services: {
          eyebrow: 'Practice areas',
          title: 'What we handle',
          subtitle: 'To book, state your need in your WhatsApp message.',
        },
        cta: {
          title: 'A matter to discuss?',
          subtitle: 'First exchange on WhatsApp: we tell you which documents to prepare.',
        },
      },
      footer: {
        disclaimer:
          'This site provides general information and does not constitute personalised legal advice. In an emergency, contact the competent authorities.',
      },
      messages: {
        general: 'Hello {cabinet}, I would like to book an appointment.',
      },
    },
  },
};

export default legalPreset;
