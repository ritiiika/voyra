import React from 'react';
import { CheckCircle2, Clock, Info } from 'lucide-react';
import { AttributeStatus } from '../types/voyra';

interface RoomAttributeBadgeProps {
  status: AttributeStatus;
  compact?: boolean;
}

const STATUS_META: Record<
  AttributeStatus,
  {
    label: string;
    description: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  hotel_confirmed: {
    label: 'Hotel confirmed',
    description: 'Explicitly included in this room category booking.',
    bgClass: 'bg-[#E9F2EC]',
    textClass: 'text-[#1B3B2B]',
    borderClass: 'border-[#C5DEC9]',
    Icon: CheckCircle2,
  },
  hotel_provided: {
    label: 'Hotel provided',
    description: 'Supplied by the property; not independently audited by VOYRA.',
    bgClass: 'bg-[#F5EFE2]',
    textClass: 'text-[#6D5321]',
    borderClass: 'border-[#E2D2B0]',
    Icon: Info,
  },
  subject_to_availability: {
    label: 'Subject to availability',
    description: 'Preference noted on request; cannot be guaranteed prior to check-in.',
    bgClass: 'bg-[#F2F1EE]',
    textClass: 'text-[#4D544F]',
    borderClass: 'border-[#DBD8D0]',
    Icon: Clock,
  },
};

export const RoomAttributeBadge: React.FC<RoomAttributeBadgeProps> = ({ status, compact = false }) => {
  const meta = STATUS_META[status];
  const Icon = meta.Icon;

  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${meta.bgClass} ${meta.textClass} ${meta.borderClass} ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      }`}
    >
      <Icon className={compact ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} />
      <span>{meta.label}</span>
    </span>
  );
};

export const AttributeStatusLegend: React.FC = () => {
  return (
    <div className="rounded-xl border border-[#EAE4D7] bg-[#FBF9F5] p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#5C635E] mb-3">
        Understanding VOYRA Room Attribute States
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {(Object.keys(STATUS_META) as AttributeStatus[]).map((key) => {
          const item = STATUS_META[key];
          return (
            <div key={key} className="flex flex-col gap-1.5">
              <div>
                <RoomAttributeBadge status={key} compact />
              </div>
              <p className="text-xs text-[#5C635E] leading-relaxed">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
