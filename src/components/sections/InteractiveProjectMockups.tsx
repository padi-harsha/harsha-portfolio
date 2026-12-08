import { useState } from 'react';
import { CheckCircle2, Image as ImageIcon, QrCode, ShieldCheck, Utensils } from 'lucide-react';

const SMARTDINE_ROLES = [
  {
    id: 'qr',
    label: 'Table QR View',
    summary:
      'Guests scan table QR codes to select their table, browse menu items, place orders, and track order progress.',
    modules: ['QR Table Selection', 'Menu Browsing', 'Order Placement', 'Order Tracking'],
  },
  {
    id: 'kitchen',
    label: 'Kitchen Dashboard',
    summary:
      'Incoming table orders sync via Socket.IO so kitchen staff manage preparation stages in real time.',
    modules: ['Socket.IO Order Feed', 'Prep Queue Control', 'Status Updates', 'JWT Role Guard'],
  },
  {
    id: 'waiter',
    label: 'Waiter Dashboard',
    summary:
      'Waitstaff track ready orders and coordinate table service from kitchen handoff to delivery.',
    modules: ['Ready Queue', 'Table Coordination', 'Order Tracking', 'RBAC Protected'],
  },
  {
    id: 'admin',
    label: 'Admin Dashboard',
    summary:
      'Menu management and restaurant operations backed by 13 structured MongoDB data models.',
    modules: ['13 MongoDB Models', 'Menu Management', 'Role Access', 'Express.js APIs'],
  },
];

export function SmartDineInteractivePreview() {
  const [roleId, setRoleId] = useState('qr');
  const active = SMARTDINE_ROLES.find((r) => r.id === roleId) ?? SMARTDINE_ROLES[0];

  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[#152521] p-5 text-[#F1E9D2] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B7C9B1]/20 pb-3">
        <div className="flex items-center gap-2">
          <Utensils size={16} className="text-[#6B8E7B]" aria-hidden="true" />
          <span className="font-display text-sm font-bold">SmartDine · Interactive Role Explorer</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#6B8E7B]/50 bg-[#243B35] px-2.5 py-0.5 font-mono-tech text-xs text-[#B7C9B1]">
          <ShieldCheck size={12} aria-hidden="true" />
          JWT + RBAC
        </span>
      </div>

      <div className="my-3 flex flex-wrap gap-2" role="group" aria-label="SmartDine workflow views">
        {SMARTDINE_ROLES.map((role) => {
          const selected = role.id === roleId;
          return (
            <button
              key={role.id}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setRoleId(role.id);
              }}
              aria-pressed={selected}
              className={`rounded-md px-3 py-1.5 font-display text-xs font-semibold transition-colors ${
                selected
                  ? 'bg-[#6B8E7B] text-[#152521]'
                  : 'border border-[#B7C9B1]/25 bg-[#1B2E29] text-[#B7C9B1] hover:border-[#F1E9D2]'
              }`}
            >
              {role.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-[#6B8E7B]/40 bg-[#1B2E29] p-4">
        <div className="flex items-center gap-2">
          <QrCode size={16} className="text-[#B7C9B1]" aria-hidden="true" />
          <p className="font-display text-base font-bold text-[#F1E9D2]">{active.label}</p>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#B7C9B1]">{active.summary}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {active.modules.map((mod) => (
            <div
              key={mod}
              className="flex items-center gap-1.5 rounded-md bg-[#152521] px-2.5 py-1.5 text-xs text-[#F1E9D2]"
            >
              <CheckCircle2 size={12} className="shrink-0 text-[#6B8E7B]" aria-hidden="true" />
              <span className="truncate">{mod}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PIXSHIFT_STEPS = [
  {
    id: 'upload',
    title: '01 · Upload & Validate',
    desc: 'Accepts JPG, PNG, WebP, GIF, and BMP files up to 10 MB with MIME validation.',
    formats: ['JPG', 'PNG', 'WebP', 'GIF / BMP'],
  },
  {
    id: 'configure',
    title: '02 · Format & Quality',
    desc: 'Configure target format and quality (10–100) with transparent-to-white JPG fill.',
    formats: ['Quality Slider', 'Canvas API', 'White Fill', 'Preview'],
  },
  {
    id: 'result',
    title: '03 · Convert & Export',
    desc: 'Generates output Blob via Canvas API (`api.js`), structured for Spring Boot `/api/convert`.',
    formats: ['Blob Export', 'Size Info', 'Download', 'Spring Boot Planned'],
  },
];

export function PixShiftInteractivePreview() {
  const [stepId, setStepId] = useState('upload');
  const active = PIXSHIFT_STEPS.find((s) => s.id === stepId) ?? PIXSHIFT_STEPS[0];

  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[#152521] p-5 text-[#F1E9D2] sm:p-6">
      <div className="flex items-center justify-between border-b border-[#B7C9B1]/20 pb-3">
        <div className="flex items-center gap-2">
          <ImageIcon size={16} className="text-[#B86443]" aria-hidden="true" />
          <span className="font-display text-sm font-bold">PixShift · 3-Step Pipeline</span>
        </div>
        <span className="rounded-md border border-[#B86443]/50 bg-[#243B35] px-2.5 py-0.5 font-mono-tech text-xs text-[#F1E9D2]">
          Canvas API
        </span>
      </div>

      <div className="my-2 flex flex-wrap gap-1.5" role="group" aria-label="PixShift pipeline steps">
        {PIXSHIFT_STEPS.map((step, i) => {
          const selected = step.id === stepId;
          return (
            <button
              key={step.id}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setStepId(step.id);
              }}
              aria-pressed={selected}
              className={`rounded-md px-3 py-1.5 font-display text-xs font-semibold transition-colors ${
                selected
                  ? 'bg-[#B86443] text-[#FAF7EF]'
                  : 'border border-[#B7C9B1]/25 bg-[#1B2E29] text-[#B7C9B1]'
              }`}
            >
              Step {i + 1}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-[#B86443]/40 bg-[#1B2E29] p-4">
        <p className="font-display text-sm font-bold text-[#F1E9D2]">{active.title}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#B7C9B1]">{active.desc}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {active.formats.map((f) => (
            <span
              key={f}
              className="rounded-md bg-[#152521] px-2.5 py-1 font-mono-tech text-[11px] text-[#F1E9D2]"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
