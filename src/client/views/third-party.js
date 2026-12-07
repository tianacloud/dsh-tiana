/**
 * 4. Third-Party Services View (三方服务)
 * - 2 Tabs: Service Catalog & API Keys.
 * - Provider icons load via same-origin `/api/tiana/third-party/provider-icon`
 *   inside a neutral rounded light backing (`24x24`) for light/dark readability.
 * - API Key reveal set is cleared immediately on tab switch, space switch, or unmount.
 */
export function createThirdPartyView(React, ui) {
  const {
    h,
    ConsoleIcon,
    apiCall,
    formatCompute,
    formatFullTime,
    ModalDialog,
    ConfirmDialog,
    PageHeader,
    StatusBadge,
    ErrorBanner,
    TabBar,
    ScrollTableWrap,
    SafeMarkdown,
  } = ui;

  function formatQuantity(value, rule) {
    try {
      const units = BigInt(value ?? '0');
      if (rule !== 'audio_samples') return `${units.toLocaleString('zh-CN')} 次`;
      const whole = units / 16_000n;
      const frac = ((units % 16_000n) * 625n).toString().padStart(7, '0').replace(/0+$/, '');
      return `${whole.toLocaleString('zh-CN')}${frac ? `.${frac}` : ''} 秒`;
    } catch {
      return String(value ?? '—');
    }
  }

  function formatPeriod(period) {
    return ({ day: '自然日', week: '自然周', month: '自然月' })[period] || '空间周期';
  }

  function ProviderIcon({ iconUrl }) {
    const [failed, setFailed] = React.useState(false);
    if (!iconUrl || failed) {
      return h('span', { className: 'tiana-provider-icon-wrap', 'aria-hidden': true }, h(ConsoleIcon, { name: 'plugs', size: 14 }));
    }
    const proxied = `/api/tiana/third-party/provider-icon?url=${encodeURIComponent(iconUrl)}`;
    return h(
      'span',
      { className: 'tiana-provider-icon-wrap' },
      h('img', { src: proxied, alt: '', width: 20, height: 20, onError: () => setFailed(true) }),
    );
  }

  return function ThirdPartyView({ t, spaceGeneration, spaceName, showSpacePill, onNotice }) {
    const [tab, setTab] = React.useState('catalog');
    const [catalog, setCatalog] = React.useState(null);
    const [catLoading, setCatLoading] = React.useState(true);
    const [catError, setCatError] = React.useState('');
    const [selectedCategory, setSelectedCategory] = React.useState('');
    const [selectedProvider, setSelectedProvider] = React.useState('');
    const [togglingSlug, setTogglingSlug] = React.useState('');

    // Doc subview
    const [docSlug, setDocSlug] = React.useState('');
    const [docData, setDocData] = React.useState(null);
    const [docLoading, setDocLoading] = React.useState(false);
    const [docError, setDocError] = React.useState('');

    // Keys state
    const [keys, setKeys] = React.useState([]);
    const [keysLoading, setKeysLoading] = React.useState(false);
    const [keysError, setKeysError] = React.useState('');
    const [revealed, setRevealed] = React.useState([]);
    const [createOpen, setCreateOpen] = React.useState(false);
    const [keyName, setKeyName] = React.useState('');
    const [revoking, setRevoking] = React.useState(null);
    const [keyBusy, setKeyBusy] = React.useState(false);

    const loadCatalog = React.useCallback(async (signal) => {
      setCatLoading(true);
      setCatError('');
      try {
        const data = await apiCall('/api/tiana/third-party/catalog', { signal });
        if (!signal?.aborted) setCatalog(data);
      } catch (e) {
        if (!signal?.aborted) setCatError(e.message || '无法读取服务目录，请重试。');
      } finally {
        if (!signal?.aborted) setCatLoading(false);
      }
    }, []);

    const loadKeys = React.useCallback(async (signal) => {
      setKeysLoading(true);
      setKeysError('');
      try {
        const data = await apiCall('/api/tiana/third-party/keys', { signal });
        if (!signal?.aborted) setKeys(Array.isArray(data) ? data : (data?.items ?? []));
      } catch (e) {
        if (!signal?.aborted) setKeysError(e.message || '无法读取 API Key，请重试。');
      } finally {
        if (!signal?.aborted) setKeysLoading(false);
      }
    }, []);

    React.useEffect(() => {
      const ac = new AbortController();
      setDocSlug('');
      setDocData(null);
      setSelectedCategory('');
      setSelectedProvider('');
      setRevealed([]);
      void loadCatalog(ac.signal);
      return () => {
        ac.abort();
        setRevealed([]);
      };
    }, [spaceGeneration, loadCatalog]);

    React.useEffect(() => {
      if (tab !== 'keys') {
        setRevealed([]);
        return;
      }
      const ac = new AbortController();
      void loadKeys(ac.signal);
      return () => {
        ac.abort();
        setRevealed([]);
      };
    }, [tab, spaceGeneration, loadKeys]);

    async function openDoc(slug) {
      setDocSlug(slug);
      setDocLoading(true);
      setDocError('');
      setDocData(null);
      try {
        const data = await apiCall(`/api/tiana/third-party/docs?slug=${encodeURIComponent(slug)}`);
        setDocData(data);
      } catch (e) {
        setDocError(e.message || '读取 API 文档失败，请重试。');
      } finally {
        setDocLoading(false);
      }
    }

    async function toggleCategory(cat, enabled) {
      if (togglingSlug) return;
      setTogglingSlug(cat.slug);
      setCatError('');
      try {
        await apiCall('/api/tiana/third-party/category', { method: 'POST', body: { slug: cat.slug, enabled } });
        onNotice?.(`${enabled ? '已开启' : '已关闭'} ${cat.name}`);
        await loadCatalog();
      } catch (e) {
        setCatError(e.message || '更新服务分类失败，请重试。');
      } finally {
        setTogglingSlug('');
      }
    }

    async function createKey(e) {
      e.preventDefault();
      if (!keyName.trim() || keyBusy) return;
      setKeyBusy(true);
      try {
        await apiCall('/api/tiana/third-party/keys/create', { method: 'POST', body: { name: keyName.trim() } });
        setCreateOpen(false);
        setKeyName('');
        onNotice?.('已创建 API Key。');
        await loadKeys();
      } catch (err) {
        setKeysError(err.message);
      } finally {
        setKeyBusy(false);
      }
    }

    async function revokeKey() {
      if (!revoking || keyBusy) return;
      setKeyBusy(true);
      try {
        await apiCall('/api/tiana/third-party/keys/revoke', { method: 'POST', body: { id: String(revoking.id) } });
        setRevealed((prev) => prev.filter((id) => id !== String(revoking.id)));
        setRevoking(null);
        onNotice?.('API Key 已撤销。');
        await loadKeys();
      } catch (err) {
        setKeysError(err.message);
      } finally {
        setKeyBusy(false);
      }
    }

    if (docSlug) {
      return h(
        'div',
        { className: 'tiana-console-wrap' },
        h(
          'button',
          { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', style: { marginBottom: '14px' }, onClick: () => setDocSlug('') },
          h(ConsoleIcon, { name: 'arrowLeft', size: 14 }),
          t('tp.backCatalog'),
        ),
        docLoading
          ? h('div', { className: 'tiana-c-skeleton', style: { height: '200px' } })
          : docError
            ? h(ErrorBanner, { message: docError, onRetry: () => void openDoc(docSlug), retryLabel: t('console.retry') })
            : docData
              ? h('div', { className: 'tiana-c-panel' }, h('h2', { style: { marginTop: 0 } }, docData.title || docSlug), h(SafeMarkdown, { markdown: docData.markdown || '', t }))
              : null,
      );
    }

    const categories = (catalog?.categories ?? []).slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const providers = catalog?.providers ?? [];
    const apis = catalog?.apis ?? [];
    const currentCat = categories.find((c) => c.slug === selectedCategory);
    const catApis = currentCat ? apis.filter((a) => String(a.category_id) === String(currentCat.id)) : apis;
    const scopedProviders = currentCat ? providers.filter((p) => catApis.some((a) => String(a.provider_id) === String(p.id))) : providers;
    const currentProv = scopedProviders.find((p) => p.slug === selectedProvider);
    const filteredApis = currentProv ? catApis.filter((a) => String(a.provider_id) === String(currentProv.id)) : catApis;

    const renderCategoryCard = (row, compact = false) => {
      const entries = apis.filter((a) => String(a.category_id) === String(row.id));
      const provNames = providers.filter((p) => entries.some((a) => String(a.provider_id) === String(p.id))).map((p) => p.name).join('、');
      return h(
        'section',
        { key: row.slug, className: 'tiana-c-card', 'aria-label': row.name },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, h(ConsoleIcon, { name: 'plugs', size: 18 }), h('strong', { style: { fontSize: '14px' } }, row.name)),
        h('p', { style: { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-label-secondary)' } }, row.description),
        h('div', { className: 'tiana-tabular', style: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--dsw-alias-label-secondary)', marginTop: 'auto' } }, h('span', null, provNames || '—'), h('span', null, `${entries.length} 个 API`)),
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--dsw-alias-border-l1)', paddingTop: '10px', marginTop: '4px' } },
          !compact
            ? h('button', { type: 'button', className: 'tiana-c-link-btn', style: { fontSize: '12px' }, onClick: () => setSelectedCategory(row.slug) }, `${t('tp.viewApis')} ›`)
            : h('span', null),
          h(
            'div',
            { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px' } },
            h('span', { style: { color: 'var(--dsw-alias-label-secondary)' } }, !row.eligible ? t('tp.ineligible') : row.enabled ? t('tp.enabled') : t('tp.disabled')),
            h(
              'button',
              {
                type: 'button',
                role: 'switch',
                className: 'tiana-switch',
                'aria-label': `开启 ${row.name}`,
                'aria-checked': Boolean(row.enabled),
                disabled: !row.eligible || Boolean(togglingSlug),
                onClick: () => void toggleCategory(row, !row.enabled),
              },
              h('span', { className: 'tiana-switch-thumb', 'aria-hidden': true }),
            ),
          ),
        ),
      );
    };

    return h(
      'div',
      { className: 'tiana-console-wrap' },
      h(PageHeader, { title: t('tp.title'), subtitle: t('tp.subtitle'), spaceName, showSpacePill }),
      h(TabBar, {
        ariaLabel: t('tp.title'),
        activeId: tab,
        onSelect: setTab,
        tabs: [
          { id: 'catalog', label: t('tp.tab.catalog') },
          { id: 'keys', label: t('tp.tab.keys') },
        ],
      }),
      tab === 'catalog'
        ? h(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
            h(ErrorBanner, { message: catError, onRetry: () => void loadCatalog(), retryLabel: t('console.retry') }),
            catLoading
              ? h('div', { className: 'tiana-c-grid' }, h('div', { className: 'tiana-c-skeleton', style: { height: '140px' } }), h('div', { className: 'tiana-c-skeleton', style: { height: '140px' } }))
              : h(
                  React.Fragment,
                  null,
                  h(
                    'div',
                    { className: 'tiana-c-toolbar' },
                    h(
                      'select',
                      { className: 'tiana-c-select', 'aria-label': '分类筛选', value: selectedCategory, onChange: (e) => { setSelectedCategory(e.target.value); setSelectedProvider(''); } },
                      h('option', { value: '' }, t('tp.allCategories')),
                      ...categories.map((c) => h('option', { key: c.slug, value: c.slug }, c.name)),
                    ),
                    h(
                      'select',
                      { className: 'tiana-c-select', 'aria-label': '供应商筛选', value: selectedProvider, onChange: (e) => setSelectedProvider(e.target.value) },
                      h('option', { value: '' }, t('tp.allProviders')),
                      ...scopedProviders.map((p) => h('option', { key: p.slug, value: p.slug }, p.name)),
                    ),
                    (selectedCategory || selectedProvider)
                      ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => { setSelectedCategory(''); setSelectedProvider(''); } }, t('tp.viewAllCategories'))
                      : null,
                  ),
                  selectedCategory || selectedProvider
                    ? h(
                        React.Fragment,
                        null,
                        currentCat ? h('div', { className: 'tiana-c-grid' }, renderCategoryCard(currentCat, true)) : null,
                        h(
                          ScrollTableWrap,
                          null,
                          h(
                            'table',
                            { className: 'tiana-c-table' },
                            h('thead', null, h('tr', null, h('th', null, t('console.apiCol')), h('th', null, t('console.providerCol')), h('th', null, t('console.quotaCol')), h('th', null, t('console.priceCol')), h('th', null, t('console.docsCol')))),
                            h(
                              'tbody',
                              null,
                              ...filteredApis.map((api) => {
                                const prov = providers.find((p) => String(p.id) === String(api.provider_id));
                                return h(
                                  'tr',
                                  { key: api.slug },
                                  h('td', null, h('strong', null, api.name), h('div', { className: 'tiana-c-subline tiana-c-mono' }, api.slug)),
                                  h('td', null, h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } }, h(ProviderIcon, { iconUrl: prov?.icon }), prov?.name || '—')),
                                  h('td', { className: 'tiana-tabular' }, `${formatQuantity(api.quota, api.rule)} / ${formatPeriod(api.period)}`),
                                  h('td', { className: 'tiana-tabular' }, api.price ? `${formatQuantity(api.price.units, api.rule)} / ${formatCompute(api.price.compute)} 算力` : '—'),
                                  h('td', null, h('button', { type: 'button', className: 'tiana-c-link-btn', style: { fontSize: '12px' }, onClick: () => void openDoc(api.slug) }, t('tp.viewDocs'))),
                                );
                              }),
                            ),
                          ),
                        ),
                      )
                    : categories.length === 0
                      ? h('p', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-secondary)' } }, '暂无服务分类。')
                      : h('div', { className: 'tiana-c-grid' }, ...categories.map((c) => renderCategoryCard(c))),
                ),
          )
        : h(
            'div',
            { className: 'tiana-c-panel' },
            h(
              'div',
              { className: 'tiana-c-panel-head' },
              h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('tp.keys.hint')),
              h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', onClick: () => { setKeyName(''); setCreateOpen(true); } }, h(ConsoleIcon, { name: 'plus', size: 14 }), t('tp.keys.create')),
            ),
            h(ErrorBanner, { message: keysError, onRetry: () => void loadKeys(), retryLabel: t('console.retry') }),
            keysLoading
              ? h('div', { className: 'tiana-c-skeleton' })
              : keys.length === 0
                ? h('p', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-secondary)' } }, t('tp.keys.empty'))
                : h(
                    ScrollTableWrap,
                    null,
                    h(
                      'table',
                      { className: 'tiana-c-table' },
                      h('thead', null, h('tr', null, h('th', null, t('console.nameLabel')), h('th', null, 'API Key'), h('th', null, t('console.createdAtLabel')), h('th', null, t('console.statusLabel')), h('th', null, ''))),
                      h(
                        'tbody',
                        null,
                        ...keys.map((row) => {
                          const id = String(row.id);
                          const open = revealed.includes(id);
                          return h(
                            'tr',
                            { key: id },
                            h('td', null, row.name || 'API Key'),
                            h(
                              'td',
                              null,
                              h(
                                'span',
                                { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } },
                                h('code', { className: 'tiana-c-mono' }, row.revoked_at ? '—' : open ? row.key : 'api-••••••••••••••••'),
                                !row.revoked_at
                                  ? h(
                                      React.Fragment,
                                      null,
                                      h('button', { type: 'button', className: 'tiana-icon-btn', 'aria-label': `${open ? '隐藏' : '显示'} ${row.name}`, onClick: () => setRevealed((prev) => open ? prev.filter((x) => x !== id) : [...prev, id]) }, h(ConsoleIcon, { name: open ? 'eyeOff' : 'eye', size: 14 })),
                                      h('button', { type: 'button', className: 'tiana-icon-btn', 'aria-label': `复制 ${row.name}`, onClick: () => { void navigator.clipboard?.writeText(row.key).then(() => onNotice?.('已复制 API Key。')).catch(() => onNotice?.('复制失败，请显示后手动复制。')); } }, h(ConsoleIcon, { name: 'copy', size: 14 })),
                                    )
                                  : null,
                              ),
                            ),
                            h('td', { className: 'tiana-tabular' }, formatFullTime(row.created_at)),
                            h('td', null, h(StatusBadge, { tone: row.revoked_at ? 'muted' : 'ok', label: row.revoked_at ? t('tokens.revoked') : t('tokens.active') })),
                            h('td', { style: { textAlign: 'right' } }, !row.revoked_at ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setRevoking(row) }, t('tokens.revoke')) : null),
                          );
                        }),
                      ),
                    ),
                  ),
          ),
      h(
        ModalDialog,
        {
          open: createOpen,
          title: t('tp.keys.create'),
          closeDisabled: keyBusy,
          onClose: () => setCreateOpen(false),
          footer: h(
            React.Fragment,
            null,
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: keyBusy, onClick: () => setCreateOpen(false) }, t('console.cancel')),
            h('button', { type: 'submit', form: 'tiana-tp-create-key', className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: keyBusy || !keyName.trim() }, keyBusy ? t('console.creating') : t('tp.keys.create')),
          ),
        },
        h('form', { id: 'tiana-tp-create-key', onSubmit: createKey }, h('div', { className: 'tiana-c-field' }, h('label', null, t('console.nameLabel')), h('input', { className: 'tiana-c-input', value: keyName, onChange: (e) => setKeyName(e.target.value), required: true }))),
      ),
      h(ConfirmDialog, {
        open: Boolean(revoking),
        title: t('tp.keys.revokeTitle'),
        body: `${t('tp.keys.revokeBody')}（${revoking?.name || ''}）`,
        confirmLabel: t('tp.keys.revokeConfirm'),
        cancelLabel: t('console.cancel'),
        danger: true,
        busy: keyBusy,
        onConfirm: revokeKey,
        onCancel: () => setRevoking(null),
      }),
    );
  };
}
