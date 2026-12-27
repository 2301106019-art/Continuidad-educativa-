import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Download } from 'lucide-react';
import {
  DONOR_PORTFOLIO,
  BUYER_PERSONAS,
  INDIVIDUAL_TIERS,
  CAMPAIGNS_DATA,
  DONOR_FUNNEL_STAGES,
  DONOR_CALENDAR_2027,
  FUNDRAISING_ANNUAL_TARGETS,
} from '../../data/financeData';
import type { YearFilter } from '../../data/types';
import { SectionHeader } from '../shared/SectionHeader';
import { formatUsd } from '../../utils/formatters';
import { exportToCsv } from '../../utils/exportCsv';

interface FundraisingModuleProps {
  yearFilter: YearFilter;
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

export function FundraisingModule({ yearFilter, onOpenInfo }: FundraisingModuleProps) {
  const [activeFunnelIdx, setActiveFunnelIdx] = useState<number>(0);
  const [donorTypeFilter, setDonorTypeFilter] = useState<string>('all');

  const donorTypes = Array.from(new Set(DONOR_PORTFOLIO.map((d) => d.type)));
  const filteredDonors = DONOR_PORTFOLIO.filter((d) =>
    donorTypeFilter === 'all' ? true : d.type === donorTypeFilter,
  );
  const filteredCampaigns = CAMPAIGNS_DATA.filter((c) =>
    yearFilter === 'all' ? true : c.year === yearFilter,
  );

  const activeStage = DONOR_FUNNEL_STAGES[activeFunnelIdx];

  const handleExportDonors = () => {
    exportToCsv(
      'continuidad_educativa_cartera_objetivo_donantes',
      [
        { key: 'name', label: 'Donante / Fuente (académica objetivo)' },
        { key: 'type', label: 'Tipo' },
        { key: 'y2027', label: '2027 (USD)' },
        { key: 'y2028', label: '2028 (USD)' },
        { key: 'y2029', label: '2029 (USD)' },
        { key: 'total', label: 'Total 2027–2029 (USD)' },
        { key: 'sharePercent', label: '% del total trienal' },
        { key: 'rationale', label: 'Justificación' },
      ],
      filteredDonors,
    );
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 09 · Desarrollo institucional y sostenibilidad"
        title="Procuración de fondos 2027–2029"
        description="Estrategia diversificada de captación (75% grandes donantes · 15% campañas · 10% individuales recurrentes), perfiles buyer persona, cartera académica objetivo, embudo de conversión y calendario anual."
        dataClasses={['D']}
        source="Plan de Procuración de Fondos 2027–2029 (p.2–10)"
        period={yearFilter === 'all' ? '2027–2029' : `Filtro: ${yearFilter}`}
        onOpenInfo={() =>
          onOpenInfo(
            'Aclaración obligatoria sobre la cartera de donantes',
            <div className="space-y-3">
              <p>
                Los donantes institucionales, fundaciones, patrocinadores y montos mostrados corresponden a una{' '}
                <strong>cartera académica objetivo</strong> simulada. No representan compromisos confirmados, convenios
                firmados, convocatorias abiertas ni subvenciones aprobadas.
              </p>
              <p>
                Asimismo, el anexo de ABP 2 (p.52 y p.55–58) contiene una lista alternativa de financiadores (UNICEF,
                UE-ECHO, GlobalGiving) y una tabla con fechas anómalas de 2018. Ver inconsistencias{' '}
                <strong>INC-03</strong> e <strong>INC-04</strong>.
              </p>
            </div>,
          )
        }
        rightSlot={
          <button
            type="button"
            onClick={handleExportDonors}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-700 bg-surface border border-line rounded-md hover:bg-sand-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exportar cartera</span>
          </button>
        }
      />

      {/* Aviso explícito obligatorio */}
      <div className="bg-alert-moderate-bg border border-alert-moderate/30 rounded-md px-5 py-3.5 text-xs text-ink-900 leading-relaxed">
        <strong>Cartera académica objetivo (no compromisos confirmados):</strong> las cifras de donantes y campañas
        forman parte del escenario de planeación. Ningún monto se registra como ingreso real hasta contar con evidencia
        verificable de recepción y conciliación bancaria.
      </div>

      {/* KPIs de procuración (metas) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-ink-500 font-medium">Grandes donantes (75%)</p>
          <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums mt-1.5">{formatUsd(1012500)}</p>
          <p className="text-xs text-ink-500 mt-1.5">Meta trienal · 6 fuentes institucionales/privadas</p>
        </div>
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-ink-500 font-medium">Campañas de captación (15%)</p>
          <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums mt-1.5">{formatUsd(202500)}</p>
          <p className="text-xs text-ink-500 mt-1.5">9 campañas (3 por año: mar., jun., nov.–dic.)</p>
        </div>
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-ink-500 font-medium">Individuales recurrentes (10%)</p>
          <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums mt-1.5">{formatUsd(135000)}</p>
          <p className="text-xs text-ink-500 mt-1.5">Prom. objetivo: 175 / 188 / 200 donantes activos</p>
        </div>
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-ink-500 font-medium">Metas de desempeño</p>
          <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums mt-1.5">≥70% / ≥30%</p>
          <p className="text-xs text-ink-500 mt-1.5">Retención individual / Conversión institucional</p>
        </div>
      </section>

      {/* Buyer personas */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-navy-900">
          Perfiles de donantes (buyer persona)
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {BUYER_PERSONAS.map((bp) => (
            <article key={bp.id} className="bg-surface border border-line rounded-md p-5 flex flex-col justify-between print-break-avoid">
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-petrol-700 font-medium">{bp.priority}</p>
                  <h3 className="font-serif text-lg font-semibold text-navy-900 mt-0.5">{bp.title}</h3>
                  <p className="text-xs text-ink-500 mt-1">{bp.profile}</p>
                </div>
                <div className="pt-3 border-t border-line text-[13px] space-y-2">
                  <p><strong className="text-navy-900">Aportación objetivo:</strong> <span className="font-mono text-xs">{bp.targetContribution}</span></p>
                  <p><strong className="text-navy-900">Motivaciones:</strong> <span className="text-ink-700">{bp.motivations}</span></p>
                  <p><strong className="text-navy-900">Necesidades de información:</strong> <span className="text-ink-700">{bp.infoNeeds}</span></p>
                  <p><strong className="text-navy-900">Mensaje principal:</strong> <span className="text-ink-700 italic">“{bp.keyMessage}”</span></p>
                </div>
              </div>
              <div className="pt-3 mt-4 border-t border-line text-[11px] text-ink-500 space-y-1">
                <p><strong className="text-ink-700">Canales:</strong> {bp.channels}</p>
                <p><strong className="text-ink-700">Contacto:</strong> {bp.contactFrequency}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Cartera objetivo de grandes donantes */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Cartera académica objetivo de grandes donantes (USD)
            </h2>
            <p className="text-xs text-ink-500 mt-0.5">
              Plan PF, Tablas p.5 y 7.3 (p.7) · Ningún donante individual supera el 40% (máximo: ECW 22.2%).
            </p>
          </div>
          <select
            value={donorTypeFilter}
            onChange={(e) => setDonorTypeFilter(e.target.value)}
            aria-label="Filtrar donantes por tipo"
            className="text-xs border border-line rounded-md px-3 py-1.5 bg-surface text-ink-900 cursor-pointer"
          >
            <option value="all">Todos los tipos ({DONOR_PORTFOLIO.length})</option>
            {donorTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                <th className="py-3 px-5">Donante / fuente objetivo</th>
                <th className="py-3 px-3">Tipo</th>
                <th className="py-3 px-3 text-right">2027</th>
                <th className="py-3 px-3 text-right">2028</th>
                <th className="py-3 px-3 text-right">2029</th>
                <th className="py-3 px-3 text-right">Total</th>
                <th className="py-3 px-3 text-right">% Trienio</th>
                <th className="py-3 px-5">Vía prevista y elegibilidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[13px]">
              {filteredDonors.map((d) => (
                <tr key={d.id} className="hover:bg-sand-50/70 transition-colors">
                  <td className="py-3 px-5 font-medium text-navy-900">{d.name}</td>
                  <td className="py-3 px-3 text-xs text-ink-600">{d.type}</td>
                  <td className={`py-3 px-3 text-right font-mono tabular-nums ${yearFilter === '2027' ? 'bg-petrol-100/40 font-semibold' : ''}`}>{formatUsd(d.y2027)}</td>
                  <td className={`py-3 px-3 text-right font-mono tabular-nums ${yearFilter === '2028' ? 'bg-petrol-100/40 font-semibold' : ''}`}>{formatUsd(d.y2028)}</td>
                  <td className={`py-3 px-3 text-right font-mono tabular-nums ${yearFilter === '2029' ? 'bg-petrol-100/40 font-semibold' : ''}`}>{formatUsd(d.y2029)}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-navy-900">{formatUsd(d.total)}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-petrol-700">{d.sharePercent.toFixed(1)}%</td>
                  <td className="py-3 px-5 text-xs text-ink-500 max-w-[260px]">
                    <p>{d.rationale}</p>
                    <p className="text-ink-400 mt-0.5">{d.eligibilityNote}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Embudo interactivo de donantes (8 etapas) */}
      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
        <div className="mb-4">
          <h2 className="font-serif text-lg font-semibold text-navy-900">
            Embudo interactivo de adquisición, conversión y retención (8 etapas)
          </h2>
          <p className="text-xs text-ink-500 mt-0.5">
            Seleccione una etapa para revisar su objetivo operativo y criterio de seguimiento.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {DONOR_FUNNEL_STAGES.map((stage, idx) => {
            const isSelected = idx === activeFunnelIdx;
            // Embudo visual sutil mediante opacidad/tonalidad sin cápsulas
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveFunnelIdx(idx)}
                className={`p-3 rounded-md border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-sand-50 border-sand-200 text-ink-900 hover:border-petrol-500'
                }`}
              >
                <span className={`font-mono text-[11px] tabular-nums block ${isSelected ? 'text-white/75' : 'text-petrol-700'}`}>
                  Paso {stage.step}
                </span>
                <span className="text-xs font-semibold block mt-1 leading-tight">{stage.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 bg-sand-50 border border-sand-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-navy-900">
              Etapa {activeStage.step}: {activeStage.name}
            </p>
            <p className="text-sm text-ink-700 mt-1">{activeStage.detail}</p>
          </div>
          <div className="text-xs text-petrol-700 font-medium sm:text-right shrink-0 max-w-[240px]">
            {activeStage.metricNote}
          </div>
        </div>
      </section>

      {/* Programa Amigos de la Continuidad + Campañas */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-4 bg-surface border border-line rounded-md p-5 print-break-avoid space-y-4">
          <div>
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Amigos de la Continuidad
            </h2>
            <p className="text-xs text-ink-500 mt-1">
              Programa de donantes individuales recurrentes (prom. implícito ~20 USD/mes).
            </p>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                <th className="py-2 px-3">Nivel</th>
                <th className="py-2 px-3 text-right">Mensual</th>
                <th className="py-2 px-3 text-right">Anual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {INDIVIDUAL_TIERS.map((t) => (
                <tr key={t.tier}>
                  <td className="py-2.5 px-3 font-medium text-navy-900">{t.tier}</td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">{formatUsd(t.monthlyUsd)}</td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums text-ink-600">{formatUsd(t.annualUsd)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pt-3 border-t border-line text-xs space-y-1.5 text-ink-700">
            <p className="font-semibold text-navy-900">Metas de donantes activos promedio:</p>
            {FUNDRAISING_ANNUAL_TARGETS.map((a) => (
              <div key={a.year} className="flex justify-between font-mono tabular-nums">
                <span>{a.year}</span>
                <span>{a.activeIndividualDonors} donantes · {formatUsd(a.individuals)}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-ink-500 pt-2 border-t border-line leading-snug">
            No se asociará una cantidad específica con un resultado individual (p. ej., garantizar la educación de un niño) sin un cálculo de costos unitarios comprobable.
          </p>
        </div>

        <div className="xl:col-span-8 bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-5 py-4 border-b border-line flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Calendario de campañas específicas ({yearFilter === 'all' ? '2027–2029' : yearFilter})
            </h2>
            <span className="font-mono text-xs text-navy-900 font-semibold tabular-nums">
              Subtotal: {formatUsd(filteredCampaigns.reduce((s, c) => s + c.targetUsd, 0))}
            </span>
          </div>
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                  <th className="py-2.5 px-4">Año</th>
                  <th className="py-2.5 px-3">Campaña</th>
                  <th className="py-2.5 px-3">Periodo</th>
                  <th className="py-2.5 px-3">Público objetivo</th>
                  <th className="py-2.5 px-4 text-right">Meta USD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs">
                {filteredCampaigns.map((c) => (
                  <tr key={c.id} className="hover:bg-sand-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono tabular-nums text-petrol-700 font-medium">{c.year}</td>
                    <td className="py-3 px-3">
                      <p className="font-semibold text-navy-900">{c.name}</p>
                      <p className="text-ink-500 mt-0.5">{c.message}</p>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-ink-700">{c.period}</td>
                    <td className="py-3 px-3 text-ink-600">{c.audience}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-navy-900 whitespace-nowrap">
                      {formatUsd(c.targetUsd)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Calendario mensual 2027 */}
      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
        <div className="mb-4">
          <h2 className="font-serif text-lg font-semibold text-navy-900">
            Calendario mensual de metas 2027 (Plan PF, Sec. 8 y 10.2)
          </h2>
          <p className="text-xs text-ink-500 mt-0.5">
            Total proyectado 2027: 420,000 USD. Todos los meses muestran “Por registrar” en ingresos reales.
          </p>
        </div>
        <div className="h-[220px] w-full mb-5">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DONOR_CALENDAR_2027} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#556372', fontSize: 11 }} axisLine={{ stroke: '#dce2e8' }} tickLine={false} />
              <YAxis tick={{ fill: '#556372', fontSize: 11 }} tickFormatter={(v) => `$${v / 1000}k`} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(v) => [formatUsd(Number(v ?? 0)), 'Meta mensual (Por registrar real)']}
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #dce2e8', borderRadius: '6px', fontSize: '12px' }}
              />
              <Bar dataKey="target2027" fill="#1b5e75" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[700px] text-xs">
            <thead>
              <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                <th className="py-2.5 px-4">Mes</th>
                <th className="py-2.5 px-3 text-right">Meta 2027</th>
                <th className="py-2.5 px-3">Ingreso real</th>
                <th className="py-2.5 px-3">Grandes donantes</th>
                <th className="py-2.5 px-4">Donantes individuales y campañas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {DONOR_CALENDAR_2027.map((m) => (
                <tr key={m.month} className="hover:bg-sand-50/70">
                  <td className="py-2.5 px-4 font-medium text-navy-900">{m.month}</td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums font-medium">{formatUsd(m.target2027)}</td>
                  <td className="py-2.5 px-3 text-ink-400">Por registrar</td>
                  <td className="py-2.5 px-3 text-ink-700">{m.major}</td>
                  <td className="py-2.5 px-4 text-ink-700">{m.individual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
