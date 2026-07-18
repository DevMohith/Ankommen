export type UrgencyTag = 'urgent' | 'soon';

export interface ResourceLink {
  label: string;
  url: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  tag?: UrgencyTag;
  tagLabel?: string;
  links: ResourceLink[];
}

export type CategoryColor = 'accent' | 'gold' | 'warn' | 'success';

export interface ChecklistCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: CategoryColor;
  items: ChecklistItem[];
}

export const checklistData: ChecklistCategory[] = [
  {
    id: 'landing',
    title: 'Right After Landing',
    subtitle: 'Anmeldung, SIM card, first days',
    icon: '🛬',
    color: 'accent',
    items: [
      {
        id: 'landing-anmeldung',
        title: 'Register your address (Anmeldung)',
        tag: 'urgent',
        tagLabel: 'Within 14 days of moving in',
        description:
          "German law requires everyone to register their address at the local citizens' office (Bürgeramt / Einwohnermeldeamt) within two weeks of moving in. Bring your passport, rental contract, and a landlord confirmation (Wohnungsgeberbestätigung). Almost nothing else on this list works without it.",
        links: [
          { label: 'DAAD — Registering your address', url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/registering/' },
          { label: 'Handbook Germany — Registration guide', url: 'https://handbookgermany.de/en/registration' },
        ],
      },
      {
        id: 'landing-meldebescheinigung',
        title: 'Get your Meldebescheinigung',
        tag: 'soon',
        tagLabel: 'Issued at your Anmeldung appointment',
        description:
          "This registration certificate is your proof of address. Ask for a couple of extra copies — you'll need one each for the bank, health insurer, phone contract, and residence permit application.",
        links: [
          { label: 'iamexpat — Registration in Germany (Anmeldung)', url: 'https://www.iamexpat.de/expat-info/immigration-residency/registration-germany-anmeldung' },
        ],
      },
      {
        id: 'landing-sim',
        title: 'Get a German SIM card',
        description:
          'Prepaid plans (congstar, Aldi Talk, Lidl Connect) need no credit check and suit newcomers well. Contract plans from Telekom or Vodafone offer more data but require a Schufa credit check most people don’t have yet.',
        links: [
          { label: 'congstar', url: 'https://www.congstar.de' },
          { label: 'Aldi Talk', url: 'https://www.aldital.de' },
        ],
      },
      {
        id: 'landing-emergency',
        title: 'Save embassy & emergency numbers',
        description:
          'Add 112 (fire/ambulance, free EU-wide) and 110 (police) to your phone, plus the contact details for your home country’s embassy or consulate in Germany.',
        links: [{ label: 'Federal Foreign Office — foreign missions', url: 'https://www.germany.info' }],
      },
      {
        id: 'landing-apps',
        title: 'Install DB Navigator & a translation app',
        description:
          'DB Navigator covers long-distance and most regional/local transit tickets in one app. A translation app with camera mode is invaluable for reading official letters written in dense bureaucratic German.',
        links: [],
      },
    ],
  },
  {
    id: 'visa',
    title: 'Residence & Visa',
    subtitle: 'Aufenthaltstitel appointment',
    icon: '🛂',
    color: 'warn',
    items: [
      {
        id: 'visa-appointment',
        title: 'Book an Ausländerbehörde appointment',
        tag: 'urgent',
        tagLabel: 'Book the week you arrive — slots fill fast',
        description:
          'If you entered on a national (D) visa, you must convert it to a residence permit (Aufenthaltstitel) before it expires. In university cities, appointment slots book out weeks in advance, so request one as soon as you have a registered address.',
        links: [
          { label: 'DAAD — Residence permit & registering', url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/registering/' },
        ],
      },
      {
        id: 'visa-documents',
        title: 'Gather your application documents',
        description:
          'Typically needed: passport, biometric photo, Anmeldung certificate, proof of health insurance, proof of financial resources (blocked account or scholarship letter), and your university enrollment certificate.',
        links: [
          { label: 'Residence permit for international students', url: 'https://www.germany-visa.org/immigration/residence-permit/residence-permit-international-students-germany/' },
        ],
      },
      {
        id: 'visa-fee',
        title: 'Pay the residence permit fee',
        description: 'Budget roughly €100–110, usually paid by card at the appointment itself.',
        links: [],
      },
      {
        id: 'visa-card',
        title: 'Track your eAT card delivery',
        description:
          'Your residence permit is issued as an electronic card (eAT) and typically arrives by post four to six weeks after your appointment. Keep your temporary Fiktionsbescheinigung with you until it does.',
        links: [],
      },
    ],
  },
  {
    id: 'university',
    title: 'University Enrollment',
    subtitle: 'Immatriculation, student ID',
    icon: '🎓',
    color: 'accent',
    items: [
      {
        id: 'uni-immatriculation',
        title: 'Complete your Immatrikulation',
        tag: 'soon',
        tagLabel: 'Deadline set by your university',
        description:
          "Finalize enrollment with your university's International Office or Studierendensekretariat — usually requires your admission letter, health insurance confirmation, and proof of the semester contribution payment.",
        links: [{ label: 'DAAD — Studying in Germany', url: 'https://www.daad.de/en/studying-in-germany/' }],
      },
      {
        id: 'uni-semesterbeitrag',
        title: 'Pay the semester contribution (Semesterbeitrag)',
        description:
          'This mandatory fee (often €150–350) funds student services and, at many universities, includes your semester transit ticket.',
        links: [],
      },
      {
        id: 'uni-id',
        title: 'Collect your student ID & activate your university email',
        description:
          'Your student card doubles as a library card and often your semester ticket. Activate your university email and portal login early — most official communication goes there, not your personal inbox.',
        links: [],
      },
      {
        id: 'uni-buddy',
        title: "Find your International Office / buddy programme",
        description:
          'Most universities run orientation weeks and a buddy programme pairing you with a local or senior student — a fast way to get real answers about your specific campus.',
        links: [],
      },
    ],
  },
  {
    id: 'banking',
    title: 'Banking & Money',
    subtitle: 'Blocked account, Steuer-ID',
    icon: '🏦',
    color: 'gold',
    items: [
      {
        id: 'banking-unblock',
        title: 'Unblock your blocked account (Sperrkonto)',
        tag: 'soon',
        tagLabel: 'Needs your Anmeldung certificate first',
        description:
          'Once you have your Meldebescheinigung, upload it to your blocked-account provider so they release your monthly allowance into an account you can actually spend from.',
        links: [{ label: 'Expatrio — Blocked account', url: 'https://www.expatrio.com' }],
      },
      {
        id: 'banking-account',
        title: 'Open an everyday bank account',
        description:
          'Sparkasse and Deutsche Bank have branches everywhere; N26 and DKB let you open an account fully online with just your passport and Anmeldung.',
        links: [
          { label: 'Deutsche Bank', url: 'https://www.deutsche-bank.de' },
          { label: 'N26', url: 'https://n26.com' },
        ],
      },
      {
        id: 'banking-steuerid',
        title: 'Watch for your Steuer-ID letter',
        description:
          'Your tax identification number is generated automatically and mailed to your registered address two to four weeks after Anmeldung. Keep it safe — any paid work, from a Minijob to an internship, requires it.',
        links: [],
      },
      {
        id: 'banking-sepa',
        title: 'Set up SEPA direct debit for recurring payments',
        description:
          'Landlords, insurers, and phone providers in Germany typically collect payment via direct debit (Lastschrift) rather than manual transfer — set this up once your account is active.',
        links: [],
      },
    ],
  },
  {
    id: 'health',
    title: 'Health Insurance',
    subtitle: 'Public vs. private, Hausarzt',
    icon: '🩺',
    color: 'success',
    items: [
      {
        id: 'health-choose',
        title: 'Choose public or private insurance',
        tag: 'urgent',
        tagLabel: 'Required before you can enroll',
        description:
          'Most students under 30 (or within their first 14 semesters) must take public insurance (gesetzliche Krankenversicherung); it costs a fixed rate regardless of health and is required for university enrollment.',
        links: [{ label: 'DAAD — Health insurance', url: 'https://www.daad.de/en/study-and-research-in-germany/plan-your-studies/health-insurance/' }],
      },
      {
        id: 'health-provider',
        title: 'Pick a provider and get your confirmation letter',
        description:
          "TK, AOK, and Barmer are the three providers most students use — legally identical coverage, so pick based on app quality and English-language support. You'll need their confirmation letter to enroll.",
        links: [
          { label: 'TK — Techniker Krankenkasse', url: 'https://www.tk.de' },
          { label: 'AOK', url: 'https://www.aok.de' },
        ],
      },
      {
        id: 'health-hausarzt',
        title: 'Register with a Hausarzt (GP)',
        description:
          'A local general practitioner becomes your first point of contact for non-emergency care and referrals to specialists.',
        links: [],
      },
    ],
  },
  {
    id: 'housing',
    title: 'Housing',
    subtitle: 'Nebenkosten, WG basics',
    icon: '🏠',
    color: 'accent',
    items: [
      {
        id: 'housing-wohnungsgeber',
        title: 'Get your Wohnungsgeberbestätigung',
        description:
          "Your landlord must give you this signed confirmation of move-in — it's a legal requirement for Anmeldung, not optional paperwork.",
        links: [],
      },
      {
        id: 'housing-nebenkosten',
        title: 'Understand your Nebenkosten',
        description:
          'On top of rent (Kaltmiete), you’ll pay monthly utility advances (Nebenkosten) for heating, water, and building costs, reconciled once a year against actual usage.',
        links: [],
      },
      {
        id: 'housing-wg',
        title: 'Consider a WG (shared flat)',
        description:
          'Wohngemeinschaften are the norm for students — often cheaper than a studio and a fast way to build a social circle. WG-Gesucht is the most widely used listing site.',
        links: [{ label: 'WG-Gesucht', url: 'https://www.wg-gesucht.de' }],
      },
    ],
  },
  {
    id: 'transport',
    title: 'Transport',
    subtitle: 'Semesterticket, Deutschlandticket',
    icon: '🚋',
    color: 'gold',
    items: [
      {
        id: 'transport-semesterticket',
        title: 'Check if your Semesterticket is included',
        description:
          'Many German universities bundle a Deutschlandsemesterticket into the mandatory semester contribution, giving you nationwide local and regional transit for the whole term.',
        links: [{ label: 'VRR — Germany Semester Ticket explainer', url: 'https://www.vrr.de/en/tickets-fares/germany-semester-ticket/' }],
      },
      {
        id: 'transport-deutschlandticket',
        title: 'Get the Deutschlandticket if it’s not included',
        description:
          'If your university doesn’t bundle a semester ticket, the standard Deutschlandticket covers local and regional transport nationwide for a flat monthly price, often discounted for students.',
        links: [{ label: 'Deutsche Bahn — Deutschlandticket', url: 'https://www.bahn.de/angebot/deutschlandticket' }],
      },
      {
        id: 'transport-bahncard',
        title: 'Consider a Bahncard for long-distance trips',
        description:
          'A Bahncard 25 or 50 discounts long-distance ICE/IC tickets — worth it if you’ll travel between cities regularly.',
        links: [{ label: 'Deutsche Bahn — Bahncard', url: 'https://www.bahn.de/angebot/bahncard' }],
      },
    ],
  },
  {
    id: 'work',
    title: 'Work & Income Rules',
    subtitle: '140/280-day limit, Minijob',
    icon: '💼',
    color: 'warn',
    items: [
      {
        id: 'work-daylimit',
        title: 'Know your part-time work day limit',
        description:
          'As of 2026, non-EU students can work up to 140 full days or 280 half days per year without a separate work permit (a half day is up to 4 hours). EU/EEA students face no such limit. Confirm the current figure with your Ausländerbehörde, as thresholds are periodically revised.',
        links: [{ label: 'Federal Employment Agency', url: 'https://www.arbeitsagentur.de' }],
      },
      {
        id: 'work-minijob',
        title: 'Understand Minijob basics',
        description: 'Minijobs (income-capped, currently around €556/month) are tax- and largely social-security-free — a common way for students to earn extra income legally.',
        links: [],
      },
      {
        id: 'work-permit-addon',
        title: 'Check if you need a work permit add-on',
        description:
          'Some residence permits require a separate note from the Ausländerbehörde before you can start a Minijob or working-student (Werkstudent) role — confirm before your first day.',
        links: [],
      },
    ],
  },
  {
    id: 'language',
    title: 'Language & Community',
    subtitle: 'Buddy programs, VHS courses',
    icon: '🗣️',
    color: 'success',
    items: [
      {
        id: 'language-course',
        title: 'Enroll in a German course',
        description:
          'Volkshochschulen (VHS) offer affordable evening courses in every city; many universities also run intensive pre-semester courses through their Studienkolleg or language center.',
        links: [{ label: 'VHS — find a course near you', url: 'https://www.vhs.de' }],
      },
      {
        id: 'language-events',
        title: "Join your university's International Office events",
        description: 'Orientation weeks, welcome dinners, and city tours are usually free and the fastest way to meet other international students.',
        links: [],
      },
      {
        id: 'language-tandem',
        title: 'Find a Tandem partner',
        description: 'Language exchange (Tandem) pairs you with a German speaker learning your language — informal, free, and great for everyday vocabulary.',
        links: [{ label: 'Tandem Partners', url: 'https://www.tandempartners.org' }],
      },
    ],
  },
  {
    id: 'safety',
    title: 'Safety & Emergencies',
    subtitle: 'Numbers, doctor registration',
    icon: '🚨',
    color: 'warn',
    items: [
      {
        id: 'safety-numbers',
        title: 'Save the national emergency numbers',
        description: '112 reaches fire and ambulance services anywhere in the EU, free of charge; 110 reaches the police. Both operate 24/7 and usually have English-speaking staff in cities.',
        links: [],
      },
      {
        id: 'safety-embassy',
        title: 'Register with your embassy (optional)',
        description: 'Many countries offer voluntary registration for citizens abroad, making it easier for your embassy to reach you in an emergency or crisis.',
        links: [{ label: 'Federal Foreign Office — foreign missions', url: 'https://www.germany.info' }],
      },
      {
        id: 'safety-pharmacy',
        title: 'Know your nearest hospital and pharmacy',
        description: 'Apotheken (pharmacies, marked with a red "A") handle most everyday medical needs and can direct you to a doctor or hospital if needed.',
        links: [],
      },
    ],
  },
  {
    id: 'apps',
    title: 'Handy Apps & Extras',
    subtitle: 'Transit, food, banking apps',
    icon: '📱',
    color: 'accent',
    items: [
      {
        id: 'apps-db',
        title: 'DB Navigator',
        description: 'Trains and most regional/local transit tickets in one app — search, book, and show your ticket from your phone.',
        links: [],
      },
      {
        id: 'apps-toogoodtogo',
        title: 'Too Good To Go',
        description: 'Rescue unsold food from nearby bakeries, cafés, and supermarkets at a steep discount — popular with students on a budget.',
        links: [],
      },
      {
        id: 'apps-banking',
        title: "Your bank's app",
        description: 'N26, DKB, and Sparkasse all have solid mobile apps for everyday transfers, direct debits, and card management.',
        links: [],
      },
      {
        id: 'apps-translate',
        title: 'A translation app',
        description: 'Camera-mode translation makes short work of official letters written in dense bureaucratic German.',
        links: [],
      },
    ],
  },
];

export function getAllItemIds(): string[] {
  return checklistData.flatMap((category) => category.items.map((item) => item.id));
}

export function getCategoryById(id: string): ChecklistCategory | undefined {
  return checklistData.find((category) => category.id === id);
}
