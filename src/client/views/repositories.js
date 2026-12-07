/**
 * 6. Code Repositories View (代码仓库)
 * - 4 Detail Tabs: 概览 (with linked Web app) / 仓库浏览 (on-demand wake) / 监控 / 连接管理
 * - Whole-instance delete requires typing exact repository name.
 */
export function createRepositoriesView(React, ui) {
  const {
    h,
    ConsoleIcon,
    apiCall,
    formatBytes,
    formatCompute,
    formatFullTime,
    formatRelativeTime,
    instanceStateMeta,
    ModalDialog,
    ConfirmDialog,
    DangerInstanceDeleteDialog,
    PageHeader,
    StatusBadge,
    CopyChip,
    ErrorBanner,
    PaginationBar,
    TabBar,
    ScrollTableWrap,
    TokenPanel,
    InstanceMetricsSection,
  } = ui;

  return function RepositoriesView({ t, spaceGeneration, spaceName, showSpacePill, onNotice }) {
    const [viewMode, setViewMode] = React.useState('table');
    const [searchInput, setSearchInput] = React.useState('');
    const [search, setSearch] = React.useState('');
    const [groupId, setGroupId] = React.useState('');
    const [groups, setGroups] = React.useState([]);
    const [page, setPage] = React.useState(1);
    const [totalPages, setTotalPages] = React.useState(1);
    const [items, setItems] = React.useState([]);
    const [usageMap, setUsageMap] = React.useState({});
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState('');

    // Create modal
    const [createOpen, setCreateOpen] = React.useState(false);
    const [createName, setCreateName] = React.useState('');
    const [createNotes, setCreateNotes] = React.useState('');
    const [createBusy, setCreateBusy] = React.useState(false);
    const [createError, setCreateError] = React.useState('');

    // Detail state
    const [selectedId, setSelectedId] = React.useState('');
    const [detail, setDetail] = React.useState(null);
    const [linkedApp, setLinkedApp] = React.useState(null);
    const [detailLoading, setDetailLoading] = React.useState(false);
    const [detailError, setDetailError] = React.useState('');
    const [tab, setTab] = React.useState('overview');

    // On-demand repository browser state
    const [browseLoaded, setBrowseLoaded] = React.useState(false);
    const [browseMode, setBrowseMode] = React.useState('files');
    const [refs, setRefs] = React.useState([]);
    const [currentRef, setCurrentRef] = React.useState('main');
    const [treePath, setTreePath] = React.useState('');
    const [entries, setEntries] = React.useState([]);
    const [commits, setCommits] = React.useState([]);
    const [fileContent, setFileContent] = React.useState(null); // { path, text }
    const [browseLoading, setBrowseLoading] = React.useState(false);
    const [browseError, setBrowseError] = React.useState('');

    // Actions
    const [editOpen, setEditOpen] = React.useState(false);
    const [editName, setEditName] = React.useState('');
    const [editNotes, setEditNotes] = React.useState('');
    const [toggleTarget, setToggleTarget] = React.useState(null);
    const [deleteOpen, setDeleteOpen] = React.useState(false);
    const [deleteError, setDeleteError] = React.useState('');
    const [actionBusy, setActionBusy] = React.useState(false);

    const loadList = React.useCallback(async (p = page, q = search, g = groupId, signal) => {
      setLoading(true);
      setError('');
      try {
        const qs = new URLSearchParams({ engine: 'git', page: String(p), page_size: '20' });
        if (q) qs.set('search', q);
        if (g) qs.set('group_id', g);
        const [data, grp] = await Promise.all([
          apiCall(`/api/tiana/instances?${qs}`, { signal }),
          apiCall('/api/tiana/groups?page=1&page_size=50', { signal }).catch(() => ({ items: [] })),
        ]);
        if (signal?.aborted) return;
        const list = Array.isArray(data?.items) ? data.items : [];
        setItems(list);
        setTotalPages(Math.max(1, Number(data?.total_pages || 1)));
        setGroups(Array.isArray(grp?.items) ? grp.items : []);
        if (list.length > 0) {
          const uqs = new URLSearchParams();
          for (const it of list) uqs.append('instance_id', it.id);
          apiCall(`/api/tiana/usage?${uqs}`, { signal })
            .then((u) => {
              if (signal?.aborted) return;
              const map = {};
              for (const row of u?.instances ?? []) map[row.instance_id] = row;
              setUsageMap(map);
            })
            .catch(() => undefined);
        }
      } catch (e) {
        if (!signal?.aborted) setError(e.message || '无法加载代码仓库，请重试。');
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    }, [page, search, groupId]);

    const loadDetail = React.useCallback(async (id, signal) => {
      setDetailLoading(true);
      setDetailError('');
      setLinkedApp(null);
      setBrowseLoaded(false);
      setEntries([]);
      setCommits([]);
      setFileContent(null);
      try {
        const d = await apiCall(`/api/tiana/instances/detail?id=${encodeURIComponent(id)}`, { signal });
        if (signal?.aborted) return;
        setDetail(d);
        apiCall('/api/tiana/instances?engine=web&page=1&page_size=50', { signal })
          .then((w) => {
            if (signal?.aborted) return;
            const hit = (w?.items ?? []).find((x) => x.web?.git_instance_id === id);
            setLinkedApp(hit ? hit.display_name : null);
          })
          .catch(() => undefined);
      } catch (e) {
        if (!signal?.aborted) setDetailError(e.status === 404 ? t('repo.notFound') : e.message);
      } finally {
        if (!signal?.aborted) setDetailLoading(false);
      }
    }, [t]);

    React.useEffect(() => {
      const ac = new AbortController();
      setSelectedId('');
      setDetail(null);
      setTab('overview');
      setBrowseLoaded(false);
      setPage(1);
      setSearch('');
      setSearchInput('');
      setGroupId('');
      void loadList(1, '', '', ac.signal);
      return () => ac.abort();
    }, [spaceGeneration]);

    async function wakeAndBrowse(refName = currentRef, nextPath = '', mode = browseMode) {
      const inst = detail?.instance;
      if (!inst?.endpoint_id) return;
      setBrowseLoading(true);
      setBrowseError('');
      setFileContent(null);
      try {
        let targetRef = refName;
        if (!browseLoaded) {
          const refData = await apiCall(`/api/tiana/git/refs?id=${encodeURIComponent(inst.id)}&endpoint_id=${encodeURIComponent(inst.endpoint_id)}`);
          const allRefs = [...(refData?.branches ?? []), ...(refData?.tags ?? [])].map((r) => r.name || r);
          setRefs(allRefs);
          if (allRefs.length > 0 && !allRefs.includes(targetRef)) targetRef = allRefs[0];
          setCurrentRef(targetRef);
        }
        if (mode === 'files') {
          const qs = new URLSearchParams({ id: inst.id, endpoint_id: inst.endpoint_id, ref: targetRef });
          if (nextPath) qs.set('path', nextPath);
          const treeData = await apiCall(`/api/tiana/git/tree?${qs}`);
          setEntries(Array.isArray(treeData?.entries) ? treeData.entries : []);
          setTreePath(nextPath);
        } else {
          const qs = new URLSearchParams({ id: inst.id, endpoint_id: inst.endpoint_id, ref: targetRef });
          const commitData = await apiCall(`/api/tiana/git/commits?${qs}`);
          setCommits(Array.isArray(commitData?.items) ? commitData.items : []);
        }
        setBrowseLoaded(true);
      } catch (e) {
        setBrowseError(e.message || '读取仓库内容失败，请重试。');
      } finally {
        setBrowseLoading(false);
      }
    }

    async function openBlob(entryName) {
      const inst = detail?.instance;
      if (!inst?.endpoint_id) return;
      const fullPath = treePath ? `${treePath}/${entryName}` : entryName;
      setBrowseLoading(true);
      setBrowseError('');
      try {
        const qs = new URLSearchParams({ id: inst.id, endpoint_id: inst.endpoint_id, ref: currentRef, path: fullPath });
        const blob = await apiCall(`/api/tiana/git/blob?${qs}`);
        setFileContent({ path: fullPath, text: typeof blob?.content === 'string' ? blob.content : (blob?.raw || '') });
      } catch (e) {
        setBrowseError(e.message);
      } finally {
        setBrowseLoading(false);
      }
    }

    async function handleCreate(e) {
      e.preventDefault();
      if (!createName.trim() || createBusy) return;
      setCreateBusy(true);
      setCreateError('');
      try {
        const res = await apiCall('/api/tiana/instances/create', {
          method: 'POST',
          body: { display_name: createName.trim(), notes: createNotes.trim(), engine: 'git', product_family: 'agentic' },
        });
        setCreateOpen(false);
        setCreateName('');
        setCreateNotes('');
        onNotice?.('已提交代码仓库创建任务。');
        if (res?.instance_id) {
          setSelectedId(res.instance_id);
          setTab('overview');
          void loadDetail(res.instance_id);
        } else {
          void loadList(1, search, groupId);
        }
      } catch (err) {
        setCreateError(err.message);
      } finally {
        setCreateBusy(false);
      }
    }

    // ================= Detail View =================
    if (selectedId) {
      const inst = detail?.instance;
      const repoUrl = inst?.endpoint_id ? `tiana://${inst.endpoint_id}.db.service.tianacloud.com/repo.git` : '';
      return h(
        'div',
        { className: 'tiana-console-wrap' },
        h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', style: { marginBottom: '12px' }, onClick: () => { setSelectedId(''); setDetail(null); } }, h(ConsoleIcon, { name: 'arrowLeft', size: 14 }), t('repo.title')),
        detailLoading
          ? h('div', { className: 'tiana-c-skeleton', style: { height: '160px' } })
          : detailError || !inst
            ? h(ErrorBanner, { message: detailError || t('repo.notFound'), onRetry: () => void loadDetail(selectedId), retryLabel: t('console.retry') })
            : h(
                React.Fragment,
                null,
                h(
                  'div',
                  { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' } },
                  h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' } }, h('h1', { className: 'tiana-c-title', style: { fontSize: '20px' } }, inst.display_name), h(StatusBadge, instanceStateMeta(inst, t))),
                  h(
                    'div',
                    { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
                    inst.product_state === 'ACTIVE'
                      ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-warn tiana-btn-small', disabled: inst.deletion_pending || (!inst.enabled && inst.access?.admin_blocked), onClick: () => setToggleTarget(!inst.enabled) }, inst.enabled ? t('console.disable') : t('console.enable'))
                      : null,
                    h('button', { type: 'button', className: 'tiana-btn tiana-btn-danger tiana-btn-small', disabled: inst.deletion_pending, onClick: () => { setDeleteError(''); setDeleteOpen(true); } }, t('repo.deleteBtn')),
                  ),
                ),
                h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' } }, h('code', { className: 'tiana-c-mono', style: { color: 'var(--dsw-alias-label-secondary)' } }, inst.id), h(CopyChip, { value: inst.id, t })),
                h(TabBar, {
                  ariaLabel: t('repo.title'),
                  activeId: tab,
                  onSelect: setTab,
                  tabs: [
                    { id: 'overview', label: t('repo.tab.overview') },
                    { id: 'browse', label: t('repo.tab.browse') },
                    { id: 'metrics', label: t('repo.tab.metrics') },
                    { id: 'connection', label: t('repo.tab.connection') },
                  ],
                }),
                tab === 'overview'
                  ? h(
                      'div',
                      { className: 'tiana-c-panel' },
                      h('div', { className: 'tiana-c-panel-head' }, h('h3', { className: 'tiana-c-panel-title' }, t('console.basicInfo')), h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => { setEditName(inst.display_name || ''); setEditNotes(inst.notes || ''); setEditOpen(true); } }, t('console.edit'))),
                      h(
                        'div',
                        { className: 'tiana-c-kv' },
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.nameLabel')), h('span', { className: 'tiana-c-kv-val' }, inst.display_name)),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.notesLabel')), h('span', { className: 'tiana-c-kv-val' }, inst.notes || t('console.noNotes'))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('repo.linkedWeb')), h('span', { className: 'tiana-c-kv-val' }, linkedApp || t('console.none'))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.createdAtLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(inst.created_at))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.updatedAtLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(inst.updated_at))),
                      ),
                    )
                  : tab === 'browse'
                    ? inst.enabled === false
                      ? h('div', { className: 'tiana-c-alert is-warn' }, '仓库已停用，请先启用后再浏览。')
                      : h(
                          'div',
                          { className: 'tiana-c-panel', style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
                          h(ErrorBanner, { message: browseError, onRetry: () => void wakeAndBrowse(currentRef, treePath, browseMode), retryLabel: t('console.retry') }),
                          !browseLoaded
                            ? h(
                                'div',
                                { style: { textAlign: 'center', padding: '36px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' } },
                                h(ConsoleIcon, { name: 'gitBranch', size: 28 }),
                                h('strong', { style: { fontSize: '14px' } }, t('repo.browse.wakeTitle')),
                                h('p', { style: { margin: 0, fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('repo.browse.wakeHint')),
                                h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: browseLoading, onClick: () => void wakeAndBrowse() }, browseLoading ? t('console.wakingRepo') : t('repo.browse.wakeBtn')),
                              )
                            : h(
                                React.Fragment,
                                null,
                                h(
                                  'div',
                                  { className: 'tiana-c-toolbar' },
                                  h('select', { className: 'tiana-c-select', 'aria-label': '分支或标签', value: currentRef, onChange: (e) => { setCurrentRef(e.target.value); void wakeAndBrowse(e.target.value, '', browseMode); } }, ...(refs.length ? refs : [currentRef]).map((r) => h('option', { key: r, value: r }, r))),
                                  h(
                                    'div',
                                    { className: 'tiana-c-segmented' },
                                    h('button', { type: 'button', className: browseMode === 'files' ? 'is-active' : '', onClick: () => { setBrowseMode('files'); void wakeAndBrowse(currentRef, '', 'files'); } }, t('repo.browse.files')),
                                    h('button', { type: 'button', className: browseMode === 'commits' ? 'is-active' : '', onClick: () => { setBrowseMode('commits'); void wakeAndBrowse(currentRef, '', 'commits'); } }, t('repo.browse.commits')),
                                  ),
                                ),
                                browseLoading
                                  ? h('div', { className: 'tiana-c-skeleton' })
                                  : fileContent
                                    ? h(
                                        'div',
                                        { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
                                        h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }, h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setFileContent(null) }, t('console.backToDir')), h(CopyChip, { value: fileContent.text, t })),
                                        h('pre', { className: 'tiana-c-mono tiana-scroll-box', style: { margin: 0, padding: '10px', borderRadius: '8px', background: 'var(--dsw-alias-bg-base)', border: '1px solid var(--dsw-alias-border-l1)', whiteSpace: 'pre-wrap' } }, fileContent.text),
                                      )
                                    : browseMode === 'files'
                                      ? entries.length === 0
                                        ? h('p', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-secondary)' } }, t('repo.browse.emptyRepo'))
                                        : h(
                                            ScrollTableWrap,
                                            null,
                                            h(
                                              'table',
                                              { className: 'tiana-c-table' },
                                              h(
                                                'tbody',
                                                null,
                                                ...entries.map((entry) =>
                                                  h(
                                                    'tr',
                                                    { key: entry.name },
                                                    h(
                                                      'td',
                                                      null,
                                                      h(
                                                        'button',
                                                        { type: 'button', className: 'tiana-c-link-btn', style: { display: 'inline-flex', alignItems: 'center', gap: '8px' }, onClick: () => (entry.kind === 'directory' ? void wakeAndBrowse(currentRef, treePath ? `${treePath}/${entry.name}` : entry.name, 'files') : void openBlob(entry.name)) },
                                                        h(ConsoleIcon, { name: entry.kind === 'directory' ? 'folder' : 'file', size: 15 }),
                                                        entry.name,
                                                      ),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            ),
                                          )
                                      : h(
                                          ScrollTableWrap,
                                          null,
                                          h(
                                            'table',
                                            { className: 'tiana-c-table' },
                                            h('thead', null, h('tr', null, h('th', null, t('console.commitVer')), h('th', null, t('console.commitMsg')), h('th', null, t('console.commitAuthor')), h('th', null, t('console.commitTime')))),
                                            h(
                                              'tbody',
                                              null,
                                              ...commits.map((c) =>
                                                h('tr', { key: c.oid || c.id }, h('td', { className: 'tiana-c-mono' }, String(c.oid || c.id || '').slice(0, 10)), h('td', null, c.message || '—'), h('td', null, c.author || '—'), h('td', { className: 'tiana-tabular' }, formatFullTime(c.timestamp))),
                                              ),
                                            ),
                                          ),
                                        ),
                              ),
                        )
                    : tab === 'metrics'
                      ? h(InstanceMetricsSection, { instanceId: inst.id, branch: 'main', spaceGeneration, t })
                      : h(
                          'div',
                          { style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
                          h(
                            'div',
                            { className: 'tiana-c-panel' },
                            h('h3', { className: 'tiana-c-panel-title', style: { marginBottom: '10px' } }, t('repo.conn.address')),
                            h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' } }, h('code', { className: 'tiana-c-mono' }, repoUrl || t('console.readyAfterAssign')), repoUrl ? h(CopyChip, { value: repoUrl, t }) : null),
                            h('p', { style: { margin: '0 0 8px', fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('repo.conn.cloneHint')),
                            repoUrl ? h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, h('code', { className: 'tiana-c-mono' }, `git clone ${repoUrl}`), h(CopyChip, { value: `git clone ${repoUrl}`, t })) : null,
                          ),
                          inst.endpoint_id ? h(TokenPanel, { instanceId: inst.id, endpointId: inst.endpoint_id, title: t('console.repoTokens'), spaceGeneration, t }) : null,
                        ),
                h(
                  ModalDialog,
                  {
                    open: editOpen,
                    title: t('console.edit'),
                    closeDisabled: actionBusy,
                    onClose: () => setEditOpen(false),
                    footer: h(
                      React.Fragment,
                      null,
                      h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setEditOpen(false) }, t('console.cancel')),
                      h('button', {
                        type: 'button',
                        className: 'tiana-btn tiana-btn-primary tiana-btn-small',
                        disabled: actionBusy || !editName.trim(),
                        onClick: () => {
                          setActionBusy(true);
                          apiCall('/api/tiana/instances/edit', { method: 'POST', body: { id: inst.id, revision: detail.revision, display_name: editName.trim(), notes: editNotes.trim() } })
                            .then((next) => { setDetail(next); setEditOpen(false); onNotice?.('信息已更新。'); })
                            .catch((e) => onNotice?.(e.message))
                            .finally(() => setActionBusy(false));
                        },
                      }, t('console.save')),
                    ),
                  },
                  h('div', { className: 'tiana-c-field' }, h('label', null, t('console.nameLabel')), h('input', { className: 'tiana-c-input', value: editName, onChange: (e) => setEditName(e.target.value) })),
                  h('div', { className: 'tiana-c-field' }, h('label', null, t('console.notesLabel')), h('textarea', { className: 'tiana-c-textarea', rows: 3, value: editNotes, onChange: (e) => setEditNotes(e.target.value) })),
                ),
                h(ConfirmDialog, {
                  open: toggleTarget !== null,
                  title: toggleTarget ? t('console.enableRepo') : t('console.disableRepo'),
                  body: toggleTarget ? '启用后仓库将恢复克隆与推送访问。' : '停用后仓库将暂停克隆与推送，重新启用后恢复。',
                  confirmLabel: toggleTarget ? t('console.enableRepo') : t('console.disableRepo'),
                  cancelLabel: t('console.cancel'),
                  danger: !toggleTarget,
                  busy: actionBusy,
                  onConfirm: () => {
                    setActionBusy(true);
                    apiCall('/api/tiana/instances/enabled', { method: 'POST', body: { id: inst.id, enabled: toggleTarget } })
                      .then(() => { setToggleTarget(null); void loadDetail(inst.id); })
                      .catch((e) => onNotice?.(e.message))
                      .finally(() => setActionBusy(false));
                  },
                  onCancel: () => setToggleTarget(null),
                }),
                h(DangerInstanceDeleteDialog, {
                  open: deleteOpen,
                  title: t('repo.deleteTitle'),
                  body: t('repo.deleteBody'),
                  targetName: inst.display_name,
                  confirmLabel: t('repo.deleteBtn'),
                  busy: actionBusy,
                  error: deleteError,
                  t,
                  onConfirm: () => {
                    setActionBusy(true);
                    setDeleteError('');
                    apiCall('/api/tiana/instances/delete', { method: 'POST', body: { id: inst.id } })
                      .then(() => { setDeleteOpen(false); onNotice?.('已提交删除仓库任务。'); setSelectedId(''); void loadList(1, search, groupId); })
                      .catch((e) => setDeleteError(e.message))
                      .finally(() => setActionBusy(false));
                  },
                  onCancel: () => setDeleteOpen(false),
                }),
              ),
      );
    }

    // ================= List View =================
    return h(
      'div',
      { className: 'tiana-console-wrap' },
      h(PageHeader, {
        title: t('repo.title'),
        subtitle: t('repo.subtitle'),
        spaceName,
        showSpacePill,
        primaryAction: h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', onClick: () => { setCreateError(''); setCreateOpen(true); } }, h(ConsoleIcon, { name: 'plus', size: 14 }), t('repo.create')),
        toolbar: h(
          React.Fragment,
          null,
          h('form', { onSubmit: (e) => { e.preventDefault(); setSearch(searchInput.trim()); setPage(1); void loadList(1, searchInput.trim(), groupId); } }, h('input', { className: 'tiana-c-input', style: { width: '210px' }, placeholder: t('console.search'), 'aria-label': t('console.search'), value: searchInput, onChange: (e) => setSearchInput(e.target.value) })),
          h(
            'select',
            { className: 'tiana-c-select', 'aria-label': t('console.groupLabel'), value: groupId, onChange: (e) => { setGroupId(e.target.value); setPage(1); void loadList(1, search, e.target.value); } },
            h('option', { value: '' }, t('console.allGroups')),
            h('option', { value: '_' }, t('console.ungrouped')),
            ...groups.map((g) => h('option', { key: g.id, value: g.id }, g.name)),
          ),
          h('button', { type: 'button', className: 'tiana-icon-btn', 'aria-label': t('console.tableView'), onClick: () => setViewMode('table') }, h(ConsoleIcon, { name: 'list', size: 14 })),
          h('button', { type: 'button', className: 'tiana-icon-btn', 'aria-label': t('console.cardView'), onClick: () => setViewMode('cards') }, h(ConsoleIcon, { name: 'grid', size: 14 })),
          h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: loading, onClick: () => void loadList(page, search, groupId) }, h(ConsoleIcon, { name: 'refresh', size: 14 }), t('console.refresh')),
        ),
      }),
      h(ErrorBanner, { message: error, onRetry: () => void loadList(page, search, groupId), retryLabel: t('console.retry') }),
      loading
        ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } }, h('div', { className: 'tiana-c-skeleton' }), h('div', { className: 'tiana-c-skeleton' }))
        : items.length === 0
          ? h(
              'div',
              { className: 'tiana-empty' },
              h('div', { className: 'tiana-empty-title' }, search || groupId ? '没有匹配的代码仓库' : t('repo.emptyTitle')),
              h('div', { className: 'tiana-empty-hint' }, search || groupId ? '请调整筛选条件重试。' : t('repo.emptyHint')),
            )
          : viewMode === 'table'
            ? h(
                ScrollTableWrap,
                null,
                h(
                  'table',
                  { className: 'tiana-c-table' },
                  h('thead', null, h('tr', null, h('th', null, t('console.nameLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.groupLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.statusLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.storageLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.computeLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.updatedAtLabel')))),
                  h(
                    'tbody',
                    null,
                    ...items.map((item) => {
                      const u = usageMap[item.id];
                      return h(
                        'tr',
                        { key: item.id },
                        h(
                          'td',
                          null,
                          h('button', { type: 'button', className: 'tiana-c-link-btn tiana-c-name-ellipsis', title: item.display_name, onClick: () => { setSelectedId(item.id); setTab('overview'); void loadDetail(item.id); } }, item.display_name),
                          h('div', { className: 'tiana-c-subline' }, `${item.id}${item.notes ? ` · ${item.notes}` : ''}`),
                        ),
                        h('td', { className: 'tiana-c-nowrap' }, item.group_name || t('console.ungrouped')),
                        h('td', { className: 'tiana-c-nowrap' }, h(StatusBadge, instanceStateMeta(item, t))),
                        h('td', { className: 'tiana-tabular tiana-c-nowrap' }, formatBytes(u?.storage_used)),
                        h('td', { className: 'tiana-tabular tiana-c-nowrap' }, formatCompute(u?.compute_used)),
                        h('td', { className: 'tiana-tabular tiana-c-nowrap', title: `${t('console.createdAtLabel')}：${formatFullTime(item.created_at)}\n${t('console.updatedAtLabel')}：${formatFullTime(item.updated_at)}` }, formatRelativeTime(item.updated_at)),
                      );
                    }),
                  ),
                ),
              )
            : h(
                'div',
                { className: 'tiana-c-grid' },
                ...items.map((item) =>
                  h(
                    'div',
                    { key: item.id, className: 'tiana-c-card' },
                    h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' } }, h('button', { type: 'button', className: 'tiana-c-link-btn tiana-c-name-ellipsis', title: item.display_name, onClick: () => { setSelectedId(item.id); setTab('overview'); void loadDetail(item.id); } }, item.display_name), h(StatusBadge, instanceStateMeta(item, t))),
                    h('div', { className: 'tiana-c-subline' }, item.notes || t('console.noNotes')),
                    h('div', { className: 'tiana-tabular', style: { fontSize: '11px', color: 'var(--dsw-alias-label-secondary)', marginTop: 'auto' } }, formatRelativeTime(item.updated_at)),
                  ),
                ),
              ),
      h(PaginationBar, { page, totalPages, busy: loading, onPrev: () => { const p = Math.max(1, page - 1); setPage(p); void loadList(p, search, groupId); }, onNext: () => { const p = page + 1; setPage(p); void loadList(p, search, groupId); }, t }),
      h(
        ModalDialog,
        {
          open: createOpen,
          title: t('repo.create'),
          closeDisabled: createBusy,
          onClose: () => setCreateOpen(false),
          footer: h(
            React.Fragment,
            null,
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: createBusy, onClick: () => setCreateOpen(false) }, t('console.cancel')),
            h('button', { type: 'submit', form: 'tiana-create-repo-form', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: createBusy || !createName.trim() }, createBusy ? t('console.creating') : t('console.create')),
          ),
        },
        h(
          'form',
          { id: 'tiana-create-repo-form', onSubmit: handleCreate, style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
          h('div', { className: 'tiana-c-field' }, h('label', null, t('console.nameLabel')), h('input', { className: 'tiana-c-input', value: createName, onChange: (e) => setCreateName(e.target.value), required: true })),
          h('div', { className: 'tiana-c-field' }, h('label', null, t('console.notesLabel')), h('textarea', { className: 'tiana-c-textarea', rows: 2, value: createNotes, onChange: (e) => setCreateNotes(e.target.value) })),
          createError ? h('div', { role: 'alert', className: 'tiana-c-alert is-error' }, createError) : null,
        ),
      ),
    );
  };
}
