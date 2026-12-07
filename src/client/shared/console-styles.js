/**
 * CSS for the 6 Tiana Console pages and container-query responsive layout.
 * Strictly follows DSH `--dsw-alias-*` tokens, WCAG >= 4.5:1 light/dark contrast,
 * adaptive surface tokens for all-white DSH light theme layers, `@media (hover: hover)`,
 * `@media (prefers-reduced-motion: reduce)`, `tabular-nums`, and SVG 0px clip.
 */
export const CONSOLE_CSS = `
  .tiana-root {
    width: 100%;
    container-type: inline-size;
    container-name: tiana-panel;
    --tiana-surface-subtle: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, var(--dsw-alias-bg-layer-1));
    --tiana-surface-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, var(--dsw-alias-bg-layer-1));
    --tiana-surface-active: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, var(--dsw-alias-bg-layer-1));
    --tiana-border-control: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
    --tiana-accent: var(--dsw-alias-brand-primary, #2563eb);
    --tiana-warn-text: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d97706) 45%, var(--dsw-alias-label-primary));
    --tiana-error-text: color-mix(in srgb, var(--dsw-alias-state-error-primary, #dc2626) 75%, var(--dsw-alias-label-primary));
    --tiana-danger-bg: color-mix(in srgb, var(--dsw-alias-state-error-primary, #dc2626) 72%, #000000);
  }
  .tiana-root svg {
    flex-shrink: 0;
    overflow: visible;
  }
  .tiana-tabular {
    font-variant-numeric: tabular-nums;
  }

  /* Left Navigation: collapsible 196px <-> 52px rail + scroll fade */
  .tiana-nav-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 0 4px 6px;
  }
  .tiana-nav-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--dsw-alias-label-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tiana-nav-collapse-btn {
    width: 28px;
    height: 28px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid transparent;
    border-radius: 7px;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    cursor: pointer;
    flex: none;
  }
  .tiana-nav-items {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-bottom: 10px;
    scrollbar-width: thin;
  }
  .tiana-nav-items.has-more-below {
    mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent 100%);
  }
  .tiana-nav-item.is-active {
    background: var(--tiana-surface-active);
    color: var(--dsw-alias-label-primary);
    font-weight: 600;
  }
  .tiana-nav-group-label {
    padding: 10px 10px 4px;
    font-size: 11px;
    line-height: 16px;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: var(--dsw-alias-label-secondary);
    text-transform: uppercase;
  }
  .tiana-nav-group-label:first-child {
    padding-top: 2px;
  }
  .tiana-nav-cap-retry {
    margin: 6px 6px 0;
    padding: 7px 9px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--tiana-surface-subtle);
    font-size: 11px;
    line-height: 16px;
    color: var(--dsw-alias-label-secondary);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .tiana-nav-cap-retry button {
    align-self: flex-start;
    border: 0;
    background: transparent;
    padding: 0;
    color: var(--tiana-accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  /* Short-viewport nav compactness (prevents clipped icons on short viewports) */
  @media (max-height: 620px) {
    .tiana-nav {
      padding: 10px 10px;
      gap: 4px;
    }
    .tiana-nav-group-label {
      padding: 6px 10px 2px;
    }
    .tiana-nav-item {
      padding: 6px 10px;
      line-height: 17px;
    }
  }

  /* 52px collapsed rail */
  .tiana-nav.is-collapsed {
    width: 52px;
    flex: 0 0 52px;
    padding: 12px 6px;
    align-items: center;
  }
  .tiana-nav.is-collapsed .tiana-nav-top {
    justify-content: center;
    padding: 0 0 6px;
    width: 100%;
  }
  .tiana-nav.is-collapsed .tiana-nav-title,
  .tiana-nav.is-collapsed .tiana-nav-group-label,
  .tiana-nav.is-collapsed .tiana-nav-footer,
  .tiana-nav.is-collapsed .tiana-nav-cap-retry {
    display: none;
  }
  .tiana-nav.is-collapsed .tiana-nav-items {
    width: 100%;
    align-items: center;
  }
  .tiana-nav.is-collapsed .tiana-nav-item {
    width: 38px;
    height: 34px;
    padding: 0;
    justify-content: center;
  }
  .tiana-nav.is-collapsed .tiana-nav-item > span {
    display: none;
  }
  .tiana-nav.is-collapsed .tiana-nav-bottom {
    width: 100%;
    align-items: center;
  }
  .tiana-nav.is-collapsed .tiana-account {
    width: 100%;
    padding: 8px 0 0;
    align-items: center;
  }
  .tiana-rail-compact-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    position: relative;
    width: 100%;
  }
  .tiana-rail-icon-btn {
    width: 36px;
    height: 34px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-primary);
    cursor: pointer;
    position: relative;
  }
  .tiana-rail-popover {
    position: absolute;
    left: 44px;
    bottom: 0;
    z-index: 40;
    width: 224px;
    max-height: min(300px, 45vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 8px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 10px;
    background: var(--dsw-alias-bg-layer-1);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
  }
  .tiana-rail-popover.has-more-below {
    mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent 100%);
  }

  /* Space menu bounded height everywhere */
  .tiana-space-menu {
    max-height: min(300px, 45vh);
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .tiana-narrow-bar .tiana-space-menu {
    top: calc(100% + 6px);
    bottom: auto;
    right: 0;
    left: auto;
    min-width: 176px;
  }

  /* Narrow container topbar (driven by .tiana-root.is-narrow) */
  .tiana-narrow-bar {
    display: none;
    flex: 0 0 auto;
    align-items: center;
    gap: 8px;
    min-height: 48px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--dsw-alias-border-l1);
    background: var(--dsw-alias-bg-layer-1);
    position: relative;
    z-index: 25;
  }
  .tiana-root.is-narrow {
    flex-direction: column;
  }
  .tiana-root.is-narrow .tiana-nav {
    display: none !important;
  }
  .tiana-root.is-narrow .tiana-narrow-bar {
    display: flex;
  }
  .tiana-root.is-narrow .tiana-content-scroll {
    padding: 16px 14px 32px;
  }
  .tiana-root.is-narrow .tiana-c-kv-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }

  .tiana-module-switcher {
    position: relative;
    min-width: 0;
    flex: 1 1 auto;
  }
  .tiana-module-trigger {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    max-width: 100%;
    height: 32px;
    padding: 0 10px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-primary);
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }
  .tiana-module-trigger-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .tiana-module-menu {
    position: absolute;
    left: 0;
    top: calc(100% + 6px);
    z-index: 45;
    width: min(260px, calc(100vw - 24px));
    max-height: min(440px, 70vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 6px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 10px;
    background: var(--dsw-alias-bg-layer-1);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
  }
  .tiana-narrow-right {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
    position: relative;
  }
  .tiana-account-menu-popover {
    position: absolute;
    right: 0;
    top: calc(100% + 6px);
    z-index: 45;
    width: 224px;
    max-height: min(300px, 45vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 10px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 10px;
    background: var(--dsw-alias-bg-layer-1);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  /* Content area container query */
  .tiana-content {
    container-type: inline-size;
    container-name: tiana-main;
  }
  .tiana-console-wrap {
    max-width: 1120px;
    margin: 0 auto;
    min-width: 0;
  }

  /* Two-layer page header */
  .tiana-c-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
  }
  .tiana-c-header-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .tiana-c-title-row {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    min-width: 0;
  }
  .tiana-c-title {
    margin: 0;
    font-size: 24px;
    line-height: 32px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-space-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 2px 9px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 999px;
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-secondary);
    font-size: 11px;
    line-height: 18px;
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tiana-c-subtitle {
    margin: 4px 0 0;
    font-size: 13px;
    line-height: 20px;
    color: var(--dsw-alias-label-secondary);
  }
  .tiana-c-toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }
  .tiana-c-select {
    height: 34px;
    padding: 0 10px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--dsw-alias-bg-base);
    color: var(--dsw-alias-label-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    max-width: 100%;
  }
  .tiana-c-select:focus-visible {
    outline: 2px solid var(--tiana-accent);
    outline-offset: 2px;
  }

  /* Panels, Cards, Tables */
  .tiana-c-panel {
    border: 1px solid var(--tiana-border-control);
    border-radius: 11px;
    background: var(--dsw-alias-bg-layer-1);
    padding: 16px 18px;
    min-width: 0;
  }
  .tiana-c-panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }
  .tiana-c-panel-title {
    margin: 0;
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-kv {
    display: flex;
    flex-direction: column;
  }
  .tiana-c-kv-row {
    display: grid;
    grid-template-columns: 128px minmax(0, 1fr);
    gap: 12px;
    padding: 10px 0;
    border-top: 1px solid var(--dsw-alias-border-l1);
    font-size: 13px;
    line-height: 20px;
    align-items: start;
  }
  .tiana-c-kv-row:first-child {
    border-top: 0;
    padding-top: 2px;
  }
  .tiana-c-kv-label {
    color: var(--dsw-alias-label-secondary);
    font-size: 12px;
  }
  .tiana-c-kv-val {
    color: var(--dsw-alias-label-primary);
    min-width: 0;
    overflow-wrap: anywhere;
  }

  /* Horizontal scroll table with left/right fade cues */
  .tiana-c-table-outer {
    position: relative;
    border: 1px solid var(--tiana-border-control);
    border-radius: 10px;
    background: var(--dsw-alias-bg-layer-1);
    overflow: hidden;
  }
  .tiana-c-table-wrap {
    position: relative;
    overflow-x: auto;
    overscroll-behavior-x: contain;
  }
  .tiana-c-table-outer.can-scroll-right::after,
  .tiana-c-table-outer.can-scroll-left::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 24px;
    pointer-events: none;
    z-index: 2;
  }
  .tiana-c-table-outer.can-scroll-right::after {
    right: 0;
    background: linear-gradient(to left, var(--dsw-alias-bg-layer-1), transparent);
  }
  .tiana-c-table-outer.can-scroll-left::before {
    left: 0;
    background: linear-gradient(to right, var(--dsw-alias-bg-layer-1), transparent);
  }
  .tiana-c-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    text-align: left;
  }
  .tiana-c-table th {
    padding: 10px 14px;
    font-size: 12px;
    font-weight: 500;
    color: var(--dsw-alias-label-secondary);
    border-bottom: 1px solid var(--dsw-alias-border-l1);
    white-space: nowrap;
  }
  .tiana-c-table td {
    padding: 12px 14px;
    border-bottom: 1px solid var(--dsw-alias-border-l1);
    vertical-align: middle;
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-table tbody tr:last-child td {
    border-bottom: 0;
  }
  .tiana-c-link-btn {
    border: 0;
    background: transparent;
    padding: 0;
    color: var(--dsw-alias-label-primary);
    font: inherit;
    font-weight: 600;
    text-align: left;
    cursor: pointer;
    text-underline-offset: 3px;
  }
  /* Long unbreakable names stay truncated and never crush sibling columns */
  .tiana-c-name-ellipsis {
    max-width: 260px;
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tiana-c-nowrap {
    white-space: nowrap;
  }
  .tiana-c-subline {
    font-size: 11px;
    line-height: 16px;
    color: var(--dsw-alias-label-secondary);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 260px;
  }
  .tiana-c-mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
  }

  /* WCAG >= 4.5:1 status badge (primary text + colored semantic dot) */
  .tiana-c-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 9px;
    border-radius: 999px;
    font-size: 11px;
    line-height: 16px;
    font-weight: 500;
    white-space: nowrap;
    border: 1px solid var(--tiana-border-control);
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex: none;
    background: var(--dsw-alias-label-secondary);
  }
  .tiana-c-badge.is-ok .tiana-c-badge-dot {
    background: var(--dsw-alias-state-success-primary, #16a34a);
  }
  .tiana-c-badge.is-warn .tiana-c-badge-dot {
    background: var(--dsw-alias-state-warn-primary, #d97706);
  }
  .tiana-c-badge.is-bad .tiana-c-badge-dot {
    background: var(--dsw-alias-state-error-primary, #dc2626);
  }

  /* Detail tabs with visible left/right scroll fade cues */
  .tiana-c-tabs-wrap {
    position: relative;
    margin: 16px 0;
    border-bottom: 1px solid var(--dsw-alias-border-l1);
  }
  .tiana-c-tabs-wrap.can-scroll-right::after,
  .tiana-c-tabs-wrap.can-scroll-left::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 1px;
    width: 26px;
    pointer-events: none;
    z-index: 2;
  }
  .tiana-c-tabs-wrap.can-scroll-right::after {
    right: 0;
    background: linear-gradient(to left, var(--dsw-alias-bg-base), transparent);
  }
  .tiana-c-tabs-wrap.can-scroll-left::before {
    left: 0;
    background: linear-gradient(to right, var(--dsw-alias-bg-base), transparent);
  }
  .tiana-c-tabs {
    display: flex;
    align-items: center;
    gap: 4px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: thin;
    padding-bottom: 1px;
  }
  .tiana-c-tab {
    flex: none;
    border: 0;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    padding: 8px 12px;
    cursor: pointer;
    white-space: nowrap;
  }
  .tiana-c-tab:focus-visible {
    outline: 2px solid var(--tiana-accent);
    outline-offset: -2px;
    border-radius: 6px 6px 0 0;
  }
  .tiana-c-tab.is-active {
    color: var(--dsw-alias-label-primary);
    border-bottom-color: var(--tiana-accent);
    font-weight: 600;
  }

  /* Segmented control (adaptive track + align-self: flex-start) */
  .tiana-c-segmented {
    display: inline-flex;
    align-self: flex-start;
    padding: 3px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 9px;
    background: var(--tiana-surface-subtle);
    gap: 2px;
  }
  .tiana-c-segmented button {
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    font: inherit;
    font-size: 12px;
    font-weight: 500;
    padding: 5px 12px;
    cursor: pointer;
  }
  .tiana-c-segmented button.is-active {
    background: var(--dsw-alias-bg-layer-1);
    color: var(--dsw-alias-label-primary);
    font-weight: 600;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
  }

  /* Custom accessible Switch */
  .tiana-switch {
    position: relative;
    width: 36px;
    height: 20px;
    padding: 2px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 999px;
    background: var(--tiana-surface-active);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: background-color 0.15s ease;
    flex: none;
  }
  .tiana-switch[aria-checked="true"] {
    background: var(--tiana-accent);
    border-color: var(--tiana-accent);
  }
  .tiana-switch:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .tiana-switch:focus-visible {
    outline: 2px solid var(--tiana-accent);
    outline-offset: 2px;
  }
  .tiana-switch-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
    transform: translateX(0);
    transition: transform 0.15s ease;
  }
  .tiana-switch[aria-checked="true"] .tiana-switch-thumb {
    transform: translateX(16px);
    background: var(--dsw-alias-bg-base, #ffffff);
  }

  /* Cards grid */
  .tiana-c-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 12px;
  }
  .tiana-c-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .tiana-c-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }
  .tiana-c-card {
    border: 1px solid var(--tiana-border-control);
    border-radius: 11px;
    background: var(--dsw-alias-bg-layer-1);
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }

  /* Function parameter row (responsive 4-col -> 2-row) */
  .tiana-fn-param-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 92px minmax(0, 1.5fr) 32px;
    gap: 8px;
    align-items: center;
  }

  /* Provider brand icon neutral rounded light backing */
  .tiana-provider-icon-wrap {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    background: #f5f6f8;
    border: 1px solid var(--tiana-border-control);
    padding: 2px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .tiana-provider-icon-wrap img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  /* Progress bar track (visible in light mode) */
  .tiana-progress-track {
    height: 6px;
    border-radius: 999px;
    background: var(--tiana-surface-active);
    margin-top: 10px;
    overflow: hidden;
  }
  .tiana-progress-fill {
    height: 100%;
    border-radius: inherit;
    background: var(--tiana-accent);
  }

  /* SQL Workbench container-query adaptive layout */
  .tiana-sql-layout {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 14px;
    align-items: start;
  }
  .tiana-sql-layout.is-tables-collapsed {
    grid-template-columns: minmax(0, 1fr);
  }
  .tiana-sql-sidebar {
    overflow: hidden;
    min-width: 0;
  }
  .tiana-sql-mobile-tables {
    display: none;
  }
  .tiana-sql-editor {
    width: 100%;
    min-height: 120px;
    max-height: min(260px, 34vh);
    resize: vertical;
    padding: 10px 12px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--dsw-alias-bg-base);
    color: var(--dsw-alias-label-primary);
    font: 12px/19px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
  .tiana-scroll-box {
    max-height: min(360px, 46vh);
    overflow: auto;
    overscroll-behavior: contain;
  }

  /* Drag overlay (pointer-events: none, only shown when dragging) */
  .tiana-files-drop-shell {
    position: relative;
  }
  .tiana-files-drop-overlay {
    position: absolute;
    inset: 0;
    z-index: 15;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px dashed var(--tiana-accent);
    border-radius: 11px;
    background: color-mix(in srgb, var(--tiana-accent) 12%, var(--dsw-alias-bg-layer-1));
    color: var(--dsw-alias-label-primary);
    font-size: 14px;
    font-weight: 600;
  }

  /* Inline upload conflict alert inside upload modal (no nested modal!) */
  .tiana-inline-conflict {
    margin-top: 8px;
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid var(--dsw-alias-state-warn-primary, #d97706);
    background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d97706) 10%, var(--dsw-alias-bg-layer-1));
    color: var(--tiana-warn-text);
    font-size: 12px;
    line-height: 18px;
  }

  /* Form controls & modal dialog */
  .tiana-c-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }
  .tiana-c-field label {
    font-size: 12px;
    font-weight: 500;
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-input, .tiana-c-textarea {
    width: 100%;
    padding: 7px 10px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--dsw-alias-bg-base);
    color: var(--dsw-alias-label-primary);
    font: inherit;
    font-size: 13px;
  }
  .tiana-c-input[aria-invalid="true"], .tiana-c-textarea[aria-invalid="true"] {
    border-color: var(--dsw-alias-state-error-primary, #dc2626);
  }
  .tiana-c-field-hint {
    font-size: 11px;
    color: var(--dsw-alias-label-secondary);
  }
  .tiana-c-field-error {
    font-size: 11px;
    color: var(--tiana-error-text);
  }
  /* WCAG >= 5.0:1 danger & warn buttons */
  .tiana-btn-danger {
    background: var(--tiana-danger-bg);
    color: #ffffff;
    border-color: transparent;
  }
  .tiana-btn-warn {
    border-color: var(--tiana-warn-text);
    color: var(--tiana-warn-text);
    background: transparent;
  }
  .tiana-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 80;
    background: rgba(0, 0, 0, 0.52);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
  .tiana-modal-card {
    width: min(560px, 100%);
    max-height: calc(100vh - 32px);
    display: flex;
    flex-direction: column;
    border: 1px solid var(--tiana-border-control);
    border-radius: 12px;
    background: var(--dsw-alias-bg-layer-1);
    color: var(--dsw-alias-label-primary);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
    overflow: hidden;
  }
  .tiana-modal-card.is-lg {
    width: min(740px, 100%);
  }
  .tiana-modal-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 14px 18px;
    border-bottom: 1px solid var(--dsw-alias-border-l1);
  }
  .tiana-modal-head h2 {
    margin: 0;
    font-size: 15px;
    line-height: 22px;
    font-weight: 600;
  }
  .tiana-modal-body {
    padding: 16px 18px;
    overflow-y: auto;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .tiana-modal-foot {
    padding: 12px 18px;
    border-top: 1px solid var(--dsw-alias-border-l1);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;
  }

  /* Alert / Error Banner (deepened contrast) */
  .tiana-c-alert {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    padding: 10px 14px;
    border-radius: 9px;
    border: 1px solid var(--tiana-border-control);
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-primary);
    font-size: 12px;
    line-height: 18px;
  }
  .tiana-c-alert.is-error {
    border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #dc2626) 55%, transparent);
    color: var(--tiana-error-text);
  }
  .tiana-c-alert.is-warn {
    border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d97706) 55%, transparent);
    color: var(--tiana-warn-text);
  }

  /* Skeleton (visible in light mode) */
  .tiana-c-skeleton {
    height: 44px;
    border-radius: 8px;
    background: var(--tiana-surface-active);
    animation: tiana-pulse 1.4s ease-in-out infinite;
  }
  @keyframes tiana-pulse {
    0%, 100% { opacity: 0.55; }
    50% { opacity: 1; }
  }

  /* Hover states strictly inside @media (hover: hover) */
  @media (hover: hover) {
    .tiana-nav-collapse-btn:hover,
    .tiana-nav-item:hover {
      background: var(--tiana-surface-hover);
      color: var(--dsw-alias-label-primary);
    }
    .tiana-rail-icon-btn:hover {
      background: var(--tiana-surface-hover);
    }
    .tiana-c-link-btn:hover {
      text-decoration: underline;
    }
    .tiana-c-table tbody tr:hover {
      background: var(--tiana-surface-hover);
    }
    .tiana-c-tab:hover {
      color: var(--dsw-alias-label-primary);
    }
    .tiana-btn-danger:hover:not(:disabled) {
      opacity: 0.9;
    }
  }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .tiana-c-skeleton, .tiana-spinner, .tiana-switch, .tiana-switch-thumb {
      animation: none !important;
      transition: none !important;
    }
  }

  /* Granular @container tiana-main breakpoints for medium host widths */
  @container tiana-main (min-width: 701px) and (max-width: 820px) {
    .tiana-sql-layout {
      grid-template-columns: 190px minmax(0, 1fr);
    }
  }
  @container tiana-main (max-width: 700px) {
    .tiana-sql-layout {
      grid-template-columns: minmax(0, 1fr);
    }
    .tiana-sql-sidebar {
      display: none;
    }
    .tiana-sql-mobile-tables {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }
  }
  @container tiana-main (max-width: 640px) {
    .tiana-c-grid-3 {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @container tiana-main (max-width: 600px) {
    .tiana-c-grid-2 {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @container tiana-main (max-width: 560px) {
    .tiana-fn-param-row {
      grid-template-columns: minmax(0, 1fr) 92px 32px;
    }
    .tiana-fn-param-row > :nth-child(3) {
      grid-column: 1 / -1;
    }
    .tiana-fn-param-row > :nth-child(4) {
      grid-row: 1;
      grid-column: 3;
    }
  }
`;
