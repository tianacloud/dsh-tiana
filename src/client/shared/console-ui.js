/**
 * Shared UI primitives for the 6 Tiana Console management views.
 * Pure React.createElement (no JSX), zero runtime browser dependencies.
 */

export function createConsoleUI(React) {
  const h = React.createElement;

  const ICON_PATHS = {
    cpu: [
      h('rect', { key: 'a', x: 5, y: 5, width: 14, height: 14, rx: 2 }),
      h('rect', { key: 'b', x: 9, y: 9, width: 6, height: 6 }),
      h('path', { key: 'c', d: 'M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3' }),
    ],
    plugs: [
      h('path', { key: 'a', d: 'M12 22v-5M9 8V2M15 8V2M18 8v4a6 6 0 0 1-12 0V8z' }),
    ],
    database: [
      h('ellipse', { key: 'a', cx: 12, cy: 5, rx: 8, ry: 3 }),
      h('path', { key: 'b', d: 'M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5' }),
      h('path', { key: 'c', d: 'M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3' }),
    ],
    folder: [
      h('path', { key: 'a', d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }),
    ],
    file: [
      h('path', { key: 'a', d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
      h('path', { key: 'b', d: 'M14 2v6h6' }),
    ],
    lock: [
      h('rect', { key: 'a', x: 4, y: 11, width: 16, height: 10, rx: 2 }),
      h('path', { key: 'b', d: 'M8 11V7a4 4 0 0 1 8 0v4' }),
    ],
    gitBranch: [
      h('circle', { key: 'a', cx: 6, cy: 6, r: 2.5 }),
      h('circle', { key: 'b', cx: 18, cy: 6, r: 2.5 }),
      h('circle', { key: 'c', cx: 6, cy: 18, r: 2.5 }),
      h('path', { key: 'd', d: 'M6 8.5v7M18 8.5a6 6 0 0 1-6 6H6' }),
    ],
    arrowLeft: [
      h('path', { key: 'a', d: 'M19 12H5M12 19l-7-7 7-7' }),
    ],
    refresh: [
      h('path', { key: 'a', d: 'M21 12a9 9 0 1 1-2.64-6.36L21 8' }),
      h('path', { key: 'b', d: 'M21 3v5h-5' }),
    ],
    plus: [
      h('path', { key: 'a', d: 'M12 5v14M5 12h14' }),
    ],
    copy: [
      h('rect', { key: 'a', x: 9, y: 9, width: 11, height: 11, rx: 2 }),
      h('path', { key: 'b', d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' }),
    ],
    eye: [
      h('path', { key: 'a', d: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z' }),
      h('circle', { key: 'b', cx: 12, cy: 12, r: 2.5 }),
    ],
    eyeOff: [
      h('path', { key: 'a', d: 'M3 3l18 18M10.58 10.58a2 2 0 0 0 2.84 2.84' }),
      h('path', { key: 'b', d: 'M9.88 5.09A9.77 9.77 0 0 1 12 5c6.5 0 10 7 10 7a16.8 16.8 0 0 1-2.16 3.19' }),
      h('path', { key: 'c', d: 'M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61' }),
    ],
    trash: [
      h('path', { key: 'a', d: 'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14' }),
    ],
    download: [
      h('path', { key: 'a', d: 'M12 3v12M7 10l5 5 5-5M4 20h16' }),
    ],
    upload: [
      h('path', { key: 'a', d: 'M12 15V3M7 8l5-5 5 5M4 20h16' }),
    ],
    chevronDown: [
      h('path', { key: 'a', d: 'M6 9l6 6 6-6' }),
    ],
    sidebarToggle: [
      h('rect', { key: 'a', x: 3, y: 4, width: 18, height: 16, rx: 2 }),
      h('path', { key: 'b', d: 'M9 4v16' }),
    ],
    user: [
      h('circle', { key: 'a', cx: 12, cy: 8, r: 4 }),
      h('path', { key: 'b', d: 'M4 20a8 8 0 0 1 16 0' }),
    ],
    external: [
      h('path', { key: 'a', d: 'M14 4h6v6M20 4L10 14M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5' }),
    ],
    close: [
      h('path', { key: 'a', d: 'M6 6l12 12M18 6L6 18' }),
    ],
    check: [
      h('path', { key: 'a', d: 'M5 13l4 4L19 7' }),
    ],
    list: [
      h('path', { key: 'a', d: 'M4 6h16M4 12h16M4 18h16' }),
    ],
    grid: [
      h('rect', { key: 'a', x: 3, y: 3, width: 7, height: 7, rx: 1.5 }),
      h('rect', { key: 'b', x: 14, y: 3, width: 7, height: 7, rx: 1.5 }),
      h('rect', { key: 'c', x: 3, y: 14, width: 7, height: 7, rx: 1.5 }),
      h('rect', { key: 'd', x: 14, y: 14, width: 7, height: 7, rx: 1.5 }),
    ],
  };

  function ConsoleIcon({ name, size = 16 }) {
    return h(
      'svg',
      {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        style: { display: 'block', flexShrink: 0, overflow: 'visible' },
      },
      ...(ICON_PATHS[name] ?? ICON_PATHS.file),
    );
  }

  async function apiCall(path, options = {}) {
    const { method = 'GET', body, signal, rawFormData } = options;
    const init = { method, signal, credentials: 'same-origin', headers: { accept: 'application/json' } };
    if (rawFormData) {
      init.body = rawFormData;
    } else if (body !== undefined && method !== 'GET' && method !== 'HEAD') {
      init.headers['content-type'] = 'application/json';
      init.body = JSON.stringify(body);
    }
    const response = await fetch(path, init);
    const payload = await response.json().catch(() => null);
    if (!response.ok || !payload || payload.ok === false) {
      const err = payload?.error ?? { code: 'REQUEST_FAILED', message: `请求失败（${response.status}）`, status: response.status };
      throw Object.assign(new Error(err.message || '请求未完成，请稍后重试。'), {
        code: err.code || 'REQUEST_FAILED',
        status: payload?.status ?? err.status ?? response.status,
        payload,
      });
    }
    return payload.data;
  }

  function formatBytes(value) {
    if (value === null || value === undefined || value === '') return '—';
    let num;
    try {
      const big = BigInt(value);
      if (big === 0n) return '0 B';
      num = Number(big);
    } catch {
      num = Number(value);
      if (!Number.isFinite(num)) return '—';
      if (num === 0) return '0 B';
    }
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let idx = 0;
    let val = num;
    while (val >= 1024 && idx < units.length - 1) {
      val /= 1024;
      idx += 1;
    }
    return `${val >= 100 || idx === 0 ? val.toFixed(0) : val.toFixed(2)} ${units[idx]}`;
  }

  function formatCompute(value) {
    if (value === null || value === undefined || value === '') return '—';
    try {
      const units = BigInt(value);
      const base = 1_000_000_000n;
      const whole = units / base;
      const frac = (units % base).toString().padStart(9, '0').replace(/0+$/, '').slice(0, 4);
      return `${whole.toLocaleString('zh-CN')}${frac ? `.${frac}` : ''}`;
    } catch {
      return String(value);
    }
  }

  function formatFullTime(value) {
    if (!value) return '—';
    const d = typeof value === 'number' ? new Date(value > 1e12 ? value : value * 1000) : new Date(value);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleString('zh-CN', { hour12: false });
  }

  function formatRelativeTime(value, t) {
    if (!value) return '—';
    const d = typeof value === 'number' ? new Date(value > 1e12 ? value : value * 1000) : new Date(value);
    if (Number.isNaN(d.getTime())) return '—';
    const diffSec = Math.round((Date.now() - d.getTime()) / 1000);
    if (diffSec < 60) return t ? t('console.justNow') : '刚刚';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} ${t ? t('console.minutesAgo') : '分钟前'}`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} ${t ? t('console.hoursAgo') : '小时前'}`;
    if (diffSec < 30 * 86400) return `${Math.floor(diffSec / 86400)} ${t ? t('console.daysAgo') : '天前'}`;
    return d.toLocaleDateString();
  }

  function instanceStateMeta(instance, t) {
    if (!instance) return { tone: 'muted', label: t('state.unknown') };
    if (instance.deletion_pending) return { tone: 'warn', label: t('state.deleting') };
    if (instance.product_state === 'PENDING') return { tone: 'warn', label: t('state.pending') };
    if (instance.product_state === 'FAILED') return { tone: 'bad', label: t('state.failed') };
    if (instance.product_state === 'UNKNOWN') return { tone: 'warn', label: t('state.unknown') };
    if (instance.enabled === false) {
      return { tone: 'muted', label: instance.access?.admin_blocked ? t('state.adminBlocked') : t('state.disabled') };
    }
    if (instance.runtime_status_stale) return { tone: 'warn', label: t('state.unknown') };
    if (instance.root_runtime_state === 'SLEEPING') return { tone: 'muted', label: t('state.sleeping') };
    return { tone: 'ok', label: t('state.active') };
  }

  /**
   * Detect non-read-only or multi-statement SQL requiring explicit confirmation.
   */
  function isWriteSql(sql) {
    const stripped = String(sql ?? '')
      .replace(/--[^\n]*/g, ' ')
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .trim();
    if (!stripped) return false;
    const statements = stripped.split(';').map((s) => s.trim()).filter(Boolean);
    if (statements.length > 1) return true;
    const first = statements[0] || '';
    if (/^(SELECT|EXPLAIN)\b/i.test(first)) return false;
    if (/^PRAGMA\b/i.test(first) && !/=/.test(first)) return false;
    return true;
  }

  /**
   * Accessible APG TabBar with ArrowLeft/ArrowRight/Home/End keyboard navigation,
   * roving tabIndex, and ResizeObserver + scroll left/right fade cues.
   */
  function TabBar({ tabs, activeId, onSelect, ariaLabel }) {
    const listRef = React.useRef(null);
    const [fade, setFade] = React.useState({ left: false, right: false });

    const measure = React.useCallback(() => {
      const el = listRef.current;
      if (!el) return;
      const left = el.scrollLeft > 2;
      const right = el.scrollWidth - el.scrollLeft - el.clientWidth > 2;
      setFade((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    }, []);

    React.useEffect(() => {
      const el = listRef.current;
      if (!el) return;
      measure();
      if (typeof ResizeObserver === 'function') {
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
      }
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }, [measure, tabs.length]);

    const handleKeyDown = (e, idx) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      else return;
      e.preventDefault();
      const target = tabs[nextIdx];
      if (!target) return;
      onSelect(target.id);
      const buttons = listRef.current?.querySelectorAll('[role="tab"]');
      buttons?.[nextIdx]?.focus?.({ preventScroll: false });
    };

    const wrapCls = `tiana-c-tabs-wrap${fade.left ? ' can-scroll-left' : ''}${fade.right ? ' can-scroll-right' : ''}`;
    return h(
      'div',
      { className: wrapCls },
      h(
        'div',
        { ref: listRef, className: 'tiana-c-tabs', role: 'tablist', 'aria-label': ariaLabel, onScroll: measure },
        ...tabs.map((item, idx) =>
          h(
            'button',
            {
              key: item.id,
              type: 'button',
              role: 'tab',
              'aria-selected': activeId === item.id,
              tabIndex: activeId === item.id ? 0 : -1,
              className: `tiana-c-tab${activeId === item.id ? ' is-active' : ''}`,
              onClick: () => onSelect(item.id),
              onKeyDown: (e) => handleKeyDown(e, idx),
            },
            item.label,
          ),
        ),
      ),
    );
  }

  /**
   * Horizontal scroll table wrapper with dynamic left/right fade cues.
   */
  function ScrollTableWrap({ children, borderless = false, className = '' }) {
    const wrapRef = React.useRef(null);
    const [fade, setFade] = React.useState({ left: false, right: false });

    const measure = React.useCallback(() => {
      const el = wrapRef.current;
      if (!el) return;
      const left = el.scrollLeft > 2;
      const right = el.scrollWidth - el.scrollLeft - el.clientWidth > 2;
      setFade((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    }, []);

    React.useEffect(() => {
      const el = wrapRef.current;
      if (!el) return;
      measure();
      if (typeof ResizeObserver === 'function') {
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
      }
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }, [measure]);

    const outerCls = `tiana-c-table-outer${fade.left ? ' can-scroll-left' : ''}${fade.right ? ' can-scroll-right' : ''}`;
    return h(
      'div',
      { className: outerCls, style: borderless ? { border: 0, borderRadius: 0 } : undefined },
      h('div', { ref: wrapRef, className: `tiana-c-table-wrap${className ? ` ${className}` : ''}`, onScroll: measure }, children),
    );
  }

  /**
   * Single-layer accessible modal dialog with Escape handling, closeDisabled lock,
   * initial focus, focus restoration, and overscroll-behavior: contain.
   */
  function ModalDialog({ open, title, onClose, closeDisabled = false, size = 'md', footer, children, closeLabel = 'Close' }) {
    const cardRef = React.useRef(null);
    const openerRef = React.useRef(null);

    React.useEffect(() => {
      if (!open) return;
      openerRef.current = document.activeElement;
      const focusTarget = cardRef.current?.querySelector('input:not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled])') || cardRef.current;
      focusTarget?.focus?.({ preventScroll: true });
      const onKey = (e) => {
        if (e.key === 'Escape' && !closeDisabled) {
          e.preventDefault();
          onClose?.();
        }
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.removeEventListener('keydown', onKey);
        openerRef.current?.focus?.({ preventScroll: true });
      };
    }, [open, closeDisabled, onClose]);

    if (!open) return null;
    return h(
      'div',
      {
        className: 'tiana-modal-backdrop',
        role: 'presentation',
        onClick: (e) => {
          if (e.target === e.currentTarget && !closeDisabled) onClose?.();
        },
      },
      h(
        'div',
        {
          ref: cardRef,
          className: `tiana-modal-card${size === 'lg' ? ' is-lg' : ''}`,
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': title,
          tabIndex: -1,
        },
        h(
          'div',
          { className: 'tiana-modal-head' },
          h('h2', null, title),
          h(
            'button',
            {
              type: 'button',
              className: 'tiana-icon-btn',
              disabled: closeDisabled,
              'aria-label': closeLabel,
              onClick: () => !closeDisabled && onClose?.(),
            },
            h(ConsoleIcon, { name: 'close', size: 15 }),
          ),
        ),
        h('div', { className: 'tiana-modal-body' }, children),
        footer ? h('div', { className: 'tiana-modal-foot' }, footer) : null,
      ),
    );
  }

  function ConfirmDialog({ open, title, body, confirmLabel, cancelLabel, danger = false, busy = false, error = '', onConfirm, onCancel, children, t }) {
    return h(
      ModalDialog,
      {
        open,
        title,
        closeDisabled: busy,
        closeLabel: t ? t('console.close') : 'Close',
        onClose: onCancel,
        footer: h(
          React.Fragment,
          null,
          h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: busy, onClick: onCancel }, cancelLabel || (t ? t('console.cancel') : 'Cancel')),
          h(
            'button',
            {
              type: 'button',
              className: `tiana-btn tiana-btn-small ${danger ? 'tiana-btn-danger' : 'tiana-btn-primary'}`,
              disabled: busy,
              onClick: onConfirm,
            },
            busy ? (t ? t('console.processing') : 'Processing…') : (confirmLabel || (t ? t('console.confirm') : 'Confirm')),
          ),
        ),
      },
      body ? h('p', { style: { margin: 0, fontSize: '13px', lineHeight: '20px', color: 'var(--dsw-alias-label-secondary)' } }, body) : null,
      children,
      error ? h('div', { role: 'alert', className: 'tiana-c-alert is-error' }, error) : null,
    );
  }

  function DangerInstanceDeleteDialog({ open, title, body, targetName, confirmLabel, busy, error, onConfirm, onCancel, extra, t }) {
    const [typed, setTyped] = React.useState('');
    const [touched, setTouched] = React.useState(false);
    const inputId = React.useId();
    const errId = React.useId();

    React.useEffect(() => {
      if (open) {
        setTyped('');
        setTouched(false);
      }
    }, [open]);

    const matches = typed.trim() === String(targetName ?? '').trim();
    const showErr = touched && typed.length > 0 && !matches;

    return h(
      ModalDialog,
      {
        open,
        title,
        closeDisabled: busy,
        onClose: onCancel,
        footer: h(
          React.Fragment,
          null,
          h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: busy, onClick: onCancel }, t('console.cancel')),
          h(
            'button',
            {
              type: 'button',
              className: 'tiana-btn tiana-btn-danger tiana-btn-small',
              disabled: busy || !matches,
              onClick: () => matches && onConfirm(),
            },
            busy ? t('console.deleting') : confirmLabel,
          ),
        ),
      },
      h('p', { style: { margin: 0, fontSize: '13px', lineHeight: '20px', color: 'var(--dsw-alias-label-secondary)' } }, body),
      h(
        'div',
        { className: 'tiana-c-field' },
        h('label', { htmlFor: inputId }, `${t('danger.typeNameHint')}：`, h('strong', { className: 'tiana-c-mono' }, targetName)),
        h('input', {
          id: inputId,
          className: 'tiana-c-input',
          value: typed,
          disabled: busy,
          placeholder: targetName,
          'aria-invalid': showErr ? 'true' : undefined,
          'aria-describedby': showErr ? errId : undefined,
          onBlur: () => setTouched(true),
          onChange: (e) => setTyped(e.target.value),
        }),
        showErr ? h('span', { id: errId, className: 'tiana-c-field-error' }, t('danger.nameMismatch')) : null,
      ),
      extra,
      error ? h('div', { role: 'alert', className: 'tiana-c-alert is-error' }, error) : null,
    );
  }

  function PageHeader({ title, subtitle, spaceName, showSpacePill, primaryAction, toolbar }) {
    return h(
      'header',
      { className: 'tiana-c-header' },
      h(
        'div',
        { className: 'tiana-c-header-top' },
        h(
          'div',
          { style: { minWidth: 0, flex: '1 1 240px' } },
          h(
            'div',
            { className: 'tiana-c-title-row' },
            h('h1', { className: 'tiana-c-title' }, title),
            showSpacePill && spaceName
              ? h('span', { className: 'tiana-c-space-pill', title: spaceName }, spaceName)
              : null,
          ),
          subtitle ? h('p', { className: 'tiana-c-subtitle' }, subtitle) : null,
        ),
        primaryAction ? h('div', { style: { flex: 'none' } }, primaryAction) : null,
      ),
      toolbar ? h('div', { className: 'tiana-c-toolbar' }, toolbar) : null,
    );
  }

  function StatusBadge({ tone = 'muted', label }) {
    return h(
      'span',
      { className: `tiana-c-badge is-${tone}` },
      h('span', { className: 'tiana-c-badge-dot', 'aria-hidden': true }),
      label,
    );
  }

  function CopyChip({ value, label, t }) {
    const [copied, setCopied] = React.useState(false);
    return h(
      'button',
      {
        type: 'button',
        className: 'tiana-btn tiana-btn-ghost tiana-btn-small',
        'aria-label': label || t('console.copy'),
        onClick: () => {
          void navigator.clipboard?.writeText(String(value ?? '')).then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          }).catch(() => undefined);
        },
      },
      h(ConsoleIcon, { name: 'copy', size: 13 }),
      copied ? t('console.copied') : t('console.copy'),
    );
  }

  function SecretMaskInput({ id, value, onChange, disabled, placeholder, t, ariaLabel }) {
    const [visible, setVisible] = React.useState(false);
    return h(
      'div',
      { style: { display: 'flex', gap: '6px', alignItems: 'center' } },
      h('input', {
        id,
        type: visible ? 'text' : 'password',
        autoComplete: 'off',
        className: 'tiana-c-input tiana-c-mono',
        style: { flex: 1 },
        value,
        disabled,
        placeholder,
        'aria-label': ariaLabel,
        onChange: (e) => onChange(e.target.value),
      }),
      h(
        'button',
        {
          type: 'button',
          className: 'tiana-btn tiana-btn-ghost tiana-btn-small',
          disabled,
          'aria-label': visible ? t('console.hide') : t('console.show'),
          onClick: () => setVisible((v) => !v),
        },
        h(ConsoleIcon, { name: visible ? 'eyeOff' : 'eye', size: 14 }),
        visible ? t('console.hide') : t('console.show'),
      ),
    );
  }

  function ErrorBanner({ message, onRetry, retryLabel }) {
    if (!message) return null;
    return h(
      'div',
      { role: 'alert', className: 'tiana-c-alert is-error', style: { marginBottom: '12px' } },
      h('span', null, message),
      onRetry ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: onRetry }, retryLabel || '重试') : null,
    );
  }

  function PaginationBar({ page, totalPages, hasNext, busy, onPrev, onNext, t }) {
    const hasPrev = page > 1;
    const canNext = totalPages ? page < totalPages : Boolean(hasNext);
    if (!hasPrev && !canNext) return null;
    return h(
      'nav',
      { className: 'tiana-pagination tiana-tabular', 'aria-label': t('pagination.label') },
      h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: busy || !hasPrev, onClick: onPrev }, t('pagination.previous')),
      h('span', null, totalPages ? `${page} / ${totalPages}` : `${t('pagination.page')} ${page}`),
      h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: busy || !canNext, onClick: onNext }, t('pagination.next')),
    );
  }

  /**
   * Pure SVG MiniLineChart:
   * - Start/end axis ticks & min/max labels
   * - Hover + keyboard focusable data point summary readout
   * - React.useId() isolated <defs>/<clipPath>
   * - Distinguishes measured 0 vs no data / sampling delay vs error
   */
  function MiniLineChart({ title, unit = '', points = [], loading = false, error = '', onRetry, t }) {
    const uid = React.useId().replace(/:/g, '');
    const [activeIdx, setActiveIdx] = React.useState(null);

    if (loading) return h('div', { className: 'tiana-c-panel' }, h('div', { className: 'tiana-c-skeleton', style: { height: '140px' } }));
    if (error) return h('div', { className: 'tiana-c-panel' }, h(ErrorBanner, { message: error, onRetry, retryLabel: t('console.retry') }));
    if (!Array.isArray(points) || points.length === 0) {
      return h(
        'div',
        { className: 'tiana-c-panel' },
        h('div', { className: 'tiana-c-panel-head' }, h('h3', { className: 'tiana-c-panel-title' }, title)),
        h('p', { style: { margin: 0, fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('metrics.empty')),
      );
    }

    const values = points.map((p) => Number(p.value ?? 0));
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const allZero = maxVal === 0 && minVal === 0;
    const span = maxVal - minVal || 1;
    const W = 520;
    const H = 120;
    const padX = 8;
    const padY = 12;

    const coords = points.map((p, idx) => {
      const x = padX + (points.length === 1 ? (W - padX * 2) / 2 : (idx / (points.length - 1)) * (W - padX * 2));
      const y = allZero ? H - padY : H - padY - ((Number(p.value ?? 0) - minVal) / span) * (H - padY * 2);
      return { x, y, raw: p };
    });
    const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const area = `${coords[0].x.toFixed(1)},${H - padY} ${polyline} ${coords.at(-1).x.toFixed(1)},${H - padY}`;
    const focused = activeIdx !== null ? coords[activeIdx] : coords.at(-1);

    return h(
      'div',
      { className: 'tiana-c-panel' },
      h(
        'div',
        { className: 'tiana-c-panel-head' },
        h('h3', { className: 'tiana-c-panel-title' }, title),
        h(
          'span',
          { className: 'tiana-tabular', style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' }, 'aria-live': 'polite' },
          focused
            ? `${formatFullTime(focused.raw.timestamp)} · ${Number(focused.raw.value ?? 0).toLocaleString('zh-CN')}${unit ? ` ${unit}` : ''}`
            : '',
        ),
      ),
      allZero
        ? h('p', { style: { margin: '0 0 6px', fontSize: '11px', color: 'var(--dsw-alias-label-secondary)' } }, t('metrics.zero'))
        : null,
      h(
        'svg',
        {
          viewBox: `0 0 ${W} ${H}`,
          style: { width: '100%', height: '120px', display: 'block' },
          role: 'img',
          'aria-label': `${title} 极值 ${minVal} 至 ${maxVal}${unit}`,
        },
        h(
          'defs',
          null,
          h(
            'linearGradient',
            { id: `grad-${uid}`, x1: '0', y1: '0', x2: '0', y2: '1' },
            h('stop', { offset: '0%', stopColor: 'var(--dsw-alias-brand-primary)', stopOpacity: '0.25' }),
            h('stop', { offset: '100%', stopColor: 'var(--dsw-alias-brand-primary)', stopOpacity: '0.02' }),
          ),
        ),
        h('polygon', { points: area, fill: `url(#grad-${uid})` }),
        h('polyline', { points: polyline, fill: 'none', stroke: 'var(--dsw-alias-brand-primary)', strokeWidth: 2 }),
        ...coords.map((c, idx) =>
          h('circle', {
            key: idx,
            cx: c.x,
            cy: c.y,
            r: activeIdx === idx ? 4.5 : 2.5,
            fill: 'var(--dsw-alias-brand-primary)',
            tabIndex: 0,
            role: 'button',
            'aria-label': `${formatFullTime(c.raw.timestamp)}：${c.raw.value}${unit}`,
            onMouseEnter: () => setActiveIdx(idx),
            onFocus: () => setActiveIdx(idx),
            onMouseLeave: () => setActiveIdx(null),
          }),
        ),
      ),
      h(
        'div',
        { className: 'tiana-tabular', style: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--dsw-alias-label-secondary)', marginTop: '4px' } },
        h('span', null, formatRelativeTime(points[0]?.timestamp, t)),
        h('span', null, `Min ${minVal}${unit} / Max ${maxVal}${unit}`),
        h('span', null, formatRelativeTime(points.at(-1)?.timestamp, t)),
      ),
    );
  }

  /**
   * Safe Markdown renderer (zero innerHTML). Renders headings, lists, code blocks with copy, and paragraphs.
   */
  function SafeMarkdown({ markdown = '', t }) {
    const lines = String(markdown).replace(/\r\n/g, '\n').split('\n');
    const blocks = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (line.startsWith('```')) {
        const codeLines = [];
        i += 1;
        while (i < lines.length && !lines[i].startsWith('```')) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1;
        const codeText = codeLines.join('\n');
        blocks.push(
          h(
            'div',
            { key: `code-${i}`, className: 'tiana-c-panel', style: { padding: '0', overflow: 'hidden' } },
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'flex-end', padding: '6px 10px', borderBottom: '1px solid var(--dsw-alias-border-l1)' } },
              h(CopyChip, { value: codeText, t }),
            ),
            h('pre', { className: 'tiana-c-mono', style: { margin: 0, padding: '10px 12px', overflowX: 'auto', whiteSpace: 'pre' } }, codeText),
          ),
        );
      } else if (/^#{1,3}\s+/.test(line)) {
        const level = line.match(/^(#+)/)[1].length;
        const text = line.replace(/^#+\s+/, '');
        const tag = level === 1 ? 'h2' : level === 2 ? 'h3' : 'h4';
        blocks.push(h(tag, { key: `h-${i}`, style: { margin: '14px 0 6px', fontSize: level === 1 ? '18px' : level === 2 ? '15px' : '13px', fontWeight: 600 } }, text));
        i += 1;
      } else if (/^[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^[-*]\s+/, ''));
          i += 1;
        }
        blocks.push(h('ul', { key: `ul-${i}`, style: { margin: '6px 0', paddingLeft: '20px', fontSize: '13px', lineHeight: '21px' } }, ...items.map((item, idx) => h('li', { key: idx }, item))));
      } else if (line.trim() === '') {
        i += 1;
      } else {
        blocks.push(h('p', { key: `p-${i}`, style: { margin: '6px 0', fontSize: '13px', lineHeight: '21px', color: 'var(--dsw-alias-label-secondary)', overflowWrap: 'anywhere' } }, line));
        i += 1;
      }
    }
    return h('article', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } }, ...blocks);
  }

  /**
   * Reusable Access Token management panel for Functions, Databases, and Repositories.
   * Immediately clears one-time plaintext token on close or unmount.
   */
  function TokenPanel({ instanceId, endpointId = '', title, spaceGeneration, t }) {
    const [items, setItems] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState('');
    const [createOpen, setCreateOpen] = React.useState(false);
    const [name, setName] = React.useState('');
    const [ttl, setTtl] = React.useState('3600');
    const [busy, setBusy] = React.useState(false);
    const [createdSecret, setCreatedSecret] = React.useState(null);
    const [revoking, setRevoking] = React.useState(null);

    const load = React.useCallback(async (signal) => {
      setLoading(true);
      setError('');
      try {
        const qs = new URLSearchParams({ id: instanceId });
        if (endpointId) qs.set('endpoint_id', endpointId);
        const data = await apiCall(`/api/tiana/tokens?${qs}`, { signal });
        setItems(Array.isArray(data?.items) ? data.items : []);
      } catch (e) {
        if (!signal?.aborted) setError(e.message);
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    }, [instanceId, endpointId]);

    React.useEffect(() => {
      const ac = new AbortController();
      setCreatedSecret(null);
      void load(ac.signal);
      return () => {
        ac.abort();
        setCreatedSecret(null);
      };
    }, [load, spaceGeneration]);

    async function handleCreate(e) {
      e.preventDefault();
      if (!name.trim() || busy) return;
      setBusy(true);
      setError('');
      try {
        const expiresAt = ttl === '-1' ? -1 : Math.floor(Date.now() / 1000) + Number(ttl);
        const data = await apiCall('/api/tiana/tokens/create', {
          method: 'POST',
          body: { id: instanceId, endpoint_id: endpointId, name: name.trim(), expires_at: expiresAt },
        });
        setCreateOpen(false);
        setName('');
        if (data?.token) setCreatedSecret(data.token);
        void load();
      } catch (err) {
        setError(err.message);
      } finally {
        setBusy(false);
      }
    }

    async function handleRevoke() {
      if (!revoking || busy) return;
      setBusy(true);
      try {
        await apiCall('/api/tiana/tokens/revoke', {
          method: 'POST',
          body: { id: instanceId, endpoint_id: endpointId, token_id: revoking.token_id || revoking.id },
        });
        setRevoking(null);
        void load();
      } catch (err) {
        setError(err.message);
      } finally {
        setBusy(false);
      }
    }

    return h(
      'div',
      { className: 'tiana-c-panel' },
      h(
        'div',
        { className: 'tiana-c-panel-head' },
        h('h3', { className: 'tiana-c-panel-title' }, title || t('tokens.title')),
        h(
          'button',
          { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', onClick: () => { setName(''); setCreateOpen(true); } },
          h(ConsoleIcon, { name: 'plus', size: 14 }),
          t('tokens.create'),
        ),
      ),
      h(ErrorBanner, { message: error, onRetry: () => void load(), retryLabel: t('console.retry') }),
      loading
        ? h('div', { className: 'tiana-c-skeleton' })
        : items.length === 0
          ? h('p', { style: { margin: 0, fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('tokens.empty'))
          : h(
              'div',
              { className: 'tiana-c-table-wrap' },
              h(
                'table',
                { className: 'tiana-c-table' },
                h('thead', null, h('tr', null, h('th', null, t('tokens.name')), h('th', null, t('tokens.expires')), h('th', null, t('tokens.status')), h('th', null, ''))),
                h(
                  'tbody',
                  null,
                  ...items.map((tk) =>
                    h(
                      'tr',
                      { key: tk.token_id || tk.id },
                      h('td', null, tk.name || tk.token_id),
                      h('td', { className: 'tiana-tabular' }, tk.expires_at === -1 ? t('tokens.neverExpires') : formatFullTime(tk.expires_at)),
                      h('td', null, h(StatusBadge, { tone: tk.revoked_at ? 'muted' : 'ok', label: tk.revoked_at ? t('tokens.revoked') : t('tokens.active') })),
                      h(
                        'td',
                        { style: { textAlign: 'right' } },
                        !tk.revoked_at
                          ? h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', onClick: () => setRevoking(tk) }, t('tokens.revoke'))
                          : null,
                      ),
                    ),
                  ),
                ),
              ),
            ),
      h(
        ModalDialog,
        {
          open: createOpen,
          title: t('tokens.create'),
          closeDisabled: busy,
          onClose: () => setCreateOpen(false),
          footer: h(
            React.Fragment,
            null,
            h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: busy, onClick: () => setCreateOpen(false) }, t('console.cancel')),
            h('button', { type: 'submit', form: `create-tk-${instanceId}-${endpointId}`, className: 'tiana-btn tiana-btn-primary tiana-btn-small', disabled: busy || !name.trim() }, busy ? t('console.creating') : t('tokens.create')),
          ),
        },
        h(
          'form',
          { id: `create-tk-${instanceId}-${endpointId}`, onSubmit: handleCreate, style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
          h('div', { className: 'tiana-c-field' }, h('label', null, t('tokens.name')), h('input', { className: 'tiana-c-input', value: name, onChange: (e) => setName(e.target.value), required: true })),
          h(
            'div',
            { className: 'tiana-c-field' },
            h('label', null, t('tokens.expires')),
            h(
              'select',
              { className: 'tiana-c-select', value: ttl, onChange: (e) => setTtl(e.target.value) },
              h('option', { value: '3600' }, t('console.ttl1h')),
              h('option', { value: '604800' }, t('console.ttl7d')),
              h('option', { value: '2592000' }, t('console.ttl30d')),
              h('option', { value: '-1' }, t('tokens.neverExpires')),
            ),
          ),
        ),
      ),
      h(
        ModalDialog,
        {
          open: Boolean(createdSecret),
          title: t('tokens.createdTitle'),
          onClose: () => setCreatedSecret(null),
          footer: h('button', { type: 'button', className: 'tiana-btn tiana-btn-primary tiana-btn-small', onClick: () => setCreatedSecret(null) }, t('console.confirm')),
        },
        h('p', { style: { margin: 0, fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, t('tokens.createdHint')),
        h('code', { className: 'tiana-c-mono', style: { padding: '10px', borderRadius: '8px', background: 'var(--dsw-alias-bg-base)', border: '1px solid var(--dsw-alias-border-l1)', wordBreak: 'break-all' } }, createdSecret || ''),
        h('div', null, h(CopyChip, { value: createdSecret || '', t })),
      ),
      h(ConfirmDialog, {
        open: Boolean(revoking),
        title: t('tokens.revokeTitle'),
        body: `${t('tokens.revokeBody')}（${revoking?.name || ''}）`,
        confirmLabel: t('tokens.revokeConfirm'),
        cancelLabel: t('console.cancel'),
        danger: true,
        busy,
        onConfirm: handleRevoke,
        onCancel: () => setRevoking(null),
      }),
    );
  }

  /**
   * Reusable Metrics panel for Functions, Databases, Secrets, Repositories.
   */
  function InstanceMetricsSection({ instanceId, branch = 'main', spaceGeneration, t }) {
    const [range, setRange] = React.useState(3600);
    const [data, setData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState('');

    const load = React.useCallback(async (signal) => {
      setLoading(true);
      setError('');
      try {
        const qs = new URLSearchParams({ id: instanceId, branch: branch || 'main', range_seconds: String(range) });
        const result = await apiCall(`/api/tiana/instances/metrics?${qs}`, { signal });
        setData(result);
      } catch (e) {
        if (!signal?.aborted) setError(e.message || t('metrics.error'));
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    }, [instanceId, branch, range, t]);

    React.useEffect(() => {
      const ac = new AbortController();
      void load(ac.signal);
      return () => ac.abort();
    }, [load, spaceGeneration]);

    const series = Array.isArray(data?.series) ? data.series : [];

    return h(
      'div',
      { style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' } },
        h(
          'div',
          { className: 'tiana-c-segmented' },
          ...[
            [3600, t('metrics.range.1h')],
            [21600, t('metrics.range.6h')],
            [86400, t('metrics.range.24h')],
            [604800, t('metrics.range.7d')],
          ].map(([sec, label]) =>
            h('button', { key: sec, type: 'button', className: range === sec ? 'is-active' : '', onClick: () => setRange(sec) }, label),
          ),
        ),
        h('button', { type: 'button', className: 'tiana-btn tiana-btn-ghost tiana-btn-small', disabled: loading, onClick: () => void load() }, h(ConsoleIcon, { name: 'refresh', size: 14 }), t('console.refresh')),
      ),
      series.length > 0
        ? h(
            'div',
            { className: 'tiana-c-grid-2' },
            ...series.map((s, idx) =>
              h(MiniLineChart, {
                key: s.id || s.name || idx,
                title: s.label || s.name || `指标 ${idx + 1}`,
                unit: s.unit || '',
                points: Array.isArray(s.points) ? s.points : [],
                loading,
                error,
                onRetry: () => void load(),
                t,
              }),
            ),
          )
        : h(MiniLineChart, {
            title: t('metrics.title'),
            points: [],
            loading,
            error,
            onRetry: () => void load(),
            t,
          }),
    );
  }

  return {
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
    TabBar,
    ScrollTableWrap,
    PageHeader,
    StatusBadge,
    CopyChip,
    SecretMaskInput,
    ErrorBanner,
    PaginationBar,
    MiniLineChart,
    SafeMarkdown,
    TokenPanel,
    InstanceMetricsSection,
  };
}
