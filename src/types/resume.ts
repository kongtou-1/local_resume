export type TemplateId = 'minimal' | 'standard';

export interface BasicInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  avatar: string;
  summary: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  major: string;
  startDate: string;
  endDate: string;
  location: string;
  highlights: string[];
}

export interface WorkItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  achievements: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  period: string;
  link: string;
  description: string;
  highlights: string[];
}

export interface ResearchItem {
  id: string;
  name: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  name: string;
  items: string[];
}

export interface ResumeData {
  schemaVersion: number;
  templateId: TemplateId;
  basics: BasicInfo;
  educations: EducationItem[];
  works: WorkItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  researches: ResearchItem[];
}
