import { DATA_CLASS_DEFINITIONS } from '../../data/projectCore';
import type { DataClassCode } from '../../data/types';

interface DataTypeTextProps {
  codes: DataClassCode[];
  source?: string;
  period?: string;
  onClickInfo?: () => void;
}

/** Etiqueta tipográfica sin cápsulas ni bordes (estándar editorial institucional) */
export function DataTypeText({ codes, source, period, onClickInfo }: DataTypeTextProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-500">
      {codes.map((code, idx) => {
        const def = DATA_CLASS_DEFINITIONS[code];
        return (
          <span key={code} className="inline-flex items-center gap-2">
            {idx > 0 && <span aria-hidden="true" className="text-ink-400">·</span>}
            <span className={`font-medium ${def.textColorClass}`}>{def.shortLabel}</span>
          </span>
        );
      })}
      {source && (
        <>
          <span aria-hidden="true" className="text-ink-400">·</span>
          <span>Fuente: {source}</span>
        </>
      )}
      {period && (
        <>
          <span aria-hidden="true" className="text-ink-400">·</span>
          <span>{period}</span>
        </>
      )}
      {onClickInfo && (
        <>
          <span aria-hidden="true" className="text-ink-400">·</span>
          <button
            type="button"
            onClick={onClickInfo}
            className="text-petrol-600 hover:text-navy-900 underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver metodología
          </button>
        </>
      )}
    </div>
  );
}
