import { Info } from 'lucide-react';
import { DataTypeText } from './DataTypeText';
import type { DataClassCode } from '../../data/types';

interface SectionHeaderProps {
  chapter: string;
  title: string;
  description: string;
  dataClasses: DataClassCode[];
  source?: string;
  period?: string;
  onOpenInfo?: () => void;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  chapter,
  title,
  description,
  dataClasses,
  source,
  period,
  onOpenInfo,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <header className="pb-6 mb-6 border-b border-line">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-petrol-700 mb-1.5 tracking-wide">
            {chapter}
          </p>
          <h1 className="font-serif text-3xl lg:text-[2.15rem] leading-tight font-semibold text-navy-900">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-ink-500 mt-2.5">
            {description}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {rightSlot}
          {onOpenInfo && (
            <button
              type="button"
              onClick={onOpenInfo}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-navy-900 bg-surface border border-line rounded-md hover:bg-sand-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 text-petrol-600" aria-hidden="true" />
              <span>Alcance y notas</span>
            </button>
          )}
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-line/60">
        <DataTypeText codes={dataClasses} source={source} period={period} />
      </div>
    </header>
  );
}
