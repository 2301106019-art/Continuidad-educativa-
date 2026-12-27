import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  TOC_CHAIN,
  TOC_ASSUMPTIONS,
  INTERVENTION_PROCESS_STEPS,
  STRATEGIC_OBJECTIVES,
  YEAR1_PORTFOLIO,
} from '../../data/projectCore';
import { SectionHeader } from '../shared/SectionHeader';

interface TheoryOfChangeModuleProps {
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

export function TheoryOfChangeModule({ onOpenInfo }: TheoryOfChangeModuleProps) {
  const [activeStageId, setActiveStageId] = useState<string>(TOC_CHAIN[0].id);
  const [objFilter, setObjFilter] = useState<'all' | 'externo' | 'interno'>('all');

  const activeStage = TOC_CHAIN.find((s) => s.id === activeStageId) ?? TOC_CHAIN[0];
  const filteredObjectives = STRATEGIC_OBJECTIVES.filter((o) =>
    objFilter === 'all' ? true : o.type === objFilter,
  );

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 06 · Lógica estratégica de intervención"
        title="Teoría del cambio y modelo de intervención"
        description="Relación entre insumos, actividades, productos, resultados y contribución al impacto, junto con los objetivos estratégicos externos (OE1–OE5), internos (OI1–OI5) y los supuestos críticos de operación."
        dataClasses={['B']}
        source="ABP 2, Secciones 2.3, 3.1–3.5 y 3.7 (p.7–17)"
        period="Horizonte 2027–2029"
        onOpenInfo={() =>
          onOpenInfo(
            'Límites de atribución en la Teoría del Cambio',
            <p>
              La teoría del cambio establece una <strong>contribución plausible</strong>, no una garantía causal
              absoluta. Si los supuestos mínimos (seguridad, disponibilidad de servicios aliados, participación
              voluntaria, llegada segura de materiales, personal competente y gestión segura de datos) dejan de
              cumplirse, Continuidad Educativa deberá ajustar, suspender o canalizar el componente afectado.
            </p>,
          )
        }
      />

      {/* Proceso de intervención de 7 pasos */}
      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
        <h2 className="font-serif text-xl font-semibold text-navy-900 mb-1">
          Flujo operativo del modelo de acompañamiento
        </h2>
        <p className="text-xs text-ink-500 mb-5">
          Identificación → evaluación → mapeo de servicios → análisis de brechas → vinculación → apoyo complementario documentado → seguimiento y evaluación.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {INTERVENTION_PROCESS_STEPS.map((st, idx) => (
            <div key={st.step} className="bg-sand-50 border border-sand-200 rounded-md p-3.5">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[11px] font-semibold text-petrol-700">0{st.step}</span>
                {idx < INTERVENTION_PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-ink-400 hidden lg:inline" aria-hidden="true" />
                )}
              </div>
              <p className="text-[13px] font-semibold text-navy-900 leading-snug">{st.label}</p>
              <p className="text-xs text-ink-500 mt-1.5 leading-snug">{st.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cadena de resultados interactiva */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-serif text-xl font-semibold text-navy-900">
            Cadena de resultados interactiva
          </h2>
          <span className="text-xs text-ink-500">Seleccione una etapa para explorar su evidencia y vínculos estratégicos</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {TOC_CHAIN.map((stage) => {
            const isSelected = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-surface border-line text-ink-900 hover:bg-sand-50'
                }`}
              >
                <p className="text-xs font-semibold leading-snug">{stage.level}</p>
                <p className={`text-[11px] mt-1 font-mono ${isSelected ? 'text-white/75' : 'text-petrol-700'}`}>
                  {stage.strategicLinks.join(', ')}
                </p>
              </button>
            );
          })}
        </div>

        <div className="bg-surface border border-line rounded-md p-6 grid grid-cols-1 md:grid-cols-3 gap-6 print-break-avoid">
          <div className="md:col-span-2">
            <p className="text-xs font-medium text-petrol-700 mb-1">Etapa seleccionada</p>
            <h3 className="font-serif text-2xl font-semibold text-navy-900">{activeStage.level}</h3>
            <p className="text-sm leading-relaxed text-ink-700 mt-2.5">{activeStage.description}</p>
            <p className="text-xs text-ink-500 mt-4 pt-3 border-t border-line">
              <strong className="text-navy-900">Ejemplo de evidencia verificable:</strong>{' '}
              {activeStage.evidenceExample}
            </p>
          </div>
          <div className="bg-sand-50 border border-sand-200 rounded-md p-4">
            <h4 className="text-xs font-semibold text-navy-900 mb-2">Objetivos estratégicos vinculados</h4>
            <ul className="space-y-2 text-xs text-ink-700">
              {activeStage.strategicLinks.map((code) => {
                const obj = STRATEGIC_OBJECTIVES.find((o) => o.code === code);
                if (!obj) return null;
                return (
                  <li key={code} className="leading-snug">
                    <span className="font-mono font-semibold text-navy-900">{code}:</span> {obj.objective}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Supuestos y portafolio Año 1 */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-surface border border-line rounded-md p-6 print-break-avoid">
          <h2 className="font-serif text-lg font-semibold text-navy-900 mb-3">
            Supuestos críticos de la Teoría del Cambio
          </h2>
          <p className="text-xs text-ink-500 mb-4">
            Si alguno de estos supuestos deja de cumplirse, se activa la revisión o suspensión del componente afectado:
          </p>
          <ol className="space-y-2.5 text-[13px] text-ink-700 list-decimal pl-5">
            {TOC_ASSUMPTIONS.map((item) => (
              <li key={item} className="leading-snug">{item}</li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5 bg-surface border border-line rounded-md p-6 print-break-avoid">
          <h2 className="font-serif text-lg font-semibold text-navy-900 mb-3">
            Decisión de portafolio (Año 1)
          </h2>
          <div className="divide-y divide-line">
            {YEAR1_PORTFOLIO.map((c) => (
              <div key={c.num} className="py-3 first:pt-0 last:pb-0">
                <p className="text-[13px] font-semibold text-navy-900">
                  <span className="font-mono text-petrol-700 mr-2">{c.num}.</span>
                  {c.name}
                </p>
                <p className="text-xs text-ink-500 mt-1 leading-snug">{c.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objetivos estratégicos externos e internos */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Objetivos estratégicos externos e internos
            </h2>
            <p className="text-xs text-ink-500 mt-0.5">ABP 2, Secciones 3.3 y 3.5</p>
          </div>
          <div className="flex items-center gap-1 p-0.5 bg-sand-100 rounded-md border border-line">
            {[
              { id: 'all', label: 'Todos (10)' },
              { id: 'externo', label: 'Externos OE (5)' },
              { id: 'interno', label: 'Internos OI (5)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setObjFilter(opt.id as 'all' | 'externo' | 'interno')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  objFilter === opt.id ? 'bg-navy-900 text-white' : 'text-ink-700 hover:text-navy-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-sand-50 border-b border-line text-xs font-semibold text-ink-700">
                <th className="py-3 px-5 whitespace-nowrap">Código</th>
                <th className="py-3 px-4 whitespace-nowrap">Ámbito</th>
                <th className="py-3 px-4">Objetivo estratégico</th>
                <th className="py-3 px-5">Resultado esperado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[13px]">
              {filteredObjectives.map((obj) => (
                <tr key={obj.code} className="hover:bg-sand-50/70 transition-colors">
                  <td className="py-3 px-5 font-mono font-semibold text-navy-900 whitespace-nowrap">{obj.code}</td>
                  <td className="py-3 px-4 text-xs text-petrol-700 whitespace-nowrap">
                    {obj.type === 'externo' ? 'Externo' : 'Interno'}
                  </td>
                  <td className="py-3 px-4 text-ink-900">{obj.objective}</td>
                  <td className="py-3 px-5 text-ink-600">{obj.expectedResult}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
