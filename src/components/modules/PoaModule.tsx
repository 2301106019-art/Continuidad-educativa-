import { useState, useEffect } from 'react';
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
import { Download } from 'lucide-react';
import {
  POA_PHASES,
  OPERATIONAL_TARGETS,
  POA_ACTIVITIES,
  POA_QUALITATIVE_TARGETS,
  ADAPTIVE_THRESHOLDS,
} from '../../data/operationsData';
import type { YearFilter } from '../../data/types';
import { SectionHeader } from '../shared/SectionHeader';
import { exportToCsv } from '../../utils/exportCsv';

interface PoaModuleProps {
  yearFilter: YearFilter;
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

export function PoaModule({ yearFilter, onOpenInfo }: PoaModuleProps) {
  const [selectedYear, setSelectedYear] = useState<'2027' | '2028' | '2029'>(
    yearFilter === 'all' ? '2027' : yearFilter,
  );
  const [chartMode, setChartMode] = useState<'acumulado' | 'adicional'>('acumulado');

  useEffect(() => {
    if (yearFilter !== 'all') {
      setSelectedYear(yearFilter);
    }
  }, [yearFilter]);

  const activePhase = POA_PHASES.find((p) => p.year === selectedYear) ?? POA_PHASES[0];
  const activitiesForYear = POA_ACTIVITIES.filter((a) => a.year === selectedYear);
  const qualForYear = POA_QUALITATIVE_TARGETS.filter((q) => q.year === selectedYear);

  const chartData = OPERATIONAL_TARGETS.map((t) => ({
    name: t.indicator
      .replace('Niñas y niños identificados', 'Identificados')
      .replace('Evaluaciones educativas completas', 'Evaluaciones')
      .replace('Vinculaciones educativas facilitadas', 'Vinculaciones*')
      .replace('Kits educativos entregados', 'Kits (máx.)')
      .replace('Sesiones de recuperación / educativas', 'Sesiones'),
    '2027': t.y1,
    '2028': chartMode === 'acumulado' ? t.y2Cumulative : t.y2Incremental,
    '2029': chartMode === 'acumulado' ? t.y3Cumulative : t.y3Incremental,
  }));

  const handleExport = () => {
    exportToCsv(
      `continuidad_educativa_poa_${selectedYear}`,
      [
        { key: 'year', label: 'Año' },
        { key: 'activity', label: 'Actividad' },
        { key: 'period', label: 'Periodo' },
        { key: 'T1', label: 'T1' },
        { key: 'T2', label: 'T2' },
        { key: 'T3', label: 'T3' },
        { key: 'T4', label: 'T4' },
        { key: 'owner', label: 'Responsable principal' },
        { key: 'verifiableProduct', label: 'Producto verificable' },
        { key: 'targetOrCriterion', label: 'Meta o criterio' },
        { key: 'status', label: 'Estado' },
      ],
      activitiesForYear.map((a) => ({
        year: a.year,
        activity: a.activity,
        period: a.period,
        T1: a.quarters.T1,
        T2: a.quarters.T2,
        T3: a.quarters.T3,
        T4: a.quarters.T4,
        owner: a.owner,
        verifiableProduct: a.verifiableProduct,
        targetOrCriterion: a.targetOrCriterion,
        status: a.status,
      })),
    );
  };

  const quarterCellClass = (val: string) => {
    if (val === '—') return 'text-ink-400';
    if (val.includes('Evaluación') || val.includes('Rev.')) return 'text-alert-moderate font-medium bg-alert-moderate-bg/60';
    if (val === 'Preparación' || val === 'Diseño' || val === 'Piloto') return 'text-petrol-700 font-medium bg-petrol-100/70';
    return 'text-navy-900 font-medium bg-sand-100';
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 07 · Programación trienal"
        title="Plan Operativo Anual (POA) 2027–2029"
        description="Metas acumuladas e incrementales diferenciadas por año, matriz operativa de 10 actividades anuales, cronograma trimestral, responsables y umbrales de gestión adaptativa. Todos los valores representan metas preliminares, no resultados alcanzados."
        dataClasses={['C']}
        source="ABP 2, Sección 4 (p.18–31) · Plan PF, Tabla 3.2 (p.3)"
        period="Años 1, 2 y 3 (2027–2029)"
        onOpenInfo={() =>
          onOpenInfo(
            'Metas acumuladas vs. personas únicas',
            <div className="space-y-3">
              <p>
                Las metas acumuladas se calculan sumando las incorporaciones propuestas de cada año (p. ej., 500 + 300 +
                400 = 1,200). No representan necesariamente personas únicas durante todo el trienio si una niña o niño
                recibe un apoyo en más de un ciclo.
              </p>
              <p>
                Las vinculaciones facilitadas corresponden a <strong>referencias emitidas</strong>. El indicador de
                acceso confirmado se registra y analiza por separado en el Sistema MEAL.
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
            <span>Exportar POA {selectedYear}</span>
          </button>
        }
      />

      {/* Comparativa gráfica acumulado vs adicional */}
      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Comparativa de metas operativas: {chartMode === 'acumulado' ? 'Valores acumulados' : 'Incorporaciones adicionales por año'}
            </h2>
            <p className="text-xs text-ink-500 mt-0.5">
              * Vinculaciones refiere a referencias facilitadas, no acceso confirmado. Tipo C · Metas preliminares.
            </p>
          </div>
          <div className="flex items-center gap-1 p-0.5 bg-sand-100 rounded-md border border-line shrink-0">
            <button
              type="button"
              onClick={() => setChartMode('acumulado')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                chartMode === 'acumulado' ? 'bg-navy-900 text-white' : 'text-ink-700'
              }`}
            >
              Acumuladas
            </button>
            <button
              type="button"
              onClick={() => setChartMode('adicional')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                chartMode === 'adicional' ? 'bg-navy-900 text-white' : 'text-ink-700'
              }`}
            >
              Adicionales / año
            </button>
          </div>
        </div>
        <div className="h-[290px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#334150', fontSize: 12 }} axisLine={{ stroke: '#dce2e8' }} tickLine={false} />
              <YAxis tick={{ fill: '#556372', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #dce2e8', borderRadius: '6px', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Bar dataKey="2027" name="2027 (Año 1)" fill="#9a8c74" radius={[2, 2, 0, 0]} />
              <Bar dataKey="2028" name={chartMode === 'acumulado' ? '2028 (acum.)' : '2028 (adic.)'} fill="#1b5e75" radius={[2, 2, 0, 0]} />
              <Bar dataKey="2029" name={chartMode === 'acumulado' ? '2029 (acum.)' : '2029 (adic.)'} fill="#0e2a47" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Tabla maestra metas incrementales vs acumuladas + diferencia documental */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-4 border-b border-line">
          <h2 className="font-serif text-lg font-semibold text-navy-900">
            Tabla de metas por año (adicionales y acumuladas)
          </h2>
          <p className="text-xs text-ink-500 mt-0.5">
            Contraste entre redacción de ABP 2 y Plan PF (ver inconsistencia INC-06).
          </p>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                <th className="py-3 px-5">Indicador</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">A1 (2027)</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">A2 adic.</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">A2 acum.</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">A3 adic.</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">A3 acum.</th>
                <th className="py-3 px-5">Redacción ABP 2 vs. Plan PF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[13px]">
              {OPERATIONAL_TARGETS.map((row) => (
                <tr key={row.id} className="hover:bg-sand-50/70 transition-colors">
                  <td className="py-3 px-5">
                    <p className="font-medium text-ink-900">{row.indicator}</p>
                    <p className="text-xs text-ink-500 mt-0.5">{row.note}</p>
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-navy-900 font-medium">{row.y1.toLocaleString('es-MX')}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-ink-600">+{row.y2Incremental.toLocaleString('es-MX')}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-navy-900 font-medium">{row.y2Cumulative.toLocaleString('es-MX')}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-ink-600">+{row.y3Incremental.toLocaleString('es-MX')}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-navy-900 font-semibold">{row.y3Cumulative.toLocaleString('es-MX')}</td>
                  <td className="py-3 px-5 text-xs text-ink-600">
                    <p>ABP 2: {row.abpWording}</p>
                    <p className="mt-0.5">Plan PF: {row.planPfWording}</p>
                    {row.distinguishNote && (
                      <p className="text-alert-high font-medium mt-0.5">{row.distinguishNote}</p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Selector de apartado independiente por año */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 border-b border-line pb-3">
          {POA_PHASES.map((phase) => {
            const active = phase.year === selectedYear;
            return (
              <button
                key={phase.year}
                type="button"
                onClick={() => setSelectedYear(phase.year)}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'bg-surface border border-line text-ink-700 hover:bg-sand-100'
                }`}
              >
                {phase.label}: {phase.title}
              </button>
            );
          })}
        </div>

        {/* Objetivo anual + metas cualitativas */}
        <div className="bg-surface border border-line rounded-md p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 print-break-avoid">
          <div className="lg:col-span-2">
            <p className="text-xs font-medium text-petrol-700 mb-1">{activePhase.label}</p>
            <h3 className="font-serif text-2xl font-semibold text-navy-900">{activePhase.title}</h3>
            <p className="text-sm leading-relaxed text-ink-700 mt-2.5">{activePhase.objective}</p>
            <p className="text-xs text-ink-500 mt-4 pt-3 border-t border-line">
              <strong className="text-navy-900">Criterio de cierre / revisión:</strong> {activePhase.closureCriterion}
            </p>
          </div>
          <div className="bg-sand-50 border border-sand-200 rounded-md p-4">
            <h4 className="text-xs font-semibold text-navy-900 mb-2">Hitos cualitativos y de gobernanza</h4>
            <ul className="space-y-2.5 text-xs text-ink-700">
              {qualForYear.map((q) => (
                <li key={q.item}>
                  <span className="font-semibold text-navy-900 block">{q.item}</span>
                  <span className="text-ink-600">{q.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Matriz operativa + cronograma trimestral */}
        <div className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-6 py-4 border-b border-line flex items-center justify-between">
            <h3 className="font-serif text-lg font-semibold text-navy-900">
              Matriz operativa y cronograma trimestral — {activePhase.label}
            </h3>
            <span className="text-xs text-ink-500">10 actividades</span>
          </div>
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                  <th className="py-3 px-4">Actividad</th>
                  <th className="py-3 px-2 text-center w-20">T1</th>
                  <th className="py-3 px-2 text-center w-20">T2</th>
                  <th className="py-3 px-2 text-center w-20">T3</th>
                  <th className="py-3 px-2 text-center w-20">T4</th>
                  <th className="py-3 px-3">Responsable</th>
                  <th className="py-3 px-3">Producto verificable</th>
                  <th className="py-3 px-4">Meta / criterio</th>
                  <th className="py-3 px-4 whitespace-nowrap">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs">
                {activitiesForYear.map((act) => (
                  <tr key={act.id} className="hover:bg-sand-50/60 transition-colors">
                    <td className="py-3 px-4 font-medium text-ink-900 max-w-[240px]">{act.activity}</td>
                    <td className={`py-2 px-2 text-center ${quarterCellClass(act.quarters.T1)}`}>{act.quarters.T1}</td>
                    <td className={`py-2 px-2 text-center ${quarterCellClass(act.quarters.T2)}`}>{act.quarters.T2}</td>
                    <td className={`py-2 px-2 text-center ${quarterCellClass(act.quarters.T3)}`}>{act.quarters.T3}</td>
                    <td className={`py-2 px-2 text-center ${quarterCellClass(act.quarters.T4)}`}>{act.quarters.T4}</td>
                    <td className="py-3 px-3 text-ink-700">{act.owner}</td>
                    <td className="py-3 px-3 text-ink-600">{act.verifiableProduct}</td>
                    <td className="py-3 px-4 text-navy-900 font-medium">{act.targetOrCriterion}</td>
                    <td className="py-3 px-4 text-ink-500 whitespace-nowrap">{act.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Umbrales de gestión adaptativa */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-4 border-b border-line">
          <h2 className="font-serif text-lg font-semibold text-navy-900">
            Umbrales de gestión adaptativa (ABP 2, Sec. 4.7, p.31)
          </h2>
          <p className="text-xs text-ink-500 mt-0.5">
            Una situación de salvaguarda o riesgo inmediato nunca espera a alcanzar un umbral estadístico.
          </p>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                <th className="py-3 px-5">Señal de alerta</th>
                <th className="py-3 px-4">Umbral propuesto</th>
                <th className="py-3 px-5">Acción correctiva</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[13px]">
              {ADAPTIVE_THRESHOLDS.map((u) => (
                <tr key={u.signal} className="hover:bg-sand-50/70 transition-colors">
                  <td className="py-3 px-5 font-medium text-ink-900">{u.signal}</td>
                  <td className="py-3 px-4 text-alert-high font-medium text-xs">{u.threshold}</td>
                  <td className="py-3 px-5 text-ink-700">{u.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
