'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Drawing } from '@kit';
import { usePathname, useRouter } from 'next/navigation';
import { useSettings } from '../SettingsProvider';
import type { Filters } from '@/lib/settings';
import { FILTER_DEFAULTS, filtersFrom, renderOpts, toQuery } from '@/lib/settings';
import { library, query, categoryCounts } from '@/lib/library';
import Sidebar from './Sidebar';
import Panel from './Panel';
import Grid from './Grid';
import Toolbar from './Toolbar';
import Header from '../Header';
import SearchBox from './SearchBox';
import DrawingView from '../DrawingView';
import { Close } from '../icons';

const idFromPath = (p: string | null): string | null => {
  const m = /\/gallery\/([^/]+)\/?$/.exec(p || '');
  return m && library.some((d) => d.id === m[1]) ? m[1] : null;
};

export default function Gallery() {
  const { settings, set, ready } = useSettings();
  const router = useRouter();
  const pathname = usePathname();
  const openId = idFromPath(pathname);
  const [filters, setFilters] = useState<Filters>(FILTER_DEFAULTS);
  const [collapsed, setCollapsed] = useState(false);
  const [filtersReady, setFiltersReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [large, setLarge] = useState<Drawing | null>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const tools = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const small = window.matchMedia('(max-width: 760px)');
    const update = () => setMobile(small.matches);
    update();
    small.addEventListener('change', update);
    return () => small.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!mobile) return;
    if (openId) tools.current?.showModal();
    else tools.current?.close();
  }, [openId, mobile]);

  useEffect(() => {
    if (large) zoom.current?.showModal();
  }, [large]);

  useEffect(() => {
    setFilters(filtersFrom(new URLSearchParams(window.location.search)));
    setFiltersReady(true);
    const onPop = () => setFilters(filtersFrom(new URLSearchParams(window.location.search)));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const qs = toQuery(settings, filters);

  // Keep the URL shareable: settings and filters live in the query string.
  useEffect(() => {
    if (!ready || !filtersReady) return;
    const want = `${pathname}${qs}`;
    if (`${window.location.pathname}${window.location.search}` !== want) window.history.replaceState(window.history.state, '', want);
  }, [qs, pathname, ready, filtersReady]);

  const patchFilters = useCallback((p: Partial<Filters>) => setFilters((f) => ({ ...f, page: 1, ...p })), []);
  const open = useCallback((id: string | null) => router.push(id ? `/gallery/${id}/${qs}` : `/gallery/${qs}`, { scroll: false }), [router, qs]);

  const result = useMemo(() => query(filters), [filters]);
  const cats = useMemo(() => categoryCounts(filters.q, filters.kind), [filters.q, filters.kind]);
  const drawing = openId ? library.find((d) => d.id === openId) || null : null;
  const panel = <Panel drawing={drawing} settings={settings} set={set} onClose={() => open(null)} onEnlarge={setLarge} />;

  // Escape closes the open drawing.
  useEffect(() => {
    if (!drawing || mobile || large) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !(e.target as HTMLElement)?.closest?.('input,textarea,select')) open(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawing, open, mobile, large]);

  return (
    <>
      <Header search={<SearchBox value={filters.q} onChange={(q) => patchFilters({ q })} total={library.length} />} />
      <div className={collapsed ? 'gallery collapsed' : 'gallery'}>
        {mobile ? (
          <div className="mobile-tools">
            <select aria-label="Category" value={filters.cat} onChange={e => patchFilters({ cat: e.target.value })}>
              {cats.map(c => <option key={c.id} value={c.id}>{c.label} ({c.count})</option>)}
            </select>
            <button type="button" onClick={() => tools.current?.showModal()}>Appearance</button>
            <dialog ref={tools} aria-label="Drawing and appearance" onCancel={() => { if (drawing) open(null); }}>
              {!drawing && <button className="icon-btn dismiss" type="button" aria-label="Close appearance" onClick={() => tools.current?.close()}><Close /></button>}
              {panel}
            </dialog>
          </div>
        ) : (
          <>
            <Sidebar cats={cats} active={filters.cat} onPick={(cat) => patchFilters({ cat })} collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
            {panel}
          </>
        )}
        <main className="results" aria-label="Drawings">
          <div className="intro">
            <h1>Isometric drawings</h1>
            <p>
              {library.length} free drawings in six styles. Hover or focus to preview motion. Open a drawing to copy or download a still.
            </p>
          </div>
          <Toolbar filters={filters} total={result.total} onChange={patchFilters} />
          <Grid items={result.items} settings={settings} openId={openId} onOpen={open} onEnlarge={setLarge} />
          {result.total === 0 && (
            <p className="empty">
              No drawings match “{filters.q}”. <button type="button" className="link" onClick={() => patchFilters({ q: '', cat: 'all', kind: 'all' })}>Clear filters</button>
            </p>
          )}
          {result.pages > 1 && (
            <nav className="pager" aria-label="Pages">
              <button type="button" disabled={result.page <= 1} onClick={() => setFilters((f) => ({ ...f, page: result.page - 1 }))}>Previous</button>
              <select aria-label="Jump to page" value={result.page} onChange={e => patchFilters({ page: Number(e.target.value) })}>
                {Array.from({ length: result.pages }, (_, i) => <option key={i} value={i + 1}>{i + 1} of {result.pages}</option>)}
              </select>
              <button type="button" disabled={result.page >= result.pages} onClick={() => setFilters((f) => ({ ...f, page: result.page + 1 }))}>Next</button>
            </nav>
          )}
        </main>
      </div>
      <dialog ref={zoom} className="zoom" aria-label={large?.name} onClose={() => setLarge(null)}>
        {large && <>
          <div className="preview-head">
            <h2>{large.name}</h2>
            <button type="button" className="icon-btn" aria-label="Close enlarged preview" onClick={() => zoom.current?.close()}><Close /></button>
          </div>
          <DrawingView drawing={large} opts={renderOpts(settings)} uid="zoom-art" playing className="zoom-art" />
        </>}
      </dialog>
    </>
  );
}
