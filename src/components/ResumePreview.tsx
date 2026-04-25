import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { ResumeData } from '../types/resume';

interface ResumePreviewProps {
  resume: ResumeData;
}

const PREVIEW_PAGE_WIDTH = 794;
const PREVIEW_PAGE_HEIGHT = 1123;

function compactItems(items: string[]) {
  return items.filter(Boolean);
}

function joinInline(parts: Array<string | undefined>) {
  return parts.filter(Boolean).join(' · ');
}

function HeaderMeta({ resume }: ResumePreviewProps) {
  const primary = [resume.basics.phone, resume.basics.email, resume.basics.location].filter(Boolean);
  const secondary = [resume.basics.website, resume.basics.github].filter(Boolean);

  return (
    <div className="resume-header-meta">
      {primary.length ? (
        <div className="resume-meta-line">
          {primary.map((item) => (
            <span key={item} className="resume-meta-item">
              {item}
            </span>
          ))}
        </div>
      ) : null}
      <div className="resume-meta-line">
        {resume.basics.title ? <span className="resume-meta-item strong">{resume.basics.title}</span> : null}
        {secondary.map((item) => (
          <span key={item} className="resume-meta-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ResumeHeader({
  resume,
  align = 'center',
}: ResumePreviewProps & { align?: 'center' | 'left' }) {
  return (
    <header className={`resume-header resume-header-${align}`}>
      <div>
        <h1 className="resume-name">{resume.basics.fullName || '你的名字'}</h1>
        {resume.basics.summary ? <p className="resume-intro">{resume.basics.summary}</p> : null}
      </div>
      <HeaderMeta resume={resume} />
    </header>
  );
}

function BlueSectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="resume-section-heading">
      <span className="resume-section-label">{children}</span>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  const list = compactItems(items);
  if (!list.length) {
    return null;
  }

  return (
    <ul className="resume-list">
      {list.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
}

function EducationSection({ resume }: ResumePreviewProps) {
  if (!resume.educations.length) {
    return null;
  }

  return (
    <section className="resume-content-section">
      <BlueSectionTitle>教育背景</BlueSectionTitle>
      {resume.educations.map((education) => (
        <article key={education.id} className="resume-entry">
          <div className="education-row">
            <div className="education-left">{education.school || '学校名称'}</div>
            <div className="education-center">{joinInline([education.location, education.degree, education.major])}</div>
            <div className="education-right">{joinInline([education.startDate, education.endDate])}</div>
          </div>
          <BulletList items={education.highlights} />
        </article>
      ))}
    </section>
  );
}

function WorkSection({ resume, title = '实习 / 工作经历' }: ResumePreviewProps & { title?: string }) {
  if (!resume.works.length) {
    return null;
  }

  return (
    <section className="resume-content-section">
      <BlueSectionTitle>{title}</BlueSectionTitle>
      {resume.works.map((work) => (
        <article key={work.id} className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-inline">
              <span className="resume-entry-primary">{work.company || '公司名称'}</span>
              <span className="resume-entry-secondary">{joinInline([work.role, work.location])}</span>
            </div>
            <div className="resume-entry-period">{joinInline([work.startDate, work.endDate])}</div>
          </div>
          <BulletList items={work.achievements} />
        </article>
      ))}
    </section>
  );
}

function ProjectsSection({ resume }: ResumePreviewProps) {
  if (!resume.projects.length) {
    return null;
  }

  return (
    <section className="resume-content-section">
      <BlueSectionTitle>项目经历</BlueSectionTitle>
      {resume.projects.map((project) => (
        <article key={project.id} className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-inline">
              <span className="resume-entry-primary">{project.name || '项目名称'}</span>
              <span className="resume-entry-secondary">{project.role}</span>
            </div>
            <div className="resume-entry-period">{project.period}</div>
          </div>
          <div className="resume-entry-meta meta-wrap">
            {project.link ? <span>{project.link}</span> : null}
            {project.description ? <span>{project.description}</span> : null}
          </div>
          <BulletList items={project.highlights} />
        </article>
      ))}
    </section>
  );
}

function SkillsSection({ resume }: ResumePreviewProps) {
  if (!resume.skills.length) {
    return null;
  }

  return (
    <section className="resume-content-section">
      <BlueSectionTitle>专业技能</BlueSectionTitle>
      <div className="resume-skill-stack">
        {resume.skills.map((skill) => (
          <article key={skill.id} className="resume-skill-row">
            <strong>{skill.name}</strong>
            <span>{compactItems(skill.items).join('、')}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function ResearchSection({ resume }: ResumePreviewProps) {
  if (!resume.researches.length) {
    return null;
  }

  return (
    <section className="resume-content-section">
      <BlueSectionTitle>科研经历</BlueSectionTitle>
      {resume.researches.map((research) => (
        <article key={research.id} className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-inline">
              <span className="resume-entry-primary">{research.name || '科研经历名称'}</span>
              <span className="resume-entry-secondary">{research.role}</span>
            </div>
            <div className="resume-entry-period">{research.period}</div>
          </div>
          {research.description ? <div className="resume-entry-meta">{research.description}</div> : null}
          <BulletList items={research.highlights} />
        </article>
      ))}
    </section>
  );
}

function StandardSectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="standard-section-heading">
      <span>{children}</span>
    </div>
  );
}

function StandardHeader({ resume }: ResumePreviewProps) {
  const contactItems = [resume.basics.phone, resume.basics.email, resume.basics.website || resume.basics.github].filter(Boolean);
  const infoItems = [resume.basics.title, resume.basics.location].filter(Boolean);

  return (
    <header className="standard-header">
      <div className="standard-header-top">
        <div className="standard-header-main">
          <h1 className="standard-name">{resume.basics.fullName || '你的名字'}</h1>
          {contactItems.length ? (
            <div className="standard-contact-line">
              {contactItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ) : null}
          {infoItems.length ? (
            <div className="standard-contact-line secondary">
              {infoItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ) : null}
        </div>
        <div className="standard-avatar-box">
          {resume.basics.avatar ? (
            <img className="standard-avatar" src={resume.basics.avatar} alt={resume.basics.fullName || '头像'} />
          ) : (
            <div className="standard-avatar placeholder">照片</div>
          )}
        </div>
      </div>
      {resume.basics.summary ? <p className="standard-summary">{resume.basics.summary}</p> : null}
    </header>
  );
}

function StandardHeadRow({
  left,
  center,
  right,
}: {
  left?: string;
  center: string;
  right?: string;
}) {
  return (
    <div className="standard-head-row">
      <div className="standard-head-left">{left}</div>
      <div className="standard-head-center">{center}</div>
      <div className="standard-head-right">{right}</div>
    </div>
  );
}

function StandardParagraphList({ items }: { items: string[] }) {
  const list = compactItems(items);
  if (!list.length) {
    return null;
  }

  return (
    <ul className="standard-list">
      {list.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
}

function StandardTemplate({ resume }: ResumePreviewProps) {
  return (
    <article className="resume-page standard-page">
      <StandardHeader resume={resume} />

      <section className="standard-section">
        <StandardSectionTitle>教育背景</StandardSectionTitle>
        {resume.educations.map((education) => (
          <article key={education.id} className="standard-entry">
            <div className="education-row standard-education-row">
              <div className="education-left">{education.school || '学校名称'}</div>
              <div className="education-center">{joinInline([education.location, education.degree, education.major])}</div>
              <div className="education-right">{joinInline([education.startDate, education.endDate])}</div>
            </div>
            <StandardParagraphList items={education.highlights} />
          </article>
        ))}
      </section>

      <section className="standard-section">
        <StandardSectionTitle>实习经历</StandardSectionTitle>
        {resume.works.map((work) => (
          <article key={work.id} className="standard-entry">
            <StandardHeadRow
              left={joinInline([work.startDate, work.endDate])}
              center={work.company || '公司名称'}
              right={joinInline([work.role, work.location])}
            />
            <StandardParagraphList items={work.achievements} />
          </article>
        ))}
      </section>

      <section className="standard-section">
        <StandardSectionTitle>项目经历</StandardSectionTitle>
        {resume.projects.map((project) => (
          <article key={project.id} className="standard-entry">
            <StandardHeadRow
              left={project.period}
              center={project.name || '项目名称'}
              right={project.role}
            />
            {project.description ? <p className="standard-entry-description">{project.description}</p> : null}
            {project.link ? <p className="standard-entry-meta">{project.link}</p> : null}
            <StandardParagraphList items={project.highlights} />
          </article>
        ))}
      </section>

      <section className="standard-section">
        <StandardSectionTitle>专业技能</StandardSectionTitle>
        <div className="standard-skill-list">
          {resume.skills.map((skill) => (
            <p key={skill.id}>
              <strong>{skill.name}：</strong>
              <span>{compactItems(skill.items).join('、')}</span>
            </p>
          ))}
        </div>
      </section>

      {resume.researches.length ? (
        <section className="standard-section">
          <StandardSectionTitle>学术科研</StandardSectionTitle>
          {resume.researches.map((research) => (
            <article key={research.id} className="standard-entry">
              <StandardHeadRow
                left={research.period}
                center={research.name}
                right={research.role}
              />
              {research.description ? <p className="standard-entry-description">{research.description}</p> : null}
              <StandardParagraphList items={research.highlights} />
            </article>
          ))}
        </section>
      ) : null}
    </article>
  );
}

function MinimalTemplate({ resume }: ResumePreviewProps) {
  return (
    <article className="resume-page template-minimal clean-paper">
      <ResumeHeader resume={resume} align="center" />
      <EducationSection resume={resume} />
      <WorkSection resume={resume} title="实习 / 工作经历" />
      <ProjectsSection resume={resume} />
      <SkillsSection resume={resume} />
      <ResearchSection resume={resume} />
    </article>
  );
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const updateScale = () => {
      if (window.innerWidth <= 900) {
        setScale(1);
        return;
      }

      const computed = window.getComputedStyle(container);
      const paddingX = parseFloat(computed.paddingLeft) + parseFloat(computed.paddingRight);
      const paddingY = parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);
      const availableWidth = Math.max(container.clientWidth - paddingX - 10, 320);
      const availableHeight = Math.max(container.clientHeight - paddingY - 10, 320);
      const nextScale = Math.min(
        availableWidth / PREVIEW_PAGE_WIDTH,
        availableHeight / PREVIEW_PAGE_HEIGHT,
        1,
      );

      setScale(Number(nextScale.toFixed(3)));
    };

    updateScale();

    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(container);
    window.addEventListener('resize', updateScale);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  const templates = {
    minimal: <MinimalTemplate resume={resume} />,
    standard: <StandardTemplate resume={resume} />,
  };

  const frameStyle: CSSProperties = {
    width: `${PREVIEW_PAGE_WIDTH * scale}px`,
    height: `${PREVIEW_PAGE_HEIGHT * scale}px`,
  };

  const pageStyle: CSSProperties = {
    transform: `scale(${scale})`,
    transformOrigin: 'top center',
  };

  return (
    <div className="preview-stage" ref={containerRef}>
      <div className="preview-fit-shell" style={frameStyle}>
        <div className="preview-scale-frame" style={pageStyle}>
          {templates[resume.templateId]}
        </div>
      </div>
    </div>
  );
}

