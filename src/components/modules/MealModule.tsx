import { useState } from 'react';
import { Download, Search } from 'lucide-react';
import {
  MEAL_INDICATORS,
  COMPLAINT_MECHANISMS,
  MONITORING_CALENDAR,
  DEVIATION_CAUSES,
  QUARTERLY_LEARNING_QUESTIONS,
} from '../../data/operationsData';
import type { YearFilter } from '../../data/types';
import { SectionHeader } from '../shared/SectionHeader';
import { exportToCsv } from '../../utils/exportCsv';

interface MealModuleProps {
  yearFilter: YearFilter;
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

export function MealModule({ yearFilter, onOpenInfo }: MealModuleProps) {
  const [domainFilter, setDomainFilter] = useState<'all' | 'Programa' | 'Procuración'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'Actividad' | 'Producto' | 'Resultado' | 'Calidad'>('all');
  const [query, setQuery] = useState('');

  const filtered = MEAL_INDICATORS.filter((ind) => {
    if (domainFilter !== 'all' && ind.domain !== domainFilter) return false;
    if (typeFilter !== 'all' && ind.indicatorType !== typeFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        ind.indicator.toLowerCase().includes(q) ||
        ind.definitionAndFormula.toLowerCase().includes(q) ||
        ind.owner.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const targetColLabel =
    yearFilter === '2027'
      ? 'Meta 2027 (A1)'
      : yearFilter === '2028'
        ? 'Meta 2028 (A2)'
        : yearFilter === '2029'
          ? 'Meta 2029 (A3)'
          : 'Metas (A1 / A2 / A3)';

  const renderTarget = (ind: (typeof MEAL_INDICATORS)[number]) => {
    if (yearFilter === '2027') return ind.targetY1;
    if (yearFilter === '2028') return ind.targetY2;
    if (yearFilter === '2029') return ind.targetY3;
    return `${ind.targetY1} · ${ind.targetY2} · ${ind.targetY3}`;
  };

  const countByType = (t: string) => MEAL_INDICATORS.filter((m) => m.indicatorType === t).length;

  const handleExport = () => {
    exportToCsv(
      'continuidad_educativa_matriz_meal',
      [
        { key: 'domain', label: 'Ámbito' },
        { key: 'indicatorType', label: 'Tipo' },
        { key: 'indicator', label: 'Indicador' },
        { key: 'definitionAndFormula', label: 'Definición y fórmula' },
        { key: 'baseline', label: 'Línea base' },
        { key: 'targetY1', label: 'Meta A1 (2027)' },
        { key: 'targetY2', label: 'Meta A2 (2028)' },
        { key: 'targetY3', label: 'Meta A3 (2029)' },
        { key: 'frequency', label: 'Frecuencia' },
        { key: 'source', label: 'Medio de verificación' },
        { key: 'owner', label: 'Responsable' },
        { key: 'resultStatus', label: 'Resultado' },
        { key: 'correctiveAction', label: 'Acción correctiva' },
      ],
      filtered,
    );
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 10 · Monitoreo, evaluación, rendición de cuentas y aprendizaje"
        title="Sistema MEAL"
        description="Matriz integrada de 21 indicadores (14 programáticos del ABP 2 y 7 de procuración de fondos del Plan PF). Distingue estrictamente indicadores de actividad, producto, resultado y calidad, manteniendo la línea base como 'Pendiente de levantamiento'."
        dataClasses={['B', 'C', 'E']}
        source="ABP 2, Sección 5 (p.32–39) · Plan PF, Sección 10 (p.9–10)"
        period="Planeación 2027–2029 · Sin resultados ejecutados"
        onOpenInfo={() =>
          onOpenInfo(
            'Criterios SMART y CREAM y aprendizaje',
            <div className="space-y-3">
              <p>
                <strong>No confundir actividad con aprendizaje:</strong> contar kits entregados o sesiones impartidas
                mide productos y actividades, pero no demuestra por sí solo acceso efectivo ni mejora de habilidades
                básicas. Por ello se incorporan evaluaciones iniciales y posteriores comparables.
              </p>
              <p>
                Todos los indicadores se revisan bajo los criterios <strong>SMART</strong> (específicos, medibles,
                alcanzables, relevantes y con plazo) y <strong>CREAM</strong> (claros, relevantes, económicos de medir,
                adecuados y monitoreables).
              </p>
            </div>,
          )
        }
        rightSlot={
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-700 bg-surface border border-line rounded-md hover:bg-sand-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exportar MEAL CSV</span>
          </button>
        }
      />

      {/* Resumen por tipo de indicador */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Indicadores de Actividad', count: countByType('Actividad'), note: 'Esfuerzo operativo realizado' },
          { label: 'Indicadores de Producto', count: countByType('Producto'), note: 'Entregables e identificaciones' },
          { label: 'Indicadores de Resultado', count: countByType('Resultado'), note: 'Acceso, permanencia, aprendizaje, fondos' },
          { label: 'Indicadores de Calidad', count: countByType('Calidad'), note: 'Salvaguarda, quejas, datos, control' },
        ].map((box) => (
          <div key={box.label} className="bg-surface border border-line rounded-md p-4">
            <p className="text-xs text-ink-500 font-medium">{box.label}</p>
            <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums mt-1.5">{box.count}</p>
            <p className="text-[11px] text-ink-500 mt-1">{box.note}</p>
          </div>
        ))}
      </section>

      {/* Filtros interactivos y tabla maestra */}
      <section className="bg-surface border border-line rounded-md overflow-hidden">
        <div className="px-5 py-4 border-b border-line space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar indicador, fórmula o responsable…"
                className="w-full pl-9 pr-3 py-1.5 text-xs border border-line rounded-md bg-canvas text-ink-900"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-0.5 p-0.5 bg-sand-100 rounded-md border border-line">
                {(['all', 'Programa', 'Procuración'] as const).map((dom) => (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => setDomainFilter(dom)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      domainFilter === dom ? 'bg-navy-900 text-white' : 'text-ink-700'
                    }`}
                  >
                    {dom === 'all' ? 'Todos' : dom}
                  </button>
                ))}
              </div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
                aria-label="Filtrar por tipo de indicador"
                className="text-xs border border-line rounded-md px-2.5 py-1.5 bg-surface text-ink-900 cursor-pointer"
              >
                <option value="all">Todos los tipos</option>
                <option value="Actividad">Actividad</option>
                <option value="Producto">Producto</option>
                <option value="Resultado">Resultado</option>
                <option value="Calidad">Calidad</option>
              </select>
            </div>
          </div>
          <p className="text-[11px] text-ink-500">
            Mostrando {filtered.length} de {MEAL_INDICATORS.length} indicadores · Línea base no disponible se indica como “Pendiente de levantamiento”.
          </p>
        </div>

        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[1040px]">
            <thead>
              <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                <th className="py-3 px-4">Indicador / Ámbito</th>
                <th className="py-3 px-3 whitespace-nowrap">Tipo</th>
                <th className="py-3 px-3">Definición / fórmula</th>
                <th className="py-3 px-3 whitespace-nowrap">Línea base</th>
                <th className="py-3 px-3">{targetColLabel}</th>
                <th className="py-3 px-3">Frecuencia y fuente</th>
                <th className="py-3 px-3">Responsable</th>
                <th className="py-3 px-3">Resultado</th>
                <th className="py-3 px-4">Desviación y acción correctiva</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-xs">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-ink-500">
                    No se encontraron indicadores con los filtros actuales.
                  </td>
                </tr>
              ) : (
                filtered.map((ind) => (
                  <tr key={ind.id} className="hover:bg-sand-50/70 transition-colors align-top">
                    <td className="py-3 px-4 max-w-[200px]">
                      <p className="font-semibold text-navy-900 leading-snug">{ind.indicator}</p>
                      <p className="text-[11px] text-ink-500 mt-0.5">{ind.domain}</p>
                    </td>
                    <td className="py-3 px-3 text-petrol-700 font-medium whitespace-nowrap">{ind.indicatorType}</td>
                    <td className="py-3 px-3 text-ink-700 max-w-[230px] leading-snug">{ind.definitionAndFormula}</td>
                    <td className="py-3 px-3 text-alert-moderate font-medium">{ind.baseline}</td>
                    <td className="py-3 px-3 font-mono text-[11px] text-navy-900 tabular-nums max-w-[160px]">{renderTarget(ind)}</td>
                    <td className="py-3 px-3 text-ink-600 max-w-[160px]">
                      <span className="font-medium text-ink-900 block">{ind.frequency}</span>
                      <span>{ind.source}</span>
                    </td>
                    <td className="py-3 px-3 text-ink-700">{ind.owner}</td>
                    <td className="py-3 px-3 text-ink-400">{ind.resultStatus}</td>
                    <td className="py-3 px-4 text-ink-600 max-w-[210px] leading-snug">
                      <span className="block text-ink-900 font-medium">{ind.deviationRule}</span>
                      <span className="block mt-0.5">{ind.correctiveAction}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Mecanismos de quejas y retroalimentación */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-4 border-b border-line">
          <h2 className="font-serif text-lg font-semibold text-navy-900">
            Mecanismo confidencial de quejas y retroalimentación (ABP 2, Sec. 5.7, p.37–38)
          </h2>
          <p className="text-xs text-ink-500 mt-0.5">
            No se divulgarán identidades a personas no autorizadas ni se permitirá que el personal señalado controle su propia investigación.
          </p>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[700px] text-xs">
            <thead>
              <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                <th className="py-3 px-5">Categoría</th>
                <th className="py-3 px-4">Plazo interno propuesto</th>
                <th className="py-3 px-4">Responsable</th>
                <th className="py-3 px-5">Respuesta esperada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPLAINT_MECHANISMS.map((c) => (
                <tr key={c.category} className="hover:bg-sand-50/60">
                  <td className="py-3 px-5 font-semibold text-navy-900">{c.category}</td>
                  <td className="py-3 px-4 text-ink-700">{c.timeframe}</td>
                  <td className="py-3 px-4 text-ink-700">{c.owner}</td>
                  <td className="py-3 px-5 text-ink-600">{c.response}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Calendario de monitoreo + causas de desviación + aprendizaje */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-serif text-lg font-semibold text-navy-900">Calendario de monitoreo y evaluación</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                  <th className="py-2.5 px-4">Frecuencia</th>
                  <th className="py-2.5 px-3">Revisión</th>
                  <th className="py-2.5 px-3">Producto</th>
                  <th className="py-2.5 px-4">Decisión que habilita</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {MONITORING_CALENDAR.map((mc) => (
                  <tr key={mc.frequency}>
                    <td className="py-3 px-4 font-semibold text-navy-900 whitespace-nowrap">{mc.frequency}</td>
                    <td className="py-3 px-3 text-ink-700">{mc.review}</td>
                    <td className="py-3 px-3 text-ink-600">{mc.product}</td>
                    <td className="py-3 px-4 text-petrol-700">{mc.decision}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-5 space-y-5">
          <div className="bg-surface border border-line rounded-md p-5 print-break-avoid">
            <h3 className="font-serif text-base font-semibold text-navy-900 mb-2">
              4 preguntas de aprendizaje trimestral
            </h3>
            <ol className="space-y-2 text-[13px] text-ink-700 list-decimal pl-5">
              {QUARTERLY_LEARNING_QUESTIONS.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </div>

          <div className="bg-surface border border-line rounded-md p-5 print-break-avoid">
            <h3 className="font-serif text-base font-semibold text-navy-900 mb-2">
              Posibles causas a revisar ante desviaciones
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-ink-700 list-disc pl-4">
              {DEVIATION_CAUSES.map((cause) => (
                <li key={cause}>{cause}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
