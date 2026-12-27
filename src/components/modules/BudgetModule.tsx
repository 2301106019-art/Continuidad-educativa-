import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { Download } from 'lucide-react';
import {
  ABP2_RELATIVE_BUDGET,
  PF_USD_BUDGET,
  FUNDRAISING_ANNUAL_TARGETS,
  FUNDING_SOURCES_SUMMARY,
} from '../../data/financeData';
import type { YearFilter } from '../../data/types';
import { SectionHeader } from '../shared/SectionHeader';
import { formatUsd } from '../../utils/formatters';
import { exportToCsv } from '../../utils/exportCsv';

interface BudgetModuleProps {
  yearFilter: YearFilter;
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

const CHART_COLORS = ['#0e2a47', '#1b5e75', '#3a8ca6', '#9a8c74', '#5e7f76', '#7b8fa0', '#c4b8a3'];

export function BudgetModule({ yearFilter, onOpenInfo }: BudgetModuleProps) {
  const getUsdValueForFilter = (row: (typeof PF_USD_BUDGET)[number]) => {
    if (yearFilter === '2027') return row.y2027;
    if (yearFilter === '2028') return row.y2028;
    if (yearFilter === '2029') return row.y2029;
    return row.total;
  };

  const totalUsdFiltered = PF_USD_BUDGET.reduce((sum, r) => sum + getUsdValueForFilter(r), 0);

  const usdChartData = PF_USD_BUDGET.map((r) => ({
    name: r.category,
    shortName:
      r.category.length > 26 ? r.category.slice(0, 24) + '…' : r.category,
    value: getUsdValueForFilter(r),
  }));

  const annualEvolutionData = FUNDRAISING_ANNUAL_TARGETS.filter(
    (a) => yearFilter === 'all' || a.year === yearFilter,
  ).map((a) => ({
    year: a.year,
    'Proyección de ingresos': a.total,
    'Presupuesto de ejecución': a.total,
  }));

  const compositionData = FUNDING_SOURCES_SUMMARY.map((s) => ({
    name: s.source,
    value:
      yearFilter === '2027'
        ? s.y2027
        : yearFilter === '2028'
          ? s.y2028
          : yearFilter === '2029'
            ? s.y2029
            : s.total,
    share: s.share,
  }));

  const handleExportUsd = () => {
    exportToCsv(
      'continuidad_educativa_presupuesto_usd_2027_2029',
      [
        { key: 'category', label: 'Categoría (Plan PF)' },
        { key: 'y2027', label: '2027 (USD)' },
        { key: 'y2028', label: '2028 (USD)' },
        { key: 'y2029', label: '2029 (USD)' },
        { key: 'total', label: 'Total 2027–2029 (USD)' },
        { key: 'percent', label: 'Participación (%)' },
        { key: 'justification', label: 'Justificación' },
      ],
      PF_USD_BUDGET,
    );
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 08 · Análisis financiero y separación de fuentes"
        title="Presupuesto de referencia y presupuesto financiero"
        description="Presentación rigurosamente separada entre el presupuesto de referencia del ABP 2 (expresado en 100 unidades relativas, sin conversión monetaria) y el presupuesto de procuración y ejecución en USD del Plan de Procuración de Fondos 2027–2029."
        dataClasses={['B', 'D']}
        source="ABP 2 (p.19) · Plan PF (p.3, p.6–9)"
        period={yearFilter === 'all' ? '2027–2029' : `Filtro activo: ${yearFilter}`}
        onOpenInfo={() =>
          onOpenInfo(
            'Por qué NO se convierten unidades relativas a dólares',
            <div className="space-y-3">
              <p>
                El <strong>ABP 2</strong> (p.19) utiliza 100 unidades relativas anuales precisamente para evitar
                inventar salarios, precios unitarios o una moneda que el documento no proporcionaba.
              </p>
              <p>
                El <strong>Plan de Procuración de Fondos</strong> (p.8–9) define 6 categorías en USD por 1,350,000 USD
                con proporciones diferentes (ver inconsistencia <strong>INC-02</strong>). Ambos marcos se muestran por
                separado para preservar la fidelidad documental.
              </p>
            </div>,
          )
        }
        rightSlot={
          <button
            type="button"
            onClick={handleExportUsd}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-700 bg-surface border border-line rounded-md hover:bg-sand-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exportar USD CSV</span>
          </button>
        }
      />

      {/* Distinción conceptual: 3 conceptos financieros */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-petrol-700 font-medium">1. Presupuesto de referencia (ABP 2)</p>
          <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums mt-2">100 unidades / año</p>
          <p className="text-xs text-ink-500 mt-1.5">7 rubros relativos sin moneda. No convertir automáticamente a USD.</p>
        </div>
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-alert-moderate font-medium">2. Proyección de ingresos (Plan PF)</p>
          <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums mt-2">{formatUsd(totalUsdFiltered)}</p>
          <p className="text-xs text-ink-500 mt-1.5">Escenario académico de financiamiento completo ({yearFilter === 'all' ? '2027–2029' : yearFilter}).</p>
        </div>
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-alert-low font-medium">3. Presupuesto de ejecución (Plan PF)</p>
          <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums mt-2">{formatUsd(totalUsdFiltered)}</p>
          <p className="text-xs text-ink-500 mt-1.5">Diferencia proyectada: 0 USD. Sujeto a ingresos reales y restricciones de convenio.</p>
        </div>
      </section>

      {/* BLOQUE A: Presupuesto de referencia ABP 2 (100 unidades relativas) */}
      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-5 border-b border-line">
          <div>
            <p className="text-xs font-medium text-petrol-700">Marco A · Tipo B (ABP 2, p.19) — Sin conversión a USD</p>
            <h2 className="font-serif text-xl font-semibold text-navy-900 mt-1">
              Presupuesto de referencia en unidades relativas (Base 100 por año)
            </h2>
          </div>
          <span className="font-mono text-sm font-semibold text-navy-900 tabular-nums">Total: 100 unidades</span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
          <div className="xl:col-span-6 h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ABP2_RELATIVE_BUDGET}
                layout="vertical"
                margin={{ top: 4, right: 28, left: 8, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" horizontal={false} />
                <XAxis type="number" domain={[0, 35]} tick={{ fill: '#556372', fontSize: 11 }} axisLine={{ stroke: '#dce2e8' }} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={195}
                  tick={{ fill: '#334150', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v) => [`${v ?? 0} unidades relativas`, 'Asignación']}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #dce2e8', borderRadius: '6px', fontSize: '12px' }}
                />
                <Bar dataKey="units" fill="#1b5e75" radius={[0, 2, 2, 0]} barSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="xl:col-span-6 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                  <th className="py-2.5 px-4">Rubro (ABP 2)</th>
                  <th className="py-2.5 px-4 text-right whitespace-nowrap">Unidades</th>
                  <th className="py-2.5 px-4">Alcance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs">
                {ABP2_RELATIVE_BUDGET.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 px-4 font-medium text-ink-900">{r.category}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-navy-900">{r.units}</td>
                    <td className="py-2.5 px-4 text-ink-500">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BLOQUE B: Presupuesto financiero USD (Plan PF) */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7 bg-surface border border-line rounded-md p-6 print-break-avoid">
            <p className="text-xs font-medium text-alert-moderate mb-1">Marco B · Tipo D (Plan PF, Sec. 9)</p>
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Distribución del presupuesto de ejecución en USD ({yearFilter === 'all' ? '2027–2029' : yearFilter})
            </h2>
            <p className="text-xs text-ink-500 mt-1 mb-4">
              Nota: estructura de 6 categorías distinta a las 7 del ABP 2 (ver inconsistencia INC-02).
            </p>
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={usdChartData} margin={{ top: 10, right: 16, left: 8, bottom: 32 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" vertical={false} />
                  <XAxis
                    dataKey="shortName"
                    tick={{ fill: '#334150', fontSize: 10 }}
                    angle={-15}
                    textAnchor="end"
                    interval={0}
                    axisLine={{ stroke: '#dce2e8' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#556372', fontSize: 11 }}
                    tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(v) => formatUsd(Number(v ?? 0))}
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.name ?? ''}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #dce2e8', borderRadius: '6px', fontSize: '12px' }}
                  />
                  <Bar dataKey="value" radius={[2, 2, 0, 0]} barSize={36}>
                    {usdChartData.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="xl:col-span-5 bg-surface border border-line rounded-md p-6 print-break-avoid">
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Composición por fuente ({yearFilter === 'all' ? '2027–2029' : yearFilter})
            </h2>
            <p className="text-xs text-ink-500 mt-1 mb-2">
              75% grandes donantes · 15% campañas · 10% donantes individuales
            </p>
            <div className="h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={compositionData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="48%"
                    innerRadius={56}
                    outerRadius={88}
                    paddingAngle={2}
                  >
                    {compositionData.map((entry, idx) => (
                      <Cell key={entry.name} fill={['#0e2a47', '#1b5e75', '#9a8c74'][idx]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => formatUsd(Number(v ?? 0))}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #dce2e8', borderRadius: '6px', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Tabla completa USD 2027–2029 */}
        <div className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-6 py-4 border-b border-line flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Presupuesto financiero desglosado (USD) — Plan PF, Sec. 9
            </h2>
            <span className="text-xs text-ink-500">Escenario completo</span>
          </div>
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                  <th className="py-3 px-5">Categoría</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">2027 (USD)</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">2028 (USD)</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">2029 (USD)</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Total (USD)</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">%</th>
                  <th className="py-3 px-5">Justificación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[13px]">
                {PF_USD_BUDGET.map((row) => (
                  <tr key={row.id} className="hover:bg-sand-50/70 transition-colors">
                    <td className="py-3 px-5 font-medium text-ink-900">{row.category}</td>
                    <td className={`py-3 px-4 text-right font-mono tabular-nums ${yearFilter === '2027' ? 'font-semibold text-navy-900 bg-petrol-100/40' : 'text-ink-700'}`}>{formatUsd(row.y2027)}</td>
                    <td className={`py-3 px-4 text-right font-mono tabular-nums ${yearFilter === '2028' ? 'font-semibold text-navy-900 bg-petrol-100/40' : 'text-ink-700'}`}>{formatUsd(row.y2028)}</td>
                    <td className={`py-3 px-4 text-right font-mono tabular-nums ${yearFilter === '2029' ? 'font-semibold text-navy-900 bg-petrol-100/40' : 'text-ink-700'}`}>{formatUsd(row.y2029)}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-navy-900">{formatUsd(row.total)}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-ink-600">{row.percent.toFixed(1)}%</td>
                    <td className="py-3 px-5 text-xs text-ink-500 max-w-[260px]">{row.justification}</td>
                  </tr>
                ))}
                <tr className="bg-sand-100 font-semibold text-navy-900">
                  <td className="py-3 px-5">TOTAL</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{formatUsd(420000)}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{formatUsd(450000)}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{formatUsd(480000)}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{formatUsd(1350000)}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">100.0%</td>
                  <td className="py-3 px-5 text-xs font-normal text-ink-600">Diferencia ingreso vs. ejecución: 0 USD</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Evolución anual ingresos vs ejecución */}
        <div className="bg-surface border border-line rounded-md p-6 print-break-avoid">
          <h2 className="font-serif text-lg font-semibold text-navy-900 mb-1">
            Evolución anual: recaudación proyectada vs. presupuesto de ejecución
          </h2>
          <p className="text-xs text-ink-500 mb-4">
            Si los ingresos reales quedan por debajo de la meta, los compromisos de gasto se ajustan a recursos efectivamente disponibles.
          </p>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={annualEvolutionData} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#334150', fontSize: 12 }} axisLine={{ stroke: '#dce2e8' }} tickLine={false} />
                <YAxis tick={{ fill: '#556372', fontSize: 11 }} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => formatUsd(Number(v ?? 0))} contentStyle={{ backgroundColor: '#fff', border: '1px solid #dce2e8', borderRadius: '6px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Proyección de ingresos" fill="#0e2a47" radius={[2, 2, 0, 0]} barSize={36} />
                <Bar dataKey="Presupuesto de ejecución" fill="#5e7f76" radius={[2, 2, 0, 0]} barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
