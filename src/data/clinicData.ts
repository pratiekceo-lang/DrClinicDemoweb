export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'testimonials'
  | 'faq'
  | 'contact'
  | 'booking';

export type ServiceCategory =
  | 'Preventive'
  | 'Cosmetic'
  | 'Restorative'
  | 'Orthodontics';

export interface DentalService {
  id: string;
  title: string;
  category: ServiceCategory;
  duration: string;
  startingPrice: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  visualVariant: 'aligner' | 'whitening' | 'implant' | 'hygiene' | 'veneer' | 'rootcanal' | 'crown' | 'checkup';
}

export interface PatientTestimonial {
  id: string;
  patientName: string;
  treatment: string;
  category: ServiceCategory;
  visitDate: string;
  rating: number;
  beforeNote: string;
  outcomeQuote: string;
  verifiedLabel: string;
}

export type FaqCategory = 'Appointments' | 'Treatments' | 'Comfort & Safety' | 'Pricing & Care';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  brandName: 'Allwani Dental',
  doctorName: 'Dr. Vikas Allwani',
  doctorCredentials: 'BDS, MDS (Conservative Dentistry & Endodontics) · 12+ Years Experience',
  phoneDisplay: '+91 98204 51290',
  phoneRaw: '919820451290',
  email: 'care@allwanidental.com',
  addressLine1: 'Suite 204, Courtyard Medical Pavilion',
  addressLine2: '14th Road, Bandra West, Mumbai 400050',
  hoursWeekday: 'Mon – Fri · 9:30 AM – 7:30 PM',
  hoursSaturday: 'Saturday · 10:00 AM – 4:30 PM',
  hoursSunday: 'Sunday · Closed (Emergency on-call)',
  whatsappGreeting:
    'Hello Dr. Vikas Allwani’s clinic, I would like to inquire about booking a dental consultation.',
};

export interface HeroSlide {
  id: string;
  headlineTop: string;
  headlineAccent: string;
  subtitle: string;
  badgeLabel: string;
  subtitleLead?: string;
  subtitleStrong?: string;
  highlights?: string[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'precision',
    headlineTop: 'Calm, Modern',
    headlineAccent: 'Dental Care',
    subtitle: 'Expert Dental Care, Personalised for You.',
    subtitleLead: 'Expert Dental Care,',
    subtitleStrong: 'Personalised for You.',
    badgeLabel: 'Dentist in Mumbai',
    highlights: ['Root Canal Specialist', '12+ Years Experience', 'Patient-Centred Care'],
  },
  {
    id: 'implants',
    headlineTop: 'Precision',
    headlineAccent: 'Smile Design',
    subtitle:
      'Minimally invasive porcelain veneers, ceramic crowns, and guided implants tailored to natural facial harmony.',
    badgeLabel: '3D Guided Care',
  },
  {
    id: 'comfort',
    headlineTop: 'Gentle Visits,',
    headlineAccent: 'Lasting Health',
    subtitle:
      'Noise-reduced instruments, transparent treatment plans, and thoughtful follow-ups built around your comfort.',
    badgeLabel: 'Pain-Free Protocol',
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    id: 'gentle',
    title: 'Patient-Centred Care',
    subtitle: 'Personalised Attention',
  },
  {
    id: 'precision',
    title: 'Endodontic Expertise',
    subtitle: 'Root Canal Specialisation',
  },
  {
    id: 'transparent',
    title: 'Personalised Treatment',
    subtitle: 'Care Based on Your Needs',
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'comprehensive-checkup',
    title: 'Diagnostic Checkup & Hygiene',
    category: 'Preventive',
    duration: '45 mins',
    startingPrice: 'Consultation available',
    shortDesc: 'Ultrasonic scaling, enamel polish, and digital cavity screening.',
    fullDesc:
      'A calm, thorough oral health evaluation with low-radiation digital imaging, gentle ultrasonic biofilm removal, and a clear preventive roadmap tailored to your enamel and gum health.',
    highlights: [
      'Digital intraoral scan & cavity check',
      'Gentle warm-water ultrasonic cleaning',
      'Personal gum & enamel care summary',
    ],
    visualVariant: 'hygiene',
  },
  {
    id: 'enamel-whitening',
    title: 'Teeth Whitening',
    category: 'Cosmetic',
    duration: '60 mins',
    startingPrice: 'Consultation available',
    shortDesc: 'Sensitivity-free brightening calibrated for natural shade balance.',
    fullDesc:
      'In-studio desensitizing whitening designed to lift deep coffee and tea staining by several shades without harsh dehydration or post-visit tooth sensitivity.',
    highlights: [
      'Pre-treatment mineral enamel buffer',
      'Custom gum barrier protection',
      'Includes take-home shade maintenance gel',
    ],
    visualVariant: 'whitening',
  },
  {
    id: 'ceramic-implants',
    title: 'Dental Implants',
    category: 'Restorative',
    duration: '2–3 visits',
    startingPrice: 'Consultation available',
    shortDesc: '3D-planned titanium & zirconia restorations built to feel natural.',
    fullDesc:
      'Led personally by Dr. Vikas Allwani, our 3D CBCT-guided implant protocol achieves precise placement with minimal tissue trauma and lifelike custom ceramic crowns.',
    highlights: [
      '3D CBCT surgical guide precision',
      'Biocompatible implant fixtures',
      'Shade-matched monolithic ceramic crown',
    ],
    visualVariant: 'implant',
  },
  {
    id: 'clear-aligners',
    title: 'Invisible Clear Aligners',
    category: 'Orthodontics',
    duration: '6–14 mos',
    startingPrice: 'Consultation available',
    shortDesc: 'Removable digital aligner trays with predictable bite alignment.',
    fullDesc:
      'Discreet orthodontic correction planned using 3D digital movement simulation so you can preview your aligned smile before wearing your first set of trays.',
    highlights: [
      '3D digital bite preview before starting',
      'Smooth, BPA-free medical polymer trays',
      'Bi-monthly check-ins with Dr. Allwani',
    ],
    visualVariant: 'aligner',
  },
  {
    id: 'porcelain-veneers',
    title: 'Teeth Reshaping',
    category: 'Cosmetic',
    duration: '2 visits',
    startingPrice: 'Consultation available',
    shortDesc: 'Minimal-prep layered porcelain shells for refined contour and symmetry.',
    fullDesc:
      'Hand-finished ceramic veneers and enamel reshaping crafted to preserve natural tooth structure while refining proportion, edge contour, and subtle shade harmony.',
    highlights: [
      'Enamel-preserving preparation',
      'Trial smile mock-up before bonding',
      'Stain-resistant layered ceramic',
    ],
    visualVariant: 'veneer',
  },
  {
    id: 'painless-endodontics',
    title: 'Root Canals',
    category: 'Restorative',
    duration: '60 mins',
    startingPrice: 'Consultation available',
    shortDesc: 'Single-sitting magnified care to save compromised natural teeth.',
    fullDesc:
      'Performed under high-magnification optics with buffered local anesthesia and flexible rotary instrumentation for quiet, comfortable single-visit relief.',
    highlights: [
      'Buffered painless anesthesia',
      'Apex-guided digital precision',
      'High-strength biocompatible sealing',
    ],
    visualVariant: 'rootcanal',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    id: 'unhurried',
    title: 'Unhurried Consultations',
    imageLabel: 'Digital Diagnostics',
    variant: 'diagnostics' as const,
  },
  {
    id: 'minimal',
    title: 'Enamel-First Care',
    imageLabel: 'Minimalist Hygiene',
    variant: 'minimal' as const,
  },
  {
    id: 'warm',
    title: 'Calm Studio Setting',
    imageLabel: 'Comfort Protocol',
    variant: 'comfort' as const,
  },
];

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 't1',
    patientName: 'Francis Fernandes',
    treatment: 'Root Canal & Caps',
    category: 'Restorative',
    visitDate: 'October 2026',
    rating: 5,
    beforeNote: 'Compromised natural teeth needing root canal treatment and crown caps',
    outcomeQuote:
      'I underwent root canal in dr allwanis dental clinic and also had to fix caps they took utmost care of everything and did everything very well. Special thanks to Dr. Priyanka Allwani and Dr Vikas Allwani who did everything with great care I highly recommend Dr. Allwanis clinic to whoever has dental issues.',
    verifiedLabel: 'Verified Clinic Patient',
  },
  {
    id: 't2',
    patientName: 'Tasmiya Mirza',
    treatment: 'Comprehensive Consultation & Care',
    category: 'Preventive',
    visitDate: 'September 2026',
    rating: 5,
    beforeNote: 'General dental checkup and patient concerns regarding tooth sensitivity',
    outcomeQuote:
      'I had a really good experience at Dr. Allwani’s clinic. The doctors were very professional, understanding, and took the time to listen to my concerns and explain everything clearly. I’m very happy with my experience and would definitely recommend the clinic to others.',
    verifiedLabel: 'Verified Clinic Patient',
  },
  {
    id: 't3',
    patientName: 'Avani Sanghavi',
    treatment: 'Precision Corrective Dentistry',
    category: 'Restorative',
    visitDate: 'August 2026',
    rating: 5,
    beforeNote: 'Previous botched-up dental work requiring precise corrective treatment and hygienic care',
    outcomeQuote:
      'My search for best dentist ended here after getting the treatment by Dr. Vikas. Botched up work in my mouth was corrected by him with so much precision! Ethical practice he believes in. Not fleecing patients. Not much waiting for patients with planned appointments. I would highly recommend his name for any dental issues. Clinic is well maintained and due care taken for hygiene.',
    verifiedLabel: 'Verified Clinic Patient',
  },
  {
    id: 't4',
    patientName: 'Sanjay Bajaj',
    treatment: 'Family Dental Care & Root Canals',
    category: 'Restorative',
    visitDate: 'November 2026',
    rating: 5,
    beforeNote: 'Routine cleanings and complex root canals and caps for couple',
    outcomeQuote:
      'Excellent experience! Dr. Vikas Allwani and his wife provided fantastic care for both me and my wife. From routine cleanings to complex work like root canals and caps, everything was handled with great precision and kindness. The clinic is professional and the results are perfect. Five stars!',
    verifiedLabel: 'Verified Clinic Patient',
  },
  {
    id: 't5',
    patientName: 'Simran Jadhav',
    treatment: 'Painless Emergency Root Canal',
    category: 'Restorative',
    visitDate: 'October 2026',
    rating: 5,
    beforeNote: 'Walked in nervous with severe acute tooth pain',
    outcomeQuote:
      'I walked in nervous with severe tooth pain, and Dr Vikas explained every step calmly before starting. The root canal was completely painless and the clinic is spotless. Easily the most reassuring dental visit I have had in Mumbai.',
    verifiedLabel: 'Verified Clinic Patient',
  },
  {
    id: 't6',
    patientName: 'Prakash K.',
    treatment: 'Guided Dental Implants',
    category: 'Restorative',
    visitDate: 'November 2026',
    rating: 5,
    beforeNote: 'Missing molars requiring two dental implants and Sunday scheduling flexibility',
    outcomeQuote:
      'Got two dental implants done by Dr Vikas Allwani. Everything from digital scans to final crown fitting was transparent, punctual, and hygienic. Knowing they are open even on Sundays made scheduling around work effortless.',
    verifiedLabel: 'Verified Clinic Patient',
  },
];

export const CLINIC_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Appointments',
    question: 'How do I book or reschedule an appointment with Dr. Vikas Allwani?',
    answer:
      'You can book directly through our online Appointment scheduler on any page by selecting your treatment, preferred date, and time slot. If you need to reschedule, message us on WhatsApp or call the reception desk at least 6 hours prior to your visit.',
  },
  {
    id: 'faq-2',
    category: 'Appointments',
    question: 'Do you handle same-day dental emergencies?',
    answer:
      'Yes. We reserve dedicated urgent-care slots each day for sudden toothaches, chipped restorations, or swelling. Reach out via the WhatsApp consultation button for the fastest triage response.',
  },
  {
    id: 'faq-3',
    category: 'Comfort & Safety',
    question: 'I experience dental anxiety. What comfort measures do you offer?',
    answer:
      'Every visit starts with an unhurried conversation before any examination begins. We use topical numbing gels prior to buffered local anesthesia, quiet electric handpieces, warm-water ultrasonic cleaning, and noise-isolating headphones.',
  },
  {
    id: 'faq-4',
    category: 'Comfort & Safety',
    question: 'What sterilization protocols does Allwani Dental follow?',
    answer:
      'We follow strict Class-B vacuum autoclave sterilization cycles for every handpiece and instrument, individually sealed in sterile pouches opened in front of each patient, alongside hospital-grade air filtration.',
  },
  {
    id: 'faq-5',
    category: 'Treatments',
    question: 'How long does a 3D-guided dental implant take from start to finish?',
    answer:
      'The guided placement appointment itself typically takes 45 to 60 minutes. Following natural bone integration (usually 8 to 12 weeks, with a temporary aesthetic tooth if needed in visible areas), your final custom ceramic crown is placed.',
  },
  {
    id: 'faq-6',
    category: 'Treatments',
    question: 'Will enamel whitening cause sensitivity?',
    answer:
      'Our protocol pairs pH-balanced whitening gel with a pre- and post-visit nano-hydroxyapatite mineral buffer. Most patients experience zero to minimal transient sensitivity for the first 12 hours.',
  },
  {
    id: 'faq-7',
    category: 'Pricing & Care',
    question: 'Are treatment costs shared transparently before starting?',
    answer:
      'Always. After your initial diagnostic checkup, Dr. Vikas Allwani provides a written, itemized treatment plan showing exact timelines and total fees before any procedure is scheduled.',
  },
  {
    id: 'faq-8',
    category: 'Pricing & Care',
    question: 'What payment methods and phased plans are available?',
    answer:
      'We accept UPI, major credit/debit cards, bank transfers, and offer split-milestone payment schedules for multi-visit prosthodontic, implant, and clear aligner care.',
  },
];

export const DOCTOR_CREDENTIALS = [
  {
    period: '2012 – 2015',
    title: 'MDS in Prosthodontics & Crown & Bridge',
    detail: 'Specialized clinical training in full-mouth rehabilitation, precision occlusion, and ceramic aesthetics.',
  },
  {
    period: '2016 – 2019',
    title: 'Fellowship in Digital Implantology',
    detail: 'Advanced certification in 3D CBCT-guided implant placement and minimally invasive soft-tissue preservation.',
  },
  {
    period: '2020 – Present',
    title: 'Founder & Lead Clinician, Allwani Dental Studio',
    detail: 'Designed a calm, low-volume studio model prioritizing unhurried 45-minute appointments and transparent care.',
  },
];
