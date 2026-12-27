import { useState } from 'react';
import { Download } from 'lucide-react';
import { INCONSISTENCIES_REGISTRY } from '../../data/governanceData';
import { DATA_CLASS_DEFINITIONS } from '../../data/projectCore';
import type { DataClassCode } from '../../data/types';
import { SectionHeader } from '../shared/SectionHeader';
import { exportToCsv } from '../../utils/exportCsv';

const DATA_CLASS_ORDER: DataClassCode[] = ['A', 'B', 'C', 'D', 'E', 'F'];

export function QualityModule() {
  const [severityFilter, setSeverityFilter] = useState<'all' | 'Alta' | 'Media' | 'Baja'>('all');

  const filtered = INCONSISTENCIES_REGISTRY.filter((i) =>
    severityFilter === 'all' ? true : i.severity === severityFilter,
  );

  const handleExport = () => {
    exportToCsv(
      'continuidad_educativa_registro_inconsistencias',
      [
        { key: 'id', label: 'ID' },
        { key: 'topic', label: 'Tema' },
        { key: 'severity', label: 'Relevancia' },
        { key: 'sourceA', label: 'Documento A' },
        { key: 'valueA', label: 'Dato en Documento A' },
        { key: 'sourceB', label: 'Documento B' },
        { key: 'valueB', label: 'Dato en Documento B' },
        { key: 'analyticalImpact', label: 'Impacto analítico' },
        { key: 'reviewAction', label: 'Acción recomendada de revisión' },
      ],
      INCONSISTENCIES_REGISTRY,
    );
  };

  const severityClass = (sev: string) => {
    if (sev === 'Alta') return 'text-alert-critical font-semibold';
    if (sev === 'Media') return 'text-alert-high font-semibold';
    return 'text-alert-moderate font-semibold';
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 14 · Auditoría documental y trazabilidad"
        title="Metodología, calidad de datos e inconsistencias"
        description="Clasificación oficial de los seis tipos de datos (A–F), reglas de no mezcla y registro completo de inconsistencias detectadas entre ABP 2 y el Plan de Procuración de Fondos 2027–2029, sin corregir unilateralmente ninguna cifra."
        dataClasses={['A', 'B', 'C', 'D', 'E', 'F']}
        source="Auditoría cruzada ABP 2 (59 págs.) vs. Plan PF (12 págs.)"
        period="Revisión de integridad documental"
        rightSlot={
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-700 bg-surface border border-line rounded-md hover:bg-sand-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exportar registro CSV</span>
          </button>
        }
      />

      {/* Clasificación A–F */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-navy-900">
          Taxonomía de clasificación de datos (A–F)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DATA_CLASS_ORDER.map((code) => {
            const def = DATA_CLASS_DEFINITIONS[code];
            return (
              <div key={code} className="bg-surface border border-line rounded-md p-5 print-break-avoid">
                <p className={`text-xs font-semibold ${def.textColorClass}`}>{def.label}</p>
                <p className="text-[13px] text-ink-700 leading-relaxed mt-2">{def.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reglas de integridad aplicadas */}
      <section className="bg-sand-100 border border-sand-200 rounded-md p-6 print-break-avoid">
        <h2 className="font-serif text-lg font-semibold text-navy-900 mb-3">
          Reglas de validación aplicadas en este dashboard
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px] text-ink-700 list-disc pl-5">
          <li>No se mezcla población contextual publicada (700k / 420k / 200k) con población objetivo del proyecto (5–11 años, 500–1,200 registros).</li>
          <li>No se equiparan referencias emitidas (hasta 350 / 500 / 750) con acceso educativo efectivamente confirmado.</li>
          <li>No se confunden sesiones realizadas (300 / 600 / 900) con evidencia de mejora de aprendizajes.</li>
          <li>No se presentan metas ni proyecciones financieras como resultados ejecutados o subvenciones aprobadas.</li>
          <li>No se convierte el presupuesto relativo del ABP 2 (100 unidades) a dólares estadounidenses.</li>
          <li>No se inventan líneas base, datos demográficos, costos unitarios ni coordenadas de beneficiarios.</li>
        </ul>
      </section>

      {/* Registro de inconsistencias */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Registro de inconsistencias entre documentos fuente ({filtered.length})
            </h2>
            <p className="text-xs text-ink-500 mt-0.5">
              Todas las diferencias se preservan sin resolución unilateral para validación por el equipo rector.
            </p>
          </div>
          <div className="flex items-center gap-0.5 p-0.5 bg-sand-100 rounded-md border border-line no-print">
            {(['all', 'Alta', 'Media', 'Baja'] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                  severityFilter === sev ? 'bg-navy-900 text-white' : 'text-ink-700'
                }`}
              >
                {sev === 'all' ? 'Todas' : sev}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-line">
          {filtered.map((inc) => (
            <article key={inc.id} className="p-5 sm:p-6 space-y-3 hover:bg-sand-50/50 transition-colors">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-petrol-700">{inc.id}</span>
                  <h3 className="text-[15px] font-semibold text-navy-900">{inc.topic}</h3>
                </div>
                <span className={`text-xs ${severityClass(inc.severity)}`}>
                  Relevancia {inc.severity}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-sand-50 border border-sand-200 rounded p-3.5">
                  <p className="font-semibold text-navy-900 mb-1">{inc.sourceA}</p>
                  <p className="text-ink-700 leading-relaxed">{inc.valueA}</p>
                </div>
                <div className="bg-sand-50 border border-sand-200 rounded p-3.5">
                  <p className="font-semibold text-navy-900 mb-1">{inc.sourceB}</p>
                  <p className="text-ink-700 leading-relaxed">{inc.valueB}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-ink-600 pt-1">
                <p><strong className="text-ink-900">Impacto analítico:</strong> {inc.analyticalImpact}</p>
                <p><strong className="text-petrol-700">Acción recomendada:</strong> {inc.reviewAction}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Referencias documentales */}
      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid space-y-3 text-xs text-ink-700">
        <h2 className="font-serif text-lg font-semibold text-navy-900">Referencias y fuentes base</h2>
        <ul className="space-y-2 list-disc pl-5 leading-relaxed">
          <li><strong>ABP 2 (59 págs.):</strong> Segundo entregable ONG — Continuidad Educativa. Universidad José Vasconcelos de Oaxaca, Relaciones Internacionales. Autora: Valeria Regis Rodríguez; docente: Lcdo. Hiram Yauri Rodríguez Hernández.</li>
          <li><strong>Plan de Procuración de Fondos 2027–2029 (12 págs.):</strong> Continuidad Educativa — Meta financiera trienal 1,350,000 USD (documento académico de planeación).</li>
          <li><strong>Referencia visual y metodológica:</strong> UNHCR — Slovakia: Analysis of Vulnerability to Meet Basic Needs, March 2024 (reproducida únicamente su estructura analítica e indicativa, nunca sus datos).</li>
          <li><strong>Organismos citados dentro de las fuentes:</strong> UNICEF (actualización 2026 / SitRep No. 46 y No. 48), OCHA (Humanitarian Situation Report sep. 2026; oPt Humanitarian Fund), Education Cannot Wait (sep. 2026), INEE (Normas mínimas), Alliance for Child Protection in Humanitarian Action (2023), UNDG (2011).</li>
        </ul>
      </section>
    </div>
  );
}
