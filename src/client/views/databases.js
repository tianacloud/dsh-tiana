/**
 * 2. Databases View (数据存储)
 * - 5 Detail Tabs: 概览 / 备份与分支 / 数据查询 / 监控 / 连接管理
 * - SQL Workbench adapts via `@container tiana-main (max-width: 820px)`.
 * - Write SQL requires `ConfirmDialog` confirmation; cancel/timeout/disconnect
 *   on write SQL enters explicit unconfirmed/unknown state (never auto-replayed).
 */
export function createDatabasesView(React, ui) {
  const {
    h,
    ConsoleIcon,
    apiCall,
    formatBytes,
    formatCompute,
    formatFullTime,
    formatRelativeTime,
    instanceStateMeta,
    isWriteSql,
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

  return function DatabasesView({ t, spaceGeneration, spaceName, showSpacePill, onNotice }) {
    const [viewMode, setViewMode] = React.useState('table');
    const [searchInput, setSearchInput] = React.useState('');
    const [search, setSearch] = React.useState('');
    const [groupId, setGroupId] = React.useState('');
    const [stateFilter, setStateFilter] = React.useState('');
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
    const [detailLoading, setDetailLoading] = React.useState(false);
    const [detailError, setDetailError] = React.useState('');
    const [tab, setTab] = React.useState('overview');
    const [branches, setBranches] = React.useState([]);
    const [branchId, setBranchId] = React.useState('');

    // Branch modal & actions
    const [newBranchOpen, setNewBranchOpen] = React.useState(false);
    const [newBranchName, setNewBranchName] = React.useState('');
    const [branchBusy, setBranchBusy] = React.useState(false);
    const [branchError, setBranchError] = React.useState('');
    const [deleteBranchTarget, setDeleteBranchTarget] = React.useState(null);

    // Instance actions
    const [editOpen, setEditOpen] = React.useState(false);
    const [editName, setEditName] = React.useState('');
    const [editNotes, setEditNotes] = React.useState('');
    const [toggleTarget, setToggleTarget] = React.useState(null);
    const [deleteOpen, setDeleteOpen] = React.useState(false);
    const [deleteError, setDeleteError] = React.useState('');
    const [actionBusy, setActionBusy] = React.useState(false);

    // SQL Workbench state
    const [tables, setTables] = React.useState([]);
    const [tablesCollapsed, setTablesCollapsed] = React.useState(false);
    const [sqlText, setSqlText] = React.useState('SELECT sqlite_version() AS version;');
    const [sqlStatus, setSqlStatus] = React.useState('idle'); // idle | running | success | cancelled | unknown | error
    const [sqlResult, setSqlResult] = React.useState(null);
    const [sqlMessage, setSqlMessage] = React.useState('');
    const [writeConfirmSql, setWriteConfirmSql] = React.useState('');
    const sqlAbortRef = React.useRef(null);
    const sqlWasWriteRef = React.useRef(false);

    const loadList = React.useCallback(async (p = page, q = search, g = groupId, st = stateFilter, signal) => {
      setLoading(true);
      setError('');
      try {
        const qs = new URLSearchParams({ product_family: 'classic', page: String(p), page_size: '20' });
        if (q) qs.set('search', q);
        if (g) qs.set('group_id', g);
        if (st) qs.set('state', st);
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
        if (!signal?.aborted) setError(e.message || '加载失败，请重试。');
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    }, [page, search, groupId, stateFilter]);

    const loadDetail = React.useCallback(async (id, signal) => {
      setDetailLoading(true);
      setDetailError('');
      try {
        const [d, b] = await Promise.all([
          apiCall(`/api/tiana/instances/detail?id=${encodeURIComponent(id)}`, { signal }),
          apiCall(`/api/tiana/branches?id=${encodeURIComponent(id)}`, { signal }).catch(() => ({ items: [] })),
        ]);
        if (signal?.aborted) return;
        setDetail(d);
        const list = Array.isArray(b?.items) ? b.items : [];
        setBranches(list);
        const root = list.find((x) => x.root) || list[0];
        if (root) setBranchId((cur) => (list.some((x) => x.branch_id === cur) ? cur : root.branch_id));
      } catch (e) {
        if (!signal?.aborted) setDetailError(e.status === 404 ? t('db.notFound') : e.message);
      } finally {
        if (!signal?.aborted) setDetailLoading(false);
      }
    }, [t]);

    React.useEffect(() => {
      const ac = new AbortController();
      sqlAbortRef.current?.abort();
      setSelectedId('');
      setDetail(null);
      setBranches([]);
      setBranchId('');
      setTab('overview');
      setSqlResult(null);
      setSqlStatus('idle');
      setPage(1);
      setSearch('');
      setSearchInput('');
      setGroupId('');
      setStateFilter('');
      void loadList(1, '', '', '', ac.signal);
      return () => {
        ac.abort();
        sqlAbortRef.current?.abort();
      };
    }, [spaceGeneration]);

    const currentBranch = branches.find((b) => b.branch_id === branchId) || branches.find((b) => b.root) || null;
    const activeEndpointId = currentBranch?.endpoint_id || detail?.instance?.endpoint_id || '';

    // Load tables when entering query tab
    React.useEffect(() => {
      if (!selectedId || tab !== 'query' || !activeEndpointId || detail?.instance?.enabled === false) return;
      const ac = new AbortController();
      apiCall('/api/tiana/databases/query', {
        method: 'POST',
        body: { id: selectedId, endpoint_id: activeEndpointId, sql: "SELECT name FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name;" },
        signal: ac.signal,
      })
        .then((res) => { if (!ac.signal.aborted) setTables((res?.rows ?? []).map((r) => String(r[0]))); })
        .catch(() => undefined);
      return () => ac.abort();
    }, [selectedId, tab, activeEndpointId, detail?.instance?.enabled]);

    async function executeSql(statement, confirmedWrite = false) {
      const trimmed = String(statement ?? '').trim();
      if (!trimmed || !activeEndpointId) return;
      const write = isWriteSql(trimmed);
      if (write && !confirmedWrite) {
        setWriteConfirmSql(trimmed);
        return;
      }
      sqlAbortRef.current?.abort();
      const ac = new AbortController();
      sqlAbortRef.current = ac;
      sqlWasWriteRef.current = write;
      setSqlStatus('running');
      setSqlMessage('');
      try {
        const res = await apiCall('/api/tiana/databases/query', {
          method: 'POST',
          body: { id: selectedId, endpoint_id: activeEndpointId, sql: trimmed },
          signal: ac.signal,
        });
        if (ac.signal.aborted) return;
        setSqlResult(res);
        setSqlStatus('success');
      } catch (err) {
        if (ac.signal.aborted) {
          if (write) {
            setSqlStatus('unknown');
            setSqlMessage(t('db.sql.unknownWrite'));
          } else {
            setSqlStatus('cancelled');
            setSqlMessage(t('db.sql.cancelledRead'));
          }
          return;
        }
        if (write && (err.status === 504 || err.status === 503 || err.code === 'RESULT_UNKNOWN')) {
          setSqlStatus('unknown');
          setSqlMessage(t('db.sql.unknownWrite'));
        } else {
          setSqlStatus('error');
          setSqlMessage(err.message || 'SQL 执行失败，请检查语句后重试。');
        }
      }
    }

    function cancelRunningSql() {
      sqlAbortRef.current?.abort();
      if (sqlWasWriteRef.current) {
        setSqlStatus('unknown');
        setSqlMessage(t('db.sql.unknownWrite'));
      } else {
        setSqlStatus('cancelled');
        setSqlMessage(t('db.sql.cancelledRead'));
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
          body: { display_name: createName.trim(), notes: createNotes.trim(), engine: 'sqlite', product_family: 'classic' },
        });
        setCreateOpen(false);
        setCreateName('');
        setCreateNotes('');
        onNotice?.('已提交数据库创建任务。');
        if (res?.instance_id) {
          setSelectedId(res.instance_id);
          setTab('overview');
          void loadDetail(res.instance_id);
        } else {
          void loadList(1, search, groupId, stateFilter);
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
      return h(
        'div',
        { className: 'tiana-console-wrap' },
        h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', style: { marginBottom: '12px' }, onClick: () => { sqlAbortRef.current?.abort(); setSelectedId(''); setDetail(null); } }, h(ConsoleIcon, { name: 'arrowLeft', size: 14 }), t('db.title')),
        detailLoading
          ? h('div', { className: 'tiana-c-skeleton', style: { height: '160px' } })
          : detailError || !inst
            ? h(ErrorBanner, { message: detailError || t('db.notFound'), onRetry: () => void loadDetail(selectedId), retryLabel: t('console.retry') })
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
                    branches.length > 0
                      ? h(
                          'select',
                          {
                            className: 'tiana-c-select',
                            'aria-label': t('db.branch.select'),
                            value: branchId,
                            onChange: (e) => {
                              sqlAbortRef.current?.abort();
                              setSqlResult(null);
                              setSqlStatus('idle');
                              setBranchId(e.target.value);
                            },
                          },
                          ...branches.map((b) => h('option', { key: b.branch_id, value: b.branch_id }, `${b.name}${b.root ? ` (${t('db.branch.root')})` : ''}`)),
                        )
                      : null,
                    h(StatusBadge, instanceStateMeta(inst, t)),
                  ),
                  h(
                    'div',
                    { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
                    inst.product_state === 'ACTIVE'
                      ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-warn tiana-btn-small', disabled: inst.deletion_pending || (!inst.enabled && inst.access?.admin_blocked), onClick: () => setToggleTarget(!inst.enabled) }, inst.enabled ? t('console.disable') : t('console.enable'))
                      : null,
                    h('button', { type: 'button', className: 'tiana-btn tiana-btn-danger tiana-btn-small', disabled: inst.deletion_pending, onClick: () => { setDeleteError(''); setDeleteOpen(true); } }, t('db.deleteBtn')),
                  ),
                ),
                h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' } }, h('code', { className: 'tiana-c-mono', style: { color: 'var(--dsw-alias-label-secondary)' } }, inst.id), h(CopyChip, { value: inst.id, t })),
                h(TabBar, {
                  ariaLabel: t('db.title'),
                  activeId: tab,
                  onSelect: setTab,
                  tabs: [
                    { id: 'overview', label: t('db.tab.overview') },
                    { id: 'branches', label: t('db.tab.branches') },
                    { id: 'query', label: t('db.tab.query') },
                    { id: 'metrics', label: t('db.tab.metrics') },
                    { id: 'connection', label: t('db.tab.connection') },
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
                        h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => { setEditName(inst.display_name || ''); setEditNotes(inst.notes || ''); setEditOpen(true); } }, t('console.edit')),
                      ),
                      h(
                        'div',
                        { className: 'tiana-c-kv' },
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.nameLabel')), h('span', { className: 'tiana-c-kv-val' }, inst.display_name)),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.engineLabel')), h('span', { className: 'tiana-c-kv-val' }, 'SQLite')),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.notesLabel')), h('span', { className: 'tiana-c-kv-val' }, inst.notes || t('console.noNotes'))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.currentBranch')), h('span', { className: 'tiana-c-kv-val' }, currentBranch ? `${currentBranch.name}${currentBranch.root ? ` · ${t('db.branch.root')}` : ''}` : '—')),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.createdAtLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(inst.created_at))),
                        h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.updatedAtLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(inst.updated_at))),
                      ),
                    )
                  : tab === 'branches'
                    ? h(
                        'div',
                        { className: 'tiana-c-panel', style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
                        h(
                          'div',
                          { className: 'tiana-c-panel-head', style: { marginBottom: 0 } },
                          h('h3', { className: 'tiana-c-panel-title' }, t('db.tab.branches')),
                          h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: !currentBranch, onClick: () => { setNewBranchName(''); setBranchError(''); setNewBranchOpen(true); } }, h(ConsoleIcon, { name: 'plus', size: 14 }), t('db.branch.createChild')),
                        ),
                        h(ErrorBanner, { message: branchError }),
                        h(
                          ScrollTableWrap,
                          null,
                          h(
                            'table',
                            { className: 'tiana-c-table' },
                            h('thead', null, h('tr', null, h('th', null, t('console.branchName')), h('th', null, t('console.statusLabel')), h('th', null, t('console.autoDelete')), h('th', { style: { textAlign: 'right' } }, t('console.actionsCol')))),
                            h(
                              'tbody',
                              null,
                              ...branches.map((b) =>
                                h(
                                  'tr',
                                  { key: b.branch_id },
                                  h('td', null, h('strong', null, b.name), b.root ? h('span', { className: 'tiana-c-space-pill', style: { marginLeft: '6px' } }, t('db.branch.root')) : null, b.protected ? h('span', { className: 'tiana-c-space-pill', style: { marginLeft: '6px' } }, t('db.branch.protected')) : null),
                                  h('td', null, b.lifecycle_state || 'AVAILABLE'),
                                  h('td', { className: 'tiana-tabular' }, b.expires_at ? formatFullTime(b.expires_at) : t('console.noAutoDelete')),
                                  h(
                                    'td',
                                    { style: { textAlign: 'right', whiteSpace: 'nowrap' } },
                                    !b.root && !b.protected
                                      ? h('button', { type: 'button', className: 'tiana-icon-btn is-danger', 'aria-label': `删除分支 ${b.name}`, onClick: () => setDeleteBranchTarget(b) }, h(ConsoleIcon, { name: 'trash', size: 14 }))
                                      : null,
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      )
                    : tab === 'query'
                      ? inst.enabled === false
                        ? h('div', { className: 'tiana-c-alert is-warn' }, '数据库已停用，请先启用后再执行查询。')
                        : h(
                            'div',
                            { className: `tiana-sql-layout${tablesCollapsed ? ' is-tables-collapsed' : ''}` },
                            // Sidebar tables (wide container >= 820px)
                            !tablesCollapsed
                              ? h(
                                  'aside',
                                  { className: 'tiana-c-panel tiana-sql-sidebar', style: { padding: '12px' } },
                                  h(
                                    'div',
                                    { className: 'tiana-c-panel-head', style: { marginBottom: '8px' } },
                                    h('strong', { style: { fontSize: '12px' } }, t('db.sql.tables')),
                                    h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setTablesCollapsed(true) }, t('console.collapse')),
                                  ),
                                  tables.length === 0
                                    ? h('p', { style: { margin: 0, fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } }, t('db.sql.noTables'))
                                    : h(
                                        'div',
                                        { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
                                        ...tables.map((tbl) =>
                                          h('button', { key: tbl, type: 'button', className: 'tiana-c-link-btn tiana-c-mono', title: tbl, style: { fontSize: '12px', padding: '4px 6px', borderRadius: '6px', width: '100%', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }, onClick: () => setSqlText(`SELECT * FROM "${tbl.replace(/"/g, '""')}" LIMIT 100;`) }, tbl),
                                        ),
                                      ),
                                )
                              : null,
                            // Right SQL editor + results
                            h(
                              'div',
                              { className: 'tiana-c-panel', style: { display: 'flex', flexDirection: 'column', gap: '10px', minWidth: 0 } },
                              // Mobile/narrow table dropdown (< 820px) or expand button
                              h(
                                'div',
                                { className: 'tiana-sql-mobile-tables' },
                                h(
                                  'select',
                                  {
                                    className: 'tiana-c-select',
                                    'aria-label': t('db.sql.tables'),
                                    value: '',
                                    onChange: (e) => { if (e.target.value) setSqlText(`SELECT * FROM "${e.target.value.replace(/"/g, '""')}" LIMIT 100;`); },
                                  },
                                  h('option', { value: '' }, `${t('db.sql.tables')}（${tables.length}）`),
                                  ...tables.map((tbl) => h('option', { key: tbl, value: tbl }, tbl)),
                                ),
                              ),
                              h(
                                'div',
                                { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
                                h(
                                  'div',
                                  { style: { display: 'flex', gap: '8px', alignItems: 'center' } },
                                  tablesCollapsed ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setTablesCollapsed(false) }, t('console.expandTables')) : null,
                                  h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, currentBranch ? `分支：${currentBranch.name}` : ''),
                                ),
                                h(
                                  'div',
                                  { style: { display: 'flex', gap: '8px' } },
                                  sqlStatus === 'running'
                                    ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-warn tiana-btn-small', onClick: cancelRunningSql }, t('db.sql.cancel'))
                                    : null,
                                  h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: sqlStatus === 'running' || !sqlText.trim(), onClick: () => void executeSql(sqlText, false) }, sqlStatus === 'running' ? '执行中…' : t('db.sql.run')),
                                ),
                              ),
                              h('textarea', {
                                className: 'tiana-sql-editor',
                                'aria-label': 'SQL 编辑器',
                                value: sqlText,
                                placeholder: t('db.sql.placeholder'),
                                onChange: (e) => setSqlText(e.target.value),
                                onKeyDown: (e) => {
                                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && sqlStatus !== 'running') {
                                    e.preventDefault();
                                    void executeSql(sqlText, false);
                                  }
                                },
                              }),
                              sqlStatus === 'unknown'
                                ? h('div', { role: 'alert', className: 'tiana-c-alert is-warn' }, sqlMessage)
                                : sqlStatus === 'error'
                                  ? h('div', { role: 'alert', className: 'tiana-c-alert is-error' }, sqlMessage)
                                  : sqlStatus === 'cancelled'
                                    ? h('div', { role: 'status', className: 'tiana-c-alert' }, sqlMessage)
                                    : null,
                              sqlResult
                                ? h(
                                    'div',
                                    { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
                                    h('div', { className: 'tiana-tabular', style: { fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } }, `耗时 ${sqlResult.durationMs} ms · 返回 ${sqlResult.rows.length} 行 · 影响 ${sqlResult.rowsAffected} 行`),
                                    sqlResult.columns.length === 0
                                      ? h('p', { style: { margin: 0, fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('db.sql.emptyResult'))
                                      : h(
                                          ScrollTableWrap,
                                          { className: 'tiana-scroll-box' },
                                          h(
                                            'table',
                                            { className: 'tiana-c-table tiana-c-mono' },
                                            h('thead', null, h('tr', null, ...sqlResult.columns.map((col, idx) => h('th', { key: idx }, col)))),
                                            h(
                                              'tbody',
                                              null,
                                              ...sqlResult.rows.slice(0, 500).map((row, rIdx) =>
                                                h(
                                                  'tr',
                                                  { key: rIdx },
                                                  ...row.map((cell, cIdx) =>
                                                    h('td', { key: cIdx }, cell === null ? h('em', { style: { opacity: 0.6 } }, 'NULL') : typeof cell === 'object' && cell?.__blob ? `[BLOB ${cell.bytes} B]` : String(cell)),
                                                  ),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                  )
                                : null,
                            ),
                          )
                      : tab === 'metrics'
                        ? h(InstanceMetricsSection, { instanceId: inst.id, branch: currentBranch?.name || 'main', spaceGeneration, t })
                        : h(
                            'div',
                            { style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
                            h(
                              'div',
                              { className: 'tiana-c-panel' },
                              h('h3', { className: 'tiana-c-panel-title', style: { marginBottom: '10px' } }, t('console.connectDb')),
                              h(
                                'div',
                                { className: 'tiana-c-kv' },
                                h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('db.conn.branchAddress')), h('span', { className: 'tiana-c-kv-val', style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' } }, h('code', { className: 'tiana-c-mono' }, activeEndpointId ? `${activeEndpointId}.db.service.tianacloud.com` : t('console.readyAfterAssign')), activeEndpointId ? h(CopyChip, { value: `${activeEndpointId}.db.service.tianacloud.com`, t }) : null)),
                                h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.cliConnect')), h('span', { className: 'tiana-c-kv-val', style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' } }, h('code', { className: 'tiana-c-mono' }, `tiana sqlite shell ${inst.id}`), h(CopyChip, { value: `tiana sqlite shell ${inst.id}`, t }))),
                              ),
                            ),
                            h(TokenPanel, { instanceId: inst.id, title: t('console.instanceTokens'), spaceGeneration, t }),
                            activeEndpointId ? h(TokenPanel, { instanceId: inst.id, endpointId: activeEndpointId, title: `${t('console.branchTokens')}（${currentBranch?.name || 'main'}）`, spaceGeneration, t }) : null,
                          ),
                // Write SQL Confirm Dialog
                h(ConfirmDialog, {
                  open: Boolean(writeConfirmSql),
                  title: t('db.sql.writeTitle'),
                  body: t('db.sql.writeBody'),
                  confirmLabel: t('db.sql.writeConfirm'),
                  cancelLabel: t('console.cancel'),
                  danger: true,
                  onConfirm: () => {
                    const stmt = writeConfirmSql;
                    setWriteConfirmSql('');
                    void executeSql(stmt, true);
                  },
                  onCancel: () => setWriteConfirmSql(''),
                }, h('pre', { className: 'tiana-c-mono', style: { margin: 0, padding: '8px', borderRadius: '6px', background: 'var(--dsw-alias-bg-base)', border: '1px solid var(--dsw-alias-border-l1)', maxHeight: '140px', overflow: 'auto', whiteSpace: 'pre-wrap' } }, writeConfirmSql)),
                // New Branch Modal
                h(
                  ModalDialog,
                  {
                    open: newBranchOpen,
                    title: t('db.branch.createChild'),
                    closeDisabled: branchBusy,
                    onClose: () => setNewBranchOpen(false),
                    footer: h(
                      React.Fragment,
                      null,
                      h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setNewBranchOpen(false) }, t('console.cancel')),
                      h('button', {
                        type: 'button',
                        className: 'tiana-btn tiana-btn-primary tiana-btn-small',
                        disabled: branchBusy || !newBranchName.trim(),
                        onClick: () => {
                          setBranchBusy(true);
                          setBranchError('');
                          apiCall('/api/tiana/branches/command', { method: 'POST', body: { id: inst.id, branch_id: currentBranch.branch_id, action: 'children', name: newBranchName.trim(), ttl_seconds: null } })
                            .then(() => { setNewBranchOpen(false); onNotice?.('已提交创建子分支任务。'); void loadDetail(inst.id); })
                            .catch((e) => setBranchError(e.message))
                            .finally(() => setBranchBusy(false));
                        },
                      }, t('console.create')),
                    ),
                  },
                  h('div', { className: 'tiana-c-field' }, h('label', null, t('console.newBranchName')), h('input', { className: 'tiana-c-input', value: newBranchName, onChange: (e) => setNewBranchName(e.target.value) })),
                ),
                h(ConfirmDialog, {
                  open: Boolean(deleteBranchTarget),
                  title: t('db.branch.delete'),
                  body: `删除分支「${deleteBranchTarget?.name || ''}」后数据无法恢复。`,
                  confirmLabel: t('db.branch.delete'),
                  cancelLabel: t('console.cancel'),
                  danger: true,
                  busy: branchBusy,
                  onConfirm: () => {
                    setBranchBusy(true);
                    apiCall('/api/tiana/branches/command', { method: 'POST', body: { id: inst.id, branch_id: deleteBranchTarget.branch_id, action: 'delete' } })
                      .then(() => { setDeleteBranchTarget(null); onNotice?.('已提交删除分支任务。'); void loadDetail(inst.id); })
                      .catch((e) => setBranchError(e.message))
                      .finally(() => setBranchBusy(false));
                  },
                  onCancel: () => setDeleteBranchTarget(null),
                }),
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
                  title: toggleTarget ? t('console.enableDb') : t('console.disableDb'),
                  body: toggleTarget ? '启用后数据库将恢复访问。' : '停用后所有分支将暂停接受查询，重新启用后恢复。',
                  confirmLabel: toggleTarget ? t('console.enableDb') : t('console.disableDb'),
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
                  title: t('db.deleteTitle'),
                  body: t('db.deleteBody'),
                  targetName: inst.display_name,
                  confirmLabel: t('db.deleteBtn'),
                  busy: actionBusy,
                  error: deleteError,
                  t,
                  onConfirm: () => {
                    setActionBusy(true);
                    setDeleteError('');
                    apiCall('/api/tiana/instances/delete', { method: 'POST', body: { id: inst.id } })
                      .then(() => { setDeleteOpen(false); onNotice?.('已提交删除数据库任务。'); setSelectedId(''); void loadList(1, search, groupId, stateFilter); })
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
        title: t('db.title'),
        subtitle: t('db.subtitle'),
        spaceName,
        showSpacePill,
        primaryAction: h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', onClick: () => { setCreateError(''); setCreateOpen(true); } }, h(ConsoleIcon, { name: 'plus', size: 14 }), t('db.create')),
        toolbar: h(
          React.Fragment,
          null,
          h('form', { onSubmit: (e) => { e.preventDefault(); setSearch(searchInput.trim()); setPage(1); void loadList(1, searchInput.trim(), groupId, stateFilter); } }, h('input', { className: 'tiana-c-input', style: { width: '210px' }, placeholder: t('console.search'), 'aria-label': t('console.search'), value: searchInput, onChange: (e) => setSearchInput(e.target.value) })),
          h(
            'select',
            { className: 'tiana-c-select', 'aria-label': t('console.groupLabel'), value: groupId, onChange: (e) => { setGroupId(e.target.value); setPage(1); void loadList(1, search, e.target.value, stateFilter); } },
            h('option', { value: '' }, t('console.allGroups')),
            h('option', { value: '_' }, t('console.ungrouped')),
            ...groups.map((g) => h('option', { key: g.id, value: g.id }, g.name)),
          ),
          h(
            'select',
            { className: 'tiana-c-select', 'aria-label': t('console.statusLabel'), value: stateFilter, onChange: (e) => { setStateFilter(e.target.value); setPage(1); void loadList(1, search, groupId, e.target.value); } },
            h('option', { value: '' }, t('console.allStates')),
            h('option', { value: 'ACTIVE' }, t('console.createdState')),
            h('option', { value: 'PENDING' }, t('state.pending')),
            h('option', { value: 'FAILED' }, t('state.failed')),
            h('option', { value: 'UNKNOWN' }, t('state.unknown')),
          ),
          h('button', { type: 'button', className: 'tiana-icon-btn', 'aria-label': t('console.tableView'), onClick: () => setViewMode('table') }, h(ConsoleIcon, { name: 'list', size: 14 })),
          h('button', { type: 'button', className: 'tiana-icon-btn', 'aria-label': t('console.cardView'), onClick: () => setViewMode('cards') }, h(ConsoleIcon, { name: 'grid', size: 14 })),
          h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: loading, onClick: () => void loadList(page, search, groupId, stateFilter) }, h(ConsoleIcon, { name: 'refresh', size: 14 }), t('console.refresh')),
        ),
      }),
      h(ErrorBanner, { message: error, onRetry: () => void loadList(page, search, groupId, stateFilter), retryLabel: t('console.retry') }),
      loading
        ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } }, h('div', { className: 'tiana-c-skeleton' }), h('div', { className: 'tiana-c-skeleton' }))
        : items.length === 0
          ? h(
              'div',
              { className: 'tiana-empty' },
              h('div', { className: 'tiana-empty-title' }, search || groupId || stateFilter ? '没有匹配的数据库' : t('db.emptyTitle')),
              h('div', { className: 'tiana-empty-hint' }, search || groupId || stateFilter ? '请调整筛选条件重试。' : t('db.emptyHint')),
              search || groupId || stateFilter
                ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', style: { marginTop: '12px' }, onClick: () => { setSearchInput(''); setSearch(''); setGroupId(''); setStateFilter(''); setPage(1); void loadList(1, '', '', ''); } }, t('console.clearFilter'))
                : null,
            )
          : viewMode === 'table'
            ? h(
                ScrollTableWrap,
                null,
                h(
                  'table',
                  { className: 'tiana-c-table' },
                  h('thead', null, h('tr', null, h('th', null, t('console.nameLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.groupLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.statusLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.storageLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.computeLabel')), h('th', { className: 'tiana-c-nowrap' }, t('console.createdAtLabel')))),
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
                          h('div', { className: 'tiana-c-subline' }, `SQLite${item.notes ? ` · ${item.notes}` : ''}`),
                        ),
                        h('td', { className: 'tiana-c-nowrap' }, item.group_name || t('console.ungrouped')),
                        h('td', { className: 'tiana-c-nowrap' }, h(StatusBadge, instanceStateMeta(item, t))),
                        h('td', { className: 'tiana-tabular tiana-c-nowrap' }, formatBytes(u?.storage_used)),
                        h('td', { className: 'tiana-tabular tiana-c-nowrap' }, formatCompute(u?.compute_used)),
                        h('td', { className: 'tiana-tabular tiana-c-nowrap', title: formatFullTime(item.created_at) }, formatRelativeTime(item.created_at)),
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
                    h('div', { className: 'tiana-c-subline' }, `SQLite · ${item.notes || t('console.noNotes')}`),
                    h('div', { className: 'tiana-tabular', style: { fontSize: '11px', color: 'var(--dsw-alias-label-secondary)', marginTop: 'auto' } }, formatRelativeTime(item.created_at)),
                  ),
                ),
              ),
      h(PaginationBar, { page, totalPages, busy: loading, onPrev: () => { const p = Math.max(1, page - 1); setPage(p); void loadList(p, search, groupId, stateFilter); }, onNext: () => { const p = page + 1; setPage(p); void loadList(p, search, groupId, stateFilter); }, t }),
      h(
        ModalDialog,
        {
          open: createOpen,
          title: t('db.create'),
          closeDisabled: createBusy,
          onClose: () => setCreateOpen(false),
          footer: h(
            React.Fragment,
            null,
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: createBusy, onClick: () => setCreateOpen(false) }, t('console.cancel')),
            h('button', { type: 'submit', form: 'tiana-create-db-form', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: createBusy || !createName.trim() }, createBusy ? t('console.creating') : t('console.create')),
          ),
        },
        h(
          'form',
          { id: 'tiana-create-db-form', onSubmit: handleCreate, style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
          h('div', { className: 'tiana-c-field' }, h('label', null, t('console.nameLabel')), h('input', { className: 'tiana-c-input', value: createName, onChange: (e) => setCreateName(e.target.value), required: true })),
          h('div', { className: 'tiana-c-field' }, h('label', null, t('console.notesLabel')), h('textarea', { className: 'tiana-c-textarea', rows: 2, value: createNotes, onChange: (e) => setCreateNotes(e.target.value) })),
          createError ? h('div', { role: 'alert', className: 'tiana-c-alert is-error' }, createError) : null,
        ),
      ),
    );
  };
}
