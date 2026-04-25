import { defaultResumeData } from '../data/defaultResume';
import type {
  BasicInfo,
  EducationItem,
  ProjectItem,
  ResearchItem,
  ResumeData,
  SkillGroup,
  TemplateId,
  WorkItem,
} from '../types/resume';

export const STORAGE_KEY = 'resume_web_v1_data';
const TEMPLATE_IDS: TemplateId[] = ['minimal', 'standard'];

const cloneDefaultResume = (): ResumeData =>
  JSON.parse(JSON.stringify(defaultResumeData)) as ResumeData;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const asString = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value : fallback;

const asStringArray = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];

const asTemplateId = (value: unknown): TemplateId =>
  typeof value === 'string' && TEMPLATE_IDS.includes(value as TemplateId)
    ? (value as TemplateId)
    : defaultResumeData.templateId;

const readBasics = (value: unknown): BasicInfo => {
  const fallback = defaultResumeData.basics;
  if (!isRecord(value)) {
    return { ...fallback };
  }

  return {
    fullName: asString(value.fullName, fallback.fullName),
    title: asString(value.title, fallback.title),
    email: asString(value.email, fallback.email),
    phone: asString(value.phone, fallback.phone),
    location: asString(value.location, fallback.location),
    website: asString(value.website, fallback.website),
    github: asString(value.github, fallback.github),
    avatar: asString(value.avatar, fallback.avatar),
    summary: asString(value.summary, fallback.summary),
  };
};

const readEducation = (value: unknown, index: number): EducationItem => {
  const fallback = defaultResumeData.educations[0];
  if (!isRecord(value)) {
    return { ...fallback, id: `edu-import-${index}` };
  }

  return {
    id: asString(value.id, `edu-import-${index}`),
    school: asString(value.school),
    degree: asString(value.degree),
    major: asString(value.major),
    startDate: asString(value.startDate),
    endDate: asString(value.endDate),
    location: asString(value.location),
    highlights: asStringArray(value.highlights),
  };
};

const readWork = (value: unknown, index: number): WorkItem => {
  if (!isRecord(value)) {
    return {
      id: `work-import-${index}`,
      company: '',
      role: '',
      startDate: '',
      endDate: '',
      location: '',
      achievements: [],
    };
  }

  return {
    id: asString(value.id, `work-import-${index}`),
    company: asString(value.company),
    role: asString(value.role),
    startDate: asString(value.startDate),
    endDate: asString(value.endDate),
    location: asString(value.location),
    achievements: asStringArray(value.achievements),
  };
};

const readProject = (value: unknown, index: number): ProjectItem => {
  if (!isRecord(value)) {
    return {
      id: `project-import-${index}`,
      name: '',
      role: '',
      period: '',
      link: '',
      description: '',
      highlights: [],
    };
  }

  return {
    id: asString(value.id, `project-import-${index}`),
    name: asString(value.name),
    role: asString(value.role),
    period: asString(value.period),
    link: asString(value.link),
    description: asString(value.description),
    highlights: asStringArray(value.highlights),
  };
};

const readResearch = (value: unknown, index: number): ResearchItem => {
  if (!isRecord(value)) {
    return {
      id: `research-import-${index}`,
      name: '',
      role: '',
      period: '',
      description: '',
      highlights: [],
    };
  }

  return {
    id: asString(value.id, `research-import-${index}`),
    name: asString(value.name),
    role: asString(value.role),
    period: asString(value.period),
    description: asString(value.description),
    highlights: asStringArray(value.highlights),
  };
};

const readSkillGroup = (value: unknown, index: number): SkillGroup => {
  if (!isRecord(value)) {
    return {
      id: `skill-import-${index}`,
      name: '',
      items: [],
    };
  }

  return {
    id: asString(value.id, `skill-import-${index}`),
    name: asString(value.name),
    items: asStringArray(value.items),
  };
};

export const sanitizeResumeData = (raw: unknown): ResumeData => {
  if (!isRecord(raw)) {
    throw new Error('简历数据格式不正确。');
  }

  const fallback = cloneDefaultResume();

  return {
    schemaVersion:
      typeof raw.schemaVersion === 'number' ? raw.schemaVersion : fallback.schemaVersion,
    templateId: asTemplateId(raw.templateId),
    basics: readBasics(raw.basics),
    educations: Array.isArray(raw.educations)
      ? raw.educations.map(readEducation)
      : fallback.educations,
    works: Array.isArray(raw.works)
      ? raw.works.map(readWork)
      : fallback.works,
    projects: Array.isArray(raw.projects)
      ? raw.projects.map(readProject)
      : fallback.projects,
    skills: Array.isArray(raw.skills)
      ? raw.skills.map(readSkillGroup)
      : fallback.skills,
    researches: Array.isArray(raw.researches)
      ? raw.researches.map(readResearch)
      : fallback.researches,
  };
};

export const loadResume = (): ResumeData => {
  if (typeof window === 'undefined') {
    return cloneDefaultResume();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fallback = cloneDefaultResume();
      saveResume(fallback);
      return fallback;
    }

    return sanitizeResumeData(JSON.parse(raw));
  } catch {
    return cloneDefaultResume();
  }
};

export const saveResume = (data: ResumeData): void => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const exportResumeJson = (data: ResumeData): void => {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `resume-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
};

export const importResumeJson = async (file: File): Promise<ResumeData> => {
  const text = await file.text();
  const parsed = JSON.parse(text) as unknown;
  return sanitizeResumeData(parsed);
};

export const printResume = (): void => {
  window.print();
};
