import React, { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  badge?: string;
  icon?: ReactNode;
  trend?: string;
  trendPositive?: boolean;
  accent?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  badge,
  icon,
  trend,
  trendPositive = true,
  accent = false,
}) => {
  return (
    <div
      className={`glow-card p-6 rounded-3xl border transition-all ${
        accent
          ? 'bg-slate-950 text-white border-slate-800 shadow-xl'
          : 'bg-white text-slate-900 border-slate-200/80 shadow-xs hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`text-xs font-bold uppercase tracking-wider ${accent ? 'text-slate-400' : 'text-slate-500'}`}>
          {title}
        </span>
        {icon && (
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
              accent
                ? 'bg-[#7CFF3B] text-slate-950 shadow-neon'
                : 'bg-slate-100 text-slate-800'
            }`}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2">
        <span className="font-display font-extrabold text-3xl tracking-tight">
          {value}
        </span>
        {badge && (
          <span
            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
              accent
                ? 'bg-[#7CFF3B]/20 text-[#7CFF3B] border border-[#7CFF3B]/30'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            {badge}
          </span>
        )}
      </div>

      {(subtitle || trend) && (
        <div className="mt-2.5 flex items-center gap-2 text-xs">
          {trend && (
            <span
              className={`font-bold px-1.5 py-0.5 rounded-md ${
                trendPositive
                  ? accent ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              {trend}
            </span>
          )}
          {subtitle && (
            <span className={`truncate ${accent ? 'text-slate-400' : 'text-slate-500'}`}>
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
