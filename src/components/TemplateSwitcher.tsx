import type { TemplateId } from '../types/resume';

const templateOptions: Array<{ id: TemplateId; label: string; detail: string }> = [
  { id: 'minimal', label: '单页极简版', detail: '稳妥清爽，适合多数技术岗位' },
  { id: 'standard', label: '标准求职版', detail: '参考刘伟雄 PDF，强调信息密度与正式感' },
];

interface TemplateSwitcherProps {
  value: TemplateId;
  onChange: (templateId: TemplateId) => void;
}

export function TemplateSwitcher({ value, onChange }: TemplateSwitcherProps) {
  return (
    <div className="template-switcher">
      {templateOptions.map((option) => (
        <button
          key={option.id}
          className={`template-chip ${value === option.id ? 'is-active' : ''}`}
          onClick={() => onChange(option.id)}
          type="button"
        >
          <span>{option.label}</span>
          <small>{option.detail}</small>
        </button>
      ))}
    </div>
  );
}
