/**
 * 5. Secrets View (密钥库)
 * - Uninitialized state: NO in-plugin init button; guides to Console + Refresh Status.
 * - Enabled state: 3 tabs (Overview / Secrets on-demand wake / Monitoring).
 * - Sensitive editor value is cleared on close, tab switch, space switch, or unmount.
 */
export function createSecretsView(React, ui) {
  const {
    h,
    ConsoleIcon,
    apiCall,
    formatBytes,
    formatCompute,
    formatFullTime,
    instanceStateMeta,
    ModalDialog,
    ConfirmDialog,
    PageHeader,
    StatusBadge,
    CopyChip,
    ErrorBanner,
    PaginationBar,
    TabBar,
    ScrollTableWrap,
    InstanceMetricsSection,
  } = ui;

  return function SecretsView({
    t,
    spaceGeneration,
    spaceName,
    showSpacePill,
    consoleOrigin,
    setDirty,
    confirmLeaveIfDirty,
    onNotice,
  }) {
    const [details, setDetails] = React.useState(null);
    const [uninitialized, setUninitialized] = React.useState(false);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState('');
    const [tab, setTab] = React.useState('overview');
    const [usage, setUsage] = React.useState(null);
    const [retrying, setRetrying] = React.useState(false);

    // On-demand secret list state
    const [listLoaded, setListLoaded] = React.useState(false);
    const [listLoading, setListLoading] = React.useState(false);
    const [listError, setListError] = React.useState('');
    const [secretItems, setSecretItems] = React.useState([]);
    const [nextCursor, setNextCursor] = React.useState('');
    const [cursors, setCursors] = React.useState(['']);
    const [keywordInput, setKeywordInput] = React.useState('');
    const [activeQuery, setActiveQuery] = React.useState('');

    // Editor & delete state
    const [editTarget, setEditTarget] = React.useState(null); // null | '' (add) | 'key' (update)
    const [editKey, setEditKey] = React.useState('');
    const [editValue, setEditValue] = React.useState('');
    const [showValue, setShowValue] = React.useState(false);
    const [keyTouched, setKeyTouched] = React.useState(false);
    const [saving, setSaving] = React.useState(false);
    const [saveError, setSaveError] = React.useState('');
    const [deleteTarget, setDeleteTarget] = React.useState(null);
    const [deleting, setDeleting] = React.useState(false);

    const consoleSecretsUrl = `${consoleOrigin || 'https://console.tianacloud.com'}/console/secrets`;

    const clearEditorMemory = React.useCallback(() => {
      setEditTarget(null);
      setEditKey('');
      setEditValue('');
      setShowValue(false);
      setKeyTouched(false);
      setSaveError('');
      setDirty?.(false);
    }, [setDirty]);

    const loadDetails = React.useCallback(async (signal) => {
      setLoading(true);
      setError('');
      try {
        const data = await apiCall('/api/tiana/secrets/details', { signal });
        if (signal?.aborted) return;
        setDetails(data);
        setUninitialized(false);
        if (data?.instance?.id && data.instance.product_state === 'ACTIVE') {
          apiCall(`/api/tiana/instances/usage?id=${encodeURIComponent(data.instance.id)}`, { signal })
            .then((u) => { if (!signal?.aborted) setUsage(u); })
            .catch(() => undefined);
        }
      } catch (err) {
        if (signal?.aborted) return;
        if (err.code === 'SECRETS_NOT_INITIALIZED' || err.status === 404) {
          setUninitialized(true);
          setDetails(null);
        } else {
          setError(err.message || '密钥库状态读取失败，请重试。');
        }
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    }, []);

    React.useEffect(() => {
      const ac = new AbortController();
      setTab('overview');
      setListLoaded(false);
      setSecretItems([]);
      setCursors(['']);
      setNextCursor('');
      setKeywordInput('');
      setActiveQuery('');
      clearEditorMemory();
      void loadDetails(ac.signal);
      return () => {
        ac.abort();
        clearEditorMemory();
      };
    }, [spaceGeneration, loadDetails, clearEditorMemory]);

    // Poll while PENDING / UNKNOWN
    React.useEffect(() => {
      const state = details?.instance?.product_state;
      if (!state || !['PENDING', 'UNKNOWN'].includes(state)) return;
      const timer = window.setTimeout(() => void loadDetails(), 2000);
      return () => window.clearTimeout(timer);
    }, [details, loadDetails]);

    const loadSecrets = React.useCallback(async (after = '', q = activeQuery, nextCursors = ['']) => {
      setListLoading(true);
      setListError('');
      try {
        const qs = new URLSearchParams({ page_size: '50' });
        if (q) qs.set('keyword', q);
        if (after) qs.set('after', after);
        const data = await apiCall(`/api/tiana/secrets/list?${qs}`);
        setListLoaded(true);
        setSecretItems(Array.isArray(data?.items) ? data.items : []);
        setNextCursor(data?.next_cursor || '');
        setActiveQuery(q);
        setCursors(nextCursors);
      } catch (err) {
        setListError(err.message || '读取密钥列表失败，请重试。');
      } finally {
        setListLoading(false);
      }
    }, [activeQuery]);

    function switchTab(nextTab) {
      if (nextTab === tab) return;
      confirmLeaveIfDirty(() => {
        clearEditorMemory();
        setTab(nextTab);
      });
    }

    function openEditor(existingKey = '') {
      setEditTarget(existingKey);
      setEditKey(existingKey);
      setEditValue('');
      setShowValue(false);
      setKeyTouched(false);
      setSaveError('');
      setDirty?.(false);
    }

    const isKeyValid = Boolean(editTarget) || /^[a-z0-9_/-]+$/.test(editKey);

    async function handleSaveSecret(e) {
      e.preventDefault();
      setKeyTouched(true);
      if (!isKeyValid || saving) return;
      setSaving(true);
      setSaveError('');
      try {
        const result = await apiCall('/api/tiana/secrets/set', {
          method: 'POST',
          body: { key: editKey, value: editValue },
        });
        const ver = result?.version ? ` v${result.version}` : '';
        onNotice?.(result?.changed === false ? `密钥值未变化，当前版本${ver}` : `密钥已保存，当前版本${ver}`);
        clearEditorMemory();
        if (listLoaded) void loadSecrets('', activeQuery, ['']);
      } catch (err) {
        setSaveError(err.message || '保存密钥失败，请刷新核实。');
      } finally {
        setSaving(false);
      }
    }

    async function handleDeleteSecret() {
      if (!deleteTarget || deleting) return;
      setDeleting(true);
      try {
        await apiCall('/api/tiana/secrets/remove', { method: 'POST', body: { key: deleteTarget } });
        setDeleteTarget(null);
        onNotice?.('密钥已删除。');
        if (listLoaded) void loadSecrets('', activeQuery, ['']);
      } catch (err) {
        setListError(err.message || '删除密钥失败，请重试。');
      } finally {
        setDeleting(false);
      }
    }

    async function handleRetryInit() {
      if (!details?.job_id || retrying) return;
      setRetrying(true);
      try {
        await apiCall('/api/tiana/jobs/retry', { method: 'POST', body: { id: details.job_id } });
        void loadDetails();
      } catch (err) {
        setError(err.message || '重试未完成，请刷新状态核实。');
      } finally {
        setRetrying(false);
      }
    }

    const instance = details?.instance;
    const isEnabled = instance?.enabled !== false;

    return h(
      'div',
      { className: 'tiana-console-wrap' },
      h(PageHeader, {
        title: t('sec.title'),
        subtitle: t('sec.subtitle'),
        spaceName,
        showSpacePill,
        primaryAction: instance?.product_state === 'ACTIVE'
          ? h(
              'a',
              {
                href: consoleSecretsUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'tiana-btn tiana-btn-ghost tiana-btn-small',
                style: { textDecoration: 'none' },
              },
              h(ConsoleIcon, { name: 'external', size: 14 }),
              t('sec.goConsolePlain'),
            )
          : null,
      }),
      h(ErrorBanner, { message: error, onRetry: () => void loadDetails(), retryLabel: t('console.retry') }),
      loading
        ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } }, h('div', { className: 'tiana-c-skeleton' }), h('div', { className: 'tiana-c-skeleton' }))
        : uninitialized
          ? h(
              'div',
              { className: 'tiana-c-panel', style: { textAlign: 'center', padding: '42px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' } },
              h('div', { className: 'tiana-auth-icon' }, h(ConsoleIcon, { name: 'lock', size: 22 })),
              h('h2', { style: { margin: 0, fontSize: '17px', fontWeight: 600 } }, t('sec.uninitTitle')),
              h('p', { style: { margin: 0, maxWidth: '480px', fontSize: '13px', lineHeight: '20px', color: 'var(--dsw-alias-label-secondary)' } }, t('sec.uninitBody')),
              h(
                'div',
                { style: { display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '6px' } },
                h(
                  'a',
                  {
                    href: consoleSecretsUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'tiana-btn tiana-btn-primary',
                    style: { textDecoration: 'none' },
                  },
                  h(ConsoleIcon, { name: 'external', size: 15 }),
                  t('sec.goConsoleInit'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'tiana-btn tiana-btn-ghost', onClick: () => void loadDetails() },
                  h(ConsoleIcon, { name: 'refresh', size: 15 }),
                  t('sec.refreshStatus'),
                ),
              ),
            )
          : instance && instance.product_state !== 'ACTIVE'
            ? h(
                'div',
                { className: 'tiana-c-panel' },
                h('h2', { className: 'tiana-c-panel-title' }, instance.product_state === 'FAILED' ? '密钥库启用失败' : '正在启用密钥库'),
                h('p', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-secondary)' } }, instance.last_error_message || '请等待创建任务完成。'),
                instance.product_state === 'FAILED'
                  ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: retrying, onClick: handleRetryInit }, retrying ? '重试中…' : '重试启用')
                  : null,
              )
            : instance
              ? h(
                  React.Fragment,
                  null,
                  h(
                    'div',
                    { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' } },
                    h('code', { className: 'tiana-c-mono', style: { color: 'var(--dsw-alias-label-secondary)' } }, instance.id),
                    h(CopyChip, { value: instance.id, t }),
                  ),
                  h(TabBar, {
                    ariaLabel: t('sec.title'),
                    activeId: tab,
                    onSelect: switchTab,
                    tabs: [
                      { id: 'overview', label: t('sec.tab.overview') },
                      { id: 'secrets', label: t('sec.tab.secrets') },
                      { id: 'monitoring', label: t('sec.tab.monitoring') },
                    ],
                  }),
                  tab === 'overview'
                    ? h(
                        'div',
                        { className: 'tiana-c-grid-2' },
                        h(
                          'div',
                          { className: 'tiana-c-panel' },
                          h(
                            'div',
                            { className: 'tiana-c-panel-head' },
                            h('h3', { className: 'tiana-c-panel-title' }, t('console.basicInfo')),
                            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => void loadDetails() }, h(ConsoleIcon, { name: 'refresh', size: 14 }), t('console.refresh')),
                          ),
                          h(
                            'div',
                            { className: 'tiana-c-kv' },
                            h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.nameLabel')), h('span', { className: 'tiana-c-kv-val' }, t('sec.title'))),
                            h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.statusLabel')), h('span', { className: 'tiana-c-kv-val' }, h(StatusBadge, instanceStateMeta(instance, t)))),
                            h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.createdAtLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(instance.created_at))),
                            h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.updatedAtLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(instance.updated_at))),
                            h(
                              'div',
                              { className: 'tiana-c-kv-row' },
                              h('span', { className: 'tiana-c-kv-label' }, t('sec.countLabel')),
                              h(
                                'span',
                                { className: 'tiana-c-kv-val tiana-tabular' },
                                details.secret_count === null || details.secret_count === undefined ? '待确认' : `${details.secret_count} 个`,
                                details.secret_count_observed_at
                                  ? h('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } }, `${t('sec.observedAt')}：${formatFullTime(details.secret_count_observed_at)}`)
                                  : null,
                              ),
                            ),
                          ),
                        ),
                        h(
                          'div',
                          { className: 'tiana-c-panel' },
                          h('div', { className: 'tiana-c-panel-head' }, h('h3', { className: 'tiana-c-panel-title' }, t('console.usageTitle'))),
                          h(
                            'div',
                            { className: 'tiana-c-kv' },
                            h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.storageLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular', style: { fontSize: '18px', fontWeight: 600 } }, formatBytes(usage?.storage_used))),
                            h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('console.computeLabel')), h('span', { className: 'tiana-c-kv-val tiana-tabular', style: { fontSize: '18px', fontWeight: 600 } }, formatCompute(usage?.compute_used))),
                            usage?.updated_at
                              ? h('div', { className: 'tiana-c-kv-row' }, h('span', { className: 'tiana-c-kv-label' }, t('sec.observedAt')), h('span', { className: 'tiana-c-kv-val tiana-tabular' }, formatFullTime(usage.updated_at)))
                              : null,
                          ),
                        ),
                      )
                    : tab === 'secrets'
                      ? h(
                          'div',
                          { className: 'tiana-c-panel' },
                          h(
                            'div',
                            { className: 'tiana-c-panel-head' },
                            h(
                              'form',
                              {
                                onSubmit: (e) => {
                                  e.preventDefault();
                                  void loadSecrets('', keywordInput.trim(), ['']);
                                },
                                style: { display: 'flex', gap: '8px', flexWrap: 'wrap', flex: '1 1 240px' },
                              },
                              h('input', {
                                className: 'tiana-c-input',
                                style: { maxWidth: '280px' },
                                placeholder: t('console.searchSecretPlaceholder'),
                                'aria-label': t('console.searchSecretPlaceholder'),
                                value: keywordInput,
                                disabled: !isEnabled || listLoading,
                                onChange: (e) => setKeywordInput(e.target.value),
                              }),
                              h('button', { type: 'submit', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: !isEnabled || listLoading }, t('console.searchBtn')),
                              listLoaded
                                ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: !isEnabled || listLoading, onClick: () => void loadSecrets('', activeQuery, ['']) }, h(ConsoleIcon, { name: 'refresh', size: 14 }), t('console.refresh'))
                                : null,
                            ),
                            h(
                              'button',
                              { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: !isEnabled, onClick: () => openEditor('') },
                              h(ConsoleIcon, { name: 'plus', size: 14 }),
                              t('sec.add'),
                            ),
                          ),
                          h(ErrorBanner, { message: listError, onRetry: () => void loadSecrets(cursors.at(-1) || '', activeQuery, cursors), retryLabel: t('console.retry') }),
                          !listLoaded
                            ? h(
                                'div',
                                { style: { textAlign: 'center', padding: '36px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' } },
                                h(ConsoleIcon, { name: 'lock', size: 28 }),
                                h('strong', { style: { fontSize: '14px' } }, t('sec.wakeTitle')),
                                h('p', { style: { margin: 0, fontSize: '12px', color: 'var(--dsw-alias-label-secondary)', maxWidth: '400px' } }, t('sec.wakeHint')),
                                h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'tiana-btn tiana-btn-primary tiana-btn-small',
                                    disabled: !isEnabled || listLoading,
                                    onClick: () => void loadSecrets('', keywordInput.trim(), ['']),
                                  },
                                  listLoading ? t('console.loading') : t('sec.wakeBtn'),
                                ),
                              )
                            : listLoading
                              ? h('div', { className: 'tiana-c-skeleton' })
                              : secretItems.length === 0
                                ? h('p', { style: { textAlign: 'center', padding: '24px 0', fontSize: '13px', color: 'var(--dsw-alias-label-secondary)' } }, activeQuery ? t('console.noSecretMatch') : t('console.noSecretsYet'))
                                : h(
                                    React.Fragment,
                                    null,
                                    h(
                                      ScrollTableWrap,
                                      null,
                                      h(
                                        'table',
                                        { className: 'tiana-c-table' },
                                        h('thead', null, h('tr', null, h('th', null, t('sec.keyCol')), h('th', null, t('sec.versionCol')), h('th', { style: { textAlign: 'right' } }, t('console.actionsCol')))),
                                        h(
                                          'tbody',
                                          null,
                                          ...secretItems.map((entry) =>
                                            h(
                                              'tr',
                                              { key: entry.key },
                                              h('td', { className: 'tiana-c-mono', style: { wordBreak: 'break-all' } }, entry.key),
                                              h('td', { className: 'tiana-tabular', style: { color: 'var(--dsw-alias-label-secondary)' } }, `v${entry.version}`),
                                              h(
                                                'td',
                                                { style: { textAlign: 'right', whiteSpace: 'nowrap' } },
                                                h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: !isEnabled, onClick: () => openEditor(entry.key) }, t('sec.update')),
                                                ' ',
                                                h('button', { type: 'button', className: 'tiana-icon-btn is-danger', disabled: !isEnabled, 'aria-label': `删除 ${entry.key}`, onClick: () => setDeleteTarget(entry.key) }, h(ConsoleIcon, { name: 'trash', size: 14 })),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                    h(PaginationBar, {
                                      page: cursors.length,
                                      hasNext: Boolean(nextCursor),
                                      busy: listLoading,
                                      onPrev: () => {
                                        const prev = cursors.slice(0, -1);
                                        void loadSecrets(prev.at(-1) || '', activeQuery, prev);
                                      },
                                      onNext: () => void loadSecrets(nextCursor, activeQuery, [...cursors, nextCursor]),
                                      t,
                                    }),
                                  ),
                          h('p', { style: { margin: '12px 0 0', fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } }, t('sec.consoleNote')),
                        )
                      : h(InstanceMetricsSection, { instanceId: instance.id, branch: 'main', spaceGeneration, t }),
                )
              : null,
      // Add / Update Secret Modal
      h(
        ModalDialog,
        {
          open: editTarget !== null,
          title: editTarget ? t('sec.update') : t('sec.add'),
          closeDisabled: saving,
          onClose: clearEditorMemory,
          footer: h(
            React.Fragment,
            null,
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: saving, onClick: clearEditorMemory }, t('console.cancel')),
            h('button', { type: 'submit', form: 'tiana-secret-editor-form', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: saving || !isKeyValid }, saving ? t('console.saving') : t('console.save')),
          ),
        },
        h(
          'form',
          { id: 'tiana-secret-editor-form', onSubmit: handleSaveSecret, style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
          h(
            'div',
            { className: 'tiana-c-field' },
            h('label', { htmlFor: 'tiana-sec-key' }, t('sec.keyCol')),
            h('input', {
              id: 'tiana-sec-key',
              className: 'tiana-c-input tiana-c-mono',
              value: editKey,
              readOnly: Boolean(editTarget),
              disabled: saving,
              placeholder: t('sec.keyPlaceholder'),
              'aria-invalid': keyTouched && !isKeyValid ? 'true' : undefined,
              'aria-describedby': 'tiana-sec-key-hint',
              onBlur: () => setKeyTouched(true),
              onChange: (e) => { setEditKey(e.target.value); setDirty?.(true); },
            }),
            h('span', { id: 'tiana-sec-key-hint', className: keyTouched && !isKeyValid ? 'tiana-c-field-error' : 'tiana-c-field-hint' }, t('sec.keyHint')),
          ),
          h(
            'div',
            { className: 'tiana-c-field' },
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
              h('label', { htmlFor: 'tiana-sec-val' }, t('sec.valueLabel')),
              h(
                'button',
                { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setShowValue((v) => !v) },
                h(ConsoleIcon, { name: showValue ? 'eyeOff' : 'eye', size: 14 }),
                showValue ? t('console.hide') : t('console.show'),
              ),
            ),
            h('textarea', {
              id: 'tiana-sec-val',
              className: 'tiana-c-textarea tiana-c-mono',
              rows: 5,
              autoComplete: 'off',
              disabled: saving,
              style: showValue ? undefined : { WebkitTextSecurity: 'disc' },
              value: editValue,
              placeholder: t('console.secretValuePlaceholder'),
              onChange: (e) => { setEditValue(e.target.value); setDirty?.(true); },
            }),
            h('span', { className: 'tiana-c-field-hint' }, t('sec.valueHint')),
          ),
          saveError ? h('div', { role: 'alert', className: 'tiana-c-alert is-error' }, saveError) : null,
        ),
      ),
      // Delete Secret Confirm
      h(ConfirmDialog, {
        open: Boolean(deleteTarget),
        title: t('sec.deleteTitle'),
        body: t('sec.deleteBody'),
        confirmLabel: t('sec.deleteConfirm'),
        cancelLabel: t('console.cancel'),
        danger: true,
        busy: deleting,
        onConfirm: handleDeleteSecret,
        onCancel: () => setDeleteTarget(null),
      }, h('code', { className: 'tiana-c-mono', style: { wordBreak: 'break-all' } }, deleteTarget || '')),
    );
  };
}
