import { useState } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
} from 'recharts';
import { ArrowDown, ArrowUp } from 'lucide-react';
import {
  PROJECT_PROFILE,
  CAUSAL_RELATIONS,
  PROBLEM_TREE_EFFECTS,
  SOLUTION_MEANS,
  SOLUTION_MATRIX,
} from '../../data/projectCore';
import { SectionHeader } from '../shared/SectionHeader';

interface DiagnosticModuleProps {
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

export function DiagnosticModule({ onOpenInfo }: DiagnosticModuleProps) {
  const [treeView, setTreeView] = useState<'problemas' | 'soluciones'>('problemas');
  const [selectedCauseId, setSelectedCauseId] = useState<string>(CAUSAL_RELATIONS[0].id);

  const selectedCause =
    CAUSAL_RELATIONS.find((c) => c.id === selectedCauseId) ?? CAUSAL_RELATIONS[0];

  const scatterData = SOLUTION_MATRIX.map((s) => ({
    x: s.effort,
    y: s.impact,
    z: 180,
    name: s.solution,
    decision: s.decision,
    rationale: s.rationale,
  }));

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 03 · Diagnóstico causal y priorización"
        title="Árbol de problemas y árbol de soluciones"
        description="Estructura causal interactiva de la interrupción educativa en la Franja de Gaza, transformación en objetivos estratégicos y matriz de priorización por impacto y esfuerzo."
        dataClasses={['B']}
        source="ABP 2, Secciones 1.1–1.3 y 2.1–2.2 (p.2–6)"
        period="Diagnóstico base de planeación"
        onOpenInfo={() =>
          onOpenInfo(
            'Alcance del árbol causal y puntuaciones',
            <div className="space-y-3">
              <p>
                El árbol causal organiza relaciones plausibles identificadas en el diagnóstico; no implica que todas las
                causas y efectos se presenten con la misma intensidad en cada comunidad.
              </p>
              <p>
                En la matriz de impacto y esfuerzo (escala 1 a 5), 5 en impacto significa una contribución potencial muy
                alta al objetivo y 5 en esfuerzo significa mayor complejidad, recursos o dependencia externa. Estas
                puntuaciones son una <strong>hipótesis de planeación</strong> sujeta a validación con información local.
              </p>
            </div>,
          )
        }
        rightSlot={
          <div className="flex items-center gap-1 p-0.5 bg-sand-100 rounded-md border border-line no-print">
            <button
              type="button"
              onClick={() => setTreeView('problemas')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                treeView === 'problemas' ? 'bg-navy-900 text-white' : 'text-ink-700 hover:text-navy-900'
              }`}
            >
              Árbol de problemas
            </button>
            <button
              type="button"
              onClick={() => setTreeView('soluciones')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                treeView === 'soluciones' ? 'bg-navy-900 text-white' : 'text-ink-700 hover:text-navy-900'
              }`}
            >
              Árbol de soluciones
            </button>
          </div>
        }
      />

      {treeView === 'problemas' ? (
        <section className="space-y-6">
          {/* Diagrama estructural: Efectos -> Problema Central -> Causas */}
          <div className="bg-surface border border-line rounded-md p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold text-navy-900">
                Representación causal interactiva
              </h2>
              <span className="text-xs text-ink-500">Seleccione cualquier causa inferior para ver su explicación</span>
            </div>

            {/* Efectos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-alert-critical-bg/60 border border-alert-critical/20 rounded-md p-4">
                <p className="text-xs font-semibold text-alert-critical mb-2">Efectos directos</p>
                <ul className="space-y-1.5 text-[13px] text-ink-700 list-disc pl-4">
                  {PROBLEM_TREE_EFFECTS.direct.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-alert-high-bg/70 border border-alert-high/20 rounded-md p-4">
                <p className="text-xs font-semibold text-alert-high mb-2">Efectos a largo plazo</p>
                <ul className="space-y-1.5 text-[13px] text-ink-700 list-disc pl-4">
                  {PROBLEM_TREE_EFFECTS.longTerm.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex justify-center text-ink-400" aria-hidden="true">
              <ArrowUp className="w-5 h-5" />
            </div>

            {/* Problema central */}
            <div className="bg-navy-900 text-white rounded-md p-5 text-center max-w-4xl mx-auto">
              <p className="text-[11px] text-white/70 font-medium mb-1">Problema central (ABP 2, Sec. 1.1)</p>
              <p className="font-serif text-lg lg:text-xl leading-snug">
                {PROJECT_PROFILE.centralProblem}
              </p>
            </div>

            <div className="flex justify-center text-ink-400" aria-hidden="true">
              <ArrowUp className="w-5 h-5" />
            </div>

            {/* Causas seleccionables */}
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {CAUSAL_RELATIONS.map((rel) => {
                  const isActive = rel.id === selectedCause.id;
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setSelectedCauseId(rel.id)}
                      className={`text-left p-4 rounded-md border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-petrol-100 border-petrol-600 text-navy-900'
                          : 'bg-sand-50 border-sand-200 text-ink-900 hover:border-petrol-500'
                      }`}
                    >
                      <span className="text-[11px] font-medium text-petrol-700">
                        {rel.category === 'estructural' ? 'Causa estructural / contextual' : 'Causa directa'}
                      </span>
                      <p className="text-[13px] font-semibold mt-1 leading-snug">{rel.cause}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Panel de detalle de la causa seleccionada */}
          <div className="bg-surface border border-line rounded-md p-6 print-break-avoid">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-line">
              <div>
                <p className="text-xs text-petrol-700 font-medium">
                  {selectedCause.category === 'estructural' ? 'Causa estructural / contextual' : 'Causa directa'} · {selectedCause.sourceRef}
                </p>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mt-1">
                  {selectedCause.cause}
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5 text-[13px]">
              <div>
                <h4 className="text-xs font-semibold text-ink-500 mb-1.5">Cómo contribuye al problema</h4>
                <p className="text-ink-900 leading-relaxed">{selectedCause.contribution}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-ink-500 mb-1.5">Consecuencia observable</h4>
                <p className="text-ink-900 leading-relaxed">{selectedCause.observableConsequence}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-alert-low mb-1.5">Respuesta / solución vinculada</h4>
                <p className="text-ink-900 leading-relaxed">{selectedCause.solutionLink}</p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          {/* Árbol de soluciones */}
          <div className="bg-surface border border-line rounded-md p-6 space-y-5">
            <div className="bg-alert-low-bg border border-alert-low/25 rounded-md p-5 max-w-4xl mx-auto text-center">
              <p className="text-[11px] font-medium text-alert-low mb-1">Impacto al que se contribuye</p>
              <p className="font-serif text-lg lg:text-xl text-navy-900">
                Mayor continuidad del derecho a la educación de la niñez palestina afectada por el conflicto.
              </p>
            </div>

            <div className="flex justify-center text-ink-400" aria-hidden="true">
              <ArrowDown className="w-5 h-5" />
            </div>

            <div className="bg-sand-100 border border-sand-200 rounded-md p-5 max-w-4xl mx-auto text-center">
              <p className="text-[11px] font-medium text-ink-500 mb-1">Resultados esperados</p>
              <p className="text-sm font-medium text-navy-900">
                Mayor acceso a oportunidades educativas adecuadas, progreso documentado en habilidades básicas y seguimiento de la participación educativa.
              </p>
            </div>

            <div className="flex justify-center text-ink-400" aria-hidden="true">
              <ArrowDown className="w-5 h-5" />
            </div>

            <div className="bg-navy-900 text-white rounded-md p-5 max-w-4xl mx-auto text-center">
              <p className="text-[11px] text-white/70 font-medium mb-1">Objetivo central</p>
              <p className="font-serif text-lg">
                Mejorar la identificación, vinculación y continuidad educativa de niñas y niños de 5 a 11 años que enfrentan barreras de acceso.
              </p>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-navy-900 mb-3">Medios o soluciones identificadas (ABP 2, Figura 2, p.5)</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SOLUTION_MEANS.map((mean, i) => (
                  <div key={mean} className="bg-sand-50 border border-sand-200 rounded-md p-3.5 text-[13px] text-ink-700">
                    <span className="font-mono text-[11px] text-petrol-700 font-semibold block mb-1">
                      Medio 0{i + 1}
                    </span>
                    <span className="leading-snug">{mean}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Matriz de priorización impacto vs esfuerzo */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-5 bg-surface border border-line rounded-md p-6 print-break-avoid">
          <h2 className="font-serif text-lg font-semibold text-navy-900">
            Matriz de impacto vs. esfuerzo (1–5)
          </h2>
          <p className="text-xs text-ink-500 mt-1 mb-4">
            Tipo B · Hipótesis de planeación (ABP 2, Tabla 2.2, p.6). Mayor impacto y menor esfuerzo indican prioridad inmediata.
          </p>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 16, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ed" />
                <ReferenceArea x1={1} x2={3.5} y1={3.5} y2={5.5} fill="#eaf3f1" fillOpacity={0.6} />
                <XAxis
                  type="number"
                  dataKey="x"
                  domain={[1, 5.5]}
                  ticks={[1, 2, 3, 4, 5]}
                  name="Esfuerzo"
                  label={{ value: 'Esfuerzo / complejidad (1–5)', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#556372' }}
                  tick={{ fill: '#556372', fontSize: 11 }}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  domain={[3, 5.5]}
                  ticks={[3, 4, 5]}
                  name="Impacto"
                  label={{ value: 'Impacto (1–5)', angle: -90, position: 'insideLeft', fontSize: 11, fill: '#556372' }}
                  tick={{ fill: '#556372', fontSize: 11 }}
                />
                <ZAxis type="number" dataKey="z" range={[110, 140]} />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ payload }) => {
                    if (!payload || !payload.length) return null;
                    const p = payload[0].payload;
                    return (
                      <div className="bg-surface border border-line rounded-md p-3 text-xs max-w-[260px]">
                        <p className="font-semibold text-navy-900">{p.name}</p>
                        <p className="text-ink-500 mt-1">Impacto: {p.y}/5 · Esfuerzo: {p.x}/5</p>
                        <p className="text-petrol-700 font-medium mt-1">{p.decision}</p>
                      </div>
                    );
                  }}
                />
                <Scatter data={scatterData} fill="#0e2a47" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-ink-500 mt-2">
            Área sombreada: soluciones de alto impacto y esfuerzo bajo–moderado (prioridad inmediata del Año 1).
          </p>
        </div>

        <div className="xl:col-span-7 bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Decisión de priorización por solución
            </h2>
          </div>
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                  <th className="py-2.5 px-4">Solución</th>
                  <th className="py-2.5 px-3 text-center whitespace-nowrap">Impacto</th>
                  <th className="py-2.5 px-3 text-center whitespace-nowrap">Esfuerzo</th>
                  <th className="py-2.5 px-4">Decisión</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[13px]">
                {SOLUTION_MATRIX.map((row) => (
                  <tr key={row.id} className="hover:bg-sand-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <p className="font-medium text-ink-900">{row.solution}</p>
                      <p className="text-xs text-ink-500 mt-0.5">{row.rationale}</p>
                    </td>
                    <td className="py-3 px-3 text-center font-mono tabular-nums font-semibold text-navy-900">{row.impact}</td>
                    <td className="py-3 px-3 text-center font-mono tabular-nums text-ink-700">{row.effort}</td>
                    <td className="py-3 px-4 text-xs font-medium text-petrol-700">{row.decision}</td>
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
