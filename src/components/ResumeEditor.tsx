import type { ReactNode } from 'react';
import type {
  BasicInfo,
  EducationItem,
  ProjectItem,
  ResearchItem,
  ResumeData,
  SkillGroup,
  WorkItem,
} from '../types/resume';

interface ResumeEditorProps {
  resume: ResumeData;
  onChange: (nextResume: ResumeData) => void;
}

type CollectionKey = 'educations' | 'works' | 'projects' | 'skills' | 'researches';

type CollectionItem =
  | EducationItem
  | WorkItem
  | ProjectItem
  | SkillGroup
  | ResearchItem;

function createId(prefix: string) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }

  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="editor-card">
      <div className="editor-card-head">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <textarea
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function ItemActions({
  onMoveUp,
  onMoveDown,
  onDelete,
}: {
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="item-actions">
      <button type="button" onClick={onMoveUp}>
        上移
      </button>
      <button type="button" onClick={onMoveDown}>
        下移
      </button>
      <button type="button" className="danger" onClick={onDelete}>
        删除
      </button>
    </div>
  );
}

const splitLines = (value: string) =>
  value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);

const joinLines = (value: string[]) => value.join('\n');
const joinWithComma = (value: string[]) => value.join(', ');
const splitByComma = (value: string) =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export function ResumeEditor({ resume, onChange }: ResumeEditorProps) {
  const updateBasics = <K extends keyof BasicInfo>(key: K, value: BasicInfo[K]) => {
    onChange({
      ...resume,
      basics: {
        ...resume.basics,
        [key]: value,
      },
    });
  };

  const replaceItem = <K extends CollectionKey>(
    key: K,
    index: number,
    updater: (current: ResumeData[K][number]) => ResumeData[K][number],
  ) => {
    const nextItems = [...resume[key]] as ResumeData[K];
    nextItems[index] = updater(nextItems[index]);
    onChange({
      ...resume,
      [key]: nextItems,
    });
  };

  const moveItem = (key: CollectionKey, index: number, direction: -1 | 1) => {
    const items = [...resume[key]] as ResumeData[CollectionKey];
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= items.length) {
      return;
    }

    [items[index], items[targetIndex]] = [items[targetIndex], items[index]];
    onChange({
      ...resume,
      [key]: items,
    });
  };

  const deleteItem = (key: CollectionKey, id: string) => {
    const nextItems = resume[key].filter((item) => item.id !== id) as ResumeData[CollectionKey];
    onChange({
      ...resume,
      [key]: nextItems,
    });
  };

  const appendItem = (key: CollectionKey, item: CollectionItem) => {
    const nextItems = [...resume[key], item] as ResumeData[CollectionKey];
    onChange({
      ...resume,
      [key]: nextItems,
    });
  };

  return (
    <div className="editor-scroll">
      <SectionCard title="基本信息" description="这些内容会展示在简历顶部。">
        <div className="form-grid">
          <Field label="姓名" value={resume.basics.fullName} onChange={(value) => updateBasics('fullName', value)} />
          <Field label="求职方向" value={resume.basics.title} onChange={(value) => updateBasics('title', value)} />
          <Field label="邮箱" value={resume.basics.email} onChange={(value) => updateBasics('email', value)} />
          <Field label="电话" value={resume.basics.phone} onChange={(value) => updateBasics('phone', value)} />
          <Field label="所在地" value={resume.basics.location} onChange={(value) => updateBasics('location', value)} />
          <Field label="个人网站" value={resume.basics.website} onChange={(value) => updateBasics('website', value)} />
          <Field label="GitHub" value={resume.basics.github} onChange={(value) => updateBasics('github', value)} />
          <Field label="头像 URL" value={resume.basics.avatar} onChange={(value) => updateBasics('avatar', value)} />
        </div>
        <TextareaField
          label="个人简介"
          value={resume.basics.summary}
          placeholder="用 2-4 句话概括你的经验、方向和亮点。"
          onChange={(value) => updateBasics('summary', value)}
        />
      </SectionCard>

      <SectionCard title="教育背景" description="学校、城市保持在同一行展示。">
        <div className="stack-list">
          {resume.educations.map((education, index) => (
            <article key={education.id} className="editor-item">
              <div className="item-title-row">
                <h3>{education.school || `教育背景 ${index + 1}`}</h3>
                <ItemActions
                  onMoveUp={() => moveItem('educations', index, -1)}
                  onMoveDown={() => moveItem('educations', index, 1)}
                  onDelete={() => deleteItem('educations', education.id)}
                />
              </div>
              <div className="form-grid">
                <Field label="学校" value={education.school} onChange={(value) => replaceItem('educations', index, (current) => ({ ...current, school: value }))} />
                <Field label="城市" value={education.location} onChange={(value) => replaceItem('educations', index, (current) => ({ ...current, location: value }))} />
                <Field label="学历" value={education.degree} onChange={(value) => replaceItem('educations', index, (current) => ({ ...current, degree: value }))} />
                <Field label="专业" value={education.major} onChange={(value) => replaceItem('educations', index, (current) => ({ ...current, major: value }))} />
                <Field label="开始时间" value={education.startDate} onChange={(value) => replaceItem('educations', index, (current) => ({ ...current, startDate: value }))} />
                <Field label="结束时间" value={education.endDate} onChange={(value) => replaceItem('educations', index, (current) => ({ ...current, endDate: value }))} />
              </div>
              <TextareaField
                label="亮点说明（每行一条）"
                value={joinLines(education.highlights)}
                onChange={(value) => replaceItem('educations', index, (current) => ({ ...current, highlights: splitLines(value) }))}
              />
            </article>
          ))}
        </div>
        <button
          type="button"
          className="ghost-button"
          onClick={() => appendItem('educations', {
            id: createId('edu'),
            school: '',
            degree: '',
            major: '',
            startDate: '',
            endDate: '',
            location: '',
            highlights: [],
          })}
        >
          新增教育背景
        </button>
      </SectionCard>

      <SectionCard title="实习 / 工作经历" description="职位和城市会与公司名放在同一行展示。">
        <div className="stack-list">
          {resume.works.map((work, index) => (
            <article key={work.id} className="editor-item">
              <div className="item-title-row">
                <h3>{work.company || `工作经历 ${index + 1}`}</h3>
                <ItemActions
                  onMoveUp={() => moveItem('works', index, -1)}
                  onMoveDown={() => moveItem('works', index, 1)}
                  onDelete={() => deleteItem('works', work.id)}
                />
              </div>
              <div className="form-grid">
                <Field label="公司" value={work.company} onChange={(value) => replaceItem('works', index, (current) => ({ ...current, company: value }))} />
                <Field label="职位" value={work.role} onChange={(value) => replaceItem('works', index, (current) => ({ ...current, role: value }))} />
                <Field label="城市" value={work.location} onChange={(value) => replaceItem('works', index, (current) => ({ ...current, location: value }))} />
                <Field label="开始时间" value={work.startDate} onChange={(value) => replaceItem('works', index, (current) => ({ ...current, startDate: value }))} />
                <Field label="结束时间" value={work.endDate} onChange={(value) => replaceItem('works', index, (current) => ({ ...current, endDate: value }))} />
              </div>
              <TextareaField
                label="经历描述（每行一条）"
                value={joinLines(work.achievements)}
                onChange={(value) => replaceItem('works', index, (current) => ({ ...current, achievements: splitLines(value) }))}
              />
            </article>
          ))}
        </div>
        <button
          type="button"
          className="ghost-button"
          onClick={() => appendItem('works', {
            id: createId('work'),
            company: '',
            role: '',
            startDate: '',
            endDate: '',
            location: '',
            achievements: [],
          })}
        >
          新增实习 / 工作经历
        </button>
      </SectionCard>

      <SectionCard title="项目经历" description="角色不再单独占一行。">
        <div className="stack-list">
          {resume.projects.map((project, index) => (
            <article key={project.id} className="editor-item">
              <div className="item-title-row">
                <h3>{project.name || `项目经历 ${index + 1}`}</h3>
                <ItemActions
                  onMoveUp={() => moveItem('projects', index, -1)}
                  onMoveDown={() => moveItem('projects', index, 1)}
                  onDelete={() => deleteItem('projects', project.id)}
                />
              </div>
              <div className="form-grid">
                <Field label="项目名称" value={project.name} onChange={(value) => replaceItem('projects', index, (current) => ({ ...current, name: value }))} />
                <Field label="角色" value={project.role} onChange={(value) => replaceItem('projects', index, (current) => ({ ...current, role: value }))} />
                <Field label="时间段" value={project.period} onChange={(value) => replaceItem('projects', index, (current) => ({ ...current, period: value }))} />
                <Field label="项目链接" value={project.link} onChange={(value) => replaceItem('projects', index, (current) => ({ ...current, link: value }))} />
              </div>
              <TextareaField label="项目简介" value={project.description} onChange={(value) => replaceItem('projects', index, (current) => ({ ...current, description: value }))} />
              <TextareaField
                label="亮点说明（每行一条）"
                value={joinLines(project.highlights)}
                onChange={(value) => replaceItem('projects', index, (current) => ({ ...current, highlights: splitLines(value) }))}
              />
            </article>
          ))}
        </div>
        <button
          type="button"
          className="ghost-button"
          onClick={() => appendItem('projects', {
            id: createId('project'),
            name: '',
            role: '',
            period: '',
            link: '',
            description: '',
            highlights: [],
          })}
        >
          新增项目经历
        </button>
      </SectionCard>

      <SectionCard title="专业技能" description="同组技能使用英文逗号分隔。">
        <div className="stack-list">
          {resume.skills.map((skill, index) => (
            <article key={skill.id} className="editor-item">
              <div className="item-title-row">
                <h3>{skill.name || `技能分组 ${index + 1}`}</h3>
                <ItemActions
                  onMoveUp={() => moveItem('skills', index, -1)}
                  onMoveDown={() => moveItem('skills', index, 1)}
                  onDelete={() => deleteItem('skills', skill.id)}
                />
              </div>
              <div className="form-grid single">
                <Field label="分组名称" value={skill.name} onChange={(value) => replaceItem('skills', index, (current) => ({ ...current, name: value }))} />
              </div>
              <TextareaField
                label="技能列表（使用英文逗号分隔）"
                value={joinWithComma(skill.items)}
                onChange={(value) => replaceItem('skills', index, (current) => ({ ...current, items: splitByComma(value) }))}
              />
            </article>
          ))}
        </div>
        <button
          type="button"
          className="ghost-button"
          onClick={() => appendItem('skills', {
            id: createId('skill'),
            name: '',
            items: [],
          })}
        >
          新增技能分组
        </button>
      </SectionCard>

      <SectionCard title="科研经历" description="用于展示课题、论文、实验室或研究型项目经历。">
        <div className="stack-list">
          {resume.researches.map((research, index) => (
            <article key={research.id} className="editor-item">
              <div className="item-title-row">
                <h3>{research.name || `科研经历 ${index + 1}`}</h3>
                <ItemActions
                  onMoveUp={() => moveItem('researches', index, -1)}
                  onMoveDown={() => moveItem('researches', index, 1)}
                  onDelete={() => deleteItem('researches', research.id)}
                />
              </div>
              <div className="form-grid">
                <Field label="课题 / 方向名称" value={research.name} onChange={(value) => replaceItem('researches', index, (current) => ({ ...current, name: value }))} />
                <Field label="角色" value={research.role} onChange={(value) => replaceItem('researches', index, (current) => ({ ...current, role: value }))} />
                <Field label="时间段" value={research.period} onChange={(value) => replaceItem('researches', index, (current) => ({ ...current, period: value }))} />
              </div>
              <TextareaField label="简介" value={research.description} onChange={(value) => replaceItem('researches', index, (current) => ({ ...current, description: value }))} />
              <TextareaField
                label="亮点说明（每行一条）"
                value={joinLines(research.highlights)}
                onChange={(value) => replaceItem('researches', index, (current) => ({ ...current, highlights: splitLines(value) }))}
              />
            </article>
          ))}
        </div>
        <button
          type="button"
          className="ghost-button"
          onClick={() => appendItem('researches', {
            id: createId('research'),
            name: '',
            role: '',
            period: '',
            description: '',
            highlights: [],
          })}
        >
          新增科研经历
        </button>
      </SectionCard>
    </div>
  );
}

