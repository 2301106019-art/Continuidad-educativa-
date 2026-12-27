import { useState } from 'react';
import {
  PRIORITIZATION_CRITERIA,
  PRE_INTERVENTION_CHECKS,
  PROJECT_PROFILE,
} from '../../data/projectCore';
import { SectionHeader } from '../shared/SectionHeader';

interface PopulationModuleProps {
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

export function PopulationModule({ onOpenInfo }: PopulationModuleProps) {
  const [activeCriterion, setActiveCriterion] = useState<number>(1);
  const current =
    PRIORITIZATION_CRITERIA.find((c) => c.order === activeCriterion) ??
    PRIORITIZATION_CRITERIA[0];

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 04 · Focalización y equidad"
        title="Población objetivo y criterios de priorización"
        description="Criterios transparentes, no discriminatorios y revisables establecidos en ABP 2 para priorizar a niñas y niños palestinos de 5 a 11 años sin basarse únicamente en el orden de llegada."
        dataClasses={['B']}
        source="ABP 2, Secciones 1.4, 1.5 y 5.4 (p.4, p.36)"
        period="Aplicable a partir de la línea base (T1 2027)"
        onOpenInfo={() =>
          onOpenInfo(
            'Ausencia deliberada de desagregación demográfica o geográfica',
            <div className="space-y-3">
              <p>
                Los documentos fuente no publican ni estiman una distribución porcentual por sexo, edad exacta (año por
                año), tipo de discapacidad ni gobernación dentro del grupo objetivo de 5 a 11 años.
              </p>
              <p>
                Por rigor metodológico, este dashboard <strong>no inventa</strong> gráficas demográficas ni mapas de
                beneficiarios. La desagregación se recopilará en la línea base únicamente cuando sea segura, necesaria y
                proporcional.
              </p>
            </div>,
          )
        }
      />

      {/* Perfil de población objetivo sin gráficos inventados */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-ink-500 font-medium">Rango de edad focalizado</p>
          <p className="font-serif text-2xl font-semibold text-navy-900 mt-1.5">5 a 11 años</p>
          <p className="text-xs text-ink-500 mt-2">
            Niñas y niños palestinos con interrupciones educativas y barreras de acceso documentadas.
          </p>
        </div>
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-ink-500 font-medium">Distribución demográfica interna</p>
          <p className="font-serif text-2xl font-semibold text-ink-700 mt-1.5">Pendiente de levantamiento</p>
          <p className="text-xs text-ink-500 mt-2">
            Desagregación por sexo, desplazamiento y discapacidad prevista solo en T1 si es segura y proporcional.
          </p>
        </div>
        <div className="bg-surface border border-line rounded-md p-5">
          <p className="text-xs text-ink-500 font-medium">Distribución geográfica exacta</p>
          <p className="font-serif text-2xl font-semibold text-ink-700 mt-1.5">Sin localidades fijadas</p>
          <p className="text-xs text-ink-500 mt-2">
            Sujeta a diagnóstico operativo local, capacidad de aliados y verificación de seguridad.
          </p>
        </div>
      </section>

      {/* Matriz interactiva de los 5 criterios */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-surface border border-line rounded-md divide-y divide-line overflow-hidden">
          <div className="px-5 py-3.5 bg-sand-50 border-b border-line">
            <h2 className="text-xs font-semibold text-navy-900">
              Criterios de selección (ABP 2, Sec. 1.4)
            </h2>
          </div>
          {PRIORITIZATION_CRITERIA.map((item) => {
            const isActive = item.order === current.order;
            return (
              <button
                key={item.order}
                type="button"
                onClick={() => setActiveCriterion(item.order)}
                className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                  isActive ? 'bg-navy-900 text-white' : 'hover:bg-sand-50 text-ink-900'
                }`}
              >
                <span className={`font-mono text-[11px] tabular-nums ${isActive ? 'text-white/75' : 'text-petrol-700'}`}>
                  Criterio 0{item.order}
                </span>
                <p className="text-[13px] font-semibold mt-1 leading-snug">{item.title}</p>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-7 bg-surface border border-line rounded-md p-6 space-y-5 print-break-avoid">
          <div className="pb-4 border-b border-line">
            <p className="font-mono text-xs text-petrol-700 tabular-nums">Criterio 0{current.order} de 05</p>
            <h3 className="font-serif text-2xl font-semibold text-navy-900 mt-1">{current.title}</h3>
          </div>
          <p className="text-sm leading-relaxed text-ink-700">{current.detail}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-line text-[13px]">
            <div>
              <h4 className="text-xs font-semibold text-navy-900 mb-1.5">Medio de verificación</h4>
              <p className="text-ink-700 leading-relaxed">{current.verification}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-navy-900 mb-1.5">Información mínima requerida</h4>
              <p className="text-ink-700 leading-relaxed">{current.dataNeeded}</p>
            </div>
          </div>
          <div className="bg-sand-50 border border-sand-200 rounded-md p-4 text-xs text-ink-700 leading-relaxed">
            <strong className="text-navy-900">Minimización de datos:</strong> la información personal se limitará
            estrictamente a lo necesario para orientar el servicio, proteger a la niñez y dar seguimiento seguro.
          </div>
        </article>
      </section>

      {/* Principio de no discriminación y verificaciones previas */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-line rounded-md p-6 print-break-avoid">
          <h2 className="font-serif text-lg font-semibold text-navy-900 mb-3">
            Principio de no discriminación y selección ética
          </h2>
          <p className="text-sm leading-relaxed text-ink-700 mb-4">
            La selección de participantes debe ser <strong>transparente, no discriminatoria y revisable</strong>, y no
            debe basarse únicamente en el orden de llegada. Los valores institucionales que rigen la priorización son:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {PROJECT_PROFILE.institutionalValues.slice(0, 4).map((v) => (
              <div key={v.value} className="bg-sand-50 border border-sand-200 rounded-md p-3">
                <p className="font-semibold text-navy-900">{v.value}</p>
                <p className="text-ink-600 mt-1 leading-snug">{v.application}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-line rounded-md p-6 print-break-avoid">
          <h2 className="font-serif text-lg font-semibold text-navy-900 mb-3">
            Comprobaciones obligatorias antes de intervenir en una localidad
          </h2>
          <p className="text-xs text-ink-500 mb-4">
            La información general del contexto no sustituye un diagnóstico operativo actualizado (ABP 2, Sec. 1.5):
          </p>
          <ol className="space-y-2.5 text-[13px] text-ink-700 list-decimal pl-5">
            {PRE_INTERVENTION_CHECKS.map((check) => (
              <li key={check} className="leading-snug">{check}</li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
