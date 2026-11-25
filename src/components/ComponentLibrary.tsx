import React, { useState } from 'react';
import { PanelLeftClose, Plus, Search } from 'lucide-react';
import { ComponentRegistry } from '../engine/ComponentRegistry';
import { ComponentCategory, ComponentMetadata } from '../engine/types';

interface ComponentLibraryProps {
  onQuickAdd: (type: string) => void;
  onCollapse: () => void;
  showZeroVolt?: boolean;
  onToggleShowZeroVolt?: () => void;
}

const CATEGORY_GROUPS: Array<{ title: string; categories: ComponentCategory[] }> = [
  {
    title: 'Elektrik & Steuerung',
    categories: ['electric', 'relay'],
  },
  {
    title: 'Logik & Messtechnik',
    categories: ['logic'],
  },
  {
    title: 'Fluidik, Dosierung & Sensorik',
    categories: ['fluid', 'sensor'],
  },
];

function renderMiniSchematic(type: string): React.ReactNode {
  switch (type) {
    case 'power_24v':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="3" y="4" width="30" height="20" rx="3" fill="#162133" stroke="#EF4444" strokeWidth="1.5" />
          <text x="18" y="17" textAnchor="middle" fill="#F87171" fontSize="9" fontFamily="monospace" fontWeight="600">
            24V
          </text>
        </svg>
      );
    case 'power_230v':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="2" y="4" width="32" height="20" rx="3" fill="#162133" stroke="#F97316" strokeWidth="1.6" />
          <text x="18" y="16.5" textAnchor="middle" fill="#FB923C" fontSize="7.5" fontFamily="monospace" fontWeight="700">
            230V~
          </text>
        </svg>
      );
    case 'terminal_block':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="6" y="5" width="24" height="18" rx="2" fill="#162133" stroke="#F59E0B" strokeWidth="1.4" />
          <line x1="2" y1="14" x2="6" y2="14" stroke="#EF4444" strokeWidth="1.5" />
          <line x1="30" y1="9" x2="34" y2="9" stroke="#EF4444" strokeWidth="1.2" />
          <line x1="30" y1="14" x2="34" y2="14" stroke="#EF4444" strokeWidth="1.2" />
          <line x1="30" y1="19" x2="34" y2="19" stroke="#EF4444" strokeWidth="1.2" />
        </svg>
      );
    case 'switch':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <line x1="3" y1="16" x2="12" y2="16" stroke="#94A3B8" strokeWidth="1.75" />
          <line x1="12" y1="16" x2="23" y2="8" stroke="#F87171" strokeWidth="1.75" />
          <line x1="24" y1="16" x2="33" y2="16" stroke="#94A3B8" strokeWidth="1.75" />
          <circle cx="12" cy="16" r="2" fill="#94A3B8" />
          <circle cx="24" cy="16" r="2" fill="#94A3B8" />
        </svg>
      );
    case 'changeover_switch':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <line x1="3" y1="14" x2="12" y2="14" stroke="#94A3B8" strokeWidth="1.75" />
          <line x1="12" y1="14" x2="24" y2="8" stroke="#34D399" strokeWidth="1.75" />
          <line x1="25" y1="8" x2="33" y2="8" stroke="#94A3B8" strokeWidth="1.6" />
          <line x1="25" y1="20" x2="33" y2="20" stroke="#94A3B8" strokeWidth="1.6" />
          <circle cx="12" cy="14" r="2" fill="#94A3B8" />
          <circle cx="25" cy="8" r="1.8" fill="#34D399" />
          <circle cx="25" cy="20" r="1.8" fill="#64748B" />
        </svg>
      );
    case 'indicator_green':
    case 'indicator_red': {
      const stroke = type === 'indicator_red' ? '#EF4444' : '#10B981';
      const fill = type === 'indicator_red' ? '#EF4444' : '#34D399';
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <circle cx="18" cy="14" r="8.5" fill={fill} fillOpacity="0.22" stroke={stroke} strokeWidth="1.6" />
          <line x1="12" y1="8" x2="24" y2="20" stroke={stroke} strokeWidth="1.3" />
          <line x1="24" y1="8" x2="12" y2="20" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    }
    case 'timer_relay':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="5" y="4" width="26" height="20" rx="2.5" fill="#162133" stroke="#84CC16" strokeWidth="1.4" />
          <circle cx="14" cy="14" r="5" fill="none" stroke="#A3E635" strokeWidth="1.3" />
          <polyline points="14,11 14,14 16.5,15.5" fill="none" stroke="#A3E635" strokeWidth="1.3" />
          <circle cx="25" cy="9" r="1.7" fill="#10B981" />
          <circle cx="25" cy="19" r="1.7" fill="#FBBF24" />
        </svg>
      );
    case 'contactor_relay':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="5" y="5" width="11" height="18" rx="1.5" fill="#162133" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="5" y1="20" x2="16" y2="8" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="16" y1="14" x2="21" y2="14" stroke="#64748B" strokeDasharray="2 1.5" strokeWidth="1.2" />
          <line x1="22" y1="9" x2="30" y2="6" stroke="#38BDF8" strokeWidth="1.4" />
          <line x1="22" y1="19" x2="30" y2="16" stroke="#38BDF8" strokeWidth="1.4" />
        </svg>
      );
    case 'current_transformer':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <line x1="3" y1="14" x2="33" y2="14" stroke="#EF4444" strokeWidth="1.6" />
          <circle cx="18" cy="14" r="7" fill="none" stroke="#10B981" strokeWidth="1.8" />
          <text x="18" y="17" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontFamily="monospace" fontWeight="700">
            A
          </text>
        </svg>
      );
    case 'signal_transmitter':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="5" y="4" width="26" height="20" rx="2.5" fill="#162133" stroke="#10B981" strokeWidth="1.4" />
          <line x1="8" y1="20" x2="28" y2="8" stroke="#34D399" strokeWidth="1.3" />
          <text x="13" y="12" fill="#94A3B8" fontSize="6" fontFamily="monospace">
            V
          </text>
          <text x="22" y="21" fill="#6EE7B7" fontSize="6" fontFamily="monospace">
            mA
          </text>
        </svg>
      );
    case 'logic_and':
    case 'logic_or':
    case 'logic_not': {
      const sym = type === 'logic_and' ? '&' : type === 'logic_or' ? '≥1' : '1';
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="8" y="4" width="20" height="20" rx="2" fill="#162133" stroke="#A78BFA" strokeWidth="1.4" />
          <text x="18" y="17" textAnchor="middle" fill="#DDD6FE" fontSize="9" fontFamily="monospace" fontWeight="700">
            {sym}
          </text>
          {type === 'logic_not' && (
            <circle cx="30" cy="14" r="2.2" fill="#162133" stroke="#A78BFA" strokeWidth="1.3" />
          )}
        </svg>
      );
    }
    case 'anolyte_tank':
    case 'tank':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="8" y="3" width="20" height="22" rx="2" fill="#0F172A" stroke="#EAB308" strokeWidth="1.5" />
          <rect x="9.5" y="13" width="17" height="10.5" rx="1" fill="#EAB308" fillOpacity="0.72" />
          <line x1="8" y1="13" x2="28" y2="13" stroke="#FEF08A" strokeWidth="1.2" />
        </svg>
      );
    case 'katholyte_tank':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="8" y="3" width="20" height="22" rx="2" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
          <rect x="9.5" y="13" width="17" height="10.5" rx="1" fill="#10B981" fillOpacity="0.7" />
          <line x1="8" y1="13" x2="28" y2="13" stroke="#6EE7B7" strokeWidth="1.2" />
        </svg>
      );
    case 'float_probe':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <line x1="18" y1="3" x2="18" y2="24" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="18" cy="10" r="3" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="1" />
          <circle cx="18" cy="19" r="3" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1" />
        </svg>
      );
    case 'generator':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <circle cx="16" cy="14" r="9" fill="#162133" stroke="#EAB308" strokeWidth="1.5" />
          <polygon points="14,9 21,14 14,19" fill="#FACC15" />
          <line x1="25" y1="10" x2="33" y2="10" stroke="#EAB308" strokeWidth="2" />
          <line x1="25" y1="18" x2="33" y2="18" stroke="#10B981" strokeWidth="2" />
        </svg>
      );
    case 'air_pump':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="4" y="6" width="22" height="16" rx="3" fill="#162133" stroke="#22D3EE" strokeWidth="1.5" />
          <circle cx="15" cy="14" r="4.5" fill="none" stroke="#67E8F9" strokeWidth="1.3" />
          <line x1="26" y1="14" x2="33" y2="14" stroke="#22D3EE" strokeWidth="2" strokeDasharray="2 1.5" />
        </svg>
      );
    case 'dosing_pump':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="7" y="5" width="22" height="18" rx="3" fill="#162133" stroke="#818CF8" strokeWidth="1.5" />
          <text x="18" y="16.5" textAnchor="middle" fill="#A5B4FC" fontSize="7.5" fontFamily="monospace" fontWeight="700">
            DDA
          </text>
        </svg>
      );
    case 'main_water_line':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <line x1="3" y1="14" x2="33" y2="14" stroke="#2563EB" strokeWidth="3.2" />
          <polygon points="16,9 24,14 16,19" fill="#93C5FD" />
        </svg>
      );
    case 'water_meter':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <circle cx="18" cy="14" r="9" fill="#162133" stroke="#2563EB" strokeWidth="1.5" />
          <text x="18" y="16.5" textAnchor="middle" fill="#60A5FA" fontSize="7" fontFamily="monospace" fontWeight="700">
            m³
          </text>
        </svg>
      );
    case 'injection_point':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <line x1="4" y1="12" x2="32" y2="12" stroke="#2563EB" strokeWidth="2.5" />
          <line x1="18" y1="24" x2="18" y2="12" stroke="#10B981" strokeWidth="2" />
          <circle cx="18" cy="12" r="2.8" fill="#FBBF24" />
        </svg>
      );
    case 'fluid_tee':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <line x1="4" y1="14" x2="20" y2="14" stroke="#38BDF8" strokeWidth="2.4" />
          <line x1="20" y1="8" x2="32" y2="8" stroke="#38BDF8" strokeWidth="2.2" />
          <line x1="20" y1="20" x2="32" y2="20" stroke="#38BDF8" strokeWidth="2.2" />
          <line x1="20" y1="8" x2="20" y2="20" stroke="#38BDF8" strokeWidth="2.2" />
        </svg>
      );
    case 'valve_32':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="8" y="6" width="10" height="16" fill="#162133" stroke="#38BDF8" strokeWidth="1.3" />
          <rect x="18" y="6" width="10" height="16" fill="#162133" stroke="#64748B" strokeWidth="1.3" />
          <line x1="10" y1="18" x2="16" y2="10" stroke="#38BDF8" strokeWidth="1.3" />
          <line x1="20" y1="10" x2="26" y2="18" stroke="#94A3B8" strokeWidth="1.3" />
        </svg>
      );
    case 'valve_22':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <polygon points="8,8 18,14 8,20" fill="#162133" stroke="#38BDF8" strokeWidth="1.4" />
          <polygon points="28,8 18,14 28,20" fill="#162133" stroke="#38BDF8" strokeWidth="1.4" />
          <line x1="18" y1="4" x2="18" y2="14" stroke="#94A3B8" strokeWidth="1.3" />
        </svg>
      );
    case 'gully_drain':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <rect x="7" y="14" width="22" height="9" rx="1.5" fill="#162133" stroke="#64748B" strokeWidth="1.4" />
          <line x1="11" y1="16" x2="11" y2="21" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="18" y1="16" x2="18" y2="21" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="25" y1="16" x2="25" y2="21" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M18 4 L18 11 M15 8 L18 11 L21 8" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );
    case 'drain_consumer':
      return (
        <svg viewBox="0 0 36 28" className="w-9 h-7 shrink-0">
          <line x1="5" y1="10" x2="20" y2="10" stroke="#0EA5E9" strokeWidth="2" />
          <path d="M20 10 Q24 10 24 15 L24 20" fill="none" stroke="#0EA5E9" strokeWidth="2" />
          <polygon points="21,20 27,20 24,25" fill="#38BDF8" />
        </svg>
      );
    default:
      return null;
  }
}

export const ComponentLibrary: React.FC<ComponentLibraryProps> = ({
  onQuickAdd,
  onCollapse,
  showZeroVolt = false,
  onToggleShowZeroVolt,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const allEntries = ComponentRegistry.getAll();

  const handleDragStart = (e: React.DragEvent, meta: ComponentMetadata) => {
    e.dataTransfer.setData('application/sim-component-type', meta.type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const filteredEntries = allEntries.filter(
    ({ meta }) =>
      meta.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meta.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="w-64 bg-[#0E1522] border-r border-[#223044] flex flex-col shrink-0 select-none overflow-hidden max-md:fixed max-md:inset-y-14 max-md:left-0 max-md:z-40 max-md:shadow-2xl">
      <div className="px-4 py-3 border-b border-[#223044] space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-xs font-semibold text-slate-200 tracking-wide">
              Bauteil-Bibliothek
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Auf Fläche ziehen oder + klicken
            </p>
          </div>
          <button
            type="button"
            onClick={onCollapse}
            title="Bauteil-Bibliothek ausblenden"
            aria-label="Bauteil-Bibliothek ausblenden"
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-[#19263B] transition-colors cursor-pointer shrink-0"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Bauteile durchsuchen..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0B111A] border border-[#243247] rounded-md pl-8 pr-2.5 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        {CATEGORY_GROUPS.map((group) => {
          const items = filteredEntries.filter((e) =>
            group.categories.includes(e.meta.category)
          );
          if (items.length === 0) return null;

          return (
            <section key={group.title}>
              <h3 className="text-[11px] font-semibold text-slate-400 px-1 mb-2">
                {group.title}
              </h3>
              <div className="space-y-1.5">
                {items.map(({ meta }) => (
                  <div
                    key={meta.type}
                    draggable
                    onDragStart={(e) => handleDragStart(e, meta)}
                    onDoubleClick={() => onQuickAdd(meta.type)}
                    className="group flex items-center gap-2.5 p-2 rounded-lg bg-[#141E2E] border border-[#223044] hover:border-sky-500/60 hover:bg-[#19263B] transition-colors cursor-grab active:cursor-grabbing"
                  >
                    {renderMiniSchematic(meta.type)}
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-slate-100 truncate">
                        {meta.name}
                      </div>
                      <div className="text-[10px] text-slate-400 leading-tight line-clamp-2 mt-0.5">
                        {meta.shortDescription}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickAdd(meta.type);
                      }}
                      title={`${meta.name} hinzufügen`}
                      className="p-1 rounded text-slate-400 hover:text-sky-300 hover:bg-sky-500/15 opacity-75 group-hover:opacity-100 transition-colors cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="px-4 py-2.5 border-t border-[#223044] bg-[#0B111A]/60 text-[11px] text-slate-400 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="inline-block w-3.5 h-1 rounded-full border border-blue-400/50 shrink-0"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #2563EB 0 3px, #F8FAFC 3px 6px)',
              }}
            />
            <span className="truncate">0V DC (bl-ws)</span>
          </div>
          {onToggleShowZeroVolt && (
            <button
              type="button"
              onClick={onToggleShowZeroVolt}
              title="Alle 0V-Anschlüsse & blau-weiße Leitungen ein-/ausblenden"
              className={`px-2 py-0.5 rounded text-[10px] font-semibold border transition-colors cursor-pointer shrink-0 ${
                showZeroVolt
                  ? 'bg-blue-600 text-white border-blue-400'
                  : 'bg-[#162133] text-slate-300 border-[#243247] hover:border-blue-400/60'
              }`}
            >
              {showZeroVolt ? 'Ein' : 'Aus'}
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-0.5 bg-red-500" />
          <span>24V DC ·</span>
          <span className="inline-block w-2.5 h-0.5 bg-orange-500" />
          <span>230V AC</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-1 bg-yellow-400 rounded-xs" />
          <span>Anolyt (Gelb) ·</span>
          <span className="inline-block w-2.5 h-1 bg-blue-600 rounded-xs" />
          <span>Wasser (Blau)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-0.5 bg-emerald-400" />
          <span>Katholyte (Grün) / 4–20mA</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-0.5 bg-cyan-400" />
          <span>Druckluft / Belüftung (Cyan)</span>
        </div>
      </div>
    </aside>
  );
};
