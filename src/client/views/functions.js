/**
 * 1. Backend Services View (后端服务)
 * - 7 Detail Tabs: 概览 / 源码 / 构建 / 配置 / 连接 / 日志与监控 (segmented) / 调用测试
 * - Integrates `confirmLeaveIfDirty` across back / tab switch / nav / space switch.
 * - Masks custom invoke token and clears sensitive state on tab switch or unmount.
 */
export function createFunctionsView(React, ui) {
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
    SecretMaskInput,
    ErrorBanner,
    PaginationBar,
    TabBar,
    ScrollTableWrap,
    TokenPanel,
    InstanceMetricsSection,
  } = ui;

  const BUILD_STATUS_ZH = {
    queued: '等待构建',
    resolving: '准备依赖',
    compiling: '编译中',
    uploading: '上传中',
    publishing: '发布中',
    published: '已发布',
    failed: '失败',
    superseded: '已被新版本替代',
    deleted: '制品已删除',
    cancelled: '已取消',
  };

  return function FunctionsView({
    t,
    spaceGeneration,
    spaceName,
    showSpacePill,
    setDirty,
    confirmLeaveIfDirty,
    onNotice,
  }) {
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
    const [detail, setDetail] = React.useState(null); // { instance, revision }
    const [fnMeta, setFnMeta] = React.useState(null);
    const [detailLoading, setDetailLoading] = React.useState(false);
    const [detailError, setDetailError] = React.useState('');
    const [tab, setTab] = React.useState('overview');
    const [logsSegment, setLogsSegment] = React.useState('logs');

    // Edit / Enable / Delete dialogs
    const [editOpen, setEditOpen] = React.useState(false);
    const [editName, setEditName] = React.useState('');
    const [editNotes, setEditNotes] = React.useState('');
    const [actionBusy, setActionBusy] = React.useState(false);
    const [toggleTarget, setToggleTarget] = React.useState(null);
    const [deleteOpen, setDeleteOpen] = React.useState(false);
    const [deleteGit, setDeleteGit] = React.useState(false);
    const [deleteError, setDeleteError] = React.useState('');

    // Source tab
    const [srcEntries, setSrcEntries] = React.useState([]);
    const [srcFile, setSrcFile] = React.useState('');
    const [srcContent, setSrcContent] = React.useState('');
    const [srcSaved, setSrcSaved] = React.useState('');
    const [srcCommit, setSrcCommit] = React.useState('');
    const [srcLoading, setSrcLoading] = React.useState(false);
    const [srcError, setSrcError] = React.useState('');

    // Builds tab
    const [builds, setBuilds] = React.useState([]);
    const [release, setRelease] = React.useState(null);
    const [runtime, setRuntime] = React.useState(null);
    const [buildsLoading, setBuildsLoading] = React.useState(false);
    const [buildLogModal, setBuildLogModal] = React.useState(null);
    const [buildLogText, setBuildLogText] = React.useState('');

    // Config tab
    const [paramsList, setParamsList] = React.useState([]);
    const [paramsDirty, setParamsDirty] = React.useState(false);
    const [paramsAppStatus, setParamsAppStatus] = React.useState('');
    const [cors, setCors] = React.useState({ origins: [], methods: [], headers: [], expose_headers: [] });
    const [svcCfg, setSvcCfg] = React.useState(null);
    const [cfgOpenAdv, setCfgOpenAdv] = React.useState(false);
    const [cfgLoading, setCfgLoading] = React.useState(false);
    const [cfgError, setCfgError] = React.useState('');

    // Runtime logs tab
    const [logStream, setLogStream] = React.useState('');
    const [logItems, setLogItems] = React.useState([]);
    const [logLoading, setLogLoading] = React.useState(false);
    const [logError, setLogError] = React.useState('');

    // Invoke tab (cleared on tab switch/unmount!)
    const [invMethod, setInvMethod] = React.useState('GET');
    const [invPath, setInvPath] = React.useState('/');
    const [invAuthMode, setInvAuthMode] = React.useState('account');
    const [invCustomToken, setInvCustomToken] = React.useState('');
    const [invBody, setInvBody] = React.useState('');
    const [invResp, setInvResp] = React.useState(null);
    const [invBusy, setInvBusy] = React.useState(false);
    const [invError, setInvError] = React.useState('');

    const clearInvokeSecrets = React.useCallback(() => {
      setInvCustomToken('');
      setInvResp(null);
      setInvError('');
    }, []);

    const loadList = React.useCallback(async (p = page, q = search, g = groupId, signal) => {
      setLoading(true);
      setError('');
      try {
        const qs = new URLSearchParams({ engine: 'function', page: String(p), page_size: '20' });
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
        if (!signal?.aborted) setError(e.message || '无法加载后端服务列表，请重试。');
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    }, [page, search, groupId]);

    const loadDetail = React.useCallback(async (id, signal) => {
      setDetailLoading(true);
      setDetailError('');
      try {
        const [d, f] = await Promise.all([
          apiCall(`/api/tiana/instances/detail?id=${encodeURIComponent(id)}`, { signal }),
          apiCall(`/api/tiana/functions/detail?id=${encodeURIComponent(id)}`, { signal }).catch(() => null),
        ]);
        if (signal?.aborted) return;
        setDetail(d);
        setFnMeta(f);
      } catch (e) {
        if (!signal?.aborted) setDetailError(e.status === 404 ? t('fn.notFound') : e.message);
      } finally {
        if (!signal?.aborted) setDetailLoading(false);
      }
    }, [t]);

    // Reset on space switch
    React.useEffect(() => {
      const ac = new AbortController();
      setSelectedId('');
      setDetail(null);
      setTab('overview');
      setDirty?.(false);
      clearInvokeSecrets();
      setPage(1);
      setSearch('');
      setSearchInput('');
      setGroupId('');
      void loadList(1, '', '', ac.signal);
      return () => {
        ac.abort();
        setDirty?.(false);
        clearInvokeSecrets();
      };
    }, [spaceGeneration]);

    // Load active detail tab data
    React.useEffect(() => {
      if (!selectedId) return;
      if (tab !== 'invoke') clearInvokeSecrets();
      const ac = new AbortController();
      if (tab === 'source') {
        setSrcLoading(true);
        setSrcError('');
        apiCall(`/api/tiana/functions/source/list?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal })
          .then((d) => {
            if (ac.signal.aborted) return;
            setSrcEntries(Array.isArray(d?.entries) ? d.entries : []);
            setSrcCommit(d?.commit || '');
          })
          .catch((e) => { if (!ac.signal.aborted) setSrcError(e.message); })
          .finally(() => { if (!ac.signal.aborted) setSrcLoading(false); });
      } else if (tab === 'builds') {
        setBuildsLoading(true);
        Promise.all([
          apiCall(`/api/tiana/functions/builds?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }),
          apiCall(`/api/tiana/functions/release?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).catch(() => null),
          apiCall(`/api/tiana/functions/runtime?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).catch(() => null),
        ])
          .then(([b, rel, rt]) => {
            if (ac.signal.aborted) return;
            setBuilds(Array.isArray(b?.items) ? b.items : []);
            setRelease(rel);
            setRuntime(rt);
          })
          .catch(() => undefined)
          .finally(() => { if (!ac.signal.aborted) setBuildsLoading(false); });
      } else if (tab === 'config') {
        setCfgLoading(true);
        setCfgError('');
        Promise.all([
          apiCall(`/api/tiana/functions/parameters?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }),
          apiCall(`/api/tiana/functions/cors?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).catch(() => null),
          apiCall(`/api/tiana/functions/service-config?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).catch(() => null),
        ])
          .then(([p, c, s]) => {
            if (ac.signal.aborted) return;
            const entries = Object.entries(p?.parameters ?? {}).map(([name, val]) => ({ name, kind: val.kind || 'plain', value: val.value || '' }));
            setParamsList(entries);
            setParamsDirty(false);
            setDirty?.(false);
            if (c?.cors) setCors(c.cors);
            if (s) setSvcCfg(s);
          })
          .catch((e) => { if (!ac.signal.aborted) setCfgError(e.message); })
          .finally(() => { if (!ac.signal.aborted) setCfgLoading(false); });
      } else if (tab === 'logsMetrics' && logsSegment === 'logs') {
        setLogLoading(true);
        setLogError('');
        const end = new Date();
        const start = new Date(end.getTime() - 30 * 60 * 1000);
        const qs = new URLSearchParams({ id: selectedId, start: start.toISOString(), end: end.toISOString() });
        if (logStream) qs.set('stream', logStream);
        apiCall(`/api/tiana/functions/runtime-logs?${qs}`, { signal: ac.signal })
          .then((d) => { if (!ac.signal.aborted) setLogItems(Array.isArray(d?.items) ? d.items : []); })
          .catch((e) => { if (!ac.signal.aborted) setLogError(e.message); })
          .finally(() => { if (!ac.signal.aborted) setLogLoading(false); });
      }
      return () => ac.abort();
    }, [selectedId, tab, logsSegment, logStream]);

    function switchTab(next) {
      if (next === tab) return;
      confirmLeaveIfDirty(() => {
        setDirty?.(false);
        setParamsDirty(false);
        clearInvokeSecrets();
        setTab(next);
      });
    }

    function goBack() {
      confirmLeaveIfDirty(() => {
        setDirty?.(false);
        setParamsDirty(false);
        clearInvokeSecrets();
        setSelectedId('');
        setDetail(null);
      });
    }

    async function handleCreate(e) {
      e.preventDefault();
      if (!createName.trim() || createBusy) return;
      setCreateBusy(true);
      setCreateError('');
      try {
        const res = await apiCall('/api/tiana/instances/create', {
          method: 'POST',
          body: { display_name: createName.trim(), notes: createNotes.trim(), engine: 'function', product_family: 'agentic' },
        });
        setCreateOpen(false);
        setCreateName('');
        setCreateNotes('');
        onNotice?.('已提交后端服务创建任务。');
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

    async function handleSaveParams() {
      setActionBusy(true);
      setCfgError('');
      try {
        const map = {};
        for (const row of paramsList) {
          if (!row.name.trim()) throw new Error('参数名称不能为空。');
          map[row.name.trim()] = { kind: row.kind, value: row.value };
        }
        const res = await apiCall('/api/tiana/functions/parameters/save', {
          method: 'POST',
          body: { id: selectedId, parameters: map },
        });
        setParamsDirty(false);
        setDirty?.(false);
        setParamsAppStatus(res?.application || 'applied');
        onNotice?.('参数配置已保存。');
      } catch (err) {
        setCfgError(err.message);
      } finally {
        setActionBusy(false);
      }
    }

    async function handleSaveSource() {
      if (!srcFile) return;
      setActionBusy(true);
      setSrcError('');
      try {
        const res = await apiCall('/api/tiana/functions/source/save', {
          method: 'POST',
          body: { id: selectedId, parent: srcCommit, files: { [srcFile]: srcContent } },
        });
        setSrcSaved(srcContent);
        if (res?.commit) setSrcCommit(res.commit);
        setDirty?.(false);
        onNotice?.('源码更改已保存。');
      } catch (err) {
        setSrcError(err.message);
      } finally {
        setActionBusy(false);
      }
    }

    async function handleInvoke(e) {
      e.preventDefault();
      if (invBusy) return;
      setInvBusy(true);
      setInvError('');
      try {
        const res = await apiCall('/api/tiana/functions/invoke', {
          method: 'POST',
          body: {
            id: selectedId,
            method: invMethod,
            path: invPath || '/',
            body: invBody || undefined,
            custom_token: invAuthMode === 'custom' ? invCustomToken : '',
          },
        });
        setInvResp(res);
      } catch (err) {
        setInvError(err.message);
      } finally {
        setInvBusy(false);
      }
    }

    // ================= Detail View =================
    if (selectedId) {
      const inst = detail?.instance;
      const srcDirty = srcFile && srcContent !== srcSaved;
      const alreadyPublished = Boolean(srcCommit && release?.published?.build_commit && srcCommit === release.published.build_commit);

      return h(
        'div',
        { className: 'tiana-console-wrap' },
        h(
          'button',
          { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', style: { marginBottom: '12px' }, onClick: goBack },
          h(ConsoleIcon, { name: 'arrowLeft', size: 14 }),
          t('fn.title'),
        ),
        detailLoading
          ? h('div', { className: 'tiana-c-skeleton', style: { height: '160px' } })
          : detailError || !inst
            ? h(ErrorBanner, { message: detailError || t('fn.notFound'), onRetry: () => void loadDetail(selectedId), retryLabel: t('console.retry') })
            : h(
                React.Fragment,
                null,
                h(
                  'div',
                  { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' } },
                  h(
                    'div',
                    { style: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', minWidth: 0 } },
                    h('h1', { className: 'tiana-c-title', style: { fontSize: '20px' } }, inst.display_name),
                    h(StatusBadge, instanceStateMeta(inst, t)),
                  ),
                  h(
                    'div',
                    { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
                    inst.product_state === 'ACTIVE' && inst.enabled !== false
                      ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => { void apiCall('/api/tiana/functions/sleep', { method: 'POST', body: { id: inst.id } }).then(() => onNotice?.(t('fn.sleepDone'))).catch((e) => onNotice?.(e.message)); } }, t('fn.sleep'))
                      : null,
                    inst.product_state === 'ACTIVE'
                      ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-warn tiana-btn-small', disabled: inst.deletion_pending || (!inst.enabled && inst.access?.admin_blocked), onClick: () => setToggleTarget(!inst.enabled) }, inst.enabled ? t('console.disable') : t('console.enable'))
                      : null,
                    h('button', { type: 'button', className: 'tiana-btn tiana-btn-danger tiana-btn-small', disabled: inst.deletion_pending, onClick: () => { setDeleteError(''); setDeleteGit(false); setDeleteOpen(true); } }, t('fn.deleteBtn')),
                  ),
                ),
                h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' } }, h('code', { className: 'tiana-c-mono', style: { color: 'var(--dsw-alias-label-secondary)' } }, inst.id), h(CopyChip, { value: inst.id, t })),
                // 7 concise tabs
                h(TabBar, {
                  ariaLabel: t('fn.title'),
                  activeId: tab,
                  onSelect: switchTab,
                  tabs: [
                    { id: 'overview', label: t('fn.tab.overview') },
                    { id: 'source', label: t('fn.tab.source') },
                    { id: 'builds', label: t('fn.tab.builds') },
                    { id: 'config', label: t('fn.tab.config') },
                    { id: 'connection', label: t('fn.tab.connection') },
                    { id: 'logsMetrics', label: t('fn.tab.logsMetrics') },
                    { id: 'invoke', label: t('fn.tab.invoke') },
                  ],
                }),
                tab === 'overview'
                  ? h(
                      'div',
                      { className: 'tiana-c-panel' },
                      h(
                        'div',
                        { className: 'tiana-c-panel-head' },
                        h('h3', { className: 'tiana-c-panel-title' }, t('console.basicInfo')),
                        h(
                          'div',
                          { style: { display: 'flex', gap: '6px' } },
                          h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => void loadDetail(selectedId) }, h(ConsoleIcon, { name: 'refresh', size: 14 }), t('console.refresh')),
                          h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => { setEditName(inst.display_name || ''); setEditNotes(inst.notes || ''); setEditOpen(true); } }, t('console.edit')),
                        ),
                      ),
                      h(
                        'div',
                        { className: 'tiana-c-kv' },
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.nameLabel')), h('span', { className: 'tiana-c-kv-val' }, inst.display_name)),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.notesLabel')), h('span', { className: 'tiana-c-kv-val' }, inst.notes || t('console.noNotes'))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.groupLabel')), h('span', { className: 'tiana-c-kv-val' }, inst.group_name || t('console.ungrouped'))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.createdAtLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(inst.created_at))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.updatedAtLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(inst.updated_at))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.lastErrorLabel')), h('span', { className: 'tiana-c-kv-val' }, inst.last_error_message || t('console.none'))),
                      ),
                    )
                  : tab === 'source'
                    ? h(
                        'div',
                        { className: 'tiana-c-panel', style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
                        h(
                          'div',
                          { className: 'tiana-c-panel-head', style: { marginBottom: 0 } },
                          h('h3', { className: 'tiana-c-panel-title' }, t('console.sourceEdit')),
                          h(
                            'div',
                            { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
                            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: !srcDirty || actionBusy, onClick: handleSaveSource }, actionBusy ? t('console.saving') : t('fn.source.save')),
                            h(
                              'button',
                              {
                                type: 'button',
                                className: 'tiana-btn tiana-btn-primary tiana-btn-small',
                                disabled: !srcCommit || Boolean(srcDirty) || alreadyPublished || actionBusy,
                                title: srcDirty ? t('fn.source.dirtyHint') : alreadyPublished ? t('fn.source.upToDate') : '',
                                onClick: () => {
                                  void apiCall('/api/tiana/functions/builds/submit', { method: 'POST', body: { id: selectedId, source_commit: srcCommit } })
                                    .then(() => { onNotice?.('已提交构建与发布任务。'); setTab('builds'); })
                                    .catch((e) => setSrcError(e.message));
                                },
                              },
                              t('fn.source.publish'),
                            ),
                          ),
                        ),
                        h(ErrorBanner, { message: srcError }),
                        srcLoading
                          ? h('div', { className: 'tiana-c-skeleton', style: { height: '160px' } })
                          : h(
                              'div',
                              { style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
                              h(
                                'div',
                                { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } },
                                ...srcEntries.filter((e) => e.kind !== 'directory').map((entry) =>
                                  h(
                                    'button',
                                    {
                                      key: entry.name,
                                      type: 'button',
                                      className: `tiana-btn tiana-btn-small ${srcFile === entry.name ? 'tiana-btn-primary' : 'tiana-btn-ghost'}`,
                                      onClick: () => {
                                        apiCall(`/api/tiana/functions/source/file?id=${encodeURIComponent(selectedId)}&path=${encodeURIComponent(entry.name)}`)
                                          .then((d) => {
                                            const txt = typeof d?.content === 'string' ? d.content : (d?.raw || '');
                                            setSrcFile(entry.name);
                                            setSrcContent(txt);
                                            setSrcSaved(txt);
                                            setDirty?.(false);
                                          })
                                          .catch((e) => setSrcError(e.message));
                                      },
                                    },
                                    entry.name,
                                  ),
                                ),
                              ),
                              h('textarea', {
                                className: 'tiana-sql-editor',
                                style: { minHeight: '220px' },
                                'aria-label': t('console.sourceEdit'),
                                value: srcContent,
                                placeholder: srcFile ? '' : t('console.sourcePlaceholder'),
                                disabled: !srcFile,
                                onChange: (e) => { setSrcContent(e.target.value); setDirty?.(e.target.value !== srcSaved); },
                              }),
                            ),
                      )
                    : tab === 'builds'
                      ? h(
                          'div',
                          { className: 'tiana-c-panel', style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
                          h(
                            'div',
                            { style: { display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '13px' } },
                            h('span', null, `${t('fn.builds.published')}：`, h('strong', { className: 'tiana-tabular' }, release?.published ? `v${release.published.sequence}` : t('fn.builds.notPublished'))),
                            h('span', null, `${t('fn.builds.running')}：`, h('strong', { className: 'tiana-tabular' }, runtime?.running ? `v${runtime.running.sequence}` : t('fn.builds.sleeping'))),
                          ),
                          buildsLoading
                            ? h('div', { className: 'tiana-c-skeleton' })
                            : builds.length === 0
                              ? h('p', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-secondary)' } }, t('fn.builds.empty'))
                              : h(
                                  ScrollTableWrap,
                                  null,
                                  h(
                                    'table',
                                    { className: 'tiana-c-table' },
                                    h('thead', null, h('tr', null, h('th', null, t('console.buildVersion')), h('th', null, t('console.statusLabel')), h('th', null, t('console.buildArtifactSize')), h('th', null, t('console.buildSubmittedAt')), h('th', null, t('console.actionsCol')))),
                                    h(
                                      'tbody',
                                      null,
                                      ...builds.map((b) =>
                                        h(
                                          'tr',
                                          { key: b.id },
                                          h('td', { className: 'tiana-tabular' }, `v${b.sequence}`),
                                          h('td', null, BUILD_STATUS_ZH[b.status] || b.status),
                                          h('td', { className: 'tiana-tabular' }, formatBytes(b.artifact_size)),
                                          h('td', { className: 'tiana-tabular' }, formatFullTime(b.created_at)),
                                          h(
                                            'td',
                                            null,
                                            h('button', {
                                              type: 'button',
                                              className: 'tiana-btn tiana-btn-ghost tiana-btn-small',
                                              onClick: () => {
                                                setBuildLogModal(b);
                                                setBuildLogText(t('console.loading'));
                                                apiCall(`/api/tiana/functions/builds/logs?id=${encodeURIComponent(selectedId)}&submission=${encodeURIComponent(b.id)}`)
                                                  .then((d) => setBuildLogText(d?.text || '暂无构建日志'))
                                                  .catch((e) => setBuildLogText(e.message));
                                              },
                                            }, t('fn.builds.viewLog')),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                        )
                      : tab === 'config'
                        ? h(
                            'div',
                            { style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
                            h(ErrorBanner, { message: cfgError }),
                            cfgLoading
                              ? h('div', { className: 'tiana-c-skeleton' })
                              : h(
                                  React.Fragment,
                                  null,
                                  h(
                                    'div',
                                    { className: 'tiana-c-panel', style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
                                    h(
                                      'div',
                                      { className: 'tiana-c-panel-head', style: { marginBottom: 0 } },
                                      h('h3', { className: 'tiana-c-panel-title' }, t('fn.config.params')),
                                      h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => { setParamsList((prev) => [...prev, { name: '', kind: 'plain', value: '' }]); setParamsDirty(true); setDirty?.(true); } }, h(ConsoleIcon, { name: 'plus', size: 14 }), t('fn.config.addParam')),
                                    ),
                                    ...paramsList.map((row, idx) =>
                                      h(
                                        'div',
                                        { key: idx, className: 'tiana-fn-param-row' },
                                        h('input', { className: 'tiana-c-input tiana-c-mono', placeholder: '参数名', value: row.name, onChange: (e) => { setParamsList((p) => p.map((r, i) => i === idx ? { ...r, name: e.target.value } : r)); setParamsDirty(true); setDirty?.(true); } }),
                                        h('select', { className: 'tiana-c-select', value: row.kind, onChange: (e) => { setParamsList((p) => p.map((r, i) => i === idx ? { ...r, kind: e.target.value } : r)); setParamsDirty(true); setDirty?.(true); } }, h('option', { value: 'plain' }, t('fn.config.plain')), h('option', { value: 'secret' }, t('fn.config.secret'))),
                                        h('input', { className: 'tiana-c-input tiana-c-mono', placeholder: row.kind === 'secret' ? '密钥名称' : '参数值', value: row.value, onChange: (e) => { setParamsList((p) => p.map((r, i) => i === idx ? { ...r, value: e.target.value } : r)); setParamsDirty(true); setDirty?.(true); } }),
                                        h('button', { type: 'button', className: 'tiana-icon-btn is-danger', 'aria-label': '删除参数', onClick: () => { setParamsList((p) => p.filter((_, i) => i !== idx)); setParamsDirty(true); setDirty?.(true); } }, h(ConsoleIcon, { name: 'trash', size: 14 })),
                                      ),
                                    ),
                                    h(
                                      'div',
                                      { style: { display: 'flex', justifyContent: 'flex-end', gap: '8px', alignItems: 'center' } },
                                      paramsAppStatus ? h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, paramsAppStatus === 'applied' ? '配置已生效' : '已保存，下次启动生效') : null,
                                      h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: !paramsDirty || actionBusy, onClick: handleSaveParams }, actionBusy ? t('console.saving') : t('fn.config.saveParams')),
                                    ),
                                  ),
                                  h(
                                    'div',
                                    { className: 'tiana-c-panel' },
                                    h('button', { type: 'button', className: 'tiana-c-link-btn', style: { display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center' }, 'aria-expanded': cfgOpenAdv, onClick: () => setCfgOpenAdv((v) => !v) }, t('fn.config.advanced'), h(ConsoleIcon, { name: 'chevronDown', size: 14 })),
                                    cfgOpenAdv && svcCfg
                                      ? h(
                                          'div',
                                          { style: { marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' } },
                                          h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' } }, h('input', { type: 'checkbox', checked: Boolean(svcCfg.port_health_check), onChange: (e) => setSvcCfg((s) => ({ ...s, port_health_check: e.target.checked })) }), t('fn.config.portHealth')),
                                          h('div', { style: { display: 'flex', justifyContent: 'flex-end' } }, h('button', {
                                            type: 'button',
                                            className: 'tiana-btn tiana-btn-primary tiana-btn-small',
                                            onClick: () => {
                                              void apiCall('/api/tiana/functions/service-config/save', {
                                                method: 'POST',
                                                body: { id: selectedId, port_health_check: svcCfg.port_health_check, max_requests: svcCfg.max_requests, max_connections: svcCfg.max_connections, expected_config_revision: svcCfg.config_revision },
                                              }).then((next) => { setSvcCfg(next); onNotice?.('高级配置已保存，下次启动生效。'); }).catch((e) => setCfgError(e.message));
                                            },
                                          }, t('console.save'))),
                                        )
                                      : null,
                                  ),
                                ),
                          )
                        : tab === 'connection'
                          ? h(
                              'div',
                              { style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
                              h(
                                'div',
                                { className: 'tiana-c-panel' },
                                h('h3', { className: 'tiana-c-panel-title', style: { marginBottom: '10px' } }, t('console.fnAddress')),
                                h(
                                  'div',
                                  { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
                                  h('code', { className: 'tiana-c-mono' }, inst.endpoint_id ? `https://${inst.endpoint_id}.db.service.tianacloud.com` : t('console.readyAfterAssign')),
                                  inst.endpoint_id ? h(CopyChip, { value: `https://${inst.endpoint_id}.db.service.tianacloud.com`, t }) : null,
                                ),
                              ),
                              h(TokenPanel, { instanceId: inst.id, spaceGeneration, t }),
                            )
                          : tab === 'logsMetrics'
                            ? h(
                                'div',
                                { style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
                                h(
                                  'div',
                                  { className: 'tiana-c-segmented', role: 'tablist', 'aria-label': t('fn.tab.logsMetrics') },
                                  h('button', { type: 'button', role: 'tab', 'aria-selected': logsSegment === 'logs', className: logsSegment === 'logs' ? 'is-active' : '', onClick: () => setLogsSegment('logs') }, t('fn.logs.segmentLogs')),
                                  h('button', { type: 'button', role: 'tab', 'aria-selected': logsSegment === 'metrics', className: logsSegment === 'metrics' ? 'is-active' : '', onClick: () => setLogsSegment('metrics') }, t('fn.logs.segmentMetrics')),
                                ),
                                logsSegment === 'logs'
                                  ? h(
                                      'div',
                                      { className: 'tiana-c-panel', style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
                                      h(
                                        'div',
                                        { className: 'tiana-c-toolbar' },
                                        h('select', { className: 'tiana-c-select', 'aria-label': '输出流', value: logStream, onChange: (e) => setLogStream(e.target.value) }, h('option', { value: '' }, t('fn.logs.allStreams')), h('option', { value: 'stdout' }, 'stdout'), h('option', { value: 'stderr' }, 'stderr')),
                                      ),
                                      h('p', { style: { margin: 0, fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } }, t('fn.logs.hint')),
                                      h(ErrorBanner, { message: logError }),
                                      logLoading
                                        ? h('div', { className: 'tiana-c-skeleton' })
                                        : logItems.length === 0
                                          ? h('p', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-secondary)' } }, t('fn.logs.empty'))
                                          : h(
                                              'div',
                                              { className: 'tiana-scroll-box', style: { border: '1px solid var(--dsw-alias-border-l1)', borderRadius: '8px' } },
                                              ...logItems.map((row, idx) =>
                                                h('div', { key: idx, style: { padding: '8px 10px', borderBottom: '1px solid var(--dsw-alias-border-l1)', fontSize: '12px' } }, h('div', { className: 'tiana-c-mono tiana-tabular', style: { fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } }, `${formatFullTime(row.timestamp)} · ${row.stream}`), h('pre', { className: 'tiana-c-mono', style: { margin: '4px 0 0', whiteSpace: 'pre-wrap', wordBreak: 'break-all' } }, row.message)),
                                              ),
                                            ),
                                    )
                                  : h(InstanceMetricsSection, { instanceId: inst.id, branch: 'main', spaceGeneration, t }),
                              )
                            : // Invoke Tab
                              h(
                                'div',
                                { className: 'tiana-c-panel', style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
                                h(
                                  'form',
                                  { onSubmit: handleInvoke, style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
                                  h(
                                    'div',
                                    { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
                                    h('select', { className: 'tiana-c-select', 'aria-label': '请求方法', value: invMethod, onChange: (e) => setInvMethod(e.target.value) }, ...['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((m) => h('option', { key: m, value: m }, m))),
                                    h('input', { className: 'tiana-c-input tiana-c-mono', style: { flex: 1, minWidth: '180px' }, 'aria-label': '请求路径', value: invPath, onChange: (e) => setInvPath(e.target.value), placeholder: '/health' }),
                                    h('button', { type: 'submit', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: invBusy }, invBusy ? t('fn.invoke.sending') : t('fn.invoke.send')),
                                  ),
                                  h(
                                    'div',
                                    { style: { display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '12px' } },
                                    h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px' } }, h('input', { type: 'radio', name: 'tiana-fn-invoke-auth', checked: invAuthMode === 'account', onChange: () => { setInvAuthMode('account'); setInvCustomToken(''); } }), t('fn.invoke.authAccount')),
                                    h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px' } }, h('input', { type: 'radio', name: 'tiana-fn-invoke-auth', checked: invAuthMode === 'custom', onChange: () => setInvAuthMode('custom') }), t('fn.invoke.authCustom')),
                                  ),
                                  invAuthMode === 'custom'
                                    ? h('div', { className: 'tiana-c-field' }, h('label', null, t('fn.invoke.customToken')), h(SecretMaskInput, { value: invCustomToken, onChange: setInvCustomToken, placeholder: '输入访问凭据', t, ariaLabel: t('fn.invoke.customToken') }))
                                    : null,
                                  invMethod !== 'GET'
                                    ? h('textarea', { className: 'tiana-sql-editor', style: { minHeight: '90px' }, value: invBody, onChange: (e) => setInvBody(e.target.value), placeholder: '请求体（JSON 或纯文本）' })
                                    : null,
                                ),
                                h(ErrorBanner, { message: invError }),
                                invResp
                                  ? h(
                                      'div',
                                      { style: { borderTop: '1px solid var(--dsw-alias-border-l1)', paddingTop: '10px' } },
                                      h('div', { className: 'tiana-tabular', style: { display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' } }, h('strong', null, `HTTP ${invResp.status} ${invResp.statusText} · ${invResp.durationMs} ms`), h(CopyChip, { value: invResp.body || '', t })),
                                      invResp.truncated ? h('div', { className: 'tiana-c-alert is-warn', style: { marginBottom: '6px' } }, t('fn.invoke.truncated')) : null,
                                      h('pre', { className: 'tiana-c-mono tiana-scroll-box', style: { margin: 0, padding: '10px', borderRadius: '8px', background: 'var(--dsw-alias-bg-base)', border: '1px solid var(--dsw-alias-border-l1)', whiteSpace: 'pre-wrap', wordBreak: 'break-all' } }, invResp.body || t('console.emptyResp')),
                                    )
                                  : null,
                              ),
                // Modals
                h(
                  ModalDialog,
                  { open: Boolean(buildLogModal), title: buildLogModal ? `构建日志 · v${buildLogModal.sequence}` : '', size: 'lg', onClose: () => setBuildLogModal(null) },
                  h('pre', { className: 'tiana-c-mono tiana-scroll-box', style: { margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' } }, buildLogText),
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
                  title: toggleTarget ? t('console.enableFn') : t('console.disableFn'),
                  body: toggleTarget ? '启用后服务将重新接收请求。' : '停用后服务将停止接收新请求，重新启用后才能访问。',
                  confirmLabel: toggleTarget ? t('console.enableFn') : t('console.disableFn'),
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
                  title: t('fn.deleteTitle'),
                  body: t('fn.deleteBody'),
                  targetName: inst.display_name,
                  confirmLabel: t('fn.deleteBtn'),
                  busy: actionBusy,
                  error: deleteError,
                  t,
                  extra: fnMeta?.can_delete_source_git
                    ? h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' } }, h('input', { type: 'checkbox', checked: deleteGit, onChange: (e) => setDeleteGit(e.target.checked) }), t('fn.deleteWithGit'))
                    : null,
                  onConfirm: () => {
                    setActionBusy(true);
                    setDeleteError('');
                    apiCall('/api/tiana/instances/delete', { method: 'POST', body: { id: inst.id, delete_git: deleteGit } })
                      .then(() => { setDeleteOpen(false); onNotice?.('已提交删除任务。'); setSelectedId(''); void loadList(1, search, groupId); })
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
        title: t('fn.title'),
        subtitle: t('fn.subtitle'),
        spaceName,
        showSpacePill,
        primaryAction: h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', onClick: () => { setCreateError(''); setCreateOpen(true); } }, h(ConsoleIcon, { name: 'plus', size: 14 }), t('fn.create')),
        toolbar: h(
          React.Fragment,
          null,
          h(
            'form',
            { onSubmit: (e) => { e.preventDefault(); setSearch(searchInput.trim()); setPage(1); void loadList(1, searchInput.trim(), groupId); }, style: { display: 'flex', gap: '6px' } },
            h('input', { className: 'tiana-c-input', style: { width: '210px' }, placeholder: t('console.search'), 'aria-label': t('console.search'), value: searchInput, onChange: (e) => setSearchInput(e.target.value) }),
          ),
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
        ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } }, h('div', { className: 'tiana-c-skeleton' }), h('div', { className: 'tiana-c-skeleton' }), h('div', { className: 'tiana-c-skeleton' }))
        : items.length === 0
          ? h(
              'div',
              { className: 'tiana-empty' },
              h('div', { className: 'tiana-empty-title' }, search || groupId ? '没有匹配的后端服务' : t('fn.emptyTitle')),
              h('div', { className: 'tiana-empty-hint' }, search || groupId ? '请调整搜索词或分组筛选。' : t('fn.emptyHint')),
              search || groupId
                ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', style: { marginTop: '12px' }, onClick: () => { setSearchInput(''); setSearch(''); setGroupId(''); setPage(1); void loadList(1, '', ''); } }, t('console.clearFilter'))
                : null,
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
                          h('div', { className: 'tiana-c-subline', title: `${item.id}${item.notes ? ` · ${item.notes}` : ''}` }, `${item.id}${item.notes ? ` · ${item.notes}` : ''}`),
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
                    h('div', { className: 'tiana-tabular', style: { fontSize: '11px', color: 'var(--dsw-alias-label-secondary)', marginTop: 'auto' } }, `${item.group_name || t('console.ungrouped')} · ${formatRelativeTime(item.updated_at)}`),
                  ),
                ),
              ),
      h(PaginationBar, {
        page,
        totalPages,
        busy: loading,
        onPrev: () => { const p = Math.max(1, page - 1); setPage(p); void loadList(p, search, groupId); },
        onNext: () => { const p = page + 1; setPage(p); void loadList(p, search, groupId); },
        t,
      }),
      h(
        ModalDialog,
        {
          open: createOpen,
          title: t('fn.create'),
          closeDisabled: createBusy,
          onClose: () => setCreateOpen(false),
          footer: h(
            React.Fragment,
            null,
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: createBusy, onClick: () => setCreateOpen(false) }, t('console.cancel')),
            h('button', { type: 'submit', form: 'tiana-create-fn-form', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: createBusy || !createName.trim() }, createBusy ? t('console.creating') : t('console.create')),
          ),
        },
        h(
          'form',
          { id: 'tiana-create-fn-form', onSubmit: handleCreate, style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
          h('div', { className: 'tiana-c-field' }, h('label', null, t('console.nameLabel')), h('input', { className: 'tiana-c-input', value: createName, onChange: (e) => setCreateName(e.target.value), required: true })),
          h('div', { className: 'tiana-c-field' }, h('label', null, t('console.notesLabel')), h('textarea', { className: 'tiana-c-textarea', rows: 2, value: createNotes, onChange: (e) => setCreateNotes(e.target.value) })),
          createError ? h('div', { role: 'alert', className: 'tiana-c-alert is-error' }, createError) : null,
        ),
      ),
    );
  };
}
