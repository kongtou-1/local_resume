import { startTransition, useDeferredValue, useEffect, useRef, useState } from 'react';
import type { ChangeEvent, CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { ResumeEditor } from './components/ResumeEditor';
import { ResumePreview } from './components/ResumePreview';
import { TemplateSwitcher } from './components/TemplateSwitcher';
import {
  exportResumeJson,
  importResumeJson,
  loadResume,
  printResume,
  saveResume,
} from './lib/resumeStorage';
import type { ResumeData, TemplateId } from './types/resume';

type SaveState = 'idle' | 'saving' | 'saved' | 'error';
type PanelMode = 'editor' | 'preview';
type Notice = { type: 'success' | 'error'; message: string } | null;

const DEFAULT_EDITOR_WIDTH = 380;
const MIN_EDITOR_WIDTH = 320;
const MAX_EDITOR_WIDTH = 520;

function formatSavedAt(date: Date | null) {
  if (!date) {
    return '尚未保存';
  }

  return `${date.getHours().toString().padStart(2, '0')}:${date
    .getMinutes()
    .toString()
    .padStart(2, '0')} 已保存到浏览器`;
}

function App() {
  const [resume, setResume] = useState<ResumeData>(() => loadResume());
  const [panelMode, setPanelMode] = useState<PanelMode>('editor');
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [notice, setNotice] = useState<Notice>(null);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const [editorWidth, setEditorWidth] = useState(DEFAULT_EDITOR_WIDTH);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window === 'undefined' ? true : window.innerWidth > 900,
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const workspaceRef = useRef<HTMLElement | null>(null);
  const deferredResume = useDeferredValue(resume);

  const clampEditorWidth = (nextWidth: number) => {
    const workspaceWidth = workspaceRef.current?.clientWidth ?? 0;
    const responsiveMax = workspaceWidth > 0 ? Math.floor(workspaceWidth * 0.58) : MAX_EDITOR_WIDTH;
    const maxWidth = Math.max(MIN_EDITOR_WIDTH, Math.min(MAX_EDITOR_WIDTH, responsiveMax));
    return Math.min(Math.max(nextWidth, MIN_EDITOR_WIDTH), maxWidth);
  };

  useEffect(() => {
    try {
      setSaveState('saving');
      saveResume(resume);
      setSaveState('saved');
      setLastSavedAt(new Date());
    } catch {
      setSaveState('error');
      setNotice({ type: 'error', message: '保存失败，请检查浏览器存储权限。' });
    }
  }, [resume]);

  useEffect(() => {
    if (!notice) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setNotice(null);
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const handleWindowResize = () => {
      setIsDesktop(window.innerWidth > 900);
      setEditorWidth((current) => clampEditorWidth(current));
    };

    handleWindowResize();
    window.addEventListener('resize', handleWindowResize);

    return () => window.removeEventListener('resize', handleWindowResize);
  }, []);

  const handleTemplateChange = (templateId: TemplateId) => {
    startTransition(() => {
      setResume((current) => ({
        ...current,
        templateId,
      }));
    });
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const imported = await importResumeJson(file);
      setResume(imported);
      setNotice({ type: 'success', message: 'JSON 导入成功，已覆盖当前简历。' });
    } catch {
      setNotice({ type: 'error', message: '导入失败，请检查 JSON 格式。' });
    } finally {
      event.target.value = '';
    }
  };

  const handleResizeStart = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!isDesktop) {
      return;
    }

    event.preventDefault();
    const startX = event.clientX;
    const startWidth = editorWidth;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const nextWidth = startWidth + (moveEvent.clientX - startX);
      setEditorWidth(clampEditorWidth(nextWidth));
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const saveStateLabel =
    saveState === 'saving'
      ? '自动保存中...'
      : saveState === 'error'
        ? '保存失败'
        : formatSavedAt(lastSavedAt);

  const workspaceStyle: CSSProperties = isDesktop
    ? { gridTemplateColumns: `${editorWidth}px 12px minmax(0, 1fr)` }
    : {};

  return (
    <div className="app-shell">
      <header className="topbar print-hidden">
        <div className="brand-block">
          <p className="eyebrow">Resume Studio</p>
          <h1>你的简历，一边编辑一边预览</h1>
          <p className="subcopy">单人使用、无需数据库、支持 JSON 备份和 PDF 导出。</p>
        </div>

        <div className="topbar-controls">
          <TemplateSwitcher value={resume.templateId} onChange={handleTemplateChange} />
          <div className="action-row">
            <span className={`save-pill state-${saveState}`}>{saveStateLabel}</span>
            <button type="button" className="toolbar-button" onClick={handleImportClick}>
              导入 JSON
            </button>
            <button type="button" className="toolbar-button" onClick={() => exportResumeJson(resume)}>
              导出 JSON
            </button>
            <button type="button" className="toolbar-button primary" onClick={printResume}>
              导出 PDF
            </button>
          </div>
        </div>
      </header>

      {notice ? <div className={`notice-banner notice-${notice.type} print-hidden`}>{notice.message}</div> : null}

      <div className="mobile-tabs print-hidden">
        <button type="button" className={panelMode === 'editor' ? 'is-active' : ''} onClick={() => setPanelMode('editor')}>
          编辑内容
        </button>
        <button type="button" className={panelMode === 'preview' ? 'is-active' : ''} onClick={() => setPanelMode('preview')}>
          预览简历
        </button>
      </div>

      <main className="workspace" ref={workspaceRef} style={workspaceStyle}>
        <section className={`editor-pane ${panelMode === 'editor' ? 'mobile-visible' : ''} print-hidden`}>
          <ResumeEditor resume={resume} onChange={setResume} />
        </section>

        <button
          type="button"
          className="pane-resizer print-hidden"
          aria-label="调整编辑区与预览区宽度"
          onPointerDown={handleResizeStart}
        >
          <span />
        </button>

        <section className={`preview-pane ${panelMode === 'preview' ? 'mobile-visible' : ''}`}>
          <ResumePreview resume={deferredResume} />
        </section>
      </main>

      <input
        ref={fileInputRef}
        className="hidden-input"
        type="file"
        accept="application/json"
        onChange={handleImportFile}
      />
    </div>
  );
}

export default App;
