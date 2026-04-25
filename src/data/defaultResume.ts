import type {
  EducationItem,
  ProjectItem,
  ResearchItem,
  ResumeData,
  SkillGroup,
  WorkItem,
} from '../types/resume';

const educations: EducationItem[] = [
  {
    id: 'edu-1',
    school: '华南理工大学',
    degree: '本科',
    major: '软件工程',
    startDate: '2019.09',
    endDate: '2023.06',
    location: '广州',
    highlights: ['GPA 3.7/4.0', '主修数据结构、操作系统、计算机网络'],
  },
];

const works: WorkItem[] = [
  {
    id: 'work-1',
    company: '某互联网公司',
    role: '前端开发工程师',
    startDate: '2023.07',
    endDate: '至今',
    location: '深圳',
    achievements: [
      '负责后台管理系统与官网页面开发，独立交付 8+ 核心页面。',
      '推动组件复用与页面模板化，重复开发成本降低约 30%。',
      '优化首屏加载与资源拆分，页面性能评分提升到 90+。',
    ],
  },
];

const projects: ProjectItem[] = [
  {
    id: 'project-1',
    name: '个人简历生成器',
    role: '独立开发',
    period: '2025.11 - 2025.12',
    link: 'https://example.com/resume',
    description: '一个支持模板切换、实时预览和 PDF 导出的在线简历工具。',
    highlights: [
      '使用 React + TypeScript 构建编辑器与预览联动体验。',
      '通过 localStorage 保存用户内容，无需数据库即可单人使用。',
      '利用打印样式优化 A4 页面导出效果，适合投递与面试场景。',
    ],
  },
  {
    id: 'project-2',
    name: '运营数据看板',
    role: '前端负责人',
    period: '2024.08 - 2024.10',
    link: '',
    description: '搭建业务看板，帮助运营团队追踪转化、留存和活跃数据。',
    highlights: [
      '封装通用图表模块，支持趋势图、占比图、排行图快速拼装。',
      '将查询条件、图表和表格状态统一管理，提升维护效率。',
    ],
  },
];

const skills: SkillGroup[] = [
  {
    id: 'skill-1',
    name: '前端开发',
    items: ['React', 'TypeScript', 'Vite', 'CSS', '响应式布局'],
  },
  {
    id: 'skill-2',
    name: '工程能力',
    items: ['组件抽象', '性能优化', '接口联调', 'Git 协作'],
  },
];

const researches: ResearchItem[] = [
  {
    id: 'research-1',
    name: '前端低代码表单生成方向研究',
    role: '课题成员',
    period: '2022.09 - 2023.06',
    description: '围绕表单 Schema 驱动渲染与校验规则抽象进行研究，并完成阶段性原型验证。',
    highlights: [
      '整理常见表单组件与校验模式，沉淀统一配置结构。',
      '完成表单动态渲染原型，支持输入类、选择类和联动类字段。',
    ],
  },
];

export const defaultResumeData: ResumeData = {
  schemaVersion: 3,
  templateId: 'minimal',
  basics: {
    fullName: '张晨',
    title: '前端开发工程师',
    email: 'zhangchen@example.com',
    phone: '138-0000-0000',
    location: '深圳',
    website: 'https://portfolio.example.com',
    github: 'https://github.com/example',
    avatar: '',
    summary:
      '3 年前端开发经验，熟悉 React、TypeScript 与中后台系统建设，关注性能、复用和交付效率，能够独立负责从页面实现到上线优化的完整流程。',
  },
  educations,
  works,
  projects,
  skills,
  researches,
};
