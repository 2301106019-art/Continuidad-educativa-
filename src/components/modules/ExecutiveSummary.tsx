import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ArrowRight, Download } from 'lucide-react';
import {
  PROJECT_PROFILE,
  CONTEXTUAL_METRICS_2026,
  INTERVENTION_PROCESS_STEPS,
} from '../../data/projectCore';
import { OPERATIONAL_TARGETS } from '../../data/operationsData';
import { FUNDRAISING_ANNUAL_TARGETS } from '../../data/financeData';
import type { ModuleId, YearFilter } from '../../data/types';
import { SectionHeader } from '../shared/SectionHeader';
import { formatNumber, formatUsd } from '../../utils/formatters';
import { exportToCsv } from '../../utils/exportCsv';

interface ExecutiveSummaryProps {
  yearFilter: YearFilter;
  onNavigate: (id: ModuleId) => void;
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

export function ExecutiveSummary({ yearFilter, onNavigate, onOpenInfo }: ExecutiveSummaryProps) {
  const activeFinancial =
    yearFilter === 'all'
      ? FUNDRAISING_ANNUAL_TARGETS
      : FUNDRAISING_ANNUAL_TARGETS.filter((item) => item.year === yearFilter);

  const totalFinancialSelected = activeFinancial.reduce((sum, item) => sum + item.total, 0);

  const getTargetForYear = (row: (typeof OPERATIONAL_TARGETS)[number]) => {
    if (yearFilter === '2027') return row.y1;
    if (yearFilter === '2028') return row.y2Cumulative;
    return row.y3Cumulative;
  };

  const periodLabel = yearFilter === 'all' ? 'Acumulado al Año 3 (2029)' : `Meta acumulada al cierre de ${yearFilter}`;

  const operationalChartData = [
    {
      year: '2027 (Año 1)',
      id: '2027',
      Identificados: 500,
      Evaluaciones: 400,
      'Vinculaciones (ref.)': 350,
      'Kits (máx.)': 500,
      Sesiones: 300,
    },
    {
      year: '2028 (Año 2 acum.)',
      id: '2028',
      Identificados: 800,
      Evaluaciones: 650,
      'Vinculaciones (ref.)': 500,
      'Kits (máx.)': 800,
      Sesiones: 600,
    },
    {
      year: '2029 (Año 3 acum.)',
      id: '2029',
      Identificados: 1200,
      Evaluaciones: 1000,
      'Vinculaciones (ref.)': 750,
      'Kits (máx.)': 1200,
      Sesiones: 900,
    },
  ].filter((d) => yearFilter === 'all' || d.id === yearFilter);

  const financialChartData = activeFinancial.map((item) => ({
    year: item.year,
    'Grandes donantes': item.majorDonors,
    'Campañas': item.campaigns,
    'Donantes individuales': item.individuals,
    total: item.total,
  }));

  const handleExportSummary = () => {
    exportToCsv(
      'continuidad_educativa_metas_trienales',
      [
        { key: 'indicator', label: 'Indicador operativo' },
        { key: 'unit', label: 'Unidad' },
        { key: 'y1', label: 'Año 1 (2027)' },
        { key: 'y2Cumulative', label: 'Año 2 acum. (2028)' },
        { key: 'y3Cumulative', label: 'Año 3 acum. (2029)' },
        { key: 'note', label: 'Nota metodológica' },
      ],
      OPERATIONAL_TARGETS.map((r) => ({
        indicator: r.indicator,
        unit: r.unit,
        y1: r.y1,
        y2Cumulative: r.y2Cumulative,
        y3Cumulative: r.y3Cumulative,
        note: r.note,
      })),
    );
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 01 · Visión general institucional"
        title="Continuidad Educativa 2027–2029"
        description="Plataforma de análisis de vulnerabilidad educativa, planeación estratégica, procuración de fondos, seguimiento MEAL y gestión de riesgos para la niñez palestina de 5 a 11 años afectada por el conflicto en la Franja de Gaza."
        dataClasses={['A', 'B', 'C', 'D']}
        source="ABP 2 y Plan de Procuración de Fondos 2027–2029"
        period="Horizonte 2027–2029"
        onOpenInfo={() =>
          onOpenInfo(
            'Alcance académico y lectura de cifras',
            <div className="space-y-3">
              <p>
                <strong>Continuidad Educativa</strong> es una organización ficticia creada con fines académicos
                ({PROJECT_PROFILE.academicCredits.institution}, {PROJECT_PROFILE.academicCredits.course}).
              </p>
              <p>
                Las cifras contextuales de 2026 (UNICEF, OCHA, Education Cannot Wait) corresponden a la crisis
                educativa general en Palestina y <strong>no</strong> son exclusivas de la población de 5 a 11 años ni
                representan resultados atribuibles al proyecto.
              </p>
              <p>
                Todas las metas operativas (2027–2029) son valores preliminares de planeación sujetos a línea base,
                seguridad y disponibilidad real de recursos. La meta financiera de 1,350,000 USD es una proyección
                académica; los donantes listados no son compromisos confirmados.
              </p>
            </div>,
          )
        }
        rightSlot={
          <button
            type="button"
            onClick={handleExportSummary}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-700 bg-surface border border-line rounded-md hover:bg-sand-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exportar metas CSV</span>
          </button>
        }
      />

      {/* Aviso sobrio de naturaleza de datos */}
      <div className="bg-sand-100 border border-sand-200 rounded-md px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <p className="text-xs sm:text-[13px] leading-relaxed text-ink-700">
          <strong className="text-navy-900 font-semibold">Ficha del proyecto:</strong>{' '}
          {PROJECT_PROFILE.location} · Población objetivo: {PROJECT_PROFILE.targetPopulation} · Periodo:{' '}
          {PROJECT_PROFILE.period}.{' '}
          <span className="text-ink-500">
            Estado actual: planeación académica sin resultados ejecutados ni línea base levantada.
          </span>
        </p>
        <button
          type="button"
          onClick={() => onNavigate('calidad')}
          className="text-xs font-medium text-petrol-700 hover:text-navy-900 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Ver 9 inconsistencias</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* KPI Strip principal (sin cajas anidadas, un solo nivel de elevación) */}
      <section aria-label="Indicadores principales">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface border border-line rounded-md p-5 print-break-avoid">
            <p className="text-xs text-ink-500 font-medium">Meta de procuración ({yearFilter === 'all' ? '2027–2029' : yearFilter})</p>
            <p className="font-mono text-2xl lg:text-3xl font-semibold text-navy-900 tabular-nums mt-2">
              {formatUsd(totalFinancialSelected)}
            </p>
            <p className="text-xs text-ink-500 mt-2">
              Tipo D · Proyección académica ({yearFilter === 'all' ? '100%' : `${activeFinancial[0]?.sharePercent ?? 0}% del trienio`})
            </p>
          </div>

          <div className="bg-surface border border-line rounded-md p-5 print-break-avoid">
            <p className="text-xs text-ink-500 font-medium">Identificación objetivo</p>
            <p className="font-mono text-2xl lg:text-3xl font-semibold text-navy-900 tabular-nums mt-2">
              {formatNumber(getTargetForYear(OPERATIONAL_TARGETS[0]))}
            </p>
            <p className="text-xs text-ink-500 mt-2">
              Tipo C · {periodLabel}
            </p>
          </div>

          <div className="bg-surface border border-line rounded-md p-5 print-break-avoid">
            <p className="text-xs text-ink-500 font-medium">Vinculaciones facilitadas (máx.)</p>
            <p className="font-mono text-2xl lg:text-3xl font-semibold text-navy-900 tabular-nums mt-2">
              Hasta {formatNumber(getTargetForYear(OPERATIONAL_TARGETS[2]))}
            </p>
            <p className="text-xs text-ink-500 mt-2">
              Tipo C · Referencias emitidas, acceso por confirmar
            </p>
          </div>

          <div className="bg-surface border border-line rounded-md p-5 print-break-avoid">
            <p className="text-xs text-ink-500 font-medium">Sesiones de recuperación</p>
            <p className="font-mono text-2xl lg:text-3xl font-semibold text-navy-900 tabular-nums mt-2">
              {formatNumber(getTargetForYear(OPERATIONAL_TARGETS[4]))}
            </p>
            <p className="text-xs text-ink-500 mt-2">
              Tipo C · No equivale por sí sola a aprendizaje
            </p>
          </div>
        </div>
      </section>

      {/* Problema central + Objetivo general + Síntesis */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="bg-surface border border-line rounded-md p-6 flex flex-col justify-between print-break-avoid">
          <div>
            <p className="text-xs font-medium text-petrol-700 mb-2">Tipo B · Diagnóstico ABP 2</p>
            <h2 className="font-serif text-xl font-semibold text-navy-900">Problema central</h2>
            <p className="text-sm leading-relaxed text-ink-700 mt-3">
              {PROJECT_PROFILE.centralProblem}
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-line flex items-center justify-between text-xs text-ink-500">
            <span>Fuente: ABP 2, Sección 1.1 (p.2)</span>
            <button
              type="button"
              onClick={() => onNavigate('diagnostico')}
              className="text-petrol-700 hover:text-navy-900 font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Explorar árbol causal</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-md p-6 flex flex-col justify-between print-break-avoid">
          <div>
            <p className="text-xs font-medium text-petrol-700 mb-2">Tipo B · Estrategia institucional</p>
            <h2 className="font-serif text-xl font-semibold text-navy-900">Objetivo general</h2>
            <p className="text-sm leading-relaxed text-ink-700 mt-3">
              {PROJECT_PROFILE.generalObjective}
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-line flex items-center justify-between text-xs text-ink-500">
            <span>Complementa a UNICEF y UNRWA sin sustituirlos</span>
            <button
              type="button"
              onClick={() => onNavigate('teoria-cambio')}
              className="text-petrol-700 hover:text-navy-900 font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Ver teoría del cambio</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Teoría del cambio resumida (flujo horizontal editorial) */}
      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
          <div>
            <h2 className="font-serif text-xl font-semibold text-navy-900">
              Ruta resumida de intervención
            </h2>
            <p className="text-xs text-ink-500 mt-1">
              Modelo complementario de 7 etapas: de la identificación segura a la evaluación continua.
            </p>
          </div>
          <span className="text-xs text-ink-500">Fuente: ABP 2 (p.9–10)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {INTERVENTION_PROCESS_STEPS.map((st, idx) => (
            <div key={st.step} className="bg-sand-50 border border-sand-200 rounded-md p-3.5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] font-semibold text-petrol-700 tabular-nums">
                  Etapa {st.step}
                </span>
                <p className="text-[13px] font-semibold text-navy-900 mt-1 leading-snug">
                  {st.label}
                </p>
                <p className="text-xs text-ink-500 mt-1.5 leading-snug">
                  {st.detail}
                </p>
              </div>
              {idx < INTERVENTION_PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:flex justify-end mt-2 text-petrol-500" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Gráficas trienales: Metas operativas + Proyección financiera */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-surface border border-line rounded-md p-6 print-break-avoid">
          <div className="mb-4">
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Metas operativas acumuladas (2027–2029)
            </h2>
            <p className="text-xs text-ink-500 mt-1">
              Tipo C · Metas preliminares de planeación (no resultados ejecutados ni personas necesariamente únicas entre años).
            </p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={operationalChartData} margin={{ top: 10, right: 12, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#556372', fontSize: 12 }} axisLine={{ stroke: '#dce2e8' }} tickLine={false} />
                <YAxis tick={{ fill: '#556372', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #dce2e8',
                    borderRadius: '6px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Bar dataKey="Identificados" fill="#0e2a47" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Evaluaciones" fill="#1b5e75" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Vinculaciones (ref.)" fill="#3a8ca6" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Kits (máx.)" fill="#9a8c74" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Sesiones" fill="#5e7f76" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-md p-6 print-break-avoid">
          <div className="mb-4">
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Proyección anual de procuración de fondos (USD)
            </h2>
            <p className="text-xs text-ink-500 mt-1">
              Tipo D · Cartera objetivo: 75% grandes donantes · 15% campañas · 10% recurrentes.
            </p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financialChartData} margin={{ top: 10, right: 12, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#556372', fontSize: 12 }} axisLine={{ stroke: '#dce2e8' }} tickLine={false} />
                <YAxis
                  tick={{ fill: '#556372', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value) => formatUsd(Number(value ?? 0))}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #dce2e8',
                    borderRadius: '6px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Bar dataKey="Grandes donantes" stackId="a" fill="#0e2a47" />
                <Bar dataKey="Campañas" stackId="a" fill="#1b5e75" />
                <Bar dataKey="Donantes individuales" stackId="a" fill="#9a8c74" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Contexto humanitario publicado (separado explícitamente del alcance de la ONG) */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-5 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Cifras contextuales publicadas en 2026 (NO población beneficiaria del proyecto)
            </h2>
            <p className="text-xs text-ink-500 mt-1">
              Tipo A · Referencias externas de organismos internacionales citadas en los documentos fuente.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('vulnerabilidad')}
            className="text-xs font-medium text-petrol-700 hover:text-navy-900 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Análisis de vulnerabilidad</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                <th className="py-3 px-5">Indicador publicado</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">Dato reportado</th>
                <th className="py-3 px-4">Alcance y advertencia</th>
                <th className="py-3 px-5 whitespace-nowrap">Fuente / Periodo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[13px]">
              {CONTEXTUAL_METRICS_2026.map((m) => (
                <tr key={m.id} className="hover:bg-sand-50/70 transition-colors">
                  <td className="py-3 px-5 text-ink-900 font-medium">{m.indicator}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-navy-900 whitespace-nowrap">
                    {m.valueLabel}
                  </td>
                  <td className="py-3 px-4 text-ink-500 text-xs leading-snug">
                    {m.scope}
                    {m.hasInconsistency && (
                      <span className="block text-alert-high font-medium mt-0.5">
                        Diferencia documental ({m.inconsistencyRef}): {m.note}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-5 text-xs text-ink-700 whitespace-nowrap">
                    {m.source} · {m.period}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
