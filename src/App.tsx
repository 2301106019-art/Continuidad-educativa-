/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { InfoDrawer } from './components/shared/InfoDrawer';
import { ExecutiveSummary } from './components/modules/ExecutiveSummary';
import { VulnerabilityModule } from './components/modules/VulnerabilityModule';
import { DiagnosticModule } from './components/modules/DiagnosticModule';
import { PopulationModule } from './components/modules/PopulationModule';
import { MapModule } from './components/modules/MapModule';
import { TheoryOfChangeModule } from './components/modules/TheoryOfChangeModule';
import { PoaModule } from './components/modules/PoaModule';
import { BudgetModule } from './components/modules/BudgetModule';
import { FundraisingModule } from './components/modules/FundraisingModule';
import { MealModule } from './components/modules/MealModule';
import { RisksModule } from './components/modules/RisksModule';
import { GovernanceModule } from './components/modules/GovernanceModule';
import { FindingsModule } from './components/modules/FindingsModule';
import { QualityModule } from './components/modules/QualityModule';
import { INCONSISTENCIES_REGISTRY } from './data/governanceData';
import { DATA_CLASS_DEFINITIONS } from './data/projectCore';
import type { DataClassCode, ModuleId, YearFilter } from './data/types';

const DATA_CLASSES_ORDER: DataClassCode[] = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('resumen');
  const [yearFilter, setYearFilter] = useState<YearFilter>('all');
  const [drawerState, setDrawerState] = useState<{
    open: boolean;
    title: string;
    subtitle?: string;
    content: React.ReactNode;
  }>({
    open: false,
    title: '',
    content: null,
  });

  const handleOpenInfo = useCallback((title: string, content: React.ReactNode, subtitle?: string) => {
    setDrawerState({ open: true, title, subtitle, content });
  }, []);

  const handleOpenMethodology = useCallback(() => {
    handleOpenInfo(
      'Clasificación de calidad de datos (A–F)',
      <div className="space-y-4">
        <p className="text-xs text-ink-500">
          Cada cifra o análisis de este dashboard se etiqueta según su origen y grado de confirmación para evitar
          mezclar contexto, diagnóstico, metas, proyecciones, datos reales y simulaciones.
        </p>
        <div className="divide-y divide-line border-t border-b border-line">
          {DATA_CLASSES_ORDER.map((code) => {
            const def = DATA_CLASS_DEFINITIONS[code];
            return (
              <div key={code} className="py-3">
                <p className={`text-xs font-semibold ${def.textColorClass}`}>{def.label}</p>
                <p className="text-xs text-ink-700 mt-1 leading-relaxed">{def.description}</p>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            setDrawerState((prev) => ({ ...prev, open: false }));
            setActiveModule('calidad');
          }}
          className="text-xs font-medium text-petrol-700 hover:text-navy-900 underline underline-offset-2 cursor-pointer"
        >
          Ir al Módulo 14: Metodología y registro de inconsistencias ({INCONSISTENCIES_REGISTRY.length})
        </button>
      </div>,
      'Referencia rápida · Continuidad Educativa 2027–2029',
    );
  }, [handleOpenInfo]);

  const renderModule = () => {
    switch (activeModule) {
      case 'resumen':
        return (
          <ExecutiveSummary
            yearFilter={yearFilter}
            onNavigate={setActiveModule}
            onOpenInfo={handleOpenInfo}
          />
        );
      case 'vulnerabilidad':
        return <VulnerabilityModule onOpenInfo={handleOpenInfo} />;
      case 'diagnostico':
        return <DiagnosticModule onOpenInfo={handleOpenInfo} />;
      case 'poblacion':
        return <PopulationModule onOpenInfo={handleOpenInfo} />;
      case 'mapa':
        return <MapModule onOpenInfo={handleOpenInfo} />;
      case 'teoria-cambio':
        return <TheoryOfChangeModule onOpenInfo={handleOpenInfo} />;
      case 'poa':
        return <PoaModule yearFilter={yearFilter} onOpenInfo={handleOpenInfo} />;
      case 'presupuesto':
        return <BudgetModule yearFilter={yearFilter} onOpenInfo={handleOpenInfo} />;
      case 'procuracion':
        return <FundraisingModule yearFilter={yearFilter} onOpenInfo={handleOpenInfo} />;
      case 'meal':
        return <MealModule yearFilter={yearFilter} onOpenInfo={handleOpenInfo} />;
      case 'riesgos':
        return <RisksModule onOpenInfo={handleOpenInfo} />;
      case 'gobernanza':
        return <GovernanceModule onOpenInfo={handleOpenInfo} />;
      case 'hallazgos':
        return <FindingsModule onNavigate={setActiveModule} />;
      case 'calidad':
        return <QualityModule />;
      default:
        return (
          <ExecutiveSummary
            yearFilter={yearFilter}
            onNavigate={setActiveModule}
            onOpenInfo={handleOpenInfo}
          />
        );
    }
  };

  return (
    <>
      <Layout
        activeModule={activeModule}
        onSelectModule={setActiveModule}
        yearFilter={yearFilter}
        onChangeYearFilter={setYearFilter}
        inconsistencyCount={INCONSISTENCIES_REGISTRY.length}
        onOpenMethodology={handleOpenMethodology}
      >
        {renderModule()}
      </Layout>

      <InfoDrawer
        open={drawerState.open}
        title={drawerState.title}
        subtitle={drawerState.subtitle}
        onClose={() => setDrawerState((prev) => ({ ...prev, open: false }))}
      >
        {drawerState.content}
      </InfoDrawer>
    </>
  );
}
