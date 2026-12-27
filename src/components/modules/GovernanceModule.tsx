import { useState } from 'react';
import {
  GOVERNANCE_ROLES,
  RACI_MATRIX,
  DECISION_RIGHTS,
  CONFLICT_OF_INTEREST_STEPS,
  SUCCESSION_PLAN,
  CONTINUITY_PROTOCOL,
  ESSENTIAL_CONTINUITY_FUNCTIONS,
  STAKEHOLDER_ACCOUNTABILITY,
} from '../../data/governanceData';
import { SectionHeader } from '../shared/SectionHeader';

interface GovernanceModuleProps {
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

export function GovernanceModule({ onOpenInfo }: GovernanceModuleProps) {
  const [roleFilter, setRoleFilter] = useState<'all' | 'A' | 'R'>('all');
  const [selectedRoleColumn, setSelectedRoleColumn] = useState<string>('todos');

  const filteredRaci = RACI_MATRIX.filter((row) => {
    if (roleFilter === 'all' || selectedRoleColumn === 'todos') return true;
    const val = row[selectedRoleColumn as keyof typeof row];
    return typeof val === 'string' && val.includes(roleFilter);
  });

  const cellStyle = (code: string) => {
    if (code.includes('A')) return 'bg-navy-900 text-white font-semibold';
    if (code.includes('R')) return 'bg-petrol-100 text-petrol-700 font-semibold';
    if (code.includes('C')) return 'bg-sand-100 text-ink-700';
    return 'text-ink-500';
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 12 · Estructura de decisión y resiliencia"
        title="Gobernanza y continuidad institucional"
        description="Estructura orgánica, separación de funciones, matriz RACI (13 decisiones × 6 áreas), derechos de decisión, conflictos de interés, plan de sucesión y protocolo de continuidad operativa por fases."
        dataClasses={['B']}
        source="ABP 2, Secciones 6 y 7.3–7.5 (p.39–50) · Plan PF, Sección 12 (p.11)"
        period="Marco institucional permanente"
        onOpenInfo={() =>
          onOpenInfo(
            'Independencia funcional de Protección y Salvaguarda',
            <p>
              El diseño institucional exige que el área de <strong>Protección y Salvaguarda</strong> cuente con
              independencia funcional y escalamiento directo al Consejo Directivo (o asesoría externa sin conflicto)
              cuando una queja involucre a la Dirección Ejecutiva o a integrantes del Consejo. Nadie investiga su propio
              caso ni aprueba su propio gasto.
            </p>,
          )
        }
      />

      {/* Organigrama estructural editorial */}
      <section className="bg-surface border border-line rounded-md p-6 print-break-avoid space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-serif text-xl font-semibold text-navy-900">
            Estructura de gobernanza propuesta (ABP 2, p.39)
          </h2>
          <span className="text-xs text-ink-500">Con independencia funcional de Protección</span>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="bg-navy-900 text-white rounded-md p-4 text-center max-w-md mx-auto">
            <p className="text-sm font-semibold">Consejo Directivo</p>
            <p className="text-xs text-white/75 mt-0.5">Supervisión, estrategia, presupuesto, conflictos de interés y rendición de cuentas.</p>
          </div>
          <div className="w-px h-5 bg-line mx-auto" aria-hidden="true" />
          <div className="bg-petrol-600 text-white rounded-md p-4 text-center max-w-md mx-auto">
            <p className="text-sm font-semibold">Dirección Ejecutiva</p>
            <p className="text-xs text-white/80 mt-0.5">Coordinación general, alianzas y ejecución de la estrategia.</p>
          </div>
          <div className="w-px h-5 bg-line mx-auto" aria-hidden="true" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { name: 'Coordinación Educativa', desc: 'Evaluación, referencias y actividades.' },
              { name: 'Protección y Salvaguarda', desc: 'Incidentes, quejas y derivaciones (independiente).', accent: true },
              { name: 'MEAL y Datos', desc: 'Indicadores, calidad y aprendizaje.' },
              { name: 'Administración y Logística', desc: 'Presupuesto, compras e inventarios.' },
            ].map((u) => (
              <div
                key={u.name}
                className={`rounded-md p-3.5 border text-center ${
                  u.accent ? 'bg-alert-high-bg border-alert-high/35' : 'bg-sand-50 border-sand-200'
                }`}
              >
                <p className="text-xs font-semibold text-navy-900">{u.name}</p>
                <p className="text-[11px] text-ink-600 mt-1">{u.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-sand-100 border border-sand-200 rounded-md p-3 text-center text-xs text-ink-700">
            <strong className="text-navy-900">Personal comunitario:</strong> ejecuta actividades en terreno conforme a protocolos y bajo supervisión directa.
          </div>
        </div>
      </section>

      {/* Matriz RACI interactiva */}
      <section className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
        <div className="px-6 py-4 border-b border-line flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Matriz de responsabilidades RACI (ABP 2, p.41–42)
            </h2>
            <p className="text-xs text-ink-500 mt-0.5">
              R: Responsable (ejecuta) · A: Autoridad final (aprueba) · C: Consultado · I: Informado
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 no-print">
            <select
              value={selectedRoleColumn}
              onChange={(e) => setSelectedRoleColumn(e.target.value)}
              aria-label="Filtrar RACI por órgano"
              className="text-xs border border-line rounded-md px-2.5 py-1.5 bg-surface text-ink-900 cursor-pointer"
            >
              <option value="todos">Todos los órganos</option>
              <option value="consejo">Consejo Directivo</option>
              <option value="direccion">Dirección Ejecutiva</option>
              <option value="educacion">Educación</option>
              <option value="proteccion">Protección</option>
              <option value="meal">MEAL</option>
              <option value="administracion">Administración</option>
            </select>
            <div className="flex items-center gap-0.5 p-0.5 bg-sand-100 rounded-md border border-line">
              {(['all', 'A', 'R'] as const).map((rf) => (
                <button
                  key={rf}
                  type="button"
                  onClick={() => setRoleFilter(rf)}
                  className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                    roleFilter === rf ? 'bg-navy-900 text-white' : 'text-ink-700'
                  }`}
                >
                  {rf === 'all' ? 'Todas' : `Solo ${rf}`}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left border-collapse min-w-[780px] text-xs">
            <thead>
              <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                <th className="py-3 px-4">Decisión o actividad</th>
                <th className="py-3 px-2 text-center">Consejo</th>
                <th className="py-3 px-2 text-center">Dirección</th>
                <th className="py-3 px-2 text-center">Educación</th>
                <th className="py-3 px-2 text-center">Protección</th>
                <th className="py-3 px-2 text-center">MEAL</th>
                <th className="py-3 px-2 text-center">Admin.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredRaci.map((row) => (
                <tr key={row.decision} className="hover:bg-sand-50/50">
                  <td className="py-2.5 px-4 font-medium text-ink-900">{row.decision}</td>
                  <td className={`py-2.5 px-2 text-center text-[11px] ${cellStyle(row.consejo)}`}>{row.consejo}</td>
                  <td className={`py-2.5 px-2 text-center text-[11px] ${cellStyle(row.direccion)}`}>{row.direccion}</td>
                  <td className={`py-2.5 px-2 text-center text-[11px] ${cellStyle(row.educacion)}`}>{row.educacion}</td>
                  <td className={`py-2.5 px-2 text-center text-[11px] ${cellStyle(row.proteccion)}`}>{row.proteccion}</td>
                  <td className={`py-2.5 px-2 text-center text-[11px] ${cellStyle(row.meal)}`}>{row.meal}</td>
                  <td className={`py-2.5 px-2 text-center text-[11px] ${cellStyle(row.administracion)}`}>{row.administracion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Funciones, límites y derechos de decisión */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-serif text-lg font-semibold text-navy-900">Funciones y límites de autoridad</h2>
          </div>
          <div className="divide-y divide-line text-xs">
            {GOVERNANCE_ROLES.map((g) => (
              <div key={g.body} className="px-5 py-3.5">
                <p className="font-semibold text-navy-900 text-[13px]">{g.body}</p>
                <p className="text-ink-700 mt-1 leading-snug">{g.responsibilities}</p>
                <p className="text-alert-high mt-1 leading-snug"><strong>Límite:</strong> {g.limits}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
            <div className="px-5 py-4 border-b border-line">
              <h2 className="font-serif text-lg font-semibold text-navy-900">Derechos de decisión y escalamiento</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                    <th className="py-2.5 px-4">Decisión</th>
                    <th className="py-2.5 px-3">Autoridad</th>
                    <th className="py-2.5 px-4">Escalamiento</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {DECISION_RIGHTS.map((dr) => (
                    <tr key={dr.decision}>
                      <td className="py-2.5 px-4 font-medium text-navy-900">{dr.decision}</td>
                      <td className="py-2.5 px-3 text-petrol-700 font-medium">{dr.authority}</td>
                      <td className="py-2.5 px-4 text-ink-600">{dr.escalation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-surface border border-line rounded-md p-5 print-break-avoid">
            <h3 className="font-serif text-base font-semibold text-navy-900 mb-2">
              Gestión de conflictos de interés (7 pasos)
            </h3>
            <ol className="space-y-1.5 text-xs text-ink-700 list-decimal pl-5">
              {CONFLICT_OF_INTEREST_STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Plan de sucesión y protocolo de continuidad */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-serif text-lg font-semibold text-navy-900">
              Plan de sucesión de funciones críticas (ABP 2, p.48–49)
            </h2>
          </div>
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left border-collapse text-xs min-w-[540px]">
              <thead>
                <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                  <th className="py-2.5 px-4">Función crítica</th>
                  <th className="py-2.5 px-3">Suplente requerido</th>
                  <th className="py-2.5 px-3">Documentación mínima</th>
                  <th className="py-2.5 px-4">Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {SUCCESSION_PLAN.map((sp) => (
                  <tr key={sp.role}>
                    <td className="py-2.5 px-4 font-semibold text-navy-900">{sp.role}</td>
                    <td className="py-2.5 px-3 text-ink-700">{sp.backup}</td>
                    <td className="py-2.5 px-3 text-ink-600">{sp.docs}</td>
                    <td className="py-2.5 px-4 text-petrol-700">{sp.control}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-5 bg-surface border border-line rounded-md p-5 print-break-avoid">
          <h2 className="font-serif text-lg font-semibold text-navy-900 mb-2">
            7 funciones esenciales de continuidad
          </h2>
          <p className="text-xs text-ink-500 mb-3">Prioridad absoluta ante interrupciones o crisis:</p>
          <ol className="space-y-2 text-[13px] text-ink-700 list-decimal pl-5">
            {ESSENTIAL_CONTINUITY_FUNCTIONS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* Protocolo por fases + Rendición de cuentas */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-serif text-lg font-semibold text-navy-900">Protocolo de continuidad operativa</h2>
          </div>
          <div className="divide-y divide-line text-xs">
            {CONTINUITY_PROTOCOL.map((cp) => (
              <div key={cp.phase} className="px-5 py-3.5">
                <p className="font-mono font-semibold text-petrol-700">{cp.phase}</p>
                <p className="text-ink-900 mt-1 leading-snug">{cp.actions}</p>
                <p className="text-ink-500 mt-1"><strong>Responsable y evidencia:</strong> {cp.ownerEvidence}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-line rounded-md overflow-hidden print-break-avoid">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-serif text-lg font-semibold text-navy-900">Rendición de cuentas a grupos de interés</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-sand-50 border-b border-line font-semibold text-ink-700">
                  <th className="py-2.5 px-4">Grupo</th>
                  <th className="py-2.5 px-3">Información necesaria</th>
                  <th className="py-2.5 px-4">Mecanismo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {STAKEHOLDER_ACCOUNTABILITY.map((st) => (
                  <tr key={st.group}>
                    <td className="py-3 px-4 font-semibold text-navy-900">{st.group}</td>
                    <td className="py-3 px-3 text-ink-700">{st.needs}</td>
                    <td className="py-3 px-4 text-ink-600">{st.mechanism}</td>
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
