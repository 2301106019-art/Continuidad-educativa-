import { Menu, Printer, X, AlertTriangle, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { NAV_ITEMS } from '../data/projectCore';
import type { ModuleId, YearFilter } from '../data/types';

interface LayoutProps {
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  yearFilter: YearFilter;
  onChangeYearFilter: (year: YearFilter) => void;
  inconsistencyCount: number;
  onOpenMethodology: () => void;
  children: React.ReactNode;
}

const YEAR_OPTIONS: { value: YearFilter; label: string }[] = [
  { value: 'all', label: '2027–2029' },
  { value: '2027', label: '2027' },
  { value: '2028', label: '2028' },
  { value: '2029', label: '2029' },
];

export function Layout({
  activeModule,
  onSelectModule,
  yearFilter,
  onChangeYearFilter,
  inconsistencyCount,
  onOpenMethodology,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const groups = Array.from(new Set(NAV_ITEMS.map((item) => item.group)));
  const currentItem = NAV_ITEMS.find((item) => item.id === activeModule) ?? NAV_ITEMS[0];

  const handleNav = (id: ModuleId) => {
    onSelectModule(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-navy-900 text-white">
      <div className="px-5 pt-6 pb-5 border-b border-white/10">
        <button
          type="button"
          onClick={() => handleNav('resumen')}
          className="text-left group cursor-pointer w-full"
        >
          <span className="block font-serif text-xl font-semibold tracking-tight text-white">
            Continuidad Educativa
          </span>
          <span className="block text-xs text-white/70 mt-1">
            Franja de Gaza · Plan 2027–2029
          </span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Navegación de módulos">
        {groups.map((group) => (
          <div key={group}>
            <p className="px-3 mb-1.5 text-[11px] font-medium text-white/55 tracking-wide">
              {group}
            </p>
            <ul className="space-y-0.5">
              {NAV_ITEMS.filter((item) => item.group === group).map((item) => {
                const isActive = item.id === activeModule;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-left text-[13px] rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-petrol-600 text-white font-semibold'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className={`font-mono text-[11px] tabular-nums shrink-0 ${isActive ? 'text-white' : 'text-white/50'}`}>
                        {item.index}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-white/10 text-[11px] text-white/70 space-y-2">
        <p className="leading-snug">
          Documento académico de planeación. Los montos y donantes son escenarios objetivo; no resultados ejecutados.
        </p>
        <button
          type="button"
          onClick={() => handleNav('calidad')}
          className="inline-flex items-center gap-1.5 text-white/90 hover:text-white underline underline-offset-2 cursor-pointer"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
          <span>{inconsistencyCount} inconsistencias registradas</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-canvas text-ink-900">
      {/* Sidebar de escritorio */}
      <aside className="hidden lg:block w-[272px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Drawer móvil */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-navy-950/50"
          role="dialog"
          aria-modal="true"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="w-[280px] h-full relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-3 z-10 p-2 text-white/80 hover:text-white cursor-pointer"
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Contenedor principal */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Barra superior de trabajo (contextual, compacta, <=15% móvil) */}
        <header className="sticky top-0 z-30 bg-surface border-b border-line px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-navy-900 hover:bg-sand-100 rounded-md cursor-pointer shrink-0"
              aria-label="Abrir menú de navegación"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs text-ink-500 min-w-0">
              <span className="hidden sm:inline whitespace-nowrap shrink-0">Continuidad Educativa</span>
              <span className="hidden sm:inline text-ink-400" aria-hidden="true">/</span>
              <span className="text-navy-900 font-semibold truncate">
                {currentItem.index}. {currentItem.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Filtro global de horizonte temporal */}
            <div
              className="hidden sm:flex items-center gap-0.5 p-0.5 bg-sand-100 rounded-md border border-line"
              role="group"
              aria-label="Filtrar por periodo"
            >
              {YEAR_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangeYearFilter(opt.value)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    yearFilter === opt.value
                      ? 'bg-navy-900 text-white'
                      : 'text-ink-700 hover:text-navy-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenMethodology}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-700 hover:text-navy-900 hover:bg-sand-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-petrol-600" aria-hidden="true" />
              <span>Clasificación de datos</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-navy-900 text-white rounded-md hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Imprimir resumen</span>
              <span className="sm:hidden">Imprimir</span>
            </button>
          </div>
        </header>

        {/* Filtro compacto en móvil */}
        <div className="sm:hidden px-4 py-2 bg-surface border-b border-line flex items-center justify-between gap-2 no-print">
          <span className="text-xs text-ink-500 whitespace-nowrap">Periodo:</span>
          <div className="flex items-center gap-1">
            {YEAR_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeYearFilter(opt.value)}
                className={`px-2 py-1 text-xs rounded whitespace-nowrap cursor-pointer tabular-nums ${
                  yearFilter === opt.value
                    ? 'bg-navy-900 text-white font-medium'
                    : 'bg-sand-100 text-ink-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Contenido principal */}
        <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-8">
          {children}
        </main>

        <footer className="mt-auto border-t border-line bg-surface px-4 sm:px-6 lg:px-10 py-5 text-xs text-ink-500 no-print">
          <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>
              Continuidad Educativa (2027–2029) · Universidad José Vasconcelos de Oaxaca · Fuentes: ABP 2 y Plan de Procuración de Fondos
            </span>
            <button
              type="button"
              onClick={() => handleNav('calidad')}
              className="text-petrol-600 hover:text-navy-900 underline underline-offset-2 text-left sm:text-right cursor-pointer whitespace-nowrap"
            >
              Nota metodológica e inconsistencias
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
