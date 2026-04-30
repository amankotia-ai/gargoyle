import { useState, useEffect, useRef } from 'react';
import {
  Shield, Zap, Home as HomeIcon, Lock,
  Lightbulb, Thermometer, Video, ArrowRight, Apple,
  Mail, Phone, MapPin, Award,
  Target, Heart, Settings, AlertTriangle, Check,
  ChevronDown, X, User, Loader2, MousePointer,
  Layers, Move, Grid3X3, Monitor, Smartphone, Tablet
} from 'lucide-react';

// ─────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────

const tokens = {
  colors: {
    surface: {
      primary: '#F1EEE6',
      secondary: '#E6E1D6',
      tertiary: '#EAE5D9',
      inverse: '#2A2D30',
      dark: '#000000',
    },
    text: {
      primary: '#2A2D30',
      secondary: 'rgba(42, 45, 48, 0.8)',
      tertiary: 'rgba(42, 45, 48, 0.7)',
      muted: 'rgba(42, 45, 48, 0.6)',
      inverse: '#F1EEE6',
      inverseMuted: 'rgba(241, 238, 230, 0.8)',
      darkMode: '#FFFFFF',
    },
    border: {
      subtle: 'rgba(42, 45, 48, 0.15)',
      default: 'rgba(42, 45, 48, 0.25)',
      strong: 'rgba(42, 45, 48, 0.5)',
    },
  },
  darkTheme: {
    surface: { page: '#000000', card: '#171717', cardAlt: '#262626', cardHover: '#262626' },
    text: { primary: '#FFFFFF', secondary: '#A3A3A3', muted: '#737373', faint: '#525252' },
    border: { subtle: '#262626', default: '#404040', hover: '#525252' },
    accent: { green: '#4ADE80', orange: '#FB923C', yellow: '#FACC15' },
  },
  spacing: [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128],
  radii: { none: '0', sm: '0.375rem', md: '0.75rem', lg: '1rem', xl: '1.5rem', full: '9999px' },
};


// ─────────────────────────────────────────────────
// ATOMS — LIGHT THEME
// ─────────────────────────────────────────────────

function ColorSwatch({ color, name, value, dark = false }: { color: string; name: string; value: string; dark?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="group text-left w-full"
      onClick={() => { navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
    >
      <div className="relative">
        <div
          className={`w-full aspect-[3/2] rounded-lg mb-5 transition-all duration-500 ease-out group-hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.12)] ${dark ? 'ring-1 ring-white/[0.06]' : 'ring-1 ring-[#2A2D30]/[0.06]'}`}
          style={{ backgroundColor: color }}
        />
        <div className={`absolute inset-0 aspect-[3/2] rounded-lg flex items-center justify-center transition-all duration-300 ${copied ? 'opacity-100' : 'opacity-0'} ${dark ? 'bg-white/10 backdrop-blur-sm' : 'bg-black/[0.04] backdrop-blur-sm'}`}>
          <svg className={`w-4 h-4 transition-all duration-300 ${copied ? 'scale-100' : 'scale-75'} ${dark ? 'text-white/80' : 'text-[#2A2D30]/60'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
      </div>
      <p className="text-[13px] font-normal text-[#2A2D30] tracking-wide leading-tight">{name}</p>
      <p className="text-[11px] text-[#2A2D30]/55 font-mono mt-1.5 tabular-nums">{value}</p>
    </button>
  );
}

function TypeSample({ tag, className, children, spec }: { tag: string; className: string; children: string; spec: string }) {
  return (
    <div className="border-t border-[#2A2D30]/[0.08] pt-10 pb-10 group">
      <div className="grid grid-cols-[auto_1fr] gap-x-8 items-start">
        <div className="flex flex-col items-end pt-1 min-w-[80px]">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#2A2D30]/70 font-mono leading-none">{tag}</span>
          <span className="text-[10px] text-[#2A2D30]/60 font-mono mt-2 leading-tight text-right whitespace-pre-line">{spec.split(' · ').join('\n')}</span>
        </div>
        <div className={`${className} group-hover:opacity-80 transition-opacity duration-500`}>{children}</div>
      </div>
    </div>
  );
}

function IconDisplay({ icon, name }: { icon: React.ReactNode; name: string }) {
  return (
    <div className="flex flex-col items-center gap-3 group">
      <div className="w-14 h-14 rounded-lg border border-[#2A2D30]/[0.06] flex items-center justify-center text-[#2A2D30]/60 group-hover:text-[#2A2D30] group-hover:border-[#2A2D30]/[0.15] group-hover:shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] transition-all duration-500">
        {icon}
      </div>
      <span className="text-[9px] font-mono text-[#2A2D30]/70 tracking-[0.08em] group-hover:text-[#2A2D30]/70 transition-colors duration-500">{name}</span>
    </div>
  );
}

function SpacingBlock({ size }: { size: number }) {
  return (
    <div className="flex items-center gap-0 group">
      <span className="text-[10px] font-mono text-[#2A2D30]/65 w-10 text-right tabular-nums group-hover:text-[#2A2D30]/70 transition-colors duration-300">{size}</span>
      <div className="flex items-center ml-4 relative">
        <div className="h-px bg-[#2A2D30]/[0.08] absolute left-0" style={{ width: `${Math.min(size, 128)}px` }} />
        <div
          className="h-[6px] bg-[#2A2D30]/[0.07] group-hover:bg-[#2A2D30]/[0.15] transition-all duration-500 relative"
          style={{ width: `${Math.min(size, 128)}px` }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[#2A2D30]/20" />
          <div className="absolute right-0 top-0 bottom-0 w-px bg-[#2A2D30]/20" />
        </div>
      </div>
      <span className="text-[9px] font-mono text-[#2A2D30]/40 ml-3 group-hover:text-[#2A2D30]/70 transition-colors duration-300 tabular-nums">{size}px</span>
    </div>
  );
}

function Button({ variant = 'primary', size = 'md', children, icon }: { variant?: 'primary' | 'secondary' | 'ghost' | 'inverse'; size?: 'sm' | 'md' | 'lg'; children: React.ReactNode; icon?: React.ReactNode }) {
  const base = 'inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]';
  const btnV: Record<string, string> = {
    primary: 'bg-[#2A2D30] text-[#F1EEE6] hover:bg-[#1a1c1e] hover:shadow-[0_4px_20px_-4px_rgba(42,45,48,0.35)] active:shadow-none active:bg-[#2A2D30]',
    secondary: 'bg-transparent text-[#2A2D30] border border-[#2A2D30]/15 hover:border-[#2A2D30]/40 hover:shadow-[0_2px_12px_-3px_rgba(42,45,48,0.1)] active:border-[#2A2D30]/50',
    ghost: 'bg-transparent text-[#2A2D30]/70 hover:text-[#2A2D30] hover:bg-[#2A2D30]/[0.04] active:bg-[#2A2D30]/[0.08]',
    inverse: 'bg-[#F1EEE6] text-[#2A2D30] hover:bg-white hover:shadow-[0_4px_20px_-4px_rgba(241,238,230,0.5)] active:bg-[#F1EEE6]',
  };
  const btnS: Record<string, string> = { sm: 'px-5 py-2.5 text-[10px]', md: 'px-7 py-3.5 text-[11px]', lg: 'px-9 py-[18px] text-[11px]' };
  return <button className={`${base} ${btnV[variant]} ${btnS[size]}`}>{children}{icon}</button>;
}

function Badge({ children, variant = 'default' }: { children: string; variant?: 'default' | 'subtle' | 'inverse' }) {
  const bdgV: Record<string, string> = {
    default: 'bg-[#2A2D30]/[0.05] text-[#2A2D30]/60 ring-1 ring-[#2A2D30]/[0.04]',
    subtle: 'bg-transparent text-[#2A2D30]/55 ring-1 ring-[#2A2D30]/[0.08]',
    inverse: 'bg-[#2A2D30] text-[#F1EEE6]',
  };
  return <span className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-[9px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 ${bdgV[variant]}`}>{children}</span>;
}

function Toast({ message, variant = 'info' }: { message: string; variant?: 'success' | 'info' | 'warning' }) {
  const dotColor: Record<string, string> = {
    success: 'bg-emerald-400',
    info: 'bg-[#F1EEE6]/50',
    warning: 'bg-amber-400',
  };
  return (
    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full shadow-lg transition-all duration-300 bg-[#2A2D30] text-[#F1EEE6]">
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor[variant]}`} />
      <span className="text-[12px] font-medium tracking-[0.1em]">{message}</span>
    </div>
  );
}

function StatusBadge({ status, dark = false }: { status: 'open' | 'in_progress' | 'resolved'; dark?: boolean }) {
  const labels: Record<string, string> = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved' };
  const dots: Record<string, string> = { open: 'bg-amber-500', in_progress: 'bg-[#2A2D30]/40', resolved: 'bg-emerald-500' };
  const darkDots: Record<string, string> = { open: 'bg-amber-400', in_progress: 'bg-[#F1EEE6]/40', resolved: 'bg-emerald-400' };
  return (
    <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[9px] font-semibold tracking-[0.2em] uppercase ${
      dark
        ? 'bg-[#F1EEE6]/[0.04] text-[#F1EEE6]/50 ring-1 ring-[#F1EEE6]/[0.06]'
        : 'bg-[#2A2D30]/[0.03] text-[#2A2D30]/70 ring-1 ring-[#2A2D30]/[0.06]'
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dark ? darkDots[status] : dots[status]}`} />
      {labels[status]}
    </span>
  );
}

function Overline({ children }: { children: string }) {
  return <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 block">{children}</span>;
}


function DotIndicator({ active = false }: { active?: boolean }) {
  return (
    <div className={`w-[5px] h-[5px] rounded-full transition-all duration-500 ease-out ${active ? 'bg-[#2A2D30]' : 'bg-[#2A2D30]/15 hover:bg-[#2A2D30]/30'}`} />
  );
}


// ─────────────────────────────────────────────────
// ATOMS — DARK THEME
// ─────────────────────────────────────────────────

function DarkColorSwatch({ color, name, value }: { color: string; name: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button className="group text-left w-full" onClick={() => { navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
      <div className="relative">
        {/* Checkerboard-style contrast frame so dark-on-dark swatches are visible */}
        <div className="w-full aspect-[3/2] rounded-lg mb-5 p-[1px] bg-[#F1EEE6]/[0.12] transition-all duration-500 group-hover:bg-[#F1EEE6]/[0.2]">
          <div className="w-full h-full rounded-[7px]" style={{ backgroundColor: color }} />
        </div>
        <div className={`absolute inset-0 aspect-[3/2] rounded-lg flex items-center justify-center transition-all duration-300 ${copied ? 'opacity-100' : 'opacity-0'} bg-white/[0.06] backdrop-blur-sm`}>
          <svg className={`w-4 h-4 transition-all duration-300 ${copied ? 'scale-100' : 'scale-75'} text-[#F1EEE6]/80`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
      </div>
      <p className="text-[13px] font-normal text-[#F1EEE6] tracking-wide leading-tight">{name}</p>
      <p className="text-[11px] text-[#F1EEE6]/55 font-mono mt-1.5 tabular-nums">{value}</p>
    </button>
  );
}

function DarkButton({ variant = 'primary', children, icon }: { variant?: 'primary' | 'secondary' | 'outline'; children: React.ReactNode; icon?: React.ReactNode }) {
  const base = 'inline-flex items-center justify-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]';
  const dkV: Record<string, string> = {
    primary: 'bg-[#F1EEE6] text-[#2A2D30] hover:bg-white hover:shadow-[0_4px_20px_-4px_rgba(241,238,230,0.4)] active:bg-[#F1EEE6] active:shadow-none',
    secondary: 'bg-transparent text-[#F1EEE6]/70 border border-[#F1EEE6]/15 hover:border-[#F1EEE6]/40 hover:text-[#F1EEE6] active:border-[#F1EEE6]/50',
    outline: 'bg-[#F1EEE6]/[0.04] text-[#F1EEE6]/70 hover:bg-[#F1EEE6]/[0.08] hover:text-[#F1EEE6] active:bg-[#F1EEE6]/[0.12]',
  };
  const dkS = 'px-7 py-3.5 text-[11px]';
  return <button className={`${base} ${dkV[variant]} ${dkS}`}>{children}{icon}</button>;
}

function DarkToast({ message, variant = 'info' }: { message: string; variant?: 'success' | 'info' | 'warning' }) {
  const dotColor: Record<string, string> = {
    success: 'bg-emerald-400',
    info: 'bg-[#F1EEE6]/50',
    warning: 'bg-amber-400',
  };
  return (
    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full shadow-lg transition-all duration-300 bg-[#F1EEE6] text-[#2A2D30]">
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor[variant]}`} />
      <span className="text-[12px] font-medium tracking-[0.1em]">{message}</span>
    </div>
  );
}

function FormInput({ label, placeholder, type = 'text', textarea = false }: { label: string; placeholder: string; type?: string; textarea?: boolean }) {
  const inputClass = 'w-full px-0 py-4 bg-transparent border-0 border-b border-[#F1EEE6]/[0.08] text-[#F1EEE6]/90 font-light tracking-[0.01em] text-[16px] placeholder-[#F1EEE6]/15 focus:outline-none focus:border-[#F1EEE6]/25 transition-all duration-500';
  return (
    <div className="group">
      <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-2 group-focus-within:text-[#F1EEE6]/65 transition-colors duration-500">{label}</label>
      {textarea ? (
        <textarea className={`${inputClass} resize-none`} rows={3} placeholder={placeholder} />
      ) : (
        <input type={type} className={inputClass} placeholder={placeholder} />
      )}
    </div>
  );
}

function DarkToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <button onClick={() => setOn(!on)} className={`relative w-12 h-7 rounded-full transition-all duration-500 ${on ? 'bg-[#F1EEE6]' : 'bg-[#F1EEE6]/15'}`}>
      <span className={`absolute top-1 w-5 h-5 bg-[#2A2D30] rounded-full shadow-sm transition-all duration-500 ${on ? 'left-6' : 'left-1'}`} />
    </button>
  );
}

function DarkListBullet({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-5 py-5 border-b border-[#F1EEE6]/[0.06] last:border-0 group">
      <div className="w-[3px] h-[3px] rounded-full bg-[#F1EEE6]/20 mt-[11px] flex-shrink-0 group-hover:bg-[#F1EEE6]/60 transition-colors duration-500" />
      <span className="text-[#F1EEE6]/80 font-light tracking-wide text-lg group-hover:text-[#F1EEE6]/90 transition-colors duration-500">{text}</span>
    </div>
  );
}

function DarkRangeSlider({ label, min = 0, max = 100, value: controlledValue, onChange }: { label: string; min?: number; max?: number; value?: number; onChange?: (v: number) => void }) {
  const [internalValue, setInternalValue] = useState(Math.round((min + max) / 2));
  const value = controlledValue ?? internalValue;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    if (onChange) onChange(v);
    else setInternalValue(v);
  };
  return (
    <div className="group">
      <div className="flex items-baseline justify-between mb-4">
        <label className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 group-hover:text-[#F1EEE6]/65 transition-colors duration-500">{label}</label>
        <span className="text-[15px] font-light text-[#F1EEE6]/70 tabular-nums">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={handleChange}
        className="w-full h-[2px] appearance-none bg-[#F1EEE6]/[0.08] rounded-full outline-none cursor-pointer accent-[#F1EEE6] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#F1EEE6] [&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.3)] [&::-webkit-slider-thumb]:transition-shadow [&::-webkit-slider-thumb]:duration-300 [&::-webkit-slider-thumb]:hover:shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
      />
      <div className="flex justify-between mt-2">
        <span className="text-[9px] font-mono text-[#F1EEE6]/65 tabular-nums">{min}</span>
        <span className="text-[9px] font-mono text-[#F1EEE6]/65 tabular-nums">{max}</span>
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────
// SHADOW / ELEVATION TOKENS
// ─────────────────────────────────────────────────

const shadows = {
  light: [
    { name: 'Subtle', value: '0 2px 12px -2px rgba(0,0,0,0.06)', usage: 'Cards at rest, badges' },
    { name: 'Medium', value: '0 4px 20px -4px rgba(42,45,48,0.15)', usage: 'Hover states, dropdowns' },
    { name: 'Elevated', value: '0 8px 30px -4px rgba(0,0,0,0.12)', usage: 'Modals, popovers' },
    { name: 'Heavy', value: '0 4px 20px -4px rgba(42,45,48,0.35)', usage: 'Buttons, floating actions' },
  ],
  dark: [
    { name: 'Subtle', value: '0 2px 12px -2px rgba(0,0,0,0.3)', usage: 'Cards at rest' },
    { name: 'Medium', value: '0 4px 20px -4px rgba(0,0,0,0.5)', usage: 'Hover states' },
    { name: 'Elevated', value: '0 8px 30px -4px rgba(0,0,0,0.6)', usage: 'Modals, popovers' },
    { name: 'Glow', value: '0 4px 20px -4px rgba(241,238,230,0.4)', usage: 'Inverse buttons, emphasis' },
  ],
};

const motionTokens = {
  durations: [
    { name: 'Instant', value: '150ms', usage: 'Toggles, checkboxes' },
    { name: 'Fast', value: '300ms', usage: 'Hover states, buttons' },
    { name: 'Normal', value: '500ms', usage: 'Cards, borders, opacity' },
    { name: 'Slow', value: '700ms', usage: 'Icon transitions, complex states' },
    { name: 'Dramatic', value: '1000ms', usage: 'Page reveals, hero animations' },
  ],
  easings: [
    { name: 'Default', value: 'cubic-bezier(0.4, 0, 0.2, 1)', css: 'ease-out' },
    { name: 'Smooth', value: 'cubic-bezier(0.23, 1, 0.32, 1)', css: 'custom' },
    { name: 'Bounce', value: 'cubic-bezier(0.34, 1.56, 0.64, 1)', css: 'custom' },
    { name: 'GSAP Power3', value: 'M0,0 C0.215,0.61 0.355,1 1,1', css: 'power3.out' },
    { name: 'GSAP Power4', value: 'M0,0 C0.25,0.74 0.22,1 1,1', css: 'power4.out' },
  ],
  gsapPatterns: [
    { name: 'Stagger Fade', from: 'y: 30, opacity: 0', dur: '1.2s', stagger: '0.1s', ease: 'power3.out', usage: 'Hero content reveals' },
    { name: 'Page Title', from: 'y: 60, opacity: 0', dur: '1.0s', stagger: '—', ease: 'power4.out', usage: 'Page heading entrances' },
    { name: 'Section Reveal', from: 'y: 80, opacity: 0', dur: '1.0s', stagger: '0.2s', ease: 'power4.out', usage: 'Content section entrances' },
    { name: 'Scale In', from: 'scale: 0.9, opacity: 0', dur: '1.0s', stagger: '0.15s', ease: 'power4.out', usage: 'Card grid entrances' },
    { name: 'Slide Right', from: 'x: -30, opacity: 0', dur: '0.5s', stagger: '0.1s', ease: 'power3.out', usage: 'Mobile menu items' },
    { name: 'Page Loader', from: 'yPercent: 0', dur: '1.1s', stagger: '—', ease: 'power4.out', usage: 'Initial page reveal overlay' },
  ],
};

const layoutTokens = {
  containers: [
    { name: 'Narrow', value: 'max-w-3xl', px: '768px', usage: 'Text-heavy content, forms' },
    { name: 'Default', value: 'max-w-5xl', px: '1024px', usage: 'Standard page content' },
    { name: 'Wide', value: 'max-w-6xl', px: '1152px', usage: 'Feature grids' },
    { name: 'Full', value: 'max-w-7xl', px: '1280px', usage: 'Page container, navigation' },
  ],
  breakpoints: [
    { name: 'Mobile', prefix: 'default', min: '0px', icon: 'smartphone' },
    { name: 'Tablet', prefix: 'md:', min: '768px', icon: 'tablet' },
    { name: 'Desktop', prefix: 'lg:', min: '1024px', icon: 'monitor' },
  ],
  grids: [
    { cols: 2, gap: 'gap-6 md:gap-12', usage: 'Contact layout, account panels' },
    { cols: 3, gap: 'gap-x-12 gap-y-24', usage: 'Feature cards, value props' },
    { cols: 4, gap: 'gap-8', usage: 'Process steps, footer columns' },
    { cols: 12, gap: 'gap-8', usage: 'Asymmetric layouts (col-span-3 + col-span-9)' },
  ],
  sectionSpacing: [
    { name: 'Section Padding', value: 'py-32 md:py-48', px: '128px / 192px' },
    { name: 'Block Gap', value: 'mb-24 md:mb-32', px: '96px / 128px' },
    { name: 'Component Gap', value: 'space-y-6 or gap-12', px: '24px / 48px' },
    { name: 'Element Gap', value: 'gap-3 to gap-8', px: '12px to 32px' },
  ],
};

function ShadowSwatch({ name, value, usage, dark = false }: { name: string; value: string; usage: string; dark?: boolean }) {
  return (
    <div className="group">
      <div
        className={`w-full aspect-[2/1] rounded-xl mb-4 transition-all duration-500 ${
          dark ? 'bg-[#1f2123]' : 'bg-white'
        }`}
        style={{ boxShadow: value }}
      />
      <p className={`text-[13px] font-normal tracking-wide leading-tight ${dark ? 'text-[#F1EEE6]' : 'text-[#2A2D30]'}`}>{name}</p>
      <p className={`text-[10px] font-mono mt-1 ${dark ? 'text-[#F1EEE6]/40' : 'text-[#2A2D30]/40'}`}>{usage}</p>
      <p className={`text-[9px] font-mono mt-1 break-all ${dark ? 'text-[#F1EEE6]/25' : 'text-[#2A2D30]/25'}`}>{value}</p>
    </div>
  );
}

function RadiusSwatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="group flex flex-col items-center">
      <div
        className="w-20 h-20 border-2 border-[#2A2D30]/20 bg-[#2A2D30]/[0.03] group-hover:border-[#2A2D30]/40 group-hover:bg-[#2A2D30]/[0.06] transition-all duration-500 mb-3"
        style={{ borderRadius: value }}
      />
      <p className="text-[12px] font-medium text-[#2A2D30] tracking-wide">{name}</p>
      <p className="text-[10px] font-mono text-[#2A2D30]/45 mt-0.5">{value}</p>
    </div>
  );
}

function BorderSwatch({ name, value, visual }: { name: string; value: string; visual: string }) {
  return (
    <div className="group">
      <div className={`w-full h-16 rounded-xl border-2 mb-3 transition-all duration-500 group-hover:scale-[1.02]`} style={{ borderColor: visual }} />
      <p className="text-[12px] font-medium text-[#2A2D30] tracking-wide">{name}</p>
      <p className="text-[10px] font-mono text-[#2A2D30]/45 mt-0.5">{value}</p>
    </div>
  );
}

function MotionDurationBar({ name, value, usage, ms }: { name: string; value: string; usage: string; ms: number }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="group flex items-center gap-6">
      <span className="text-[11px] font-mono text-[#2A2D30]/50 w-16 text-right tabular-nums flex-shrink-0">{value}</span>
      <button
        onClick={() => { setPlaying(true); setTimeout(() => setPlaying(false), ms + 100); }}
        className="flex-1 relative h-8 bg-[#2A2D30]/[0.03] rounded-full overflow-hidden cursor-pointer"
      >
        <div
          className={`absolute left-0 top-0 bottom-0 bg-[#2A2D30]/10 rounded-full transition-all ${playing ? 'opacity-100' : 'opacity-0'}`}
          style={{
            width: playing ? '100%' : '0%',
            transitionDuration: `${ms}ms`,
            transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
          }}
        />
        <div className={`absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#2A2D30] transition-all ${playing ? 'opacity-0 scale-75' : 'opacity-20 group-hover:opacity-40'}`} style={{ transitionDuration: `${ms}ms` }} />
      </button>
      <div className="flex-shrink-0 w-48">
        <p className="text-[12px] font-medium text-[#2A2D30] tracking-wide">{name}</p>
        <p className="text-[10px] text-[#2A2D30]/45">{usage}</p>
      </div>
    </div>
  );
}

function InteractiveStateDemo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center justify-center min-h-[56px]">{children}</div>
      <span className="text-[9px] font-mono text-[#2A2D30]/50 tracking-[0.1em] uppercase">{label}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────
// TOC NAVIGATION
// ─────────────────────────────────────────────────

const tocSections = [
  { id: 'foundations-light', label: '01 Foundations', num: '01' },
  { id: 'foundations-dark', label: '02 Dark Foundations', num: '02' },
  { id: 'shadows-borders', label: '03 Shadows & Borders', num: '03' },
  { id: 'motion', label: '04 Motion & Animation', num: '04' },
  { id: 'patterns-light', label: '05 Light Patterns', num: '05' },
  { id: 'patterns-dark', label: '06 Dark Patterns', num: '06' },
  { id: 'interactive-states', label: '07 Interactive States', num: '07' },
  { id: 'layout-system', label: '08 Layout System', num: '08' },
  { id: 'sections-light', label: '09 Light Sections', num: '09' },
  { id: 'sections-dark', label: '10 Dark Sections', num: '10' },
];

function TOCNav({ activeSection }: { activeSection: string }) {
  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col gap-2.5">
      {tocSections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={`group flex items-center gap-3 transition-all duration-300 ${activeSection === s.id ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}
          onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }); }}
        >
          <span className={`text-[8px] font-mono tracking-[0.15em] transition-all duration-300 ${activeSection === s.id ? 'text-[#2A2D30] translate-x-0' : 'text-[#2A2D30] -translate-x-1 group-hover:translate-x-0'}`}>{s.num}</span>
          <span className={`w-4 h-px transition-all duration-300 ${activeSection === s.id ? 'bg-[#2A2D30] w-6' : 'bg-[#2A2D30]/40'}`} />
        </a>
      ))}
    </nav>
  );
}


// ─────────────────────────────────────────────────
// MOLECULES — LIGHT THEME
// ─────────────────────────────────────────────────


function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col group">
      <div className="text-[#2A2D30] mb-8 opacity-60 group-hover:opacity-100 transition-opacity duration-700">{icon}</div>
      <h3 className="font-display text-3xl font-normal mb-4 text-[#2A2D30] tracking-normal">{title}</h3>
      <p className="text-[#2A2D30]/80 font-light leading-relaxed tracking-wide text-[15px]">{description}</p>
    </div>
  );
}

function BenefitLine({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-5 py-6 border-b border-[#2A2D30]/10 last:border-0 group cursor-default">
      <div className="w-1.5 h-1.5 rounded-full bg-[#2A2D30]/40 flex-shrink-0 group-hover:bg-[#2A2D30] transition-colors duration-500" />
      <span className="text-[#2A2D30]/80 font-light tracking-wide text-[17px] group-hover:text-[#2A2D30] transition-colors duration-500">{text}</span>
    </div>
  );
}

function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="group border-t border-[#2A2D30]/15 pt-8 flex flex-col">
      <div className="text-[4rem] font-display text-[#2A2D30] mb-6 opacity-20 group-hover:opacity-40 transition-opacity duration-700 leading-none">{number}</div>
      <h3 className="text-[11px] font-semibold text-[#2A2D30] mb-4 uppercase tracking-[0.3em]">{title}</h3>
      <p className="text-[#2A2D30]/80 font-light leading-relaxed tracking-wide text-[15px]">{description}</p>
    </div>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center group">
      <div className="font-display text-6xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none group-hover:scale-[1.02] transition-transform duration-500">{value}</div>
      <div className="w-8 h-px bg-[#2A2D30]/15 mx-auto mt-5 mb-4" />
      <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60">{label}</p>
    </div>
  );
}

function NavLink({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <span className={`relative px-5 py-2 text-[13px] tracking-[0.04em] transition-all duration-300 cursor-pointer ${active ? 'text-[#2A2D30] font-medium' : 'text-[#2A2D30]/80 font-light hover:text-[#2A2D30]/80'}`}>
      {label}
      {active && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-[#2A2D30]" />}
    </span>
  );
}


function TextLink({ children, arrow = false }: { children: string; arrow?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-[#2A2D30] text-xs font-medium tracking-[0.15em] uppercase hover:opacity-50 transition-opacity duration-300 cursor-pointer group">
      {children}
      {arrow && <ArrowRight strokeWidth={2} className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />}
    </span>
  );
}

function TogglePair() {
  const [on, setOn] = useState(false);
  return (
    <button onClick={() => setOn(!on)} className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${on ? 'bg-[#2A2D30]' : 'bg-[#2A2D30]/15'}`}>
      <div className={`absolute top-1 w-5 h-5 rounded-full bg-[#F1EEE6] shadow-sm transition-all duration-300 ${on ? 'left-6' : 'left-1'}`} />
    </button>
  );
}

function LightFormInput({ label, placeholder, type = 'text', textarea = false }: { label: string; placeholder: string; type?: string; textarea?: boolean }) {
  const inputClass = 'w-full px-0 py-4 bg-transparent border-0 border-b border-[#2A2D30]/[0.08] text-[#2A2D30]/90 font-light tracking-[0.01em] text-[16px] placeholder-[#2A2D30]/20 focus:outline-none focus:border-[#2A2D30]/25 transition-all duration-500';
  return (
    <div className="group">
      <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/55 mb-2 group-focus-within:text-[#2A2D30]/70 transition-colors duration-500">{label}</label>
      {textarea ? (
        <textarea className={`${inputClass} resize-none`} rows={3} placeholder={placeholder} />
      ) : (
        <input type={type} className={inputClass} placeholder={placeholder} />
      )}
    </div>
  );
}

function RangeSlider({ label, min = 0, max = 100, value: controlledValue, onChange }: { label: string; min?: number; max?: number; value?: number; onChange?: (v: number) => void }) {
  const [internalValue, setInternalValue] = useState(Math.round((min + max) / 2));
  const value = controlledValue ?? internalValue;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    if (onChange) onChange(v);
    else setInternalValue(v);
  };
  return (
    <div className="group">
      <div className="flex items-baseline justify-between mb-4">
        <label className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/55 group-hover:text-[#2A2D30]/70 transition-colors duration-500">{label}</label>
        <span className="text-[15px] font-light text-[#2A2D30]/70 tabular-nums">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={handleChange}
        className="w-full h-[2px] appearance-none bg-[#2A2D30]/[0.08] rounded-full outline-none cursor-pointer accent-[#2A2D30] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#2A2D30] [&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.15)] [&::-webkit-slider-thumb]:transition-shadow [&::-webkit-slider-thumb]:duration-300 [&::-webkit-slider-thumb]:hover:shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
      />
      <div className="flex justify-between mt-2">
        <span className="text-[9px] font-mono text-[#2A2D30]/60 tabular-nums">{min}</span>
        <span className="text-[9px] font-mono text-[#2A2D30]/60 tabular-nums">{max}</span>
      </div>
    </div>
  );
}

function LightToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <button onClick={() => setOn(!on)} className={`relative w-12 h-7 rounded-full transition-all duration-500 ${on ? 'bg-[#2A2D30]' : 'bg-[#2A2D30]/15'}`}>
      <span className={`absolute top-1 w-5 h-5 bg-[#F1EEE6] rounded-full shadow-sm transition-all duration-500 ${on ? 'left-6' : 'left-1'}`} />
    </button>
  );
}

function LightToggleCard({ icon, title, active = false }: { icon: React.ReactNode; title: string; active?: boolean }) {
  return (
    <div className={`p-5 rounded-2xl border transition-all duration-500 flex items-center gap-4 cursor-pointer ${
      active ? 'border-[#2A2D30]/20 text-[#2A2D30] bg-[#2A2D30]/[0.04]' : 'border-[#2A2D30]/[0.06] text-[#2A2D30]/60 hover:border-[#2A2D30]/15'
    }`}>
      <div className={`transition-all duration-500 ${active ? 'opacity-100' : 'opacity-30'}`}>{icon}</div>
      <span className="text-[13px] font-light tracking-[0.02em]">{title}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#2A2D30]/50" />}
    </div>
  );
}

function ComparisonCard({ title, description, pros, cons, bestFor }: { title: string; description: string; pros: string[]; cons: string[]; bestFor: string }) {
  return (
    <div className="rounded-2xl border border-[#2A2D30]/[0.06] p-8">
      <h3 className="font-display text-2xl font-normal text-[#2A2D30] mb-2 tracking-normal">{title}</h3>
      <p className="text-[14px] text-[#2A2D30]/80 font-light mb-6">{description}</p>
      <div className="mb-5">
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55 block mb-3">Advantages</span>
        <div className="space-y-2.5">
          {pros.map((p, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 flex-shrink-0" />
              <span className="text-[14px] text-[#2A2D30]/80 font-light tracking-wide">{p}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mb-6">
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55 block mb-3">Considerations</span>
        <div className="space-y-2.5">
          {cons.map((c, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500/50 flex-shrink-0" />
              <span className="text-[14px] text-[#2A2D30]/80 font-light tracking-wide">{c}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[#2A2D30]/[0.06] pt-4">
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55">Best for</span>
        <p className="text-[14px] text-[#2A2D30]/80 font-light mt-1">{bestFor}</p>
      </div>
    </div>
  );
}

function AccordionItem({ title, children, defaultOpen = false }: { title: string; children: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#2A2D30]/10">
      <button
        className="flex items-center justify-between w-full py-6 cursor-pointer group"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[17px] text-[#2A2D30]/80 font-light tracking-wide group-hover:text-[#2A2D30] transition-colors duration-300">{title}</span>
        <ChevronDown strokeWidth={2} className={`w-4 h-4 text-[#2A2D30]/55 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-[15px] text-[#2A2D30]/80 font-light leading-relaxed pb-6">{children}</p>
      </div>
    </div>
  );
}

function TabBar({ tabs, active, onChange }: { tabs: string[]; active: number; onChange: (i: number) => void }) {
  return (
    <div className="flex items-center gap-0 border-b border-[#2A2D30]/10">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          className={`px-6 py-4 text-[13px] tracking-[0.04em] cursor-pointer transition-all duration-300 relative ${
            i === active
              ? 'text-[#2A2D30] font-medium'
              : 'text-[#2A2D30]/80 font-light hover:text-[#2A2D30]/70'
          }`}
          onClick={() => onChange(i)}
        >
          {tab}
          {i === active && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2A2D30]" />
          )}
        </button>
      ))}
    </div>
  );
}


function ServiceRequestItem({ subject, date, details, status }: { subject: string; date: string; details: string; status: 'open' | 'in_progress' | 'resolved' }) {
  return (
    <div className="p-5 rounded-2xl border border-[#2A2D30]/[0.06] hover:border-[#2A2D30]/15 transition-all duration-300 group">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[15px] font-medium text-[#2A2D30] tracking-wide">{subject}</span>
        <StatusBadge status={status} />
      </div>
      <p className="text-[11px] text-[#2A2D30]/70 font-mono mb-3">{date}</p>
      <p className="text-[14px] text-[#2A2D30]/80 font-light leading-relaxed line-clamp-2">{details}</p>
    </div>
  );
}

function PersonCard({ name, role, bio }: { name: string; role: string; bio: string }) {
  return (
    <div className="flex flex-col items-center text-center group">
      <div className="w-20 h-20 rounded-full bg-[#E6E1D6] mb-6 group-hover:ring-2 ring-[#2A2D30]/10 ring-offset-4 ring-offset-[#F1EEE6] transition-all duration-500 flex items-center justify-center">
        <User strokeWidth={2} className="w-8 h-8 text-[#2A2D30]/65" />
      </div>
      <h4 className="font-display text-xl font-normal text-[#2A2D30] mb-1 tracking-normal">{name}</h4>
      <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#2A2D30]/55 mb-4">{role}</p>
      <p className="text-[14px] text-[#2A2D30]/80 font-light leading-relaxed max-w-xs">{bio}</p>
    </div>
  );
}

function MetricCard({ label, value, trend, trendValue }: { label: string; value: string; trend?: 'up' | 'down'; trendValue?: string }) {
  return (
    <div className="p-6 rounded-2xl border border-[#2A2D30]/[0.06] group hover:border-[#2A2D30]/15 transition-all duration-300">
      <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-3">{label}</p>
      <p className="font-display text-4xl font-normal text-[#2A2D30] tracking-normal mb-2">{value}</p>
      {trend && trendValue && (
        <div className="flex items-center gap-1.5 text-[12px]">
          <span className={`font-medium ${trend === 'up' ? 'text-emerald-600/70' : 'text-red-500/60'}`}>
            {trend === 'up' ? '↑' : '↓'}
          </span>
          <span className={`font-medium ${trend === 'up' ? 'text-emerald-600/70' : 'text-red-500/60'}`}>
            {trendValue}
          </span>
        </div>
      )}
    </div>
  );
}


// ─────────────────────────────────────────────────
// MOLECULES — DARK THEME
// ─────────────────────────────────────────────────

function DarkPageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h1 className="font-display text-5xl md:text-7xl font-normal text-[#F1EEE6] tracking-normal leading-none mb-6">{title}</h1>
      <p className="text-[15px] text-[#F1EEE6]/80 font-light max-w-md leading-relaxed tracking-wide">{subtitle}</p>
    </div>
  );
}


function DarkServiceCard({ icon, title, description, features }: { icon: React.ReactNode; title: string; description: string; features: string[] }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#F1EEE6]/[0.06] hover:border-[#F1EEE6]/[0.12] transition-all duration-700 group">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F1EEE6]/[0.04] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="relative p-10 md:p-12">
        <div className="flex items-start justify-between mb-10">
          <div className="w-12 h-12 rounded-2xl bg-[#F1EEE6]/[0.04] border border-[#F1EEE6]/[0.08] flex items-center justify-center text-[#F1EEE6]/50 group-hover:text-[#F1EEE6] group-hover:border-[#F1EEE6]/[0.15] transition-all duration-700">
            {icon}
          </div>
          <ArrowRight strokeWidth={2} className="w-5 h-5 text-[#F1EEE6]/0 group-hover:text-[#F1EEE6]/65 translate-x-0 group-hover:translate-x-1 transition-all duration-700" />
        </div>
        <h3 className="font-display text-3xl md:text-4xl font-normal mb-5 text-[#F1EEE6] tracking-normal leading-tight">{title}</h3>
        <p className="text-[#F1EEE6]/80 font-light leading-relaxed tracking-wide text-[15px] max-w-md mb-12">{description}</p>
        <div className="border-t border-[#F1EEE6]/[0.06] pt-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
            {features.map((f, i) => (
              <span key={i} className="inline-flex items-center">
                <span className="text-[12px] tracking-[0.08em] uppercase text-[#F1EEE6]/55 font-medium group-hover:text-[#F1EEE6]/50 transition-colors duration-500">{f}</span>
                {i < features.length - 1 && <span className="text-[#F1EEE6]/65 mx-3 text-xs select-none">/</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DarkValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group p-10 rounded-3xl border border-[#F1EEE6]/[0.06] hover:border-[#F1EEE6]/[0.12] transition-all duration-700 text-left relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F1EEE6]/[0.08] to-transparent group-hover:via-[#F1EEE6]/[0.2] transition-all duration-700" />
      <div className="mb-8 text-[#F1EEE6]/50 group-hover:text-[#F1EEE6]/70 transition-all duration-700">{icon}</div>
      <h3 className="font-display text-2xl font-normal text-[#F1EEE6] mb-4 tracking-normal leading-snug">{title}</h3>
      <p className="text-[#F1EEE6]/80 font-light leading-[1.8] tracking-wide text-[14px]">{description}</p>
    </div>
  );
}

function DarkContactInfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="group py-7 border-b border-[#F1EEE6]/[0.06] last:border-0">
      <div className="flex items-baseline gap-6">
        <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 w-20 flex-shrink-0 group-hover:text-[#F1EEE6]/65 transition-colors duration-500">{label}</p>
        <p className="text-[17px] text-[#F1EEE6]/80 font-light tracking-[0.01em] group-hover:text-[#F1EEE6]/90 transition-colors duration-500">{value}</p>
      </div>
    </div>
  );
}

function DarkToggleCard({ icon, title, active = false }: { icon: React.ReactNode; title: string; active?: boolean }) {
  return (
    <div className={`relative p-5 rounded-2xl border transition-all duration-500 flex items-center gap-4 cursor-pointer overflow-hidden ${
      active ? 'border-[#F1EEE6]/20 text-[#F1EEE6]' : 'border-[#F1EEE6]/[0.06] text-[#F1EEE6]/65 hover:border-[#F1EEE6]/15'
    }`}>
      {active && <div className="absolute inset-0 bg-gradient-to-br from-[#F1EEE6]/[0.06] to-transparent" />}
      <div className={`relative transition-all duration-500 ${active ? 'opacity-100' : 'opacity-30'}`}>{icon}</div>
      <span className="relative text-[13px] font-light tracking-[0.02em]">{title}</span>
      {active && <div className="relative ml-auto w-1.5 h-1.5 rounded-full bg-[#F1EEE6]/40" />}
    </div>
  );
}

function WarningBox({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#F1EEE6]/[0.06]">
      <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-amber-400/60 via-amber-400/20 to-transparent" />
      <div className="p-6 pl-7">
        <div className="flex items-center gap-3 mb-3">
          <AlertTriangle strokeWidth={2} className="w-4 h-4 text-amber-400/80" />
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-amber-400/80">{title}</span>
        </div>
        <p className="text-[14px] text-[#F1EEE6]/80 font-light tracking-wide leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function DarkComparisonCard({ title, description, pros, cons, bestFor }: { title: string; description: string; pros: string[]; cons: string[]; bestFor: string }) {
  return (
    <div className="rounded-2xl border border-[#F1EEE6]/[0.06] p-8">
      <h3 className="font-display text-2xl font-normal text-[#F1EEE6] mb-2 tracking-normal">{title}</h3>
      <p className="text-[14px] text-[#F1EEE6]/80 font-light mb-6">{description}</p>
      <div className="mb-5">
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F1EEE6]/65 block mb-3">Advantages</span>
        <div className="space-y-2.5">
          {pros.map((p, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]/60 flex-shrink-0" />
              <span className="text-[14px] text-[#F1EEE6]/80 font-light tracking-wide">{p}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mb-6">
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F1EEE6]/65 block mb-3">Considerations</span>
        <div className="space-y-2.5">
          {cons.map((c, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FB923C]/50 flex-shrink-0" />
              <span className="text-[14px] text-[#F1EEE6]/80 font-light tracking-wide">{c}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[#F1EEE6]/[0.06] pt-4">
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F1EEE6]/65">Best for</span>
        <p className="text-[14px] text-[#F1EEE6]/80 font-light mt-1">{bestFor}</p>
      </div>
    </div>
  );
}

function DarkAccordionItem({ title, children, defaultOpen = false }: { title: string; children: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#F1EEE6]/[0.06]">
      <button
        className="flex items-center justify-between w-full py-6 cursor-pointer group"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[17px] text-[#F1EEE6]/80 font-light tracking-wide group-hover:text-[#F1EEE6]/90 transition-colors duration-300">{title}</span>
        <ChevronDown strokeWidth={2} className={`w-4 h-4 text-[#F1EEE6]/65 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-[15px] text-[#F1EEE6]/80 font-light leading-relaxed pb-6">{children}</p>
      </div>
    </div>
  );
}

function DarkTabBar({ tabs, active, onChange }: { tabs: string[]; active: number; onChange: (i: number) => void }) {
  return (
    <div className="flex items-center gap-0 border-b border-[#F1EEE6]/[0.06]">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          className={`px-6 py-4 text-[13px] tracking-[0.04em] cursor-pointer transition-all duration-300 relative ${
            i === active
              ? 'text-[#F1EEE6] font-medium'
              : 'text-[#F1EEE6]/80 font-light hover:text-[#F1EEE6]/70'
          }`}
          onClick={() => onChange(i)}
        >
          {tab}
          {i === active && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F1EEE6]" />
          )}
        </button>
      ))}
    </div>
  );
}


function DarkServiceRequestItem({ subject, date, details, status }: { subject: string; date: string; details: string; status: 'open' | 'in_progress' | 'resolved' }) {
  return (
    <div className="p-5 rounded-2xl border border-[#F1EEE6]/[0.06] hover:border-[#F1EEE6]/15 transition-all duration-300 group">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[15px] font-medium text-[#F1EEE6] tracking-wide">{subject}</span>
        <StatusBadge status={status} dark />
      </div>
      <p className="text-[11px] text-[#F1EEE6]/65 font-mono mb-3">{date}</p>
      <p className="text-[14px] text-[#F1EEE6]/80 font-light leading-relaxed line-clamp-2">{details}</p>
    </div>
  );
}

function DarkPersonCard({ name, role, bio }: { name: string; role: string; bio: string }) {
  return (
    <div className="flex flex-col items-center text-center group">
      <div className="w-20 h-20 rounded-full bg-[#F1EEE6]/[0.06] mb-6 group-hover:ring-2 ring-[#F1EEE6]/10 ring-offset-4 ring-offset-[#2A2D30] transition-all duration-500 flex items-center justify-center">
        <User strokeWidth={2} className="w-8 h-8 text-[#F1EEE6]/65" />
      </div>
      <h4 className="font-display text-xl font-normal text-[#F1EEE6] mb-1 tracking-normal">{name}</h4>
      <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#F1EEE6]/50 mb-4">{role}</p>
      <p className="text-[14px] text-[#F1EEE6]/80 font-light leading-relaxed max-w-xs">{bio}</p>
    </div>
  );
}

function DarkMetricCard({ label, value, trend, trendValue }: { label: string; value: string; trend?: 'up' | 'down'; trendValue?: string }) {
  return (
    <div className="p-6 rounded-2xl border border-[#F1EEE6]/[0.06] group hover:border-[#F1EEE6]/15 transition-all duration-300">
      <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/50 mb-3">{label}</p>
      <p className="font-display text-4xl font-normal text-[#F1EEE6] tracking-normal mb-2">{value}</p>
      {trend && trendValue && (
        <div className="flex items-center gap-1.5 text-[12px]">
          <span className={`font-medium ${trend === 'up' ? 'text-emerald-400/70' : 'text-red-400/60'}`}>
            {trend === 'up' ? '↑' : '↓'}
          </span>
          <span className={`font-medium ${trend === 'up' ? 'text-emerald-400/70' : 'text-red-400/60'}`}>
            {trendValue}
          </span>
        </div>
      )}
    </div>
  );
}


// ─────────────────────────────────────────────────
// COMPONENTS (Organisms) — LIGHT THEME
// ─────────────────────────────────────────────────

function HeroBlock() {
  return (
    <div className="max-w-5xl py-16">
      <Overline>Gargoyle Home Automation</Overline>
      <div className="h-8" />
      <h1 className="font-display text-[4.5rem] md:text-[6.5rem] lg:text-[8rem] leading-none tracking-normal font-normal mb-12 text-[#2A2D30]">
        SMART HOMES<br /><span className="pr-4">for all.</span>
      </h1>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <p className="text-base text-[#2A2D30]/80 font-light max-w-sm leading-relaxed tracking-wide">
          Cutting-edge home automation that seamlessly integrates with Apple HomeKit.
        </p>
        <Button variant="primary" icon={<ArrowRight strokeWidth={2} className="w-4 h-4" />}>Discover More</Button>
      </div>
    </div>
  );
}

function FeatureGrid() {
  return (
    <div className="grid md:grid-cols-3 gap-x-12 gap-y-24">
      <FeatureCard icon={<Lightbulb strokeWidth={2} className="w-8 h-8" />} title="Smart Lighting" description="Adaptive lighting that responds to your schedule, mood, and natural daylight." />
      <FeatureCard icon={<Thermometer strokeWidth={2} className="w-8 h-8" />} title="Climate" description="Intelligent temperature management optimized for local conditions." />
      <FeatureCard icon={<Lock strokeWidth={2} className="w-8 h-8" />} title="Security" description="Advanced locks, sensors, and real-time notifications." />
    </div>
  );
}


function CTABlock() {
  return (
    <div className="bg-[#2A2D30] text-[#F1EEE6] rounded-3xl p-12 md:p-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#F1EEE6]/[0.03]" />
      <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-12">
        <div className="max-w-lg">
          <Overline>Get Started</Overline>
          <div className="h-6" />
          <h2 className="font-display text-5xl md:text-7xl font-normal mb-8 leading-[1.05] tracking-normal text-[#F1EEE6]">
            Transform<br /><span className="opacity-60 pr-2">your home.</span>
          </h2>
          <p className="text-base text-[#F1EEE6]/80 font-light leading-relaxed tracking-wide max-w-md">
            Join the future of living with seamless automation. Schedule your private consultation today.
          </p>
        </div>
        <Button variant="inverse" icon={<ArrowRight strokeWidth={2} className="w-4 h-4" />}>Contact Us</Button>
      </div>
    </div>
  );
}


function StatsRow() {
  return (
    <div className="grid grid-cols-3 gap-8 py-16 border-t border-[#2A2D30]/10">
      <StatBlock value="500+" label="Homes Automated" />
      <StatBlock value="99%" label="Satisfaction" />
      <StatBlock value="24/7" label="Support" />
    </div>
  );
}

function NavBarLight() {
  return (
    <div>
      <div className="flex items-center justify-between py-6 px-2">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-[5px] bg-[#2A2D30]" />
          <span className="text-[13px] font-medium text-[#2A2D30] tracking-[0.04em] uppercase">Gargoyle</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <NavLink label="Home" active />
          <NavLink label="Services" />
          <NavLink label="Solutions" />
          <NavLink label="About" />
        </div>
        <TextLink arrow>Contact</TextLink>
      </div>
      <div className="h-px bg-[#2A2D30]/[0.08]" />
    </div>
  );
}

function ModalOverlay() {
  return (
    <div className="h-[400px] bg-[#E6E1D6] rounded-3xl relative overflow-hidden">
      <div className="absolute inset-0 bg-[#2A2D30]/40" />
      <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 bg-[#F1EEE6] rounded-2xl p-8 md:p-12 max-w-md mx-auto">
        <button className="absolute top-6 right-6 text-[#2A2D30]/55 hover:text-[#2A2D30] transition-colors duration-300">
          <X strokeWidth={2} className="w-5 h-5" />
        </button>
        <h3 className="font-display text-2xl mb-4 text-[#2A2D30]">Schedule Consultation</h3>
        <p className="text-[15px] text-[#2A2D30]/80 font-light mb-8 leading-relaxed">Book a private session with our home automation specialists to discuss your project requirements.</p>
        <div className="flex items-center gap-3">
          <Button variant="primary" size="sm">Confirm</Button>
          <Button variant="ghost" size="sm">Cancel</Button>
        </div>
      </div>
    </div>
  );
}

function TestimonialBlock({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <div className="flex gap-8">
      <div className="w-[2px] bg-[#2A2D30]/10 flex-shrink-0 self-stretch" />
      <div>
        <p className="font-display text-2xl md:text-3xl text-[#2A2D30]/70 leading-relaxed">
          {quote}
        </p>
        <div className="mt-8">
          <p className="text-[13px] font-medium text-[#2A2D30] tracking-wide">{author}</p>
          <p className="text-[11px] text-[#2A2D30]/80 font-light tracking-wide mt-1">{role}</p>
        </div>
      </div>
    </div>
  );
}

function ImageTextSplit({ overline, title, description, reversed = false }: { overline: string; title: string; description: string; reversed?: boolean }) {
  return (
    <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
      <div className={`aspect-[4/3] rounded-2xl bg-[#E6E1D6] ${reversed ? 'md:order-2' : ''}`} />
      <div>
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 block mb-6">{overline}</span>
        <h3 className="font-display text-4xl md:text-5xl font-normal text-[#2A2D30] tracking-normal leading-tight mb-6">{title}</h3>
        <p className="text-[15px] text-[#2A2D30]/80 font-light leading-relaxed tracking-wide mb-10">{description}</p>
        <Button variant="primary" icon={<ArrowRight strokeWidth={2} className="w-4 h-4" />}>Learn More</Button>
      </div>
    </div>
  );
}

function FooterBlock() {
  return (
    <div className="border-t border-[#2A2D30]/10 pt-16 pb-8">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-6 rounded-md bg-[#2A2D30]" />
            <span className="text-[14px] font-medium text-[#2A2D30] tracking-[0.04em]">Gargoyle</span>
          </div>
          <p className="text-[14px] text-[#2A2D30]/80 font-light mt-4 max-w-xs">Premium home automation, designed exclusively for the Apple ecosystem.</p>
        </div>
        <div>
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 block mb-6">Services</span>
          <div className="flex flex-col">
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">Smart Lighting</span>
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">Climate Control</span>
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">Home Security</span>
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">Entertainment</span>
          </div>
        </div>
        <div>
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 block mb-6">Company</span>
          <div className="flex flex-col">
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">About</span>
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">Careers</span>
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">Press</span>
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">Blog</span>
          </div>
        </div>
        <div>
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 block mb-6">Contact</span>
          <div className="flex flex-col">
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">hello@gargoyle.in</span>
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">+91 98765 43210</span>
            <span className="text-[14px] text-[#2A2D30]/80 font-light py-1.5 hover:text-[#2A2D30] transition-colors cursor-pointer">New Delhi, India</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#2A2D30]/[0.06] pt-6 flex items-center justify-between">
        <span className="text-[11px] text-[#2A2D30]/80 font-light">&copy; 2026 Gargoyle Home Automation. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <span className="text-[11px] text-[#2A2D30]/80 font-light hover:text-[#2A2D30]/70 transition-colors cursor-pointer">Privacy</span>
          <span className="text-[11px] text-[#2A2D30]/80 font-light hover:text-[#2A2D30]/70 transition-colors cursor-pointer">Terms</span>
          <span className="text-[11px] text-[#2A2D30]/80 font-light hover:text-[#2A2D30]/70 transition-colors cursor-pointer">Sitemap</span>
        </div>
      </div>
    </div>
  );
}


function AuthCard() {
  return (
    <div className="max-w-sm mx-auto rounded-3xl border border-[#2A2D30]/[0.06] p-8 md:p-10 bg-[#E6E1D6]/30">
      <h3 className="font-display text-3xl font-normal text-[#2A2D30] mb-2 tracking-normal">Sign In</h3>
      <p className="text-[14px] text-[#2A2D30]/80 font-light mb-8">Access your smart home dashboard</p>
      <div className="space-y-6">
        <LightFormInput label="Email" placeholder="you@example.com" type="email" />
        <LightFormInput label="Password" placeholder="Enter your password" type="password" />
      </div>
      <div className="w-full flex justify-center mt-8">
        <Button variant="primary">Sign In</Button>
      </div>
      <p className="text-[12px] text-[#2A2D30]/80 font-light text-center mt-6">Don't have an account? Contact us</p>
    </div>
  );
}


// ─────────────────────────────────────────────────
// COMPONENTS (Organisms) — DARK THEME
// ─────────────────────────────────────────────────

function DarkAuthCard() {
  return (
    <div className="max-w-sm mx-auto rounded-3xl border border-[#F1EEE6]/[0.06] p-8 md:p-10 bg-[#F1EEE6]/[0.03]">
      <h3 className="font-display text-3xl font-normal text-[#F1EEE6] mb-2 tracking-normal">Sign In</h3>
      <p className="text-[14px] text-[#F1EEE6]/80 font-light mb-8">Access your smart home dashboard</p>
      <div className="space-y-6">
        <FormInput label="Email" placeholder="you@example.com" type="email" />
        <FormInput label="Password" placeholder="Enter your password" type="password" />
      </div>
      <div className="w-full flex justify-center mt-8">
        <DarkButton variant="primary">Sign In</DarkButton>
      </div>
      <p className="text-[12px] text-[#F1EEE6]/80 font-light text-center mt-6">Don't have an account? Contact us</p>
    </div>
  );
}

function DarkServiceSection() {
  return (
    <div className="rounded-3xl border border-[#F1EEE6]/[0.04] p-8 md:p-16">
      <div className="mb-20">
        <DarkPageTitle title="Our Services" subtitle="Expert home automation solutions designed for the Indian market." />
      </div>
      <div className="space-y-6">
        <DarkServiceCard
          icon={<Lightbulb strokeWidth={2} className="w-6 h-6 text-[#F1EEE6]" />}
          title="Smart Lighting"
          description="Complete lighting automation with adaptive scenes, scheduling, and natural daylight integration."
          features={['Adaptive scenes', 'Daylight sync', 'Energy monitoring', 'Voice control']}
        />
        <DarkServiceCard
          icon={<Shield strokeWidth={2} className="w-6 h-6 text-[#F1EEE6]" />}
          title="Home Security"
          description="Comprehensive security systems with HomeKit Secure Video and real-time alerts."
          features={['Smart locks', 'Secure Video', 'Motion sensors', 'Real-time alerts']}
        />
      </div>
    </div>
  );
}

function DarkContactForm() {
  return (
    <div className="bg-[#2A2D30] rounded-3xl p-8 md:p-16">
      <div className="grid md:grid-cols-[1fr_1.2fr] gap-16 md:gap-24 items-start">
        <div>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 block mb-6">Contact</span>
          <h2 className="font-display text-5xl md:text-6xl font-normal text-[#F1EEE6] leading-tight tracking-normal">
            Get in<br /><span className="opacity-60">touch.</span>
          </h2>
          <p className="text-[14px] text-[#F1EEE6]/80 font-light leading-relaxed tracking-wide mt-8 max-w-xs">We respond within 24 hours. Or reach us directly at hello@gargoyle.in</p>
        </div>
        <form onSubmit={e => e.preventDefault()} className="space-y-8 pt-2">
          <div className="grid grid-cols-2 gap-8">
            <FormInput label="Name" placeholder="Your name" />
            <FormInput label="Email" placeholder="you@example.com" type="email" />
          </div>
          <FormInput label="Subject" placeholder="How can we help?" />
          <FormInput label="Message" placeholder="Tell us about your project..." textarea />
          <div className="pt-4">
            <DarkButton variant="primary" icon={<ArrowRight strokeWidth={2} className="w-4 h-4" />}>Send Message</DarkButton>
          </div>
        </form>
      </div>
    </div>
  );
}

function DarkPricingBreakdown() {
  return (
    <div className="bg-[#2A2D30] rounded-3xl p-8 md:p-16">
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-16 md:gap-24 items-start">
        <div>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 block mb-6">Pricing</span>
          <h2 className="font-display text-5xl md:text-6xl font-normal text-[#F1EEE6] leading-tight tracking-normal">
            Price<br /><span className="opacity-60">breakdown.</span>
          </h2>
        </div>
        <div>
          {[
            ['Smart Lighting (6 rooms)', '42,000'],
            ['Climate Control', '18,500'],
            ['Security System', '35,000'],
          ].map(([item, price]) => (
            <div key={item} className="flex justify-between items-baseline py-5 border-b border-[#F1EEE6]/[0.06] group">
              <span className="text-[15px] text-[#F1EEE6]/80 font-light tracking-[0.01em] group-hover:text-[#F1EEE6]/60 transition-colors duration-500">{item}</span>
              <span className="text-[15px] text-[#F1EEE6]/70 font-light tabular-nums tracking-wide">&#8377;{price}</span>
            </div>
          ))}
          <div className="mt-6 pt-6 border-t border-[#F1EEE6]/[0.04] space-y-3">
            {[
              ['Subtotal', '95,500'],
              ['GST (18%)', '17,190'],
              ['Installation', '9,550'],
            ].map(([label, amount]) => (
              <div key={label} className="flex justify-between items-baseline">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#F1EEE6]/65">{label}</span>
                <span className="text-[13px] text-[#F1EEE6]/80 font-light tabular-nums tracking-wide">&#8377;{amount}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 pt-8 border-t border-[#F1EEE6]/[0.08] flex justify-between items-baseline">
            <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-[#F1EEE6]/55">Total</span>
            <span className="font-display text-4xl md:text-5xl font-normal text-[#F1EEE6] tracking-normal">&#8377;1,22,240</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DarkNavBar() {
  return (
    <div className="bg-[#2A2D30] rounded-3xl p-8 md:p-12">
      <div className="flex items-center justify-between py-5 px-8">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-[5px] bg-[#F1EEE6]" />
          <span className="text-[13px] font-medium text-[#F1EEE6] tracking-[0.04em]">Gargoyle</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <span className="relative text-[13px] tracking-[0.04em] text-[#F1EEE6] font-medium cursor-pointer">
            Home
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-[#F1EEE6]" />
          </span>
          <span className="text-[13px] tracking-[0.04em] text-[#F1EEE6]/80 font-light hover:text-[#F1EEE6]/70 transition-colors duration-500 cursor-pointer">Services</span>
          <span className="text-[13px] tracking-[0.04em] text-[#F1EEE6]/80 font-light hover:text-[#F1EEE6]/70 transition-colors duration-500 cursor-pointer">Solutions</span>
          <span className="text-[13px] tracking-[0.04em] text-[#F1EEE6]/80 font-light hover:text-[#F1EEE6]/70 transition-colors duration-500 cursor-pointer">About</span>
        </div>
        <span className="inline-flex items-center gap-2 text-[#F1EEE6]/60 text-[11px] font-medium tracking-[0.15em] uppercase hover:text-[#F1EEE6] transition-colors duration-500 cursor-pointer group">
          Contact <ArrowRight strokeWidth={2} className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-300" />
        </span>
      </div>
      <div className="border-t border-[#F1EEE6]/[0.06] mt-0" />
    </div>
  );
}

function DarkModalOverlay() {
  return (
    <div className="h-[400px] bg-[#1a1c1e] rounded-3xl relative overflow-hidden">
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 bg-[#2A2D30] rounded-2xl p-8 md:p-12 max-w-md mx-auto">
        <button className="absolute top-6 right-6 text-[#F1EEE6]/55 hover:text-[#F1EEE6] transition-colors duration-300">
          <X strokeWidth={2} className="w-5 h-5" />
        </button>
        <h3 className="font-display text-2xl mb-4 text-[#F1EEE6]">Schedule Consultation</h3>
        <p className="text-[15px] text-[#F1EEE6]/80 font-light mb-8 leading-relaxed">Book a private session with our home automation specialists to discuss your project requirements.</p>
        <div className="flex items-center gap-3">
          <DarkButton variant="primary">Confirm</DarkButton>
          <DarkButton variant="outline">Cancel</DarkButton>
        </div>
      </div>
    </div>
  );
}

function DarkTestimonialBlock({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <div className="flex gap-8">
      <div className="w-[2px] bg-[#F1EEE6]/10 flex-shrink-0 self-stretch" />
      <div>
        <p className="font-display text-2xl md:text-3xl text-[#F1EEE6]/80 leading-relaxed">
          {quote}
        </p>
        <div className="mt-8">
          <p className="text-[13px] font-medium text-[#F1EEE6] tracking-wide">{author}</p>
          <p className="text-[11px] text-[#F1EEE6]/80 font-light tracking-wide mt-1">{role}</p>
        </div>
      </div>
    </div>
  );
}

function DarkImageTextSplit({ overline, title, description, reversed = false }: { overline: string; title: string; description: string; reversed?: boolean }) {
  return (
    <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
      <div className={`aspect-[4/3] rounded-2xl bg-[#F1EEE6]/[0.04] border border-[#F1EEE6]/[0.06] ${reversed ? 'md:order-2' : ''}`} />
      <div>
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 block mb-6">{overline}</span>
        <h3 className="font-display text-4xl md:text-5xl font-normal text-[#F1EEE6] tracking-normal leading-tight mb-6">{title}</h3>
        <p className="text-[15px] text-[#F1EEE6]/80 font-light leading-relaxed tracking-wide mb-10">{description}</p>
        <DarkButton variant="primary" icon={<ArrowRight strokeWidth={2} className="w-4 h-4" />}>Learn More</DarkButton>
      </div>
    </div>
  );
}

function DarkFooterBlock() {
  return (
    <div className="border-t border-[#F1EEE6]/[0.06] pt-16 pb-8">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-6 rounded-md bg-[#F1EEE6]" />
            <span className="text-[14px] font-medium text-[#F1EEE6] tracking-[0.04em]">Gargoyle</span>
          </div>
          <p className="text-[14px] text-[#F1EEE6]/80 font-light mt-4 max-w-xs">Premium home automation, designed exclusively for the Apple ecosystem.</p>
        </div>
        <div>
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 block mb-6">Services</span>
          <div className="flex flex-col">
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">Smart Lighting</span>
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">Climate Control</span>
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">Home Security</span>
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">Entertainment</span>
          </div>
        </div>
        <div>
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 block mb-6">Company</span>
          <div className="flex flex-col">
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">About</span>
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">Careers</span>
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">Press</span>
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">Blog</span>
          </div>
        </div>
        <div>
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 block mb-6">Contact</span>
          <div className="flex flex-col">
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">hello@gargoyle.in</span>
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">+91 98765 43210</span>
            <span className="text-[14px] text-[#F1EEE6]/80 font-light py-1.5 hover:text-[#F1EEE6] transition-colors cursor-pointer">New Delhi, India</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#F1EEE6]/[0.04] pt-6 flex items-center justify-between">
        <span className="text-[11px] text-[#F1EEE6]/80 font-light">&copy; 2026 Gargoyle Home Automation. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <span className="text-[11px] text-[#F1EEE6]/80 font-light hover:text-[#F1EEE6]/65 transition-colors cursor-pointer">Privacy</span>
          <span className="text-[11px] text-[#F1EEE6]/80 font-light hover:text-[#F1EEE6]/65 transition-colors cursor-pointer">Terms</span>
          <span className="text-[11px] text-[#F1EEE6]/80 font-light hover:text-[#F1EEE6]/65 transition-colors cursor-pointer">Sitemap</span>
        </div>
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────
// DESIGN SYSTEM PAGE
// ─────────────────────────────────────────────────


export default function DesignSystem() {
  const [lightTab, setLightTab] = useState(0);
  const [darkTab, setDarkTab] = useState(0);
  const [activeSection, setActiveSection] = useState('foundations-light');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );
    tocSections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#F1EEE6] text-[#2A2D30] font-sans overflow-x-hidden">
      <TOCNav activeSection={activeSection} />

      {/* ━━━ HERO ━━━ */}
      <header className="px-6 md:px-16 pt-32 md:pt-48 pb-40 md:pb-64 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-8">
          {/* Left column: overline + theme indicators */}
          <div className="md:col-span-3 flex flex-col justify-between md:pt-4">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 block">Design System</span>
            <div className="hidden md:flex flex-col gap-5 mt-auto">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F1EEE6] ring-1 ring-[#2A2D30]/20" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#2A2D30]/55 font-mono">Light</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#2A2D30]" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#2A2D30]/55 font-mono">Dark</span>
              </div>
            </div>
          </div>
          {/* Right column: title, offset for asymmetry */}
          <div className="md:col-span-9">
            <div className="h-6 md:h-12" />
            <h1 className="font-display text-7xl md:text-[9rem] lg:text-[12rem] font-normal tracking-normal leading-none text-[#2A2D30]">
              Gargoyle
            </h1>
            <h1 className="font-display text-7xl md:text-[9rem] lg:text-[12rem] tracking-normal leading-none text-[#2A2D30]/60">
              Design
            </h1>
          </div>
        </div>
        {/* Description pulled far right, white space tension */}
        <div className="mt-20 md:mt-32 flex justify-end">
          <p className="text-base text-[#2A2D30]/80 font-light max-w-xs tracking-wide leading-relaxed text-right">
            Tokens, atoms, molecules, and organisms. Light and dark. The complete visual language.
          </p>
        </div>
      </header>

      {/* Thin rule as opening gesture */}
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="h-px bg-[#2A2D30]/10" />
      </div>


      {/* ━━━ FOUNDATIONS — LIGHT ━━━ */}
      <section id="foundations-light" className="px-6 md:px-16 pt-40 pb-32 md:pt-56 md:pb-48 max-w-7xl mx-auto">
        {/* Left-aligned header with section number -- editorial rhythm */}
        <div className="mb-40">
          <span className="text-[10px] font-mono text-[#2A2D30]/70 tracking-[0.2em] block mb-8">01</span>
          <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none mb-6">
            Foundations<br /><span className="opacity-50">&amp; Tokens</span>
          </h2>
          <p className="text-base text-[#2A2D30]/80 font-light max-w-md tracking-wide leading-relaxed">
            Colors, type, spacing, and the smallest interactive elements.
          </p>
        </div>

        {/* Color */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Color Palette</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-16">
            <ColorSwatch color="#F1EEE6" name="Surface Primary" value="#F1EEE6" />
            <ColorSwatch color="#E6E1D6" name="Surface Secondary" value="#E6E1D6" />
            <ColorSwatch color="#EAE5D9" name="Surface Tertiary" value="#EAE5D9" />
            <ColorSwatch color="#2A2D30" name="Surface Inverse" value="#2A2D30" dark />
            <ColorSwatch color="#000000" name="Surface Dark" value="#000000" dark />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[['Primary', '100%', ''], ['Secondary', '60%', '/60'], ['Tertiary', '50%', '/50'], ['Muted', '40%', '/40']].map(([name, pct, op]) => (
              <div key={name} className="py-4 px-6 rounded-xl bg-[#F1EEE6] ring-1 ring-[#2A2D30]/10">
                <span className={`text-[#2A2D30]${op} text-lg font-light`}>{name}</span>
                <p className="text-[11px] font-mono text-[#2A2D30]/55 mt-1">#2A2D30 · {pct}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Typography — dramatic scale */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-16">Typography</h3>
          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <div className="p-10 rounded-2xl bg-[#E6E1D6]/50">
              <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-6">Display Font</p>
              <p className="font-display text-6xl font-normal text-[#2A2D30] tracking-normal leading-none">Playfair Display</p>
              <p className="font-display text-6xl text-[#2A2D30]/70 tracking-normal mt-3 leading-none">Display Font</p>
              <p className="text-xs text-[#2A2D30]/55 font-mono mt-8">Headings, hero text, editorial moments</p>
            </div>
            <div className="p-10 rounded-2xl bg-[#E6E1D6]/50">
              <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-6">Body Font</p>
              <p className="font-sans text-6xl font-light text-[#2A2D30] tracking-normal leading-none">Inter</p>
              <p className="font-sans text-6xl font-medium text-[#2A2D30]/70 tracking-normal mt-3 leading-none">Medium</p>
              <p className="text-xs text-[#2A2D30]/55 font-mono mt-8">Body text, labels, UI, navigation</p>
            </div>
          </div>
          <TypeSample tag="h1" className="font-display text-[4.5rem] md:text-[7rem] lg:text-[8.5rem] leading-none tracking-normal font-normal text-[#2A2D30]" spec="Anton · 8.5rem · normal">SMART HOMES</TypeSample>
          <TypeSample tag="h2" className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none" spec="Playfair · 4.5rem · tight">Seamless Integration</TypeSample>
          <TypeSample tag="overline" className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60" spec="Inter · 10px · 0.3em · uppercase">The Apple Ecosystem</TypeSample>
          <TypeSample tag="p.body" className="text-lg text-[#2A2D30]/80 font-light max-w-lg leading-relaxed tracking-wide" spec="Inter · 1.125rem · light · wide">Control every aspect of your home through Apple HomeKit.</TypeSample>
        </div>

        {/* Buttons + Interactive — compact side-by-side */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Buttons</h3>
            <div className="flex flex-wrap gap-4 mb-6">
              <Button variant="primary" size="sm">Primary</Button>
              <Button variant="secondary" size="sm">Secondary</Button>
              <Button variant="ghost" size="sm">Ghost</Button>
            </div>
            <Button variant="primary" icon={<ArrowRight strokeWidth={2} className="w-4 h-4" />}>Discover More</Button>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Interactive</h3>
            <div className="flex items-center gap-8 mb-8">
              <TogglePair />
              <div className="flex items-center gap-3">
                <DotIndicator /><DotIndicator active /><DotIndicator /><DotIndicator />
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Badge>Default</Badge>
              <Badge variant="subtle">Subtle</Badge>
              <Badge variant="inverse">Inverse</Badge>
            </div>
          </div>
        </div>

        {/* Toasts */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Toasts</h3>
          <div className="flex flex-wrap items-center gap-4">
            <Toast message="CHANGES SAVED" variant="success" />
            <Toast message="SYSTEM UPDATE" variant="info" />
            <Toast message="LOW BATTERY" variant="warning" />
          </div>
        </div>

        {/* Form Elements */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Form Elements</h3>
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <LightFormInput label="Name" placeholder="Your name" />
            <LightFormInput label="Email" placeholder="you@example.com" type="email" />
          </div>
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <RangeSlider label="Rooms" min={1} max={10} />
            </div>
            <div>
              <p className="text-[11px] text-[#2A2D30]/80 font-light tracking-wide mb-6">Toggle Switch</p>
              <LightToggleSwitch />
            </div>
          </div>
        </div>

        {/* Icons + Spacing — compact side-by-side */}
        <div className="grid md:grid-cols-2 gap-16 mb-16">
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Iconography</h3>
            <p className="text-sm text-[#2A2D30]/80 font-light mb-8">Lucide · strokeWidth: 2</p>
            <div className="grid grid-cols-4 gap-6">
              <IconDisplay icon={<Lightbulb strokeWidth={2} className="w-6 h-6" />} name="Lightbulb" />
              <IconDisplay icon={<Lock strokeWidth={2} className="w-6 h-6" />} name="Lock" />
              <IconDisplay icon={<Shield strokeWidth={2} className="w-6 h-6" />} name="Shield" />
              <IconDisplay icon={<Zap strokeWidth={2} className="w-6 h-6" />} name="Zap" />
              <IconDisplay icon={<HomeIcon strokeWidth={2} className="w-6 h-6" />} name="Home" />
              <IconDisplay icon={<Mail strokeWidth={2} className="w-6 h-6" />} name="Mail" />
              <IconDisplay icon={<Settings strokeWidth={2} className="w-6 h-6" />} name="Settings" />
              <IconDisplay icon={<Apple strokeWidth={2} className="w-6 h-6" />} name="Apple" />
            </div>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Spacing Scale</h3>
            <div className="flex flex-col gap-3">
              {tokens.spacing.map(s => <SpacingBlock key={s} size={s} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ FOUNDATIONS — DARK (Full Bleed) ━━━ */}
      <section id="foundations-dark" className="bg-[#2A2D30] py-32 md:py-48 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Right-aligned header -- contrast with left-aligned light section */}
          <div className="flex flex-col items-end text-right mb-40">
            <span className="text-[10px] font-mono text-[#F1EEE6]/65 tracking-[0.2em] block mb-8">02</span>
            <h2 className="font-display text-5xl md:text-7xl font-normal text-[#F1EEE6] tracking-normal leading-none mb-6">
              Dark<br /><span className="opacity-50">Foundations</span>
            </h2>
            <p className="text-base text-[#F1EEE6]/80 font-light max-w-sm tracking-wide leading-relaxed">
              The inverse palette. Warm charcoal surfaces with cream typography.
            </p>
          </div>

          {/* Dark Color */}
          <div className="mb-40">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-10">Surface Colors</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              <DarkColorSwatch color="#2A2D30" name="Surface" value="#2A2D30" />
              <DarkColorSwatch color="#1f2123" name="Card" value="#1f2123" />
              <DarkColorSwatch color="#161819" name="Card Deep" value="#161819" />
              <DarkColorSwatch color="#F1EEE6" name="Text Primary" value="#F1EEE6" />
              <DarkColorSwatch color="#CBCBCB" name="Text Secondary" value="#CBCBCB" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
              {[['Primary', '#F1EEE6', '100%'], ['Secondary', 'rgba(241,238,230,0.6)', '60%'], ['Muted', 'rgba(241,238,230,0.4)', '40%'], ['Faint', 'rgba(241,238,230,0.2)', '20%']].map(([name, color, pct]) => (
                <div key={name} className="py-4 px-6 rounded-xl bg-[#F1EEE6]/[0.03] border border-[#F1EEE6]/[0.06]">
                  <span className="text-lg font-light" style={{ color }}>{name}</span>
                  <p className="text-[11px] font-mono text-[#F1EEE6]/65 mt-1">#F1EEE6 · {pct}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dark Typography sample */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20 mb-40">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-12">Dark Type Samples</p>
            <h3 className="font-display text-5xl md:text-7xl font-normal text-[#F1EEE6] tracking-normal leading-none mb-6">
              Our Services
            </h3>
            <p className="text-[15px] text-[#F1EEE6]/80 font-light tracking-wide leading-relaxed max-w-lg mb-16">
              Expert home automation solutions designed for the Indian market.
            </p>
            <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65">Overline Label</span>
          </div>

          {/* Dark Buttons */}
          <div className="mb-40">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-10">Buttons</p>
            <div className="flex flex-wrap gap-5">
              <DarkButton variant="primary">Primary</DarkButton>
              <DarkButton variant="secondary">Secondary</DarkButton>
              <DarkButton variant="outline">Ghost</DarkButton>
              <DarkButton variant="primary" icon={<ArrowRight strokeWidth={2} className="w-4 h-4" />}>Discover</DarkButton>
            </div>
          </div>

          {/* Dark Interactive Row */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-12">Interactive Elements</p>
            <div className="grid md:grid-cols-3 gap-16">
              <div>
                <p className="text-[11px] text-[#F1EEE6]/80 font-light tracking-wide mb-6">Toggle</p>
                <DarkToggleSwitch />
              </div>
              <div>
                <p className="text-[11px] text-[#F1EEE6]/80 font-light tracking-wide mb-6">List Items</p>
                <DarkListBullet text="Adaptive scenes" />
                <DarkListBullet text="Voice control" />
                <DarkListBullet text="Energy monitoring" />
              </div>
              <div>
                <p className="text-[11px] text-[#F1EEE6]/80 font-light tracking-wide mb-6">Alert</p>
                <WarningBox title="Compatibility" description="Requires neutral wire availability. Check your electrical setup." />
              </div>
            </div>
            <div className="mt-16">
              <p className="text-[11px] text-[#F1EEE6]/80 font-light tracking-wide mb-6">Range Slider</p>
              <div className="max-w-sm">
                <DarkRangeSlider label="Brightness" min={0} max={100} />
              </div>
            </div>
            <div className="mt-16">
              <p className="text-[11px] text-[#F1EEE6]/80 font-light tracking-wide mb-6">Toasts</p>
              <div className="flex flex-wrap items-center gap-4">
                <DarkToast message="CHANGES SAVED" variant="success" />
                <DarkToast message="SYSTEM UPDATE" variant="info" />
                <DarkToast message="LOW BATTERY" variant="warning" />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ━━━ SHADOWS, BORDERS & RADII ━━━ */}
      <section id="shadows-borders" className="px-6 md:px-16 pt-40 pb-32 md:pt-56 md:pb-48 max-w-7xl mx-auto">
        <div className="mb-40">
          <span className="text-[10px] font-mono text-[#2A2D30]/70 tracking-[0.2em] block mb-8">03</span>
          <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none mb-6">
            Shadows<br /><span className="opacity-50">&amp; Borders</span>
          </h2>
          <p className="text-base text-[#2A2D30]/80 font-light max-w-md tracking-wide leading-relaxed">
            Elevation, depth, corner radii, and border treatments across both themes.
          </p>
        </div>

        {/* Light Shadows */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Shadow Scale — Light</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {shadows.light.map(s => (
              <ShadowSwatch key={s.name} name={s.name} value={s.value} usage={s.usage} />
            ))}
          </div>
        </div>

        {/* Dark Shadows */}
        <div className="mb-32 bg-[#2A2D30] rounded-3xl p-8 md:p-16">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/50 mb-12">Shadow Scale — Dark</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {shadows.dark.map(s => (
              <ShadowSwatch key={s.name} name={s.name} value={s.value} usage={s.usage} dark />
            ))}
          </div>
        </div>

        {/* Border Radius */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Border Radius</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {Object.entries(tokens.radii).map(([name, value]) => (
              <RadiusSwatch key={name} name={name} value={value} />
            ))}
          </div>
        </div>

        {/* Border Styles */}
        <div className="mb-16">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Border Opacity Scale</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <BorderSwatch name="Subtle" value="rgba(42,45,48, 0.15)" visual="rgba(42,45,48, 0.15)" />
            <BorderSwatch name="Default" value="rgba(42,45,48, 0.25)" visual="rgba(42,45,48, 0.25)" />
            <BorderSwatch name="Strong" value="rgba(42,45,48, 0.5)" visual="rgba(42,45,48, 0.5)" />
          </div>
        </div>

        {/* Dark Border Styles */}
        <div className="bg-[#2A2D30] rounded-3xl p-8 md:p-16">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/50 mb-12">Border Opacity Scale — Dark</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Subtle', value: '#262626' },
              { name: 'Default', value: '#404040' },
              { name: 'Hover', value: '#525252' },
            ].map(b => (
              <div key={b.name} className="group">
                <div className="w-full h-16 rounded-xl border-2 mb-3 transition-all duration-500 group-hover:scale-[1.02]" style={{ borderColor: b.value }} />
                <p className="text-[12px] font-medium text-[#F1EEE6] tracking-wide">{b.name}</p>
                <p className="text-[10px] font-mono text-[#F1EEE6]/40 mt-0.5">{b.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ━━━ MOTION & ANIMATION ━━━ */}
      <section id="motion" className="bg-[#E6E1D6] pt-40 pb-32 md:pt-56 md:pb-48 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-40">
            <span className="text-[10px] font-mono text-[#2A2D30]/70 tracking-[0.2em] block mb-8">04</span>
            <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none mb-6">
              Motion<br /><span className="opacity-50">&amp; Animation</span>
            </h2>
            <p className="text-base text-[#2A2D30]/80 font-light max-w-md tracking-wide leading-relaxed">
              Duration scale, easing functions, and GSAP animation patterns used throughout the system.
            </p>
          </div>

          {/* Duration Scale */}
          <div className="mb-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Duration Scale</h3>
            <p className="text-[12px] text-[#2A2D30]/50 font-light mb-8 tracking-wide">Click each bar to preview the timing.</p>
            <div className="space-y-5">
              {motionTokens.durations.map(d => (
                <MotionDurationBar key={d.name} name={d.name} value={d.value} usage={d.usage} ms={parseInt(d.value)} />
              ))}
            </div>
          </div>

          {/* Easing Functions */}
          <div className="mb-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Easing Functions</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {motionTokens.easings.map(e => (
                <div key={e.name} className="p-6 rounded-2xl border border-[#2A2D30]/[0.06] bg-[#F1EEE6] group hover:border-[#2A2D30]/15 transition-all duration-300">
                  <div className="w-full h-24 mb-4 relative overflow-hidden rounded-lg bg-[#2A2D30]/[0.03]">
                    <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full bg-[#2A2D30]/30 group-hover:left-[calc(100%-20px)] transition-all duration-700" style={{ transitionTimingFunction: e.value }} />
                  </div>
                  <p className="text-[13px] font-medium text-[#2A2D30] tracking-wide">{e.name}</p>
                  <p className="text-[9px] font-mono text-[#2A2D30]/40 mt-1 break-all">{e.css}</p>
                </div>
              ))}
            </div>
          </div>

          {/* GSAP Animation Patterns */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">GSAP Animation Patterns</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#2A2D30]/10">
                    <th className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55 pb-4 pr-6">Pattern</th>
                    <th className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55 pb-4 pr-6">From</th>
                    <th className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55 pb-4 pr-6">Duration</th>
                    <th className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55 pb-4 pr-6">Stagger</th>
                    <th className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55 pb-4 pr-6">Ease</th>
                    <th className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/55 pb-4">Usage</th>
                  </tr>
                </thead>
                <tbody>
                  {motionTokens.gsapPatterns.map(p => (
                    <tr key={p.name} className="border-b border-[#2A2D30]/[0.06] group hover:bg-[#2A2D30]/[0.02] transition-colors duration-300">
                      <td className="py-5 pr-6 text-[14px] font-medium text-[#2A2D30] tracking-wide">{p.name}</td>
                      <td className="py-5 pr-6 text-[12px] font-mono text-[#2A2D30]/60">{p.from}</td>
                      <td className="py-5 pr-6 text-[12px] font-mono text-[#2A2D30]/60 tabular-nums">{p.dur}</td>
                      <td className="py-5 pr-6 text-[12px] font-mono text-[#2A2D30]/60 tabular-nums">{p.stagger}</td>
                      <td className="py-5 pr-6 text-[12px] font-mono text-[#2A2D30]/60">{p.ease}</td>
                      <td className="py-5 text-[13px] text-[#2A2D30]/70 font-light tracking-wide">{p.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>


      {/* ━━━ PATTERNS — LIGHT ━━━ */}
      <section id="patterns-light" className="bg-[#E6E1D6] pt-40 pb-32 md:pt-56 md:pb-48 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Center-aligned header -- the crescendo moment */}
          <div className="text-center mb-40 max-w-2xl mx-auto">
            <span className="text-[10px] font-mono text-[#2A2D30]/70 tracking-[0.2em] block mb-8">05</span>
            <h2 className="font-display text-5xl md:text-[5.5rem] font-normal text-[#2A2D30] tracking-normal leading-none mb-8">
              Patterns &amp;<br /><span className="opacity-50">Molecules</span>
            </h2>
            <p className="text-base text-[#2A2D30]/80 font-light tracking-wide leading-relaxed">
              Meaningful combinations that form the repeating patterns of the interface.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-x-12 gap-y-24 mb-32">
            <FeatureCard icon={<Lightbulb strokeWidth={2} className="w-8 h-8" />} title="Smart Lighting" description="Adaptive lighting that responds to your schedule, mood, and natural daylight." />
            <FeatureCard icon={<Thermometer strokeWidth={2} className="w-8 h-8" />} title="Climate" description="Intelligent temperature management optimized for local conditions." />
            <FeatureCard icon={<Lock strokeWidth={2} className="w-8 h-8" />} title="Security" description="Advanced locks, sensors, and real-time notifications." />
          </div>

          <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-32">
            <ProcessStep number="01" title="Consult" description="Assessing needs, space, and unique possibilities." />
            <ProcessStep number="02" title="Design" description="Creating a custom blueprint tailored to your lifestyle." />
            <ProcessStep number="03" title="Install" description="Expert, meticulous placement of all devices." />
            <ProcessStep number="04" title="Empower" description="Comprehensive training and ongoing support." />
          </div>

          <div className="max-w-xl mb-32">
            <BenefitLine text="End-to-end encrypted for your privacy" />
            <BenefitLine text="Siri voice commands natively integrated" />
            <BenefitLine text="No third-party cloud dependencies" />
            <BenefitLine text="Learns your patterns automatically" />
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-[#2A2D30]/10">
            <StatBlock value="500+" label="Homes" />
            <StatBlock value="99%" label="Satisfaction" />
            <StatBlock value="24/7" label="Support" />
          </div>

          {/* Selection Cards */}
          <div className="mt-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Selection Cards</h3>
            <div className="grid grid-cols-2 gap-3 max-w-xl">
              <LightToggleCard icon={<Video strokeWidth={2} className="w-5 h-5" />} title="Cameras" active />
              <LightToggleCard icon={<Lock strokeWidth={2} className="w-5 h-5" />} title="Smart Locks" active />
              <LightToggleCard icon={<Thermometer strokeWidth={2} className="w-5 h-5" />} title="Climate" />
              <LightToggleCard icon={<Settings strokeWidth={2} className="w-5 h-5" />} title="Curtains" />
            </div>
          </div>

          {/* Comparison */}
          <div className="mt-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Comparison</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <ComparisonCard
                title="Smart Lights"
                description="WiFi and Zigbee bulbs with full color and dimming control."
                pros={['Easy retrofit installation', 'Wide color temperature range', 'Individual room control', 'Energy usage tracking']}
                cons={['Requires hub for Zigbee', 'Higher per-bulb cost', 'Dependent on WiFi stability']}
                bestFor="Renters and apartments seeking quick automation"
              />
              <ComparisonCard
                title="Smart Switches"
                description="In-wall switches replacing traditional toggles for hardwired control."
                pros={['Works with existing bulbs', 'No bulb replacement needed', 'Physical switch still works', 'Lower long-term cost']}
                cons={['Requires neutral wire', 'Professional installation', 'No color changing']}
                bestFor="Homeowners wanting permanent, whole-room control"
              />
            </div>
          </div>

          {/* Status */}
          <div className="mt-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Status</h3>
            <div className="flex items-center gap-4">
              <StatusBadge status="open" />
              <StatusBadge status="in_progress" />
              <StatusBadge status="resolved" />
            </div>
          </div>

          {/* Accordion */}
          <div className="mt-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Accordion</h3>
            <div className="max-w-2xl">
              <AccordionItem title="What devices are compatible?" defaultOpen>
                Our systems are fully compatible with Apple HomeKit, supporting over 500 certified devices including smart bulbs, thermostats, locks, cameras, and sensors from leading manufacturers.
              </AccordionItem>
              <AccordionItem title="Do you offer installation?">
                Yes, we provide end-to-end professional installation across all major Indian cities. Our certified technicians handle everything from wiring to configuration and testing.
              </AccordionItem>
              <AccordionItem title="What is the warranty period?">
                All Gargoyle installations come with a comprehensive 3-year warranty covering hardware, software, and labour. Extended warranty plans are also available.
              </AccordionItem>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Tabs</h3>
            <div className="max-w-2xl">
              <TabBar tabs={['Overview', 'Features', 'Pricing', 'Reviews']} active={lightTab} onChange={setLightTab} />
              <div className="py-8">
                <p className="text-[15px] text-[#2A2D30]/80 font-light leading-relaxed">
                  {['A complete overview of our smart home solutions, designed for modern Indian living.', 'Advanced features including voice control, automation routines, energy monitoring, and seamless multi-room coordination.', 'Transparent pricing with flexible packages starting from \u20B925,000. Custom quotes available for larger installations.', 'Rated 4.9 out of 5 by over 500 homeowners across India. Read verified customer testimonials.'][lightTab]}
                </p>
              </div>
            </div>
          </div>

          {/* Service Requests */}
          <div className="mt-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Service Requests</h3>
            <div className="space-y-4 max-w-2xl">
              <ServiceRequestItem
                subject="Living Room Lighting Malfunction"
                date="2026-04-06 14:32"
                details="Two of the Hue bulbs in the living room ceiling array are unresponsive after a firmware update. Tried resetting the Zigbee bridge with no effect."
                status="open"
              />
              <ServiceRequestItem
                subject="Thermostat Calibration Complete"
                date="2026-03-28 09:15"
                details="Ecobee sensor recalibrated for the master bedroom. Temperature variance is now within 0.5 degrees of the set point across all zones."
                status="resolved"
              />
            </div>
          </div>

          {/* Team */}
          <div className="mt-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Team</h3>
            <div className="grid md:grid-cols-3 gap-12">
              <PersonCard
                name="Arjun Mehta"
                role="Lead Architect"
                bio="Designs smart home ecosystems with a focus on seamless Apple HomeKit integration and energy efficiency."
              />
              <PersonCard
                name="Priya Sharma"
                role="Installation Director"
                bio="Oversees end-to-end deployments across India with meticulous attention to wiring, calibration, and finish."
              />
              <PersonCard
                name="Rohan Kapoor"
                role="Support Engineer"
                bio="Provides round-the-clock technical support, ensuring every system runs at peak performance."
              />
            </div>
          </div>

          {/* Metrics */}
          <div className="mt-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Metrics</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <MetricCard label="Active Devices" value="127" trend="up" trendValue="+12%" />
              <MetricCard label="Energy Saved" value="34%" trend="up" trendValue="+5%" />
              <MetricCard label="Response Time" value="< 2hr" trend="down" trendValue="-18%" />
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ PATTERNS — DARK (Full Bleed) ━━━ */}
      <section id="patterns-dark" className="bg-[#2A2D30] py-32 md:py-48 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Minimal header -- visual rest */}
          <div className="mb-32">
            <span className="text-[10px] font-mono text-[#F1EEE6]/65 tracking-[0.2em] block mb-8">06</span>
            <h2 className="font-display text-4xl md:text-6xl font-normal text-[#F1EEE6] tracking-normal leading-none">
              Dark Patterns
            </h2>
            <div className="w-12 h-px bg-[#F1EEE6]/10 mt-8" />
          </div>

          {/* Service Card */}
          <div className="mb-32">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Service Card</p>
            <DarkServiceCard
              icon={<Lightbulb strokeWidth={2} className="w-6 h-6 text-[#F1EEE6]" />}
              title="Smart Lighting"
              description="Complete lighting automation with adaptive scenes, scheduling, and natural daylight integration."
              features={['Adaptive scenes', 'Daylight sync', 'Energy monitoring', 'Voice control']}
            />
          </div>

          {/* Value Cards */}
          <div className="mb-32">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Value Cards</p>
            <div className="grid md:grid-cols-3 gap-5">
              <DarkValueCard icon={<Award strokeWidth={2} className="w-8 h-8" />} title="Apple Certified" description="Only Apple-certified HomeKit devices." />
              <DarkValueCard icon={<Heart strokeWidth={2} className="w-8 h-8" />} title="Customer First" description="Exceptional service at every touchpoint." />
              <DarkValueCard icon={<Target strokeWidth={2} className="w-8 h-8" />} title="Made for India" description="Solutions for the Indian home." />
            </div>
          </div>

          {/* Contact Info + Toggle Cards */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
            <div className="grid md:grid-cols-2 gap-16 md:gap-24">
              <div>
                <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Contact Info</p>
                <DarkContactInfoItem icon={<Mail strokeWidth={2} className="w-6 h-6" />} label="Email" value="hello@gargoyle.in" />
                <DarkContactInfoItem icon={<Phone strokeWidth={2} className="w-6 h-6" />} label="Phone" value="+91 98765 43210" />
                <DarkContactInfoItem icon={<MapPin strokeWidth={2} className="w-6 h-6" />} label="Location" value="New Delhi, India" />
              </div>
              <div>
                <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Selection Cards</p>
                <div className="grid grid-cols-2 gap-3">
                  <DarkToggleCard icon={<Video strokeWidth={2} className="w-5 h-5" />} title="Cameras" active />
                  <DarkToggleCard icon={<Lock strokeWidth={2} className="w-5 h-5" />} title="Smart Locks" active />
                  <DarkToggleCard icon={<Thermometer strokeWidth={2} className="w-5 h-5" />} title="Climate" />
                  <DarkToggleCard icon={<Settings strokeWidth={2} className="w-5 h-5" />} title="Curtains" />
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Cards */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20 mt-20">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Comparison Cards</p>
            <div className="grid md:grid-cols-2 gap-6">
              <DarkComparisonCard
                title="Smart Lights"
                description="WiFi and Zigbee bulbs with full color and dimming control."
                pros={['Easy retrofit installation', 'Wide color temperature range', 'Individual room control', 'Energy usage tracking']}
                cons={['Requires hub for Zigbee', 'Higher per-bulb cost', 'Dependent on WiFi stability']}
                bestFor="Renters and apartments seeking quick automation"
              />
              <DarkComparisonCard
                title="Smart Switches"
                description="In-wall switches replacing traditional toggles for hardwired control."
                pros={['Works with existing bulbs', 'No bulb replacement needed', 'Physical switch still works', 'Lower long-term cost']}
                cons={['Requires neutral wire', 'Professional installation', 'No color changing']}
                bestFor="Homeowners wanting permanent, whole-room control"
              />
            </div>
          </div>

          {/* Status Badges */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20 mt-20">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Status Badges</p>
            <div className="flex items-center gap-4">
              <StatusBadge status="open" dark />
              <StatusBadge status="in_progress" dark />
              <StatusBadge status="resolved" dark />
            </div>
          </div>

          {/* Dark Accordion */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20 mt-20">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Accordion</p>
            <div className="max-w-2xl">
              <DarkAccordionItem title="What devices are compatible?" defaultOpen>
                Our systems are fully compatible with Apple HomeKit, supporting over 500 certified devices including smart bulbs, thermostats, locks, cameras, and sensors from leading manufacturers.
              </DarkAccordionItem>
              <DarkAccordionItem title="Do you offer installation?">
                Yes, we provide end-to-end professional installation across all major Indian cities. Our certified technicians handle everything from wiring to configuration and testing.
              </DarkAccordionItem>
              <DarkAccordionItem title="What is the warranty period?">
                All Gargoyle installations come with a comprehensive 3-year warranty covering hardware, software, and labour. Extended warranty plans are also available.
              </DarkAccordionItem>
            </div>
          </div>

          {/* Dark Tabs */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20 mt-20">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Tabs</p>
            <div className="max-w-2xl">
              <DarkTabBar tabs={['Overview', 'Features', 'Pricing', 'Reviews']} active={darkTab} onChange={setDarkTab} />
              <div className="py-8">
                <p className="text-[15px] text-[#F1EEE6]/80 font-light leading-relaxed">
                  {['A complete overview of our smart home solutions, designed for modern Indian living.', 'Advanced features including voice control, automation routines, energy monitoring, and seamless multi-room coordination.', 'Transparent pricing with flexible packages starting from \u20B925,000. Custom quotes available for larger installations.', 'Rated 4.9 out of 5 by over 500 homeowners across India. Read verified customer testimonials.'][darkTab]}
                </p>
              </div>
            </div>
          </div>

          {/* Dark Service Requests */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20 mt-20">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Service Requests</p>
            <div className="space-y-4 max-w-2xl">
              <DarkServiceRequestItem
                subject="Living Room Lighting Malfunction"
                date="2026-04-06 14:32"
                details="Two of the Hue bulbs in the living room ceiling array are unresponsive after a firmware update. Tried resetting the Zigbee bridge with no effect."
                status="open"
              />
              <DarkServiceRequestItem
                subject="Thermostat Calibration Complete"
                date="2026-03-28 09:15"
                details="Ecobee sensor recalibrated for the master bedroom. Temperature variance is now within 0.5 degrees of the set point across all zones."
                status="resolved"
              />
            </div>
          </div>

          {/* Dark Team */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20 mt-20">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Team</p>
            <div className="grid md:grid-cols-3 gap-12">
              <DarkPersonCard
                name="Arjun Mehta"
                role="Lead Architect"
                bio="Designs smart home ecosystems with a focus on seamless Apple HomeKit integration and energy efficiency."
              />
              <DarkPersonCard
                name="Priya Sharma"
                role="Installation Director"
                bio="Oversees end-to-end deployments across India with meticulous attention to wiring, calibration, and finish."
              />
              <DarkPersonCard
                name="Rohan Kapoor"
                role="Support Engineer"
                bio="Provides round-the-clock technical support, ensuring every system runs at peak performance."
              />
            </div>
          </div>

          {/* Dark Metrics */}
          <div className="border-t border-[#F1EEE6]/[0.04] pt-20 mt-20">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Metrics</p>
            <div className="grid md:grid-cols-3 gap-6">
              <DarkMetricCard label="Active Devices" value="127" trend="up" trendValue="+12%" />
              <DarkMetricCard label="Energy Saved" value="34%" trend="up" trendValue="+5%" />
              <DarkMetricCard label="Response Time" value="< 2hr" trend="down" trendValue="-18%" />
            </div>
          </div>
        </div>
      </section>


      {/* ━━━ INTERACTIVE STATES ━━━ */}
      <section id="interactive-states" className="px-6 md:px-16 pt-40 pb-32 md:pt-56 md:pb-48 max-w-7xl mx-auto">
        <div className="mb-40">
          <span className="text-[10px] font-mono text-[#2A2D30]/70 tracking-[0.2em] block mb-8">07</span>
          <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none mb-6">
            Interactive<br /><span className="opacity-50">States</span>
          </h2>
          <p className="text-base text-[#2A2D30]/80 font-light max-w-md tracking-wide leading-relaxed">
            How components respond to hover, focus, active, disabled, and loading states.
          </p>
        </div>

        {/* Button States */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Button States</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <InteractiveStateDemo label="Default">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#2A2D30] text-[#F1EEE6]">Action</button>
            </InteractiveStateDemo>
            <InteractiveStateDemo label="Hover">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#1a1c1e] text-[#F1EEE6] shadow-[0_4px_20px_-4px_rgba(42,45,48,0.35)]">Action</button>
            </InteractiveStateDemo>
            <InteractiveStateDemo label="Active">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#2A2D30] text-[#F1EEE6] shadow-none">Action</button>
            </InteractiveStateDemo>
            <InteractiveStateDemo label="Disabled">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#2A2D30]/30 text-[#F1EEE6]/50 cursor-not-allowed">Action</button>
            </InteractiveStateDemo>
            <InteractiveStateDemo label="Loading">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#2A2D30] text-[#F1EEE6] cursor-wait">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="opacity-70">Wait</span>
              </button>
            </InteractiveStateDemo>
          </div>
        </div>

        {/* Input States */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Input States</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/55 mb-2">Default</label>
              <input type="text" readOnly value="John Doe" className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#2A2D30]/[0.08] text-[#2A2D30]/90 font-light text-[16px]" />
            </div>
            <div>
              <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/70 mb-2">Focused</label>
              <input type="text" readOnly value="John Doe" className="w-full px-0 py-4 bg-transparent border-0 border-b-2 border-[#2A2D30]/25 text-[#2A2D30] font-light text-[16px]" />
            </div>
            <div>
              <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-red-500/70 mb-2">Error</label>
              <input type="text" readOnly value="" className="w-full px-0 py-4 bg-transparent border-0 border-b-2 border-red-400/50 text-[#2A2D30]/90 font-light text-[16px] placeholder-red-400/40" placeholder="Required field" />
              <p className="text-[11px] text-red-500/70 font-light mt-2">This field is required</p>
            </div>
            <div>
              <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/30 mb-2">Disabled</label>
              <input type="text" disabled readOnly value="Locked" className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#2A2D30]/[0.04] text-[#2A2D30]/30 font-light text-[16px] cursor-not-allowed" />
            </div>
          </div>
        </div>

        {/* Card Hover Patterns */}
        <div className="mb-32">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Card Hover Behaviors</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-[#2A2D30]/[0.06] hover:border-[#2A2D30]/20 transition-all duration-500 group cursor-pointer">
              <div className="text-[#2A2D30]/40 mb-4 group-hover:text-[#2A2D30]/80 transition-all duration-500">
                <Lightbulb strokeWidth={2} className="w-8 h-8" />
              </div>
              <h4 className="font-display text-xl text-[#2A2D30] mb-2">Border Brighten</h4>
              <p className="text-[13px] text-[#2A2D30]/60 font-light">Border shifts from 6% to 20% opacity, icon from 40% to 80%.</p>
            </div>
            <div className="p-8 rounded-2xl border border-[#2A2D30]/[0.06] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)] transition-all duration-500 group cursor-pointer">
              <div className="text-[#2A2D30]/40 mb-4 group-hover:text-[#2A2D30]/80 group-hover:-translate-y-1 transition-all duration-500">
                <Shield strokeWidth={2} className="w-8 h-8" />
              </div>
              <h4 className="font-display text-xl text-[#2A2D30] mb-2">Shadow + Lift</h4>
              <p className="text-[13px] text-[#2A2D30]/60 font-light">Shadow appears and icon lifts by 4px on hover.</p>
            </div>
            <div className="p-8 rounded-2xl border border-[#2A2D30]/[0.06] hover:scale-[1.02] transition-all duration-500 group cursor-pointer">
              <div className="text-[#2A2D30]/40 mb-4 group-hover:text-[#2A2D30]/80 group-hover:scale-110 transition-all duration-500">
                <Zap strokeWidth={2} className="w-8 h-8" />
              </div>
              <h4 className="font-display text-xl text-[#2A2D30] mb-2">Scale Up</h4>
              <p className="text-[13px] text-[#2A2D30]/60 font-light">Card scales to 1.02x and icon to 1.1x on hover.</p>
            </div>
          </div>
        </div>

        {/* Toggle & Selection States */}
        <div className="mb-16">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Toggle & Selection States</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center gap-4">
              <LightToggleSwitch />
              <span className="text-[10px] font-mono text-[#2A2D30]/50 tracking-[0.1em]">Toggle Switch</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-2">
                <DotIndicator active />
                <DotIndicator />
                <DotIndicator />
              </div>
              <span className="text-[10px] font-mono text-[#2A2D30]/50 tracking-[0.1em]">Pagination Dots</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-2">
                <StatusBadge status="open" />
              </div>
              <span className="text-[10px] font-mono text-[#2A2D30]/50 tracking-[0.1em]">Status: Open</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-2">
                <StatusBadge status="resolved" />
              </div>
              <span className="text-[10px] font-mono text-[#2A2D30]/50 tracking-[0.1em]">Status: Resolved</span>
            </div>
          </div>
        </div>

        {/* Focus Ring Pattern */}
        <div className="bg-[#2A2D30] rounded-3xl p-8 md:p-16">
          <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/50 mb-12">Dark Theme States</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <InteractiveStateDemo label="Default">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#F1EEE6] text-[#2A2D30]">Action</button>
            </InteractiveStateDemo>
            <InteractiveStateDemo label="Hover">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-white text-[#2A2D30] shadow-[0_4px_20px_-4px_rgba(241,238,230,0.4)]">Action</button>
            </InteractiveStateDemo>
            <InteractiveStateDemo label="Active">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#F1EEE6] text-[#2A2D30]">Action</button>
            </InteractiveStateDemo>
            <InteractiveStateDemo label="Disabled">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#F1EEE6]/20 text-[#F1EEE6]/40 cursor-not-allowed">Action</button>
            </InteractiveStateDemo>
            <InteractiveStateDemo label="Loading">
              <button className="inline-flex items-center gap-2.5 font-medium tracking-[0.15em] uppercase rounded-full px-7 py-3.5 text-[11px] bg-[#F1EEE6] text-[#2A2D30] cursor-wait">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="opacity-70">Wait</span>
              </button>
            </InteractiveStateDemo>
          </div>
        </div>
      </section>


      {/* ━━━ LAYOUT SYSTEM ━━━ */}
      <section id="layout-system" className="bg-[#E6E1D6] pt-40 pb-32 md:pt-56 md:pb-48 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-40">
            <span className="text-[10px] font-mono text-[#2A2D30]/70 tracking-[0.2em] block mb-8">08</span>
            <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none mb-6">
              Layout<br /><span className="opacity-50">System</span>
            </h2>
            <p className="text-base text-[#2A2D30]/80 font-light max-w-md tracking-wide leading-relaxed">
              Container widths, grid patterns, responsive breakpoints, and section spacing.
            </p>
          </div>

          {/* Container Widths */}
          <div className="mb-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Container Widths</h3>
            <div className="space-y-4">
              {layoutTokens.containers.map(c => (
                <div key={c.name} className="group">
                  <div className="relative h-10 bg-[#F1EEE6] rounded-lg overflow-hidden border border-[#2A2D30]/[0.06]">
                    <div
                      className="absolute left-0 top-0 bottom-0 bg-[#2A2D30]/[0.06] group-hover:bg-[#2A2D30]/[0.12] transition-all duration-500 rounded-lg"
                      style={{ width: `${(parseInt(c.px) / 1280) * 100}%` }}
                    />
                    <div className="absolute inset-0 flex items-center px-4">
                      <span className="text-[12px] font-medium text-[#2A2D30] tracking-wide">{c.name}</span>
                      <span className="text-[10px] font-mono text-[#2A2D30]/45 ml-3">{c.value} ({c.px})</span>
                      <span className="text-[11px] text-[#2A2D30]/50 font-light ml-auto">{c.usage}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Grid Patterns */}
          <div className="mb-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Grid Patterns</h3>
            <div className="space-y-12">
              {layoutTokens.grids.map(g => (
                <div key={g.cols}>
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="text-[13px] font-medium text-[#2A2D30]">{g.cols}-Column</span>
                    <span className="text-[10px] font-mono text-[#2A2D30]/40">{g.gap}</span>
                    <span className="text-[11px] text-[#2A2D30]/50 font-light">{g.usage}</span>
                  </div>
                  <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${Math.min(g.cols, 6)}, 1fr)` }}>
                    {Array.from({ length: Math.min(g.cols, 6) }).map((_, i) => (
                      <div key={i} className="h-16 rounded-lg bg-[#2A2D30]/[0.06] border border-[#2A2D30]/[0.04] flex items-center justify-center">
                        <span className="text-[10px] font-mono text-[#2A2D30]/30">{g.cols === 12 ? (i === 0 ? 'col-3' : 'col-9').split('-')[0] + '-span-' + (i === 0 ? '3' : '9') : `col ${i + 1}`}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Breakpoints */}
          <div className="mb-32">
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Responsive Breakpoints</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {layoutTokens.breakpoints.map(b => (
                <div key={b.name} className="p-8 rounded-2xl border border-[#2A2D30]/[0.06] bg-[#F1EEE6] text-center group hover:border-[#2A2D30]/15 transition-all duration-300">
                  <div className="mb-4 flex justify-center text-[#2A2D30]/40 group-hover:text-[#2A2D30]/70 transition-colors duration-500">
                    {b.icon === 'smartphone' && <Smartphone strokeWidth={1.5} className="w-10 h-10" />}
                    {b.icon === 'tablet' && <Tablet strokeWidth={1.5} className="w-10 h-10" />}
                    {b.icon === 'monitor' && <Monitor strokeWidth={1.5} className="w-10 h-10" />}
                  </div>
                  <p className="text-[15px] font-medium text-[#2A2D30] tracking-wide">{b.name}</p>
                  <p className="text-[11px] font-mono text-[#2A2D30]/45 mt-1">{b.prefix} {b.min}+</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section Spacing */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 mb-12">Section Spacing Scale</h3>
            <div className="space-y-4">
              {layoutTokens.sectionSpacing.map(s => (
                <div key={s.name} className="flex items-center gap-6 group py-4 border-b border-[#2A2D30]/[0.06] last:border-0">
                  <span className="text-[13px] font-medium text-[#2A2D30] tracking-wide w-40 flex-shrink-0">{s.name}</span>
                  <span className="text-[11px] font-mono text-[#2A2D30]/50 w-48 flex-shrink-0">{s.value}</span>
                  <div className="flex-1 relative h-4">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#2A2D30]/10 group-hover:bg-[#2A2D30]/20 transition-all duration-500" style={{ width: `${Math.min(parseInt(s.px) / 2, 100)}%` }} />
                  </div>
                  <span className="text-[10px] font-mono text-[#2A2D30]/40 tabular-nums flex-shrink-0">{s.px}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ━━━ COMPONENTS — LIGHT ━━━ */}
      <section id="sections-light" className="bg-[#F1EEE6] pt-40 pb-32 md:pt-56 md:pb-48 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Wide header with section number */}
          <div className="flex items-end justify-between mb-40 border-b border-[#2A2D30]/[0.06] pb-8">
            <div>
              <span className="text-[10px] font-mono text-[#2A2D30]/70 tracking-[0.2em] block mb-4">09</span>
              <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none">
                Complete Sections
              </h2>
            </div>
            <span className="hidden md:block text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em]">Composed organisms</span>
          </div>

          {/* Hero organism */}
          <div className="mb-24">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Hero Block</span>
            <div className="rounded-3xl ring-1 ring-[#2A2D30]/[0.06] overflow-hidden p-8 md:p-16">
              <HeroBlock />
            </div>
          </div>

          {/* Navigation organism */}
          <div className="mb-40">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Navigation</span>
            <NavBarLight />
          </div>

          {/* Feature grid organism */}
          <div className="mb-24">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Feature Grid</span>
            <div className="bg-[#E6E1D6] rounded-3xl p-8 md:p-16">
              <FeatureGrid />
            </div>
          </div>

          {/* Stats organism -- tighter spacing, visual rest */}
          <div className="mb-32">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Stats Row</span>
            <StatsRow />
          </div>

          {/* CTA organism */}
          <div className="mb-24">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Call to Action</span>
            <CTABlock />
          </div>

          {/* Modal Overlay */}
          <div>
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Modal Overlay</span>
            <ModalOverlay />
          </div>

          {/* Testimonial */}
          <div className="mt-24">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Testimonial</span>
            <div className="rounded-3xl ring-1 ring-[#2A2D30]/[0.06] overflow-hidden p-8 md:p-16">
              <TestimonialBlock
                quote="The installation was seamless. Every light, every sensor — it all just works with Siri."
                author="Priya Sharma"
                role="Homeowner, New Delhi"
              />
            </div>
          </div>

          {/* Editorial Split */}
          <div className="mt-24">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Editorial Split</span>
            <div className="rounded-3xl ring-1 ring-[#2A2D30]/[0.06] overflow-hidden p-8 md:p-16">
              <ImageTextSplit
                overline="The Apple Ecosystem"
                title="Built exclusively for HomeKit"
                description="Every device we install is Apple-certified, ensuring flawless integration with your iPhone, iPad, Mac, and HomePod. No third-party hubs, no cloud dependencies — just native HomeKit reliability."
                reversed={false}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-24">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Footer</span>
            <div className="rounded-3xl ring-1 ring-[#2A2D30]/[0.06] overflow-hidden p-8 md:p-16">
              <FooterBlock />
            </div>
          </div>

          {/* Auth Card */}
          <div className="mt-24">
            <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em] block mb-6">Authentication</span>
            <div className="rounded-3xl ring-1 ring-[#2A2D30]/[0.06] overflow-hidden py-12 md:py-20 px-8">
              <AuthCard />
            </div>
          </div>
        </div>
      </section>


      {/* ━━━ COMPONENTS — DARK (Full Bleed) ━━━ */}
      <section id="sections-dark" className="bg-[#2A2D30] py-32 md:py-48 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Right-aligned header */}
          <div className="flex flex-col items-end text-right mb-40 border-b border-[#F1EEE6]/[0.04] pb-8">
            <span className="text-[10px] font-mono text-[#F1EEE6]/65 tracking-[0.2em] block mb-4">10</span>
            <h2 className="font-display text-5xl md:text-7xl font-normal text-[#F1EEE6] tracking-normal leading-none">
              Dark Sections
            </h2>
          </div>

          <div className="space-y-20">
            <div>
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Navigation</p>
              <DarkNavBar />
            </div>

            <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Service Section</p>
              <DarkServiceSection />
            </div>

            <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Contact Form</p>
              <DarkContactForm />
            </div>

            <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Pricing Breakdown</p>
              <DarkPricingBreakdown />
            </div>

            <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Modal Overlay</p>
              <DarkModalOverlay />
            </div>

            <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Testimonial</p>
              <DarkTestimonialBlock
                quote="The installation was seamless. Every light, every sensor — it all just works with Siri."
                author="Priya Sharma"
                role="Homeowner, New Delhi"
              />
            </div>

            <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Editorial Split</p>
              <DarkImageTextSplit
                overline="The Apple Ecosystem"
                title="Built exclusively for HomeKit"
                description="Every device we install is Apple-certified, ensuring flawless integration with your iPhone, iPad, Mac, and HomePod. No third-party hubs, no cloud dependencies — just native HomeKit reliability."
                reversed={false}
              />
            </div>

            <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Footer</p>
              <DarkFooterBlock />
            </div>

            <div className="border-t border-[#F1EEE6]/[0.04] pt-20">
              <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-8">Authentication</p>
              <div className="py-12 md:py-20">
                <DarkAuthCard />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ━━━ FOOTER ━━━ */}
      <footer className="bg-[#F1EEE6] px-6 md:px-16 pt-32 pb-16 md:pt-48 md:pb-24">
        <div className="max-w-7xl mx-auto">
          {/* Full-width rule */}
          <div className="h-px bg-[#2A2D30]/10 mb-16 md:mb-24" />

          <div className="grid md:grid-cols-12 gap-8 md:gap-16">
            {/* Colophon: left */}
            <div className="md:col-span-4">
              <p className="font-display text-3xl md:text-4xl font-normal text-[#2A2D30] tracking-normal leading-snug">
                Gargoyle<br /><span className="text-[#2A2D30]/60">Design System</span>
              </p>
            </div>
            {/* Meta: center */}
            <div className="md:col-span-4 flex flex-col gap-3 md:pt-2">
              <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em]">Foundations &amp; Tokens</span>
              <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em]">Shadows, Borders &amp; Motion</span>
              <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em]">Patterns &amp; Molecules</span>
              <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em]">Interactive States &amp; Layout</span>
              <span className="text-[10px] font-mono text-[#2A2D30]/65 tracking-[0.15em]">Complete Sections</span>
            </div>
            {/* Version: right */}
            <div className="md:col-span-4 flex flex-col items-end justify-end md:pt-2">
              <span className="text-[10px] font-mono text-[#2A2D30]/60 tracking-[0.2em]">v3.0</span>
              <span className="text-[10px] font-mono text-[#2A2D30]/60 tracking-[0.2em] mt-1">10 Sections &middot; Light &amp; Dark</span>
            </div>
          </div>

          {/* Final mark */}
          <div className="mt-16 md:mt-24 flex justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#2A2D30]/15" />
          </div>
        </div>
      </footer>
    </div>
  );
}
