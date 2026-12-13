export type PageRoute = 'home' | 'cv' | 'conferences';

export interface SearchEntry {
  title: string;
  section: string;
  page: PageRoute;
  anchor?: string;
  keywords: string;
}

export interface ConferenceRow {
  conf: string;
  scholarUrl: string;
  approxDl: string;
  years: Record<string, { label: string; url?: string; dl?: string } | undefined>;
}

export const PROFILE = {
  name: 'Sudhir Gunnam',
  role: 'Cyber Security Enthusiast · B.Tech IT',
  affiliation:
    'Department of Information Technology, DVR & Dr. HS MIC College, Andhra Pradesh, India',
  roleSub: 'SIEM Monitoring · Vulnerability Assessment · Red Teaming & Pentesting',
  emailDisplay: 'gunnamsudhir5 (at) gmail.com',
  emailHref: 'mailto:gunnamsudhir5@gmail.com',
  phoneDisplay: '+91 8919882181',
  githubUrl: 'https://github.com/sudhir734',
  linkedinUrl: 'https://in.linkedin.com/in/sudhirgunnam',
  resumePdf: './Sudhir_Gunnam_Resume.pdf',
  lastUpdated: '2026-12-13',
};

export const FEATURED_WORK = [
  {
    authors: 'S. Gunnam',
    title: 'GraphGuard AI: Domain and IP Connection Investigation Tool',
    venue: 'Python, FastAPI & FalkorDB Security Project',
    date: '2026',
    tier: '(Featured)',
    links: [{ label: 'GitHub', url: 'https://github.com/sudhir734' }],
  },
  {
    authors: 'S. Gunnam',
    title: 'Secure File Transfer Monitor: Azure VM, NSG Rules & Defender for Cloud Endpoint Monitoring',
    venue: 'Cloud & Endpoint Security Lab',
    date: '2026',
    tier: '(Featured)',
    links: [
      { label: 'Codes', url: 'https://github.com/sudhir734/Secure-file-transfer-monitor' },
    ],
  },
  {
    authors: 'S. Gunnam',
    title: 'OWASP Top 10 Lab Series: Simulation and Mitigation of XSS, SQLi, and Broken Authentication',
    venue: 'Burp Suite & DVWA Security Labs',
    date: '2025–2026',
    tier: '',
    links: [],
  },
  {
    authors: 'S. Gunnam',
    title: 'SentinelShield: Web Intrusion Detection and Threat Mitigation Engine',
    venue: 'Security Engineering Project',
    date: '2025–2026',
    tier: '',
    links: [{ label: 'Codes', url: 'https://github.com/sudhir734/SentinelShield' }],
  },
];

export const CONFERENCE_ROWS: ConferenceRow[] = [
  {
    conf: 'ACM CCS (T1)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=%22ACM+Symposium+on+Computer+and+Communications+Security%22',
    approxDl: 'Jan, Apr',
    years: {
      '2027': { label: 'Oct 11-15, Atlanta', url: 'https://www.sigsac.org/ccs/CCS2027/' },
      '2026': {
        label: 'Nov 15-19, The Hague, Netherlands',
        url: 'https://www.sigsac.org/ccs/CCS2026/',
        dl: 'DL: Jan 14, Apr 29',
      },
      '2025': { label: 'Oct 13-17, Taipei, Taiwan', url: 'https://www.sigsac.org/ccs/CCS2025/' },
      '2024': { label: 'Oct 14-18, Salt Lake City', url: 'https://www.sigsac.org/ccs/CCS2024/' },
    },
  },
  {
    conf: 'NDSS (T1)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=Network+and+Distributed+System+Security+Symposium',
    approxDl: 'May, Aug',
    years: {
      '2027': {
        label: 'Mar 22-26, Seoul, Korea',
        url: 'https://www.ndss-symposium.org/ndss2027/',
        dl: 'DL: May 6, Aug 19',
      },
      '2026': { label: 'Feb 23-27, San Diego', url: 'https://www.ndss-symposium.org/ndss2026/' },
      '2025': { label: 'Feb 23-28, San Diego', url: 'https://www.ndss-symposium.org/ndss2025/' },
      '2024': { label: 'Feb 26-Mar 1, San Diego', url: 'https://www.ndss-symposium.org/ndss2024/' },
    },
  },
  {
    conf: 'IEEE S&P (T1)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=%22IEEE+Symposium+on+Security+and+Privacy%22',
    approxDl: 'Jun, Nov',
    years: {
      '2027': {
        label: 'May 17-20, Montreal, Canada',
        url: 'https://sp2027.ieee-security.org/',
        dl: 'DL: Jun 11, Nov 17',
      },
      '2026': { label: 'May 18-21, San Francisco', url: 'https://sp2026.ieee-security.org/' },
      '2025': { label: 'May 12-14, San Francisco, CA', url: 'https://sp2025.ieee-security.org/' },
      '2024': { label: 'May 20-22, San Francisco', url: 'https://sp2024.ieee-security.org/' },
    },
  },
  {
    conf: 'USENIX Security (T1)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=USENIX+Security+Symposium',
    approxDl: 'Sep, Jan',
    years: {
      '2027': { label: 'Aug, Anaheim', url: 'https://www.usenix.org/conferences' },
      '2026': {
        label: 'Aug 12-14, Baltimore, MD',
        url: 'https://www.usenix.org/conference/usenixsecurity26',
      },
      '2025': {
        label: 'Aug 13-15, Seattle, WA',
        url: 'https://www.usenix.org/conference/usenixsecurity25',
      },
      '2024': {
        label: 'Aug 14-16, Philadelphia, PA',
        url: 'https://www.usenix.org/conference/usenixsecurity24',
      },
    },
  },
  {
    conf: 'ESORICS (T2)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=European+Symposium+on+Research+in+Computer+Security',
    approxDl: 'Jan, Apr',
    years: {
      '2026': {
        label: 'Sep 14-18, Rome, Italy',
        url: 'https://sites.google.com/di.uniroma1.it/esorics2026/',
        dl: 'DL: Jan 9, Apr 21',
      },
      '2025': { label: 'Sep 22-26, Toulouse, France', url: 'https://esorics2025.sciencesconf.org/' },
      '2024': { label: 'Sep 16-20, Bydgoszcz, Poland', url: 'https://esorics2024.org/' },
    },
  },
  {
    conf: 'IEEE CSF (T2)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=IEEE+Computer+Security+Foundations+Symposium',
    approxDl: 'Jul, Oct, Jan',
    years: {
      '2027': {
        label: 'Sep 13-17, Tokyo, Japan',
        url: 'https://csf2027.ieee-security.org/',
        dl: 'DL: Aug 3, Oct 15',
      },
      '2026': { label: 'Jul 26-29, Lisbon, Portugal', url: 'https://csf2026.ieee-security.org/' },
      '2025': { label: 'Jun 16-20, Santa Cruz, CA', url: 'https://www.ieee-security.org/TC/CSF2025/' },
      '2024': { label: 'Jul 8-12, Enschede, NL', url: 'https://www.ieee-security.org/TC/CSF2024/' },
    },
  },
  {
    conf: 'ACSAC (T2)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=Annual+Computer+Security+Applications+Conference',
    approxDl: 'May',
    years: {
      '2026': { label: 'Dec, Los Angeles', url: 'https://www.acsac.org/' },
      '2025': { label: 'Dec 8-12, Honolulu, HI', url: 'https://www.acsac.org/2025/' },
      '2024': { label: 'Dec 9-13, Honolulu, HI', url: 'https://www.acsac.org/2024/' },
    },
  },
  {
    conf: 'ISC (T3)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=list_hcore&venue=Vnq3DIsft2YJ.2024',
    approxDl: 'mid. Jun',
    years: {
      '2026': { label: 'Oct 28-30, Rennes, France', url: 'https://isc2026.github.io/', dl: 'DL: Jul 2' },
      '2025': { label: 'Oct 20-22, Seoul, Korea', url: 'https://isc25.skku.edu/', dl: 'DL: Jun 4' },
      '2024': { label: 'Oct 23-25, Arlington, VA', url: 'https://isc24.cs.gmu.edu/', dl: 'DL: Jun 6' },
    },
  },
  {
    conf: 'ICICS (T3)',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=International+Information+and+Communications+Security+Conference',
    approxDl: 'Feb, May',
    years: {
      '2027': { label: 'Oct 27-30, Chengdu, China', url: 'https://icics2027.github.io/ICICS-bot/', dl: 'DL: Feb 28' },
      '2026': { label: 'Oct 27-30, Fukui, Japan', url: 'https://sulab-sever.u-aizu.ac.jp/icics2026/' },
      '2025': { label: 'Oct 29-31, Nanjing, China', url: 'https://www.icics2025.org/' },
      '2024': { label: 'Aug 26-28, Mytilene, Greece', url: 'https://icics2024.aegean.gr/' },
    },
  },
  {
    conf: 'IEEE TrustCom',
    scholarUrl:
      'https://scholar.google.com/citations?hl=en&view_op=search_venues&vq=Trust%2C+Security+and+Privacy+in+Computing+and+Communications',
    approxDl: 'beg. Aug',
    years: {
      '2025': { label: 'Nov 14-17, Guiyang, China', url: 'https://ieee-aiplus-2025.org/', dl: 'DL: Aug 1' },
      '2024': { label: 'Dec 17-21, Sanya, China', url: 'http://ieee-aiplus.org/2024/trustcom/index.php', dl: 'DL: Oct 1' },
    },
  },
];

export const SEARCH_INDEX: SearchEntry[] = [
  {
    title: 'Home — Profile & Focus Areas',
    section: 'Home',
    page: 'home',
    anchor: 'research-topics',
    keywords: 'sudhir gunnam cybersecurity siem splunk arcsight pentesting red teaming',
  },
  {
    title: 'Biography',
    section: 'Home',
    page: 'home',
    anchor: 'biography',
    keywords: 'dvr dr hs mic college btech it unified mentor tryhackme hack the box',
  },
  {
    title: 'Featured Projects & Labs',
    section: 'Home',
    page: 'home',
    anchor: 'featured-publications',
    keywords: 'graphguard ai fastapi falkordb owasp top 10 dvwa burp suite secure file transfer monitor azure',
  },
  {
    title: 'Curriculum Vitae — Work Experience',
    section: 'Full CV',
    page: 'cv',
    anchor: 'experience',
    keywords: 'unified mentor cyber security intern mar 2026 june 2026 siem rules audits',
  },
  {
    title: 'Curriculum Vitae — Education',
    section: 'Full CV',
    page: 'cv',
    anchor: 'education',
    keywords: 'bachelor information technology dvr dr hs mic college impuls jr college',
  },
  {
    title: 'Curriculum Vitae — Projects & Labs',
    section: 'Full CV',
    page: 'cv',
    anchor: 'publications',
    keywords: 'graphguard ai owasp top 10 secure file transfer monitor sentinelshield',
  },
  {
    title: 'Curriculum Vitae — Technical Skills',
    section: 'Full CV',
    page: 'cv',
    anchor: 'skills',
    keywords: 'iso27001 nist cis pci dss splunk arcsight nessus qualys nmap sentinelone crowdstrike defender',
  },
  {
    title: 'Curriculum Vitae — Training & Certifications',
    section: 'Full CV',
    page: 'cv',
    anchor: 'certifications',
    keywords: 'certified ethical hacker comptia security+ cysa+ tryhackme top 5%',
  },
  {
    title: 'Curriculum Vitae — Personal Info & Languages',
    section: 'Full CV',
    page: 'cv',
    anchor: 'personal-info',
    keywords: 'telugu english hindi japanese n5 tamil india availability',
  },
  {
    title: 'Conference Deadlines — Computer Security List',
    section: 'Conference DL',
    page: 'conferences',
    anchor: 'conference-list',
    keywords: 'acm ccs ndss ieee s&p usenix security esorics acsac isc icics trustcom',
  },
];
