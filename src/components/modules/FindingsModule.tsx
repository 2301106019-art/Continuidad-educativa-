import { ArrowRight } from 'lucide-react';
import { EXECUTIVE_FINDINGS, INCONSISTENCIES_REGISTRY } from '../../data/governanceData';
import type { ModuleId } from '../../data/types';
import { SectionHeader } from '../shared/SectionHeader';

interface FindingsModuleProps {
  onNavigate: (id: ModuleId) => void;
}

export function FindingsModule({ onNavigate }: FindingsModuleProps) {
  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 13 · Síntesis ejecutiva para toma de decisiones"
        title="Hallazgos, brechas y recomendaciones"
        description="Síntesis estructurada que diferencia explícitamente entre hallazgos documentados en las fuentes, brechas de información, interpretaciones analíticas, decisiones pendientes y recomendaciones para financiadores y aliados."
        dataClasses={['A', 'B', 'D']}
        source="Integración analítica ABP 2 y Plan PF 2027–2029"
        period="Revisión académica previa al Año 1 (2027)"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
          <p className="text-xs font-medium text-petrol-700 mb-1">Evidencia comprobada (Tipos A y B)</p>
          <h2 className="font-serif text-xl font-semibold text-navy-900 mb-4">
            Principales hallazgos documentados
          </h2>
          <ul className="space-y-3 text-[13px] text-ink-700 list-disc pl-5 leading-relaxed">
            {EXECUTIVE_FINDINGS.documentedFindings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
          <p className="text-xs font-medium text-alert-high mb-1">Vacíos por cubrir antes de operar</p>
          <h2 className="font-serif text-xl font-semibold text-navy-900 mb-4">
            Brechas de información y línea base
          </h2>
          <ul className="space-y-3 text-[13px] text-ink-700 list-disc pl-5 leading-relaxed">
            {EXECUTIVE_FINDINGS.informationGaps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
        <p className="text-xs font-medium text-navy-900 mb-1">Prioridades operativas Año 1</p>
        <h2 className="font-serif text-xl font-semibold text-navy-900 mb-4">
          Necesidades prioritarias y condiciones previas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px] text-ink-700">
          {EXECUTIVE_FINDINGS.priorityNeeds.map((need, idx) => (
            <div key={need} className="bg-sand-50 border border-sand-200 rounded-md p-4">
              <span className="font-mono text-xs text-petrol-700 font-semibold block mb-1">Prioridad 0{idx + 1}</span>
              <p className="leading-snug">{need}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <section className="bg-surface border border-line rounded-md p-6 print-break-avoid">
          <p className="text-xs font-medium text-alert-moderate mb-1">Interpretaciones y decisiones pendientes</p>
          <h2 className="font-serif text-xl font-semibold text-navy-900 mb-4">
            Decisiones que dependen de información adicional
          </h2>
          <ul className="space-y-3 text-[13px] text-ink-700 list-disc pl-5 leading-relaxed">
            {EXECUTIVE_FINDINGS.interpretationsAndDecisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="bg-navy-900 text-white rounded-md p-6 flex flex-col justify-between print-break-avoid">
          <div>
            <p className="text-xs font-medium text-white/70 mb-1">Recomendaciones estratégicas</p>
            <h2 className="font-serif text-xl font-semibold text-white mb-4">
              Para financiadores, aliados y gobernanza
            </h2>
            <ul className="space-y-3 text-[13px] text-white/90 list-disc pl-5 leading-relaxed">
              {EXECUTIVE_FINDINGS.recommendations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs">
            <span className="text-white/75">
              {INCONSISTENCIES_REGISTRY.length} diferencias documentales esperan revisión humana.
            </span>
            <button
              type="button"
              onClick={() => onNavigate('calidad')}
              className="inline-flex items-center gap-1 text-white font-medium hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Abrir registro</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
