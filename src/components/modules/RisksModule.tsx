import { useState, useMemo } from 'react';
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
import { RotateCcw, Download } from 'lucide-react';
import { RISK_MATRIX } from '../../data/governanceData';
import {
  PF_USD_BUDGET,
  DONOR_PORTFOLIO,
  OFFICIAL_STRESS_SCENARIO_40,
} from '../../data/financeData';
import { SectionHeader } from '../shared/SectionHeader';
import { formatUsd } from '../../utils/formatters';
import { exportToCsv } from '../../utils/exportCsv';

interface RisksModuleProps {
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

const LOSS_SOURCES = [
  { id: 'none', label: 'Ninguna (sin pérdida adicional)', amount: 0 },
  ...DONOR_PORTFOLIO.map((d) => ({
    id: d.id,
    label: `${d.name} (${formatUsd(d.total)})`,
    amount: d.total,
  })),
  { id: 'ind', label: `Donantes individuales recurrentes (${formatUsd(135000)})`, amount: 135000 },
  { id: 'camp', label: `Campañas de captación (${formatUsd(202500)})`, amount: 202500 },
];

export function RisksModule({ onOpenInfo }: RisksModuleProps) {
  const [selectedRiskId, setSelectedRiskId] = useState<string>(RISK_MATRIX[0].id);

  // Estado del simulador hipotético (NO altera datos fuente)
  const [budgetCutPct, setBudgetCutPct] = useState<number>(40);
  const [interruptionMonths, setInterruptionMonths] = useState<number>(0);
  const [lostSourceId, setLostSourceId] = useState<string>('none');
  const [capacityCutPct, setCapacityCutPct] = useState<number>(0);
  const [partnerServiceDropPct, setPartnerServiceDropPct] = useState<number>(0);

  const selectedRisk = RISK_MATRIX.find((r) => r.id === selectedRiskId) ?? RISK_MATRIX[0];

  const resetSim = () => {
    setBudgetCutPct(0);
    setInterruptionMonths(0);
    setLostSourceId('none');
    setCapacityCutPct(0);
    setPartnerServiceDropPct(0);
  };

  const applyOfficialStress = () => {
    setBudgetCutPct(40);
    setInterruptionMonths(0);
    setLostSourceId('none');
    setCapacityCutPct(0);
    setPartnerServiceDropPct(0);
  };

  // Cálculo estrictamente hipotético y aislado
  const simResults = useMemo(() => {
    const baseTotalUsd = 1350000;
    const lostSource = LOSS_SOURCES.find((s) => s.id === lostSourceId) ?? LOSS_SOURCES[0];
    const afterLostSource = Math.max(0, baseTotalUsd - lostSource.amount);
    const availableUsd = Math.round(afterLostSource * (1 - budgetCutPct / 100));
    const reductionUsd = baseTotalUsd - availableUsd;
    const effectiveFundingRatio = availableUsd / baseTotalUsd;

    // Factor combinado de capacidad operativa (meses interrumpidos sobre 36 meses)
    const continuityFactor = (36 - interruptionMonths) / 36;
    const staffFactor = 1 - capacityCutPct / 100;
    const partnerFactor = 1 - partnerServiceDropPct / 100;

    // Asignación protectora: Protección infantil, MEAL y controles esenciales se protegen primero
    const protectedBaseline = PF_USD_BUDGET.map((cat) => {
      const isEssential =
        cat.id === 'usd-prot' || cat.id === 'usd-meal' || cat.id === 'usd-hr';
      return {
        id: cat.id,
        category: cat.category,
        base: cat.total,
        isEssential,
        short: cat.category.split(' ')[0] + (cat.id === 'usd-cont' ? ' (reserva)' : ''),
      };
    });

    const essentialTotal = protectedBaseline.filter((c) => c.isEssential).reduce((s, c) => s + c.base, 0);
    const flexibleTotal = baseTotalUsd - essentialTotal;

    const simulatedAllocations = protectedBaseline.map((cat) => {
      let simulated = cat.base;
      if (availableUsd >= essentialTotal) {
        if (cat.isEssential) {
          simulated = cat.base; // Protegido 100%
        } else {
          const flexRatio = Math.max(0, (availableUsd - essentialTotal) / flexibleTotal);
          simulated = Math.round(cat.base * flexRatio);
        }
      } else {
        // Si cae por debajo incluso de lo esencial, solo se escalan los esenciales
        simulated = cat.isEssential ? Math.round((cat.base / essentialTotal) * availableUsd) : 0;
      }
      return { ...cat, simulated };
    });

    const operationalCapacityIndex = Math.round(
      Math.min(1, effectiveFundingRatio) * continuityFactor * staffFactor * 100,
    );
    const linkageCapacityIndex = Math.round(operationalCapacityIndex * partnerFactor);

    const priorityGuidance =
      availableUsd < essentialTotal
        ? 'Alerta crítica hipotética: los recursos no cubren funciones esenciales. Suspender expansión, pausar compras no esenciales y negociar continuidad inmediata de salvaguarda y atención de casos activos.'
        : budgetCutPct > 0 || lostSource.amount > 0 || interruptionMonths > 0 || capacityCutPct > 0 || partnerServiceDropPct > 0
          ? 'Ajuste hipotético protector: se preservan al 100% protección infantil, seguimiento de casos activos y controles MEAL/financieros; los ajustes absorben primero contingencia, materiales no verificados y expansión.'
          : 'Sin estrés aplicado: escenario base académico completo (1,350,000 USD).';

    return {
      baseTotalUsd,
      availableUsd,
      reductionUsd,
      fundingPct: Math.round(effectiveFundingRatio * 100),
      operationalCapacityIndex,
      linkageCapacityIndex,
      simulatedAllocations,
      lostSource,
      priorityGuidance,
    };
  }, [budgetCutPct, interruptionMonths, lostSourceId, capacityCutPct, partnerServiceDropPct]);

  const levelBadgeColor = (level: string) => {
    if (level === 'Crítico') return 'text-alert-critical font-semibold';
    if (level === 'Alto') return 'text-alert-high font-semibold';
    if (level === 'Moderado') return 'text-alert-moderate font-semibold';
    return 'text-alert-low font-semibold';
  };

  const handleExportRisks = () => {
    exportToCsv(
      'continuidad_educativa_matriz_riesgos',
      [
        { key: 'risk', label: 'Riesgo' },
        { key: 'category', label: 'Categoría' },
        { key: 'probability', label: 'Probabilidad (1-5)' },
        { key: 'impact', label: 'Impacto (1-5)' },
        { key: 'score', label: 'Nivel (P×I)' },
        { key: 'level', label: 'Clasificación' },
        { key: 'preventiveControl', label: 'Control preventivo' },
        { key: 'response', label: 'Respuesta' },
        { key: 'owner', label: 'Responsable' },
      ],
      RISK_MATRIX,
    );
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 11 · Gestión integral de riesgos y resiliencia"
        title="Matriz de riesgos y simulador de estrés hipotético"
        description="Valoración de los 9 riesgos institucionales del ABP 2 (escala 1–5) y simulador interactivo de escenarios hipotéticos. Ninguna simulación modifica los datos fuente, las metas base ni los documentos originales."
        dataClasses={['B', 'D', 'F']}
        source="ABP 2, Sección 7.1–7.2 (p.45–47) · Plan PF, Sección 11 (p.11)"
        period="Escala interna de priorización"
        onOpenInfo={() =>
          onOpenInfo(
            'Escala de valoración y advertencia de simulación',
            <div className="space-y-3">
              <p>
                <strong>Escala ABP 2:</strong> Probabilidad (1 poco probable – 5 muy probable) × Impacto (1 limitado – 5
                crítico). Niveles: 1–4 Bajo, 5–9 Moderado, 10–15 Alto, 16–25 Crítico. Es una herramienta interna de
                priorización, no una medición científica de certeza.
              </p>
              <p>
                <strong>Escenario oficial Plan PF (40%):</strong> la tabla fuente reduce 2028 y 2029 completos
                (-372,000 USD sobre 930,000 USD). Ver nota metodológica <strong>INC-09</strong> respecto al texto “mes
                18”.
              </p>
            </div>,
          )
        }
        rightSlot={
          <button
            type="button"
            onClick={handleExportRisks}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-700 bg-surface border border-line rounded-md hover:bg-sand-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exportar riesgos CSV</span>
          </button>
        }
      />

      {/* Mapa de calor 5x5 + detalle */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-5 bg-surface border border-line rounded-md p-5 print-break-avoid">
          <h2 className="font-serif text-lg font-semibold text-navy-900 mb-1">
            Mapa de riesgo (Probabilidad × Impacto)
          </h2>
          <p className="text-xs text-ink-500 mb-4">Haga clic en un riesgo para ver controles y responsable.</p>

          <div className="grid grid-cols-6 gap-1 text-center text-[11px]">
            <div />
            {[1, 2, 3, 4, 5].map((imp) => (
              <div key={imp} className="font-mono text-ink-500 pb-1">Imp {imp}</div>
            ))}

            {[5, 4, 3, 2, 1].map((prob) => (
              <div key={prob} className="contents">
                <div className="flex items-center justify-center font-mono text-ink-500 pr-1">P{prob}</div>
                {[1, 2, 3, 4, 5].map((imp) => {
                  const cellScore = prob * imp;
                  const matching = RISK_MATRIX.filter((r) => r.probability === prob && r.impact === imp);
                  let bg = 'bg-sand-50';
                  if (cellScore >= 16) bg = 'bg-alert-critical-bg border-alert-critical/30';
                  else if (cellScore >= 10) bg = 'bg-alert-high-bg border-alert-high/30';
                  else if (cellScore >= 5) bg = 'bg-alert-moderate-bg border-alert-moderate/30';
                  else bg = 'bg-alert-low-bg border-alert-low/20';

                  return (
                    <div
                      key={`${prob}-${imp}`}
                      className={`min-h-[48px] rounded border border-line flex flex-col items-center justify-center p-1 gap-0.5 ${bg}`}
                    >
                      {matching.length > 0 ? (
                        matching.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelectedRiskId(m.id)}
                            title={m.risk}
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                              selectedRisk.id === m.id
                                ? 'bg-navy-900 text-white font-semibold'
                                : 'bg-white/90 text-navy-900 border border-line hover:bg-navy-900 hover:text-white'
                            }`}
                          >
                            {m.id.toUpperCase()}
                          </button>
                        ))
                      ) : (
                        <span className="text-[10px] font-mono text-ink-400/60 tabular-nums">{cellScore}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-line flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-ink-600">
            <span><strong className="text-alert-critical">16–25:</strong> Crítico</span>
            <span><strong className="text-alert-high">10–15:</strong> Alto</span>
            <span><strong className="text-alert-moderate">5–9:</strong> Moderado</span>
            <span><strong className="text-alert-low">1–4:</strong> Bajo</span>
          </div>
        </div>

        <div className="xl:col-span-7 bg-surface border border-line rounded-md p-6 print-break-avoid space-y-4">
          <div className="pb-3 border-b border-line flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-mono text-petrol-700">{selectedRisk.id.toUpperCase()} · {selectedRisk.category}</p>
              <h3 className="font-serif text-xl font-semibold text-navy-900 mt-0.5">{selectedRisk.risk}</h3>
            </div>
            <span className={`font-mono text-sm tabular-nums ${levelBadgeColor(selectedRisk.level)}`}>
              {selectedRisk.score}/25 · {selectedRisk.level}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
            <div>
              <p className="text-xs font-semibold text-ink-500 mb-1">Control preventivo</p>
              <p className="text-ink-900 leading-relaxed">{selectedRisk.preventiveControl}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-ink-500 mb-1">Respuesta definida</p>
              <p className="text-ink-900 leading-relaxed">{selectedRisk.response}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-ink-500 mb-1">Responsable</p>
              <p className="text-ink-900">{selectedRisk.owner}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-ink-500 mb-1">Ciclo de revisión y estado</p>
              <p className="text-ink-900">{selectedRisk.reviewCycle} · {selectedRisk.status}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabla completa de riesgos */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-4 border-b border-line">
          <h2 className="font-serif text-lg font-semibold text-navy-900">Registro completo de riesgos y controles</h2>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[820px] text-xs">
            <thead>
              <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-3">Riesgo</th>
                <th className="py-3 px-3">Categoría</th>
                <th className="py-3 px-2 text-center">Prob.</th>
                <th className="py-3 px-2 text-center">Imp.</th>
                <th className="py-3 px-3 text-center">Nivel</th>
                <th className="py-3 px-3">Mitigación preventiva</th>
                <th className="py-3 px-4">Responsable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {RISK_MATRIX.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => setSelectedRiskId(r.id)}
                  className={`cursor-pointer transition-colors ${selectedRisk.id === r.id ? 'bg-petrol-100/50' : 'hover:bg-sand-50/70'}`}
                >
                  <td className="py-3 px-4 font-mono text-ink-500">{r.id.toUpperCase()}</td>
                  <td className="py-3 px-3 font-semibold text-navy-900">{r.risk}</td>
                  <td className="py-3 px-3 text-ink-600">{r.category}</td>
                  <td className="py-3 px-2 text-center font-mono tabular-nums">{r.probability}</td>
                  <td className="py-3 px-2 text-center font-mono tabular-nums">{r.impact}</td>
                  <td className={`py-3 px-3 text-center font-mono tabular-nums whitespace-nowrap ${levelBadgeColor(r.level)}`}>
                    {r.score} · {r.level}
                  </td>
                  <td className="py-3 px-3 text-ink-700">{r.preventiveControl}</td>
                  <td className="py-3 px-4 text-ink-700">{r.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SIMULADOR INTERACTIVO HIPOTÉTICO */}
      <section className="bg-surface border border-alert-high/40 rounded-md p-6 space-y-6 print-break-avoid">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-line">
          <div>
            <p className="text-xs font-semibold text-alert-high mb-1">
              Tipo F · SIMULACIÓN HIPOTÉTICA — NO modifica datos originales ni metas base
            </p>
            <h2 className="font-serif text-2xl font-semibold text-navy-900">
              Simulador de escenarios de estrés operativo y financiero
            </h2>
            <p className="text-xs text-ink-500 mt-1">
              Prioriza automáticamente la protección infantil, atención de casos activos y controles esenciales (MEAL y personal técnico crítico).
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 no-print">
            <button
              type="button"
              onClick={applyOfficialStress}
              className="px-3 py-1.5 text-xs font-medium bg-sand-100 border border-sand-200 text-navy-900 rounded-md hover:bg-sand-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              Cargar estrés -40% (Plan PF)
            </button>
            <button
              type="button"
              onClick={resetSim}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-surface border border-line text-ink-700 rounded-md hover:bg-sand-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restablecer</span>
            </button>
          </div>
        </div>

        {/* Controles de los 5 escenarios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <label className="block space-y-1.5 text-xs">
            <span className="flex justify-between font-medium text-navy-900">
              <span>1. Reducción general de financiamiento</span>
              <span className="font-mono tabular-nums text-alert-high">-{budgetCutPct}%</span>
            </span>
            <input
              type="range"
              min={0}
              max={70}
              step={5}
              value={budgetCutPct}
              onChange={(e) => setBudgetCutPct(Number(e.target.value))}
              className="w-full accent-navy-900 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5 text-xs">
            <span className="flex justify-between font-medium text-navy-900">
              <span>2. Interrupción de actividades (trienio)</span>
              <span className="font-mono tabular-nums text-alert-high">{interruptionMonths} meses</span>
            </span>
            <input
              type="range"
              min={0}
              max={18}
              step={1}
              value={interruptionMonths}
              onChange={(e) => setInterruptionMonths(Number(e.target.value))}
              className="w-full accent-navy-900 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5 text-xs">
            <span className="font-medium text-navy-900 block">3. Pérdida de una fuente de financiamiento</span>
            <select
              value={lostSourceId}
              onChange={(e) => setLostSourceId(e.target.value)}
              className="w-full border border-line rounded-md px-2.5 py-1.5 text-xs bg-surface text-ink-900 cursor-pointer"
            >
              {LOSS_SOURCES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5 text-xs">
            <span className="flex justify-between font-medium text-navy-900">
              <span>4. Reducción de capacidad operativa / personal</span>
              <span className="font-mono tabular-nums text-alert-high">-{capacityCutPct}%</span>
            </span>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={capacityCutPct}
              onChange={(e) => setCapacityCutPct(Number(e.target.value))}
              className="w-full accent-navy-900 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5 text-xs">
            <span className="flex justify-between font-medium text-navy-900">
              <span>5. Caída de servicios educativos aliados</span>
              <span className="font-mono tabular-nums text-alert-high">-{partnerServiceDropPct}%</span>
            </span>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={partnerServiceDropPct}
              onChange={(e) => setPartnerServiceDropPct(Number(e.target.value))}
              className="w-full accent-navy-900 cursor-pointer"
            />
          </label>

          <div className="bg-sand-50 border border-sand-200 rounded-md p-3.5 text-xs flex flex-col justify-center">
            <span className="text-ink-500 font-medium">Nota de interpretación</span>
            <p className="text-ink-700 mt-1 leading-snug">{simResults.priorityGuidance}</p>
          </div>
        </div>

        {/* Resultados hipotéticos */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="bg-sand-50 border border-sand-200 rounded-md p-4">
            <p className="text-xs text-ink-500">Presupuesto hipotético disponible</p>
            <p className="font-mono text-xl font-semibold text-navy-900 tabular-nums mt-1">{formatUsd(simResults.availableUsd)}</p>
            <p className="text-[11px] text-alert-high mt-0.5">Reducción: -{formatUsd(simResults.reductionUsd)}</p>
          </div>
          <div className="bg-sand-50 border border-sand-200 rounded-md p-4">
            <p className="text-xs text-ink-500">Financiamiento relativo</p>
            <p className="font-mono text-xl font-semibold text-navy-900 tabular-nums mt-1">{simResults.fundingPct}%</p>
            <p className="text-[11px] text-ink-500 mt-0.5">vs. base 1,350,000 USD</p>
          </div>
          <div className="bg-sand-50 border border-sand-200 rounded-md p-4">
            <p className="text-xs text-ink-500">Capacidad operativa estimada</p>
            <p className="font-mono text-xl font-semibold text-navy-900 tabular-nums mt-1">{simResults.operationalCapacityIndex}%</p>
            <p className="text-[11px] text-ink-500 mt-0.5">Incluye meses activos y personal</p>
          </div>
          <div className="bg-sand-50 border border-sand-200 rounded-md p-4">
            <p className="text-xs text-ink-500">Capacidad de vinculación efectiva</p>
            <p className="font-mono text-xl font-semibold text-navy-900 tabular-nums mt-1">{simResults.linkageCapacityIndex}%</p>
            <p className="text-[11px] text-ink-500 mt-0.5">Condicionada a servicios aliados</p>
          </div>
        </div>

        {/* Gráfica comparativa base vs hipotético */}
        <div className="h-[270px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={simResults.simulatedAllocations} margin={{ top: 10, right: 16, left: 8, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" vertical={false} />
              <XAxis dataKey="short" tick={{ fill: '#334150', fontSize: 11 }} axisLine={{ stroke: '#dce2e8' }} tickLine={false} />
              <YAxis tick={{ fill: '#556372', fontSize: 11 }} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(v) => formatUsd(Number(v ?? 0))}
                labelFormatter={(_, payload) => payload?.[0]?.payload?.category ?? ''}
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #dce2e8', borderRadius: '6px', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="base" name="Escenario base (Plan PF)" fill="#b9c3cc" radius={[2, 2, 0, 0]} />
              <Bar dataKey="simulated" name="Asignación hipotética (protección prioritaria)" fill="#9a5216" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tabla oficial estrés -40% Plan PF */}
        <div className="pt-4 border-t border-line">
          <h3 className="text-xs font-semibold text-navy-900 mb-2">
            Referencia documental oficial — Escenario de estrés -40% (Plan PF, Sec. 11, p.11)
          </h3>
          <p className="text-xs text-ink-500 mb-3">{OFFICIAL_STRESS_SCENARIO_40.description}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                  <th className="py-2 px-4">Periodo</th>
                  <th className="py-2 px-4 text-right">Presupuesto original</th>
                  <th className="py-2 px-4 text-right">Reducción (40%)</th>
                  <th className="py-2 px-4 text-right">Recursos restantes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line font-mono tabular-nums">
                {OFFICIAL_STRESS_SCENARIO_40.rows.map((r) => (
                  <tr key={r.period} className={r.period.startsWith('Total') ? 'bg-sand-100 font-semibold' : ''}>
                    <td className="py-2 px-4 font-sans">{r.period}</td>
                    <td className="py-2 px-4 text-right">{formatUsd(r.original)}</td>
                    <td className="py-2 px-4 text-right text-alert-high">-{formatUsd(r.reduction)}</td>
                    <td className="py-2 px-4 text-right text-navy-900">{formatUsd(r.remaining)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
