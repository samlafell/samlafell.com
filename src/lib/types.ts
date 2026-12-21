export interface Profile {
  name: string;
  role: string;
  /** Hero paragraph. `{blog}` is replaced with a link to the blog. */
  lede: string;
  location: string;
  resumeUrl: string;
}

export interface Link {
  label: string;
  url: string;
}

export interface Strength {
  title: string;
  body: string;
}

export interface Achievement {
  description: string;
  metric?: string;
}

export interface Experience {
  company: string;
  companyUrl?: string;
  role: string;
  /** YYYY-MM */
  startDate: string;
  /** YYYY-MM; omitted = current role */
  endDate?: string;
  location?: string;
  /** One line shown on the page */
  summary: string;
  /** Full résumé bullets, kept for reference and future detail views */
  achievements: Achievement[];
  techStack?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  /** YYYY-MM */
  dateObtained: string;
  /** YYYY-MM */
  expirationDate?: string;
  credentialUrl: string;
}

export interface Project {
  title: string;
  kind: string;
  description: string;
  dates: string;
  link?: Link;
}

export interface Article {
  title: string;
  url: string;
  /** YYYY-MM-DD */
  publishedDate: string;
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}

export interface SiteContent {
  profile: Profile;
  blog: {
    name: string;
    url: string;
    feedUrl: string;
    subscribeUrl: string;
  };
  strengths: Strength[];
  tools: string[];
  experience: Experience[];
  certifications: Certification[];
  projects: Project[];
  /** Fallback when the blog feed can't be fetched at build time */
  articles: Article[];
  education: Education[];
  languages: string[];
  contact: {
    email: string;
    blurb: string;
    links: Link[];
  };
}
