/**
 * 3. File Storage View (文件存储)
 * - No permanent dashed dropzone box; drag-over overlay uses `pointer-events: none`.
 * - Pre-checks `capabilities.max_upload_bytes` immediately on select/drop.
 * - Duplicate file conflict confirms inline inside the upload task card (zero nested modals).
 */
export function createFilesView(React, ui) {
  const {
    h,
    ConsoleIcon,
    apiCall,
    formatBytes,
    formatFullTime,
    ModalDialog,
    ConfirmDialog,
    PageHeader,
    ErrorBanner,
    ScrollTableWrap,
  } = ui;

  const nameOf = (path) => path.replace(/\/$/, '').split('/').at(-1) || path;

  return function FilesView({ t, spaceGeneration, spaceName, showSpacePill, onNotice }) {
    const [path, setPath] = React.useState('');
    const [cursor, setCursor] = React.useState('');
    const [nextCursor, setNextCursor] = React.useState('');
    const [items, setItems] = React.useState([]);
    const [caps, setCaps] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState('');
    const [selected, setSelected] = React.useState([]);
    const [dragging, setDragging] = React.useState(false);

    // Modals (strictly single layer)
    const [folderOpen, setFolderOpen] = React.useState(false);
    const [folderName, setFolderName] = React.useState('');
    const [folderError, setFolderError] = React.useState('');
    const [folderBusy, setFolderBusy] = React.useState(false);
    const [deletePaths, setDeletePaths] = React.useState([]);
    const [deleteBusy, setDeleteBusy] = React.useState(false);
    const [previewItem, setPreviewItem] = React.useState(null);
    const [previewText, setPreviewText] = React.useState(null);
    const [previewError, setPreviewError] = React.useState('');

    // Upload queue
    const [transfers, setTransfers] = React.useState([]);
    const [uploadOpen, setUploadOpen] = React.useState(false);
    const fileInputRef = React.useRef(null);
    const transfersRef = React.useRef(transfers);
    transfersRef.current = transfers;

    const load = React.useCallback(async (dir = path, cur = cursor, signal) => {
      setLoading(true);
      setError('');
      setSelected([]);
      try {
        const qs = new URLSearchParams();
        if (dir) qs.set('path', dir);
        if (cur) qs.set('cursor', cur);
        const [listData, capData] = await Promise.all([
          apiCall(`/api/tiana/files/list?${qs}`, { signal }),
          apiCall('/api/tiana/files/capabilities', { signal }),
        ]);
        if (signal?.aborted) return;
        setItems(Array.isArray(listData?.items) ? listData.items : []);
        setNextCursor(listData?.cursor || listData?.next_cursor || '');
        setCaps(capData);
      } catch (e) {
        if (!signal?.aborted) setError(e.message || '读取文件列表失败，请重试。');
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    }, [path, cursor]);

    React.useEffect(() => {
      const ac = new AbortController();
      for (const tr of transfersRef.current) tr.controller?.abort();
      setTransfers([]);
      setUploadOpen(false);
      setPreviewItem(null);
      setDeletePaths([]);
      setFolderOpen(false);
      setPath('');
      setCursor('');
      void load('', '', ac.signal);
      return () => {
        ac.abort();
        for (const tr of transfersRef.current) tr.controller?.abort();
      };
    }, [spaceGeneration]);

    function navigateDir(nextDir, nextCur = '') {
      setPath(nextDir);
      setCursor(nextCur);
      setPreviewItem(null);
      void load(nextDir, nextCur);
    }

    function addFiles(fileList) {
      const maxBytes = Number(caps?.max_upload_bytes || 0);
      const added = Array.from(fileList || []).map((file) => {
        const tooLarge = maxBytes > 0 && file.size > maxBytes;
        return {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          path: path + file.name,
          status: tooLarge ? 'too_large' : 'ready',
          error: tooLarge
            ? `文件大小 ${formatBytes(file.size)} 超过单次上传上限 ${formatBytes(maxBytes)}，无法上传。`
            : '',
          confirmReplace: false,
          uploadId: '',
        };
      });
      if (added.length === 0) return;
      setTransfers((prev) => [...prev, ...added]);
      setUploadOpen(true);
    }

    function patchTransfer(id, patch) {
      setTransfers((prev) => prev.map((tr) => (tr.id === id ? { ...tr, ...patch } : tr)));
    }

    async function runUpload(transfer, overwrite = false) {
      const ac = new AbortController();
      patchTransfer(transfer.id, { status: 'uploading', error: '', confirmReplace: false, controller: ac });
      const fd = new FormData();
      fd.append('file', transfer.file);
      fd.append('path', transfer.path);
      fd.append('overwrite', overwrite ? 'true' : 'false');
      try {
        const data = await apiCall('/api/tiana/files/upload', { method: 'POST', rawFormData: fd, signal: ac.signal });
        patchTransfer(transfer.id, { status: 'done', uploadId: data?.uploadId || '', controller: undefined });
        void load(path, cursor);
      } catch (err) {
        if (ac.signal.aborted) {
          patchTransfer(transfer.id, { status: 'cancelled', error: '上传已取消。', controller: undefined });
        } else if (err.code === 'FILE_EXISTS') {
          patchTransfer(transfer.id, { status: 'conflict', confirmReplace: true, error: '', controller: undefined });
        } else {
          patchTransfer(transfer.id, { status: 'error', uploadId: err.payload?.uploadId || '', error: err.message, controller: undefined });
        }
      }
    }

    async function checkUpload(transfer) {
      if (!transfer.uploadId) return;
      try {
        const data = await apiCall('/api/tiana/files/upload-check', { method: 'POST', body: { upload_id: transfer.uploadId } });
        if (data?.completed) {
          patchTransfer(transfer.id, { status: 'done', error: '' });
          void load(path, cursor);
        } else {
          patchTransfer(transfer.id, { error: '尚未确认上传完成，请稍后再检查。' });
        }
      } catch (err) {
        patchTransfer(transfer.id, { error: err.message });
      }
    }

    async function createFolder(e) {
      e.preventDefault();
      if (!folderName.trim() || /[\\/]/.test(folderName) || folderName === '.' || folderName === '..') {
        setFolderError('请输入有效的文件夹名称，不能包含路径分隔符。');
        return;
      }
      setFolderBusy(true);
      setFolderError('');
      try {
        await apiCall('/api/tiana/files/directories', { method: 'POST', body: { path: `${path}${folderName.trim()}/` } });
        setFolderOpen(false);
        setFolderName('');
        void load(path, cursor);
      } catch (err) {
        setFolderError(err.message);
      } finally {
        setFolderBusy(false);
      }
    }

    async function handleDelete() {
      if (deletePaths.length === 0 || deleteBusy) return;
      setDeleteBusy(true);
      const failed = [];
      for (const target of deletePaths) {
        try {
          await apiCall('/api/tiana/files/delete', { method: 'POST', body: { path: target } });
        } catch (err) {
          failed.push(target);
          setError(`${nameOf(target)}：${err.message}`);
        }
      }
      setDeleteBusy(false);
      setDeletePaths(failed);
      setSelected(failed);
      if (failed.length === 0) onNotice?.('删除完成。');
      void load(path, cursor);
    }

    function openPreview(item) {
      setPreviewItem(item);
      setPreviewText(null);
      setPreviewError('');
      const isText = /\.(?:txt|md|csv|json|log|ya?ml|toml)$/i.test(item.path) && Number(item.size) <= 256 * 1024;
      if (isText) {
        fetch(`/api/tiana/files/content?path=${encodeURIComponent(item.path)}`, { credentials: 'same-origin' })
          .then((r) => (r.ok ? r.text() : Promise.reject(new Error('无法读取文件内容'))))
          .then(setPreviewText)
          .catch((e) => setPreviewError(e.message));
      }
    }

    const limit = BigInt(caps?.storage_limit ?? '0');
    const used = BigInt(caps?.storage_bytes ?? '0');
    const reserved = BigInt(caps?.reserved_bytes ?? '0');
    const remaining = limit > used + reserved ? limit - used - reserved : 0n;
    const pct = limit > 0n ? Math.min(100, Number((used * 10000n) / limit) / 100) : 0;
    const segments = path.split('/').filter(Boolean);
    const allSelected = items.length > 0 && items.every((it) => selected.includes(it.path));

    return h(
      'div',
      { className: 'tiana-console-wrap' },
      h(PageHeader, {
        title: t('files.title'),
        subtitle: t('files.subtitle'),
        spaceName,
        showSpacePill,
        primaryAction: h(
          'button',
          { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', onClick: () => fileInputRef.current?.click() },
          h(ConsoleIcon, { name: 'upload', size: 14 }),
          t('files.upload'),
        ),
      }),
      h('input', {
        ref: fileInputRef,
        type: 'file',
        multiple: true,
        className: 'tiana-visually-hidden',
        'aria-label': '选择上传文件',
        onChange: (e) => {
          if (e.target.files) addFiles(e.target.files);
          e.target.value = '';
        },
      }),
      // Usage summary
      h(
        'section',
        { className: 'tiana-c-grid-3', style: { marginBottom: '14px' }, 'aria-label': t('files.used') },
        h('div', { className: 'tiana-c-panel' }, h('div', { className: 'tiana-c-kv-label' }, t('files.used')), h('div', { className: 'tiana-tabular', style: { fontSize: '20px', fontWeight: 600, marginTop: '6px' } }, caps ? formatBytes(caps.file_bytes) : '—')),
        h(
          'div',
          { className: 'tiana-c-panel' },
          h('div', { className: 'tiana-c-kv-label' }, t('files.remaining')),
          h('div', { className: 'tiana-tabular', style: { fontSize: '20px', fontWeight: 600, marginTop: '6px' } }, caps ? `${formatBytes(remaining.toString())} / ${formatBytes(caps.storage_limit)}` : '—'),
          reserved > 0n ? h('div', { className: 'tiana-c-field-hint' }, `${t('files.reserved')} ${formatBytes(reserved.toString())}`) : null,
        ),
        h(
          'div',
          { className: 'tiana-c-panel' },
          h('div', { className: 'tiana-tabular', style: { display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, h('span', null, t('files.sharedQuota')), h('span', null, `${pct.toFixed(1)}%`)),
          h('div', { className: 'tiana-progress-track', style: { marginTop: '10px' } }, h('div', { className: 'tiana-progress-fill', style: { width: `${pct}%` } })),
        ),
      ),
      h(ErrorBanner, { message: error, onRetry: () => void load(path, cursor), retryLabel: t('console.retry') }),
      // File browser shell with drag-over-only highlight
      h(
        'section',
        {
          className: 'tiana-c-panel tiana-files-drop-shell',
          style: { padding: 0, overflow: 'hidden' },
          onDragEnter: (e) => { e.preventDefault(); setDragging(true); },
          onDragOver: (e) => { e.preventDefault(); setDragging(true); },
          onDragLeave: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false); },
          onDrop: (e) => {
            e.preventDefault();
            setDragging(false);
            if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
          },
        },
        dragging ? h('div', { className: 'tiana-files-drop-overlay' }, t('files.dropHint')) : null,
        h(
          'div',
          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', padding: '12px 16px', borderBottom: '1px solid var(--dsw-alias-border-l1)' } },
          h(
            'nav',
            { 'aria-label': '文件夹导航', style: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', fontSize: '13px' } },
            h('button', { type: 'button', className: 'tiana-c-link-btn', onClick: () => navigateDir('') }, t('files.root')),
            ...segments.map((seg, idx) =>
              h(
                React.Fragment,
                { key: idx },
                h('span', { style: { color: 'var(--dsw-alias-label-secondary)' } }, '/'),
                h('button', { type: 'button', className: 'tiana-c-link-btn', style: { maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }, onClick: () => navigateDir(`${segments.slice(0, idx + 1).join('/')}/`) }, seg),
              ),
            ),
          ),
          h(
            'div',
            { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: loading, onClick: () => void load(path, cursor) }, h(ConsoleIcon, { name: 'refresh', size: 14 }), t('console.refresh')),
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => { setFolderName(''); setFolderError(''); setFolderOpen(true); } }, h(ConsoleIcon, { name: 'folder', size: 14 }), t('files.newFolder')),
            transfers.length > 0
              ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setUploadOpen(true) }, `上传任务 ${transfers.filter((x) => x.status === 'done').length}/${transfers.length}`)
              : null,
          ),
        ),
        h(
          'div',
          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', borderBottom: '1px solid var(--dsw-alias-border-l1)', fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } },
          h('span', { className: 'tiana-tabular' }, selected.length > 0 ? `已选择 ${selected.length} 项` : `当前页 ${items.length} 项`),
          selected.length > 0
            ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-danger tiana-btn-small', onClick: () => setDeletePaths(selected) }, t('files.deleteSelected'))
            : h('span', null, t('console.sortedByName')),
        ),
        loading
          ? h('div', { style: { padding: '20px' } }, h('div', { className: 'tiana-c-skeleton' }))
          : items.length === 0
            ? h(
                'div',
                { style: { textAlign: 'center', padding: '40px 16px', color: 'var(--dsw-alias-label-secondary)' } },
                h(ConsoleIcon, { name: 'folder', size: 28 }),
                h('p', { style: { margin: '8px 0 4px', fontWeight: 600, color: 'var(--dsw-alias-label-primary)' } }, t('files.emptyTitle')),
                h('p', { style: { margin: 0, fontSize: '12px' } }, t('files.emptyHint')),
              )
            : h(
                ScrollTableWrap,
                { borderless: true },
                h(
                  'table',
                  { className: 'tiana-c-table' },
                  h(
                    'thead',
                    null,
                    h(
                      'tr',
                      null,
                      h('th', { style: { width: '36px' } }, h('input', { type: 'checkbox', 'aria-label': t('console.selectAllPage'), checked: allSelected, onChange: () => setSelected(allSelected ? [] : items.map((x) => x.path)) })),
                      h('th', null, t('console.nameLabel')),
                      h('th', { className: 'tiana-c-nowrap' }, t('console.sizeCol')),
                      h('th', { className: 'tiana-c-nowrap' }, t('console.modifiedCol')),
                      h('th', { className: 'tiana-c-nowrap', style: { textAlign: 'right' } }, t('console.actionsCol')),
                    ),
                  ),
                  h(
                    'tbody',
                    null,
                    ...items.map((item) =>
                      h(
                        'tr',
                        { key: item.path },
                        h('td', null, h('input', { type: 'checkbox', 'aria-label': `选择 ${nameOf(item.path)}`, checked: selected.includes(item.path), onChange: () => setSelected((prev) => prev.includes(item.path) ? prev.filter((p) => p !== item.path) : [...prev, item.path]) })),
                        h(
                          'td',
                          null,
                          h(
                            'button',
                            { type: 'button', className: 'tiana-c-link-btn', style: { display: 'inline-flex', alignItems: 'center', gap: '8px', wordBreak: 'break-all' }, onClick: () => (item.kind === 'directory' ? navigateDir(item.path) : openPreview(item)) },
                            h(ConsoleIcon, { name: item.kind === 'directory' ? 'folder' : 'file', size: 16 }),
                            nameOf(item.path),
                          ),
                        ),
                        h('td', { className: 'tiana-tabular' }, item.kind === 'directory' ? '—' : formatBytes(item.size)),
                        h('td', { className: 'tiana-tabular', style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, formatFullTime(item.modified_at)),
                        h(
                          'td',
                          { style: { textAlign: 'right', whiteSpace: 'nowrap' } },
                          item.kind === 'file'
                            ? h('a', { href: `/api/tiana/files/content?path=${encodeURIComponent(item.path)}&download=1`, download: nameOf(item.path), className: 'tiana-icon-btn', 'aria-label': `下载 ${nameOf(item.path)}` }, h(ConsoleIcon, { name: 'download', size: 14 }))
                            : null,
                          ' ',
                          h('button', { type: 'button', className: 'tiana-icon-btn is-danger', 'aria-label': `删除 ${nameOf(item.path)}`, onClick: () => setDeletePaths([item.path]) }, h(ConsoleIcon, { name: 'trash', size: 14 })),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
        h(
          'div',
          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', borderTop: '1px solid var(--dsw-alias-border-l1)', fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } },
          h('span', null, t('files.footerNote')),
          h(
            'div',
            { style: { display: 'flex', gap: '6px' } },
            cursor ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => navigateDir(path, '') }, t('console.firstPage')) : null,
            nextCursor ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => navigateDir(path, nextCursor) }, t('console.nextPage')) : null,
          ),
        ),
      ),
      // New Folder Modal
      h(
        ModalDialog,
        {
          open: folderOpen,
          title: t('files.newFolder'),
          closeDisabled: folderBusy,
          onClose: () => setFolderOpen(false),
          footer: h(
            React.Fragment,
            null,
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: folderBusy, onClick: () => setFolderOpen(false) }, t('console.cancel')),
            h('button', { type: 'submit', form: 'tiana-new-folder-form', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: folderBusy }, folderBusy ? t('console.creating') : t('console.create')),
          ),
        },
        h(
          'form',
          { id: 'tiana-new-folder-form', onSubmit: createFolder },
          h(
            'div',
            { className: 'tiana-c-field' },
            h('label', null, t('console.folderName')),
            h('input', { className: 'tiana-c-input', value: folderName, disabled: folderBusy, 'aria-invalid': folderError ? 'true' : undefined, onChange: (e) => { setFolderName(e.target.value); setFolderError(''); } }),
            folderError ? h('span', { className: 'tiana-c-field-error' }, folderError) : null,
          ),
        ),
      ),
      // Upload Queue Modal (inline conflict confirmation — NO nested modal!)
      h(
        ModalDialog,
        {
          open: uploadOpen,
          title: t('files.uploadTitle'),
          size: 'lg',
          onClose: () => setUploadOpen(false),
          footer: h(
            React.Fragment,
            null,
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => fileInputRef.current?.click() }, t('files.addMore')),
            h(
              'button',
              {
                type: 'button',
                className: 'tiana-btn tiana-btn-primary tiana-btn-small',
                disabled: !transfers.some((tr) => tr.status === 'ready') || transfers.some((tr) => tr.status === 'uploading'),
                onClick: () => {
                  void (async () => {
                    for (const tr of transfersRef.current.filter((x) => x.status === 'ready')) {
                      await runUpload(tr, false);
                    }
                  })();
                },
              },
              t('files.startUpload'),
            ),
          ),
        },
        ...transfers.map((tr) =>
          h(
            'div',
            { key: tr.id, className: 'tiana-c-panel', style: { padding: '12px' } },
            h(
              'div',
              { className: 'tiana-c-field' },
              h('label', null, t('console.savePath')),
              h('input', { className: 'tiana-c-input tiana-c-mono', value: tr.path, disabled: tr.status !== 'ready', onChange: (e) => patchTransfer(tr.id, { path: e.target.value }) }),
            ),
            h('div', { className: 'tiana-tabular', style: { marginTop: '6px', fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } }, `${formatBytes(tr.file.size)} · ${{ ready: '等待上传', uploading: '上传中…', done: '上传完成', conflict: '同名文件', too_large: '超过上限', error: '未完成', cancelled: '已取消' }[tr.status]}`),
            tr.error ? h('div', { role: 'alert', className: 'tiana-c-field-error', style: { marginTop: '4px' } }, tr.error) : null,
            tr.status === 'conflict' && tr.confirmReplace
              ? h(
                  'div',
                  { className: 'tiana-inline-conflict', role: 'alert' },
                  h('strong', null, t('files.conflictTitle')),
                  h('p', { style: { margin: '4px 0 8px' } }, t('files.conflictBody')),
                  h(
                    'div',
                    { style: { display: 'flex', gap: '8px' } },
                    h('button', { type: 'button', className: 'tiana-btn tiana-btn-danger tiana-btn-small', onClick: () => void runUpload(tr, true) }, t('files.confirmReplace')),
                    h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => patchTransfer(tr.id, { status: 'cancelled', confirmReplace: false }) }, t('console.cancel')),
                  ),
                )
              : null,
            tr.uploadId && (tr.status === 'error' || tr.status === 'cancelled')
              ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', style: { marginTop: '6px' }, onClick: () => void checkUpload(tr) }, t('files.checkResult'))
              : null,
          ),
        ),
      ),
      // Preview Modal
      h(
        ModalDialog,
        {
          open: Boolean(previewItem),
          title: previewItem ? nameOf(previewItem.path) : '',
          size: 'lg',
          onClose: () => setPreviewItem(null),
          footer: previewItem
            ? h('a', { href: `/api/tiana/files/content?path=${encodeURIComponent(previewItem.path)}&download=1`, download: nameOf(previewItem.path), className: 'tiana-btn tiana-btn-primary tiana-btn-small', style: { textDecoration: 'none' } }, h(ConsoleIcon, { name: 'download', size: 14 }), t('files.download'))
            : null,
        },
        previewItem
          ? /\.(?:png|jpe?g|gif|webp|avif|bmp)$/i.test(previewItem.path)
            ? h('img', { src: `/api/tiana/files/content?path=${encodeURIComponent(previewItem.path)}`, alt: nameOf(previewItem.path), style: { maxWidth: '100%', maxHeight: '55vh', objectFit: 'contain', display: 'block', margin: '0 auto' } })
            : /\.(?:txt|md|csv|json|log|ya?ml|toml)$/i.test(previewItem.path) && Number(previewItem.size) <= 256 * 1024
              ? previewError
                ? h('div', { role: 'alert', className: 'tiana-c-alert is-error' }, previewError)
                : h('pre', { className: 'tiana-c-mono tiana-scroll-box', style: { margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' } }, previewText ?? t('console.loading'))
              : h('p', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-secondary)' } }, t('files.previewUnsupported'))
          : null,
      ),
      // Delete Confirm
      h(ConfirmDialog, {
        open: deletePaths.length > 0,
        title: t('files.deleteTitle'),
        body: '文件删除后不可恢复；删除文件夹不会删除其中的文件。',
        confirmLabel: t('files.deleteConfirm'),
        cancelLabel: t('console.cancel'),
        danger: true,
        busy: deleteBusy,
        onConfirm: handleDelete,
        onCancel: () => setDeletePaths([]),
      }, h('ul', { style: { margin: 0, paddingLeft: '18px', fontSize: '12px' } }, ...deletePaths.map((p) => h('li', { key: p, className: 'tiana-c-mono' }, nameOf(p))))),
    );
  };
}
