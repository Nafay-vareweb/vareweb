'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Trash2, UploadCloud, FileImage, FileVideo, FileText, File as FileIcon, Plus, GripVertical } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { SUGGESTED_PAGE_NAMES, SUGGESTED_SECTION_LABELS } from '@/lib/clientProjectFields';
import { useAccessibleMode, ACCESSIBLE_FIELD_CLASS } from '@/components/AccessibleModeContext';

// The primary "give us your content" surface. A page (Home, About, Contact,
// ...) is a container of ordered sections (Hero, Testimonials, ...) — each
// section is written as content FIRST, then its image/video attaches right
// below that same content block, matching how the client actually wants to
// hand things over. Shared by the client portal (canEdit), the admin client
// detail page (canEdit), and the employee portal's client detail page
// (canEdit=false, view only).

interface SectionFile {
  id: string;
  fileName: string;
  fileUrl: string;
  fileKind: 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'OTHER';
  fileSize: number;
  uploadedByType: 'CLIENT' | 'ADMIN' | 'EMPLOYEE';
}

interface SectionRow {
  id: string;
  label: string;
  content: string | null;
  order: number;
  files: SectionFile[];
}

interface ClientPageRow {
  id: string;
  name: string;
  colorPalette: string | null;
  sections: SectionRow[];
  files: SectionFile[]; // general, unsectioned files on the page
}

const KIND_ICON: Record<string, typeof FileIcon> = { IMAGE: FileImage, VIDEO: FileVideo, DOCUMENT: FileText, OTHER: FileIcon };

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FileRow({ f, onDelete }: { f: SectionFile; onDelete?: () => void }) {
  const accessible = useAccessibleMode();
  const Icon = KIND_ICON[f.fileKind];
  const isImage = f.fileKind === 'IMAGE';
  return (
    <div className={accessible ? 'flex items-center gap-2.5 rounded-lg border-2 border-black dark:border-white' : 'flex items-center gap-2.5 rounded-lg border'}>
      <a href={f.fileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 px-2.5 py-2 hover:bg-muted/50 flex-1 min-w-0">
        {isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={f.fileUrl} alt={f.fileName} className="w-8 h-8 rounded object-cover flex-shrink-0" />
        ) : (
          <Icon className={accessible ? 'w-5 h-5 text-black dark:text-white flex-shrink-0' : 'w-4 h-4 text-muted-foreground flex-shrink-0'} />
        )}
        <span className={accessible ? 'text-base font-medium text-black dark:text-white truncate flex-1' : 'text-xs font-medium truncate flex-1'}>{f.fileName}</span>
        <span className={accessible ? 'text-sm text-black dark:text-white flex-shrink-0' : 'text-[11px] text-muted-foreground flex-shrink-0'}>{formatSize(f.fileSize)}</span>
      </a>
      {onDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (window.confirm(`Delete "${f.fileName}"? This can't be undone.`)) onDelete();
          }}
          className={accessible ? 'p-2.5 mr-1 text-black dark:text-white hover:text-destructive flex-shrink-0' : 'p-1.5 mr-1 text-muted-foreground hover:text-destructive flex-shrink-0'}
          aria-label={`Delete ${f.fileName}`}
        >
          <Trash2 className={accessible ? 'w-5 h-5' : 'w-3.5 h-3.5'} />
        </button>
      )}
    </div>
  );
}

export function ClientPagesManager({
  pagesApiBase,
  filesApiBase,
  canEdit,
  // True only for Admin — they can delete any file regardless of who
  // uploaded it. The client can only delete files they uploaded themselves
  // (enforced server-side too, see /api/client-portal/files/[id]'s DELETE).
  canManageAllFiles = false,
}: {
  pagesApiBase: string;
  filesApiBase: string;
  canEdit: boolean;
  canManageAllFiles?: boolean;
}) {
  const accessible = useAccessibleMode();
  const [pages, setPages] = useState<ClientPageRow[] | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const load = () => {
    fetch(pagesApiBase).then((r) => r.json()).then((d) => d.ok && setPages(d.pages));
  };

  useEffect(load, [pagesApiBase]);

  const existingNames = new Set((pages ?? []).map((p) => p.name.toLowerCase()));

  const handleCreate = async (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCreating(true);
    setCreateError(null);
    const res = await fetch(pagesApiBase, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: trimmed }),
    });
    const data = await res.json();
    setCreating(false);
    if (!data.ok) {
      setCreateError(data.error || 'Could not add page.');
      return;
    }
    setNewName('');
    setExpandedId(data.page.id);
    load();
  };

  return (
    <div className="space-y-4">
      {canEdit && (
        <div className={accessible ? 'rounded-xl border-2 border-black dark:border-white bg-background p-5 space-y-3' : 'rounded-xl border bg-background p-5 space-y-3'}>
          <p className={accessible ? 'text-lg font-bold text-black dark:text-white' : 'text-sm font-semibold'}>Add a Page</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PAGE_NAMES.filter((n) => !existingNames.has(n.toLowerCase())).map((name) => (
              <button
                key={name}
                onClick={() => handleCreate(name)}
                disabled={creating}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-muted hover:bg-muted/70 disabled:opacity-50"
              >
                <Plus className="w-3 h-3" /> {name}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Custom page name..." className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
            <Button onClick={() => handleCreate(newName)} disabled={creating || !newName.trim()}>
              {creating ? 'Adding…' : 'Add'}
            </Button>
          </div>
          {createError && <p className="text-sm text-destructive">{createError}</p>}
        </div>
      )}

      {!pages ? (
        <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm text-muted-foreground'}>Loading…</p>
      ) : pages.length === 0 ? (
        <div className={accessible ? 'rounded-xl border-2 border-black dark:border-white bg-background p-10 text-center' : 'rounded-xl border bg-background p-10 text-center'}>
          <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm text-muted-foreground'}>
            {canEdit ? 'No pages yet — add one above to start giving us content.' : 'No pages added yet.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {pages.map((page) => (
            <PageCard
              key={page.id}
              page={page}
              expanded={expandedId === page.id}
              onToggle={() => setExpandedId(expandedId === page.id ? null : page.id)}
              pagesApiBase={pagesApiBase}
              filesApiBase={filesApiBase}
              canEdit={canEdit}
              canManageAllFiles={canManageAllFiles}
              onChanged={load}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function PageCard({
  page,
  expanded,
  onToggle,
  pagesApiBase,
  filesApiBase,
  canEdit,
  canManageAllFiles,
  onChanged,
}: {
  page: ClientPageRow;
  expanded: boolean;
  onToggle: () => void;
  pagesApiBase: string;
  filesApiBase: string;
  canEdit: boolean;
  canManageAllFiles: boolean;
  onChanged: () => void;
}) {
  const accessible = useAccessibleMode();
  const [colorPalette, setColorPalette] = useState(page.colorPalette ?? '');
  const [savingColor, setSavingColor] = useState(false);
  const [newSectionName, setNewSectionName] = useState('');
  const [addingSection, setAddingSection] = useState(false);
  const [sectionError, setSectionError] = useState<string | null>(null);

  const sectionsApiBase = `${pagesApiBase}/${page.id}/sections`;
  const existingSectionLabels = new Set(page.sections.map((s) => s.label.toLowerCase()));
  const totalContentCount = page.sections.filter((s) => s.content).length;

  const handleColorBlur = async () => {
    if (colorPalette === (page.colorPalette ?? '')) return;
    setSavingColor(true);
    await fetch(`${pagesApiBase}/${page.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ colorPalette }),
    });
    setSavingColor(false);
    onChanged();
  };

  const handleDeletePage = async () => {
    if (!window.confirm(`Delete the "${page.name}" page and all its sections? Uploaded files stay in the general Files list.`)) return;
    await fetch(`${pagesApiBase}/${page.id}`, { method: 'DELETE' });
    onChanged();
  };

  const handleAddSection = async (label: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    setAddingSection(true);
    setSectionError(null);
    const res = await fetch(sectionsApiBase, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ label: trimmed, order: page.sections.length }),
    });
    const data = await res.json();
    setAddingSection(false);
    if (!data.ok) {
      setSectionError(data.error || 'Could not add section.');
      return;
    }
    setNewSectionName('');
    onChanged();
  };

  return (
    <div className={accessible ? 'rounded-xl border-2 border-black dark:border-white bg-background overflow-hidden' : 'rounded-xl border bg-background overflow-hidden'}>
      <button onClick={onToggle} className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-muted/30">
        <div className="min-w-0">
          <p className={accessible ? 'text-xl font-bold text-black dark:text-white' : 'text-sm font-semibold'}>{page.name}</p>
          <p className={accessible ? 'text-base text-black dark:text-white mt-1' : 'text-xs text-muted-foreground mt-0.5'}>
            {page.sections.length} section{page.sections.length === 1 ? '' : 's'} · {totalContentCount} with content
          </p>
        </div>
        {expanded ? (
          <ChevronUp className={accessible ? 'w-7 h-7 text-black dark:text-white flex-shrink-0' : 'w-4 h-4 text-muted-foreground flex-shrink-0'} />
        ) : (
          <ChevronDown className={accessible ? 'w-7 h-7 text-black dark:text-white flex-shrink-0' : 'w-4 h-4 text-muted-foreground flex-shrink-0'} />
        )}
      </button>

      {expanded && (
        <div className={accessible ? 'px-5 pb-5 pt-1 space-y-4 border-t-2 border-black dark:border-white' : 'px-5 pb-5 pt-1 space-y-4 border-t'}>
          <div className="space-y-1.5 pt-4">
            <label className={accessible ? 'text-base font-bold text-black dark:text-white' : 'text-xs font-semibold text-muted-foreground'}>Color palette / design notes for this page</label>
            {canEdit ? (
              <Input
                value={colorPalette}
                onChange={(e) => setColorPalette(e.target.value)}
                onBlur={handleColorBlur}
                placeholder="e.g. Navy blue, gold accents, white background"
                className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined}
              />
            ) : (
              <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm'}>{page.colorPalette || '—'}</p>
            )}
            {savingColor && <p className={accessible ? 'text-sm text-black dark:text-white' : 'text-[11px] text-muted-foreground'}>Saving…</p>}
          </div>

          {canEdit && (
            <button onClick={handleDeletePage} className={accessible ? 'text-base font-bold text-destructive hover:underline inline-flex items-center gap-1.5' : 'text-xs text-destructive hover:underline inline-flex items-center gap-1'}>
              <Trash2 className={accessible ? 'w-5 h-5' : 'w-3 h-3'} /> Delete this page
            </button>
          )}

          <div className={accessible ? 'space-y-3 pt-2 border-t-2 border-black dark:border-white' : 'space-y-3 pt-2 border-t'}>
            <p className={accessible ? 'text-lg font-bold text-black dark:text-white pt-3' : 'text-sm font-semibold pt-3'}>Sections</p>
            {page.sections.length === 0 ? (
              <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm text-muted-foreground'}>
                {canEdit ? 'No sections yet — add one below (e.g. "Hero") and write the content, then attach its image or video.' : 'No sections added yet.'}
              </p>
            ) : (
              <div className="space-y-3">
                {page.sections
                  .slice()
                  .sort((a, b) => a.order - b.order)
                  .map((section) => (
                    <SectionCard
                      key={section.id}
                      section={section}
                      sectionsApiBase={sectionsApiBase}
                      filesApiBase={filesApiBase}
                      canEdit={canEdit}
                      canManageAllFiles={canManageAllFiles}
                      onChanged={onChanged}
                    />
                  ))}
              </div>
            )}

            {canEdit && (
              <div className="rounded-lg border-2 border-dashed p-4 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_SECTION_LABELS.filter((n) => !existingSectionLabels.has(n.toLowerCase())).map((name) => (
                    <button
                      key={name}
                      onClick={() => handleAddSection(name)}
                      disabled={addingSection}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-muted hover:bg-muted/70 disabled:opacity-50"
                    >
                      <Plus className="w-3 h-3" /> {name}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newSectionName}
                    onChange={(e) => setNewSectionName(e.target.value)}
                    placeholder="Custom section name..."
                    className={accessible ? ACCESSIBLE_FIELD_CLASS : 'text-sm'}
                  />
                  <Button size="sm" onClick={() => handleAddSection(newSectionName)} disabled={addingSection || !newSectionName.trim()}>
                    {addingSection ? 'Adding…' : 'Add Section'}
                  </Button>
                </div>
                {sectionError && <p className="text-sm text-destructive">{sectionError}</p>}
              </div>
            )}
          </div>

          <GeneralPageFiles page={page} filesApiBase={filesApiBase} canEdit={canEdit} canManageAllFiles={canManageAllFiles} onChanged={onChanged} />
        </div>
      )}
    </div>
  );
}

function SectionCard({
  section,
  sectionsApiBase,
  filesApiBase,
  canEdit,
  canManageAllFiles,
  onChanged,
}: {
  section: SectionRow;
  sectionsApiBase: string;
  filesApiBase: string;
  canEdit: boolean;
  canManageAllFiles: boolean;
  onChanged: () => void;
}) {
  const accessible = useAccessibleMode();
  const [label, setLabel] = useState(section.label);
  const [content, setContent] = useState(section.content ?? '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const dirty = label !== section.label || content !== (section.content ?? '');

  const handleSave = async () => {
    setSaving(true);
    await fetch(`${sectionsApiBase}/${section.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ label, content }),
    });
    setSaving(false);
    onChanged();
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete the "${section.label}" section? Any uploaded image/video stays in the general Files list.`)) return;
    await fetch(`${sectionsApiBase}/${section.id}`, { method: 'DELETE' });
    onChanged();
  };

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setUploadError(null);
    for (const file of Array.from(fileList)) {
      const body = new FormData();
      body.append('file', file);
      body.append('sectionId', section.id);
      const res = await fetch(filesApiBase, { method: 'POST', body });
      const data = await res.json();
      if (!data.ok) setUploadError(data.error || `Could not upload "${file.name}".`);
    }
    setUploading(false);
    onChanged();
  };

  const handleDeleteFile = async (fileId: string) => {
    await fetch(`${filesApiBase}/${fileId}`, { method: 'DELETE' });
    onChanged();
  };

  return (
    <div className={accessible ? 'rounded-lg border-2 border-black dark:border-white p-4 space-y-3 bg-muted/20' : 'rounded-lg border p-4 space-y-3 bg-muted/20'}>
      <div className="flex items-center gap-2">
        <GripVertical className={accessible ? 'w-5 h-5 text-black dark:text-white flex-shrink-0' : 'w-3.5 h-3.5 text-muted-foreground flex-shrink-0'} />
        {canEdit ? (
          <Input value={label} onChange={(e) => setLabel(e.target.value)} className={accessible ? 'font-bold text-lg h-11 border-2 border-black dark:border-white' : 'font-semibold text-sm h-8'} />
        ) : (
          <p className={accessible ? 'text-xl font-bold text-black dark:text-white' : 'text-sm font-semibold'}>{section.label}</p>
        )}
        {canEdit && (
          <button
            onClick={handleDelete}
            className={accessible ? 'ml-auto p-2 text-black dark:text-white hover:text-destructive flex-shrink-0' : 'ml-auto p-1 text-muted-foreground hover:text-destructive flex-shrink-0'}
            aria-label="Delete section"
          >
            <Trash2 className={accessible ? 'w-5 h-5' : 'w-3.5 h-3.5'} />
          </button>
        )}
      </div>

      {/* Content first... */}
      {canEdit ? (
        <Textarea rows={4} value={content} onChange={(e) => setContent(e.target.value)} placeholder={`Write the content for "${section.label}"...`} className={accessible ? 'text-lg border-2 border-black dark:border-white' : ''} />
      ) : (
        <p className={accessible ? 'text-lg text-black dark:text-white whitespace-pre-wrap' : 'text-sm whitespace-pre-wrap'}>{content || '—'}</p>
      )}

      {canEdit && (
        <Button size={accessible ? 'default' : 'sm'} onClick={handleSave} disabled={saving || !dirty}>{saving ? 'Saving…' : 'Save Section'}</Button>
      )}

      {/* ...then the image/video for this exact section, below the content. */}
      <div className={accessible ? 'space-y-2 pt-2 border-t-2 border-black dark:border-white' : 'space-y-2 pt-2 border-t'}>
        <label className={accessible ? 'text-base font-bold text-black dark:text-white block pt-2' : 'text-xs font-semibold text-muted-foreground block pt-2'}>Image / video for this section</label>
        {canEdit && (
          <label
            className={
              accessible
                ? 'rounded-lg border-2 border-dashed border-black dark:border-white p-3 flex items-center justify-center gap-2 cursor-pointer hover:border-vare-purple transition-colors text-center'
                : 'rounded-lg border-2 border-dashed p-3 flex items-center justify-center gap-2 cursor-pointer hover:border-vare-purple/40 transition-colors text-center'
            }
          >
            <UploadCloud className={accessible ? 'w-5 h-5 text-black dark:text-white' : 'w-4 h-4 text-muted-foreground'} />
            <span className={accessible ? 'text-base font-bold text-black dark:text-white' : 'text-xs font-medium'}>{uploading ? 'Uploading…' : 'Click to upload image or video'}</span>
            <input type="file" accept="image/*,video/*" multiple className="hidden" disabled={uploading} onChange={(e) => handleUpload(e.target.files)} />
          </label>
        )}
        {uploadError && <p className={accessible ? 'text-base text-destructive' : 'text-sm text-destructive'}>{uploadError}</p>}
        {section.files.length === 0 ? (
          <p className={accessible ? 'text-base text-black dark:text-white' : 'text-xs text-muted-foreground'}>No media uploaded for this section yet.</p>
        ) : (
          <div className="space-y-1.5">
            {section.files.map((f) => (
              <FileRow
                key={f.id}
                f={f}
                onDelete={canEdit && (canManageAllFiles || f.uploadedByType === 'CLIENT') ? () => handleDeleteFile(f.id) : undefined}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function GeneralPageFiles({
  page,
  filesApiBase,
  canEdit,
  canManageAllFiles,
  onChanged,
}: {
  page: ClientPageRow;
  filesApiBase: string;
  canEdit: boolean;
  canManageAllFiles: boolean;
  onChanged: () => void;
}) {
  const accessible = useAccessibleMode();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setUploadError(null);
    for (const file of Array.from(fileList)) {
      const body = new FormData();
      body.append('file', file);
      body.append('pageId', page.id);
      const res = await fetch(filesApiBase, { method: 'POST', body });
      const data = await res.json();
      if (!data.ok) setUploadError(data.error || `Could not upload "${file.name}".`);
    }
    setUploading(false);
    onChanged();
  };

  const handleDeleteFile = async (fileId: string) => {
    await fetch(`${filesApiBase}/${fileId}`, { method: 'DELETE' });
    onChanged();
  };

  if (!canEdit && page.files.length === 0) return null;

  return (
    <div className={accessible ? 'space-y-2 pt-2 border-t-2 border-black dark:border-white' : 'space-y-2 pt-2 border-t'}>
      <label className={accessible ? 'text-base font-bold text-black dark:text-white block pt-3' : 'text-xs font-semibold text-muted-foreground block pt-3'}>
        Other files for this page (not tied to a section)
      </label>
      {canEdit && (
        <label
          className={
            accessible
              ? 'rounded-lg border-2 border-dashed border-black dark:border-white p-3 flex items-center justify-center gap-2 cursor-pointer hover:border-vare-purple transition-colors text-center'
              : 'rounded-lg border-2 border-dashed p-3 flex items-center justify-center gap-2 cursor-pointer hover:border-vare-purple/40 transition-colors text-center'
          }
        >
          <UploadCloud className={accessible ? 'w-5 h-5 text-black dark:text-white' : 'w-4 h-4 text-muted-foreground'} />
          <span className={accessible ? 'text-base font-bold text-black dark:text-white' : 'text-xs font-medium'}>{uploading ? 'Uploading…' : 'Click to upload'}</span>
          <input type="file" multiple className="hidden" disabled={uploading} onChange={(e) => handleUpload(e.target.files)} />
        </label>
      )}
      {uploadError && <p className={accessible ? 'text-base text-destructive' : 'text-sm text-destructive'}>{uploadError}</p>}
      {page.files.length > 0 && (
        <div className="space-y-1.5">
          {page.files.map((f) => (
            <FileRow
              key={f.id}
              f={f}
              onDelete={canEdit && (canManageAllFiles || f.uploadedByType === 'CLIENT') ? () => handleDeleteFile(f.id) : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
