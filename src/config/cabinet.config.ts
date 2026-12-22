import type { CabinetConfig } from './cabinet.schema';

const mapsUrl =
  'https://www.google.com/maps/place/Clinique+Cerine+Alaa+MSD/data=!4m7!3m6!1s0x12840f9e28789e0f:0x1358d59a16e90c4d!8m2!3d36.1511946!4d1.3047887!16s%2Fg%2F11kw2qrht5!19sChIJD554KJ4PhBIRTQzpFprVWBM';

/**
 * Seed business: row "Clinique Cerine Alaa MSD" from "Chlef Local Businesses - Clinics".
 * Scraped fields: name, phone, category, address, rating, reviews, maps link.
 * Services and opening hours are realistic sample copy: replace them with the clinic's real details before publishing.
 */
export const cabinetConfig: CabinetConfig = {
  identity: {
    name: 'Clinique Cerine Alaa MSD',
    category: 'Medical Center',
    specialty: {
      fr: 'Médecine polyclinique & soins spécialisés',
      ar: 'طب عام ورعاية متخصصة',
      en: 'Polyclinic medicine & specialist care',
    },
    headline: {
      fr: 'Des soins attentifs, au rythme de chaque patient.',
      ar: 'رعاية تهتم بك، على إيقاع كل مريض.',
      en: 'Attentive care, at every patient’s pace.',
    },
    subheadline: {
      fr: 'Consultations, diagnostic et suivi à Chlef. Réservez directement sur WhatsApp.',
      ar: 'استشارات وتشخيص ومتابعة في الشلف. احجز مباشرة عبر واتساب.',
      en: 'Consultations, diagnostics and follow-up in Chlef. Book directly on WhatsApp.',
    },
    logo: { monogram: 'CA' },
    city: { fr: 'Chlef, Algérie', ar: 'الشلف، الجزائر', en: 'Chlef, Algeria' },
    address: '5823+FWF, Unnamed Road, Chlef 02000, Algérie',
    mapsUrl,
    embed: { lat: 36.1511946, lng: 1.3047887, zoom: 16 },
    jsonLdType: 'MedicalClinic',
  },

  contact: {
    rawPhone: '0558 73 15 61',
    whatsappDisplay: '0558 73 15 61',
    workingHours: [
      { day: 'sun', open: '08:30', close: '17:00' },
      { day: 'mon', open: '08:30', close: '17:00' },
      { day: 'tue', open: '08:30', close: '17:00' },
      { day: 'wed', open: '08:30', close: '17:00' },
      { day: 'thu', open: '08:30', close: '17:00' },
      { day: 'sat', open: '09:00', close: '14:00' },
      { day: 'fri', closed: true },
    ],
  },

  proof: {
    rating: 3.9,
    reviewCount: 17,
    googleReviewsUrl: mapsUrl,
  },

  theme: { accentColor: '#047857' },

  services: [
    {
      id: 'consultation-generale',
      title: 'Consultation de médecine générale',
      shortDesc: 'Diagnostic, écoute et orientation pour les adultes et les adolescents.',
      duration: '20–30 min',
      icon: 'stethoscope',
      translations: {
        ar: {
          title: 'استشارة طب عام',
          shortDesc: 'تشخيص وإنصات وتوجيه للبالغين والمراهقين.',
          duration: '20–30 دقيقة',
        },
        en: {
          title: 'General practice consultation',
          shortDesc: 'Diagnosis, listening and guidance for adults and adolescents.',
          duration: '20–30 min',
        },
      },
    },
    {
      id: 'bilan-sante',
      title: 'Bilan de santé complet',
      shortDesc: 'Examen clinique, bilan biologique et synthèse personnalisée en une visite.',
      duration: '45 min',
      icon: 'clipboard-list',
      translations: {
        ar: {
          title: 'فحص طبي شامل',
          shortDesc: 'فحص سريري وتحاليل مخبرية وخلاصة شخصية في زيارة واحدة.',
          duration: '45 دقيقة',
        },
        en: {
          title: 'Complete health check',
          shortDesc: 'Clinical exam, lab work and a personalised summary in one visit.',
          duration: '45 min',
        },
      },
    },
    {
      id: 'suivi-chronique',
      title: 'Suivi des maladies chroniques',
      shortDesc: 'Hypertension, diabète, cholestérol : ajustement du traitement et conseils du quotidien.',
      duration: '30 min',
      icon: 'heart-pulse',
      translations: {
        ar: {
          title: 'متابعة الأمراض المزمنة',
          shortDesc: 'ارتفاع ضغط الدم، السكري، الكوليسترول: تعديل العلاج ونصائح يومية.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Chronic disease follow-up',
          shortDesc: 'Hypertension, diabetes, cholesterol: treatment adjustments and everyday advice.',
          duration: '30 min',
        },
      },
    },
    {
      id: 'echographie',
      title: 'Échographie & imagerie',
      shortDesc: 'Échographie abdominale, pelvienne ou thyroïdienne sur rendez-vous.',
      duration: '30 min',
      icon: 'scan',
      translations: {
        ar: {
          title: 'التصوير بالصدى والأشعة',
          shortDesc: 'تصوير البطن أو الحوض أو الغدة الدرقية بالصدى بموعد مسبق.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Ultrasound & imaging',
          shortDesc: 'Abdominal, pelvic or thyroid ultrasound by appointment.',
          duration: '30 min',
        },
      },
    },
    {
      id: 'soins-infirmiers',
      title: 'Soins infirmiers & pansements',
      shortDesc: 'Pansements, injections et petits soins réalisés dans des conditions stériles.',
      duration: '20 min',
      icon: 'bandage',
      translations: {
        ar: {
          title: 'علاجات تمريضية وضمادات',
          shortDesc: 'ضمادات وحقن وعلاجات صغيرة في ظروف معقمة.',
          duration: '20 دقيقة',
        },
        en: {
          title: 'Nursing care & dressings',
          shortDesc: 'Dressings, injections and minor care performed under sterile conditions.',
          duration: '20 min',
        },
      },
    },
    {
      id: 'vaccination',
      title: 'Vaccination & prévention',
      shortDesc: 'Calendrier vaccinal, rappels et conseils de prévention adaptés à votre âge.',
      duration: '15 min',
      icon: 'syringe',
      translations: {
        ar: {
          title: 'التلقيح والوقاية',
          shortDesc: 'جدول التلقيحات والجرعات التذكيرية ونصائح وقائية حسب العمر.',
          duration: '15 دقيقة',
        },
        en: {
          title: 'Vaccination & prevention',
          shortDesc: 'Immunisation schedule, boosters and age-appropriate prevention advice.',
          duration: '15 min',
        },
      },
    },
    {
      id: 'suivi-pediatrique',
      title: 'Suivi pédiatrique',
      shortDesc: 'Croissance, vaccins et petits maux de l’enfant, avec des conseils aux parents.',
      duration: '30 min',
      icon: 'baby',
      translations: {
        ar: {
          title: 'متابعة الأطفال',
          shortDesc: 'النمو والتلقيحات والأمراض البسيطة لدى الطفل مع نصائح للوالدين.',
          duration: '30 دقيقة',
        },
        en: {
          title: 'Paediatric follow-up',
          shortDesc: 'Growth, vaccines and minor childhood ailments, with guidance for parents.',
          duration: '30 min',
        },
      },
    },
    {
      id: 'avis-distance',
      title: 'Avis médical à distance',
      shortDesc: 'Question courte ou suivi de résultats : écrivez-nous sur WhatsApp avant de vous déplacer.',
      duration: '15 min',
      icon: 'message-circle',
      translations: {
        ar: {
          title: 'رأي طبي عن بُعد',
          shortDesc: 'سؤال قصير أو متابعة نتائج: راسلنا على واتساب قبل التنقل.',
          duration: '15 دقيقة',
        },
        en: {
          title: 'Remote medical advice',
          shortDesc: 'A quick question or results follow-up: message us on WhatsApp before travelling.',
          duration: '15 min',
        },
      },
    },
  ],

  i18n: {
    fr: {
      meta: { locale: 'fr_FR' },
      nav: { book: 'Réserver sur WhatsApp', language: 'Langue' },
      hero: { book: 'Réserver sur WhatsApp', ratingLabel: 'Note Google', reviewsLabel: 'avis' },
      sections: {
        hours: {
          eyebrow: 'Jours d’ouverture',
          title: 'Quand nous rendre visite',
          subtitle: 'Horaires indicatifs, heure d’Alger. Le statut se met à jour automatiquement.',
          today: 'Aujourd’hui',
          open: 'Ouvert',
          closed: 'Fermé',
          address: 'Adresse',
          directions: 'Itinéraire Google Maps',
          call: 'Appeler',
        },
        services: {
          eyebrow: 'Services proposés',
          title: 'Les soins disponibles au cabinet',
          subtitle: 'Pour réserver, envoyez un message WhatsApp en précisant le soin souhaité.',
        },
        cta: {
          title: 'Besoin d’un rendez-vous ?',
          subtitle: 'Écrivez-nous directement sur WhatsApp : nous confirmons le créneau pendant les heures d’ouverture.',
        },
      },
      footer: {
        disclaimer:
          'Ce site fournit des informations générales et ne remplace pas une consultation médicale. En cas d’urgence, appelez la Protection civile (14).',
        rights: 'Tous droits réservés.',
      },
      days: {
        sat: 'Samedi',
        sun: 'Dimanche',
        mon: 'Lundi',
        tue: 'Mardi',
        wed: 'Mercredi',
        thu: 'Jeudi',
        fri: 'Vendredi',
      },
      messages: {
        general: 'Bonjour {cabinet}, je souhaite prendre un rendez-vous.',
      },
    },

    ar: {
      meta: { locale: 'ar-DZ' },
      nav: { book: 'احجز عبر واتساب', language: 'اللغة' },
      hero: { book: 'احجز موعدًا عبر واتساب', ratingLabel: 'تقييم جوجل', reviewsLabel: 'رأيًا' },
      sections: {
        hours: {
          eyebrow: 'أيام العمل',
          title: 'مواعيد الزيارة',
          subtitle: 'مواعيد إرشادية بتوقيت الجزائر. تُحدَّث حالة الفتح تلقائيًا.',
          today: 'اليوم',
          open: 'مفتوح',
          closed: 'مغلق',
          address: 'العنوان',
          directions: 'الاتجاهات على خرائط جوجل',
          call: 'اتصال',
        },
        services: {
          eyebrow: 'الخدمات المقدمة',
          title: 'العلاجات المتوفرة في العيادة',
          subtitle: 'للحجز، أرسل رسالة واتساب مع ذكر الخدمة المطلوبة.',
        },
        cta: {
          title: 'هل تحتاج إلى موعد؟',
          subtitle: 'راسلنا مباشرة على واتساب: نؤكد لك الفترة خلال ساعات العمل.',
        },
      },
      footer: {
        disclaimer:
          'يقدم هذا الموقع معلومات عامة ولا يعوّض الاستشارة الطبية. في حالة الطوارئ اتصل بالحماية المدنية (14).',
        rights: 'جميع الحقوق محفوظة.',
      },
      days: {
        sat: 'السبت',
        sun: 'الأحد',
        mon: 'الاثنين',
        tue: 'الثلاثاء',
        wed: 'الأربعاء',
        thu: 'الخميس',
        fri: 'الجمعة',
      },
      messages: {
        general: 'مرحبًا {cabinet}، أود حجز موعد.',
      },
    },

    en: {
      meta: { locale: 'en_US' },
      nav: { book: 'Book on WhatsApp', language: 'Language' },
      hero: { book: 'Book on WhatsApp', ratingLabel: 'Google rating', reviewsLabel: 'reviews' },
      sections: {
        hours: {
          eyebrow: 'Working days',
          title: 'When to visit',
          subtitle: 'Indicative hours in Algiers time. The open status updates automatically.',
          today: 'Today',
          open: 'Open',
          closed: 'Closed',
          address: 'Address',
          directions: 'Google Maps directions',
          call: 'Call',
        },
        services: {
          eyebrow: 'Services offered',
          title: 'Care available at the clinic',
          subtitle: 'To book, send a WhatsApp message naming the service you need.',
        },
        cta: {
          title: 'Need an appointment?',
          subtitle: 'Message us directly on WhatsApp: we confirm the slot during opening hours.',
        },
      },
      footer: {
        disclaimer:
          'This site provides general information and does not replace a medical consultation. In an emergency, call Civil Protection (14).',
        rights: 'All rights reserved.',
      },
      days: {
        sat: 'Saturday',
        sun: 'Sunday',
        mon: 'Monday',
        tue: 'Tuesday',
        wed: 'Wednesday',
        thu: 'Thursday',
        fri: 'Friday',
      },
      messages: {
        general: 'Hello {cabinet}, I would like to book an appointment.',
      },
    },
  },
};
