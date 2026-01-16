
export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  location: string;
  graduationDate: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Hard' | 'Soft' | 'Language';
}

export interface CVData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    summary: string;
    dob?: string;
    gender?: string;
    height?: string;
    reach?: string;
    photo?: string;
    tattoos?: 'None' | 'Visible' | 'Non-visible';
    nationality?: string;
  };
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: { name: string; proficiency: string }[];
}
