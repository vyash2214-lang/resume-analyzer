import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, BookOpen, BriefcaseBusiness, ChevronRight, FileCheck2, FileText, Gauge, History, LayoutDashboard, Lightbulb, LockKeyhole, MoreHorizontal, Settings2, Sparkles, Target, WandSparkles } from 'lucide-react';
import type { AnalysisReport, ViewKey } from './types';

export const navItems: { key: ViewKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'analyze', label: 'Analyze Resume', icon: FileCheck2 },
  { key: 'matcher', label: 'Job Matcher', icon: Target },
  { key: 'builder', label: 'Resume Builder', icon: FileText },
  { key: 'history', label: 'Analysis History', icon: History },
  { key: 'insights', label: 'Career Insights', icon: Lightbulb },
  { key: 'settings', label: 'Settings', icon: Settings2 },
];

export function BrandMark() {
  return <div className="grid h-9 w-9 place-items-center rounded-xl border border-[#d5a3fa]/35 bg-gradient-to-br from-[#9b4de1] to-[#4a1f6f] text-white shadow-lg shadow-[#8b45d6]/25"><Sparkles size={18} strokeWidth={2.5} /></div>;
}

export function Sidebar({ active, onNavigate, reportCount }: { active: ViewKey; onNavigate: (view: ViewKey) => void; reportCount: number }) {
  return <aside className="sidebar fixed inset-y-0 left-0 z-20 hidden w-[248px] flex-col px-4 py-5 lg:flex">
    <div className="flex items-center gap-3 px-3"><BrandMark /><div><div className="font-display text-[15px] font-extrabold tracking-tight">ResumeAI</div><div className="text-[11px] text-muted">Career workspace</div></div></div>
    <div className="mt-10 px-3 eyebrow">Workspace</div>
    <nav className="mt-3 flex flex-1 flex-col gap-1">
      {navItems.map(({ key, label, icon: Icon }) => <button key={key} onClick={() => onNavigate(key)} className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition ${active === key ? 'bg-gradient-to-r from-[#562683] to-[#7937a7] text-white shadow-lg shadow-[#6d2f99]/20' : 'text-muted hover:bg-white/[.05] hover:text-white'}`}><Icon size={17} strokeWidth={active === key ? 2.3 : 1.8} className={active === key ? 'text-signal' : 'text-slate-500 group-hover:text-slate-300'} /><span>{label}</span>{key === 'history' && reportCount > 0 && <span className="ml-auto rounded-full bg-white/[.08] px-2 py-0.5 text-[10px] text-slate-300">{reportCount}</span>}</button>)}
    </nav>
    <div className="panel-soft rounded-2xl p-3.5">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-200"><LockKeyhole size={14} className="text-mint" /> Local-first privacy</div>
      <p className="mt-2 text-[11px] leading-5 text-muted">Your resume and reports stay in this browser unless you later enable a server AI provider.</p>
    </div>
    <div className="mt-4 flex items-center gap-2 px-3 text-[11px] text-slate-500"><span className="h-2 w-2 rounded-full bg-mint" /> Demo analysis ready</div>
  </aside>;
}

export function MobileNav({ active, onNavigate }: { active: ViewKey; onNavigate: (view: ViewKey) => void }) {
  const items = navItems.slice(0, 5);
  return <nav className="mobile-nav fixed inset-x-3 bottom-3 z-30 items-center justify-around rounded-2xl border border-white/10 bg-[#1b1028]/95 p-2 shadow-2xl backdrop-blur-xl">{items.map(({ key, label, icon: Icon }) => <button key={key} onClick={() => onNavigate(key)} className={`flex min-w-0 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-semibold ${active === key ? 'bg-gradient-to-r from-[#562683] to-[#7937a7] text-white' : 'text-slate-500'}`}><Icon size={17} className={active === key ? 'text-signal' : ''} /><span className="truncate">{label.replace(' Resume', '')}</span></button>)}</nav>;
}

export function Topbar({ title, onNavigate }: { title: string; onNavigate: (view: ViewKey) => void }) {
  return <header className="mb-7 flex items-center justify-between gap-4"><div><div className="eyebrow">Workspace / {title}</div><div className="mt-2 flex items-center gap-3"><div className="signal-line" /><h1 className="h-display text-2xl font-extrabold text-white sm:text-[28px]">{title}</h1></div></div><button onClick={() => onNavigate('settings')} className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/[.08] sm:flex"><span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-signal to-amber text-[10px] font-bold text-white">VA</span> Preferences <ChevronRight size={14} /></button></header>;
}

export function Button({ children, variant = 'primary', icon, onClick, type = 'button', disabled }: { children: ReactNode; variant?: 'primary' | 'secondary' | 'quiet' | 'danger'; icon?: ReactNode; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean }) {
  return <button type={type} onClick={onClick} disabled={disabled} className={`btn btn-${variant} disabled:cursor-not-allowed disabled:opacity-40`}>{icon}{children}</button>;
}

export function Panel({ children, className = '', title, eyebrow, action }: { children: ReactNode; className?: string; title?: string; eyebrow?: string; action?: ReactNode }) {
  return <section className={`panel rounded-2xl p-5 sm:p-6 ${className}`}>{(title || eyebrow || action) && <div className="mb-5 flex items-start justify-between gap-3"> <div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}{title && <h2 className="mt-1 font-display text-base font-extrabold tracking-tight text-white">{title}</h2>}</div>{action}</div>}{children}</section>;
}

export function MetricCard({ label, value, note, icon, accent = 'violet' }: { label: string; value: string | number; note: string; icon: ReactNode; accent?: 'violet' | 'blue' | 'mint' | 'amber' }) {
  const colors = { violet: 'text-signal bg-signal/10', blue: 'text-amber bg-amber/10', mint: 'text-mint bg-mint/10', amber: 'text-amber bg-amber/10' };
  return <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="panel metric-card rounded-2xl p-4 sm:p-5"><div className="flex items-start justify-between gap-2"><div className="eyebrow">{label}</div><div className={`grid h-8 w-8 place-items-center rounded-lg ${colors[accent]}`}>{icon}</div></div><div className="kpi-number mt-4 text-3xl font-extrabold text-white">{value}</div><div className="mt-1 text-[11px] leading-5 text-muted">{note}</div></motion.div>;
}

export function ScoreRing({ score, label, size = 126, tone = 'violet' }: { score: number | null; label: string; size?: number; tone?: 'violet' | 'blue' | 'mint' | 'amber' }) {
  const value = score ?? 0;
  const colors = { violet: '#9b4de1', blue: '#b56bf2', mint: '#45d89b', amber: '#e7a94f' };
  return <div className="flex flex-col items-center gap-3"><div className="score-ring" style={{ width: size, height: size, background: `conic-gradient(${colors[tone]} ${value * 3.6}deg, rgba(255,255,255,.08) 0deg)` }}><div><div className="font-display text-2xl font-extrabold text-white">{score === null ? '—' : score}</div><div className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-muted">{score === null ? 'n/a' : '/ 100'}</div></div></div><div className="text-center text-xs font-semibold text-slate-300">{label}</div></div>;
}

export function StatusPill({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'good' | 'warn' | 'danger' }) {
  const styles = { neutral: 'border-white/10 bg-white/[.05] text-slate-300', good: 'border-mint/25 bg-mint/10 text-[#9ae9c5]', warn: 'border-amber/25 bg-amber/10 text-[#f5cd86]', danger: 'border-danger/25 bg-danger/10 text-[#ffadb6]' };
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${styles[tone]}`}><span className="h-1.5 w-1.5 rounded-full bg-[currentColor]" />{children}</span>;
}

export function KeywordChip({ term, type }: { term: string; type: 'exact' | 'related' }) { return <span className={`chip ${type === 'exact' ? 'chip-exact' : 'chip-related'}`}><span className="text-[9px] uppercase tracking-wider opacity-70">{type}</span>{term}</span>; }

export function EmptyState({ icon, title, body, action }: { icon: ReactNode; title: string; body: string; action?: ReactNode }) { return <div className="panel-soft flex min-h-[250px] flex-col items-center justify-center rounded-2xl p-8 text-center"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-signal/10 text-signal">{icon}</div><h3 className="mt-4 font-display text-base font-extrabold text-white">{title}</h3><p className="mt-2 max-w-md text-sm leading-6 text-muted">{body}</p>{action && <div className="mt-5">{action}</div>}</div>; }

export function MiniBar({ label, value, color = 'violet' }: { label: string; value: number; color?: 'violet' | 'blue' | 'mint' | 'amber' }) { return <div><div className="mb-2 flex items-center justify-between text-xs"><span className="text-slate-300">{label}</span><span className="font-bold text-white">{value}</span></div><div className="progress-track"><div className={`progress-fill ${color === 'mint' ? 'from-mint' : ''}`} style={{ width: `${value}%`, background: color === 'mint' ? 'linear-gradient(90deg,#35c98a,#55ddaa)' : color === 'amber' ? 'linear-gradient(90deg,#f0b95b,#ffd58a)' : undefined }} /></div></div>; }

export function QuickAction({ icon, title, body, onClick }: { icon: ReactNode; title: string; body: string; onClick: () => void }) { return <button onClick={onClick} className="panel-soft group flex items-center gap-3 rounded-xl p-3 text-left transition hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[.07]"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[.06] text-signal transition group-hover:bg-signal/15">{icon}</div><div className="min-w-0"><div className="text-xs font-bold text-slate-200">{title}</div><div className="mt-0.5 truncate text-[11px] text-muted">{body}</div></div><ArrowUpRight size={15} className="ml-auto shrink-0 text-slate-600 transition group-hover:text-slate-300" /></button>; }

export function ReportRow({ report, onOpen }: { report: AnalysisReport; onOpen: () => void }) { return <button onClick={onOpen} className="table-row group flex w-full items-center gap-3 py-4 text-left"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-amber/10 text-amber"><FileText size={16} /></div><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-slate-200">{report.resumeName}</div><div className="mt-1 truncate text-[11px] text-muted">{report.job.title || 'General review'} {report.job.company ? `· ${report.job.company}` : ''}</div></div><div className="hidden text-right sm:block"><div className="text-xs font-bold text-white">{report.overallScore}<span className="text-slate-600">/100</span></div><div className="mt-1 text-[10px] text-muted">{new Date(report.createdAt).toLocaleDateString()}</div></div><ChevronRight size={16} className="text-slate-600 transition group-hover:text-white" /></button>; }

export function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) { return <div><div className="eyebrow">{eyebrow}</div><h2 className="h-display mt-2 text-xl font-extrabold tracking-tight text-white">{title}</h2>{body && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{body}</p>}</div>; }

export function TinyIcon({ type }: { type: 'gauge' | 'briefcase' | 'book' | 'spark' }) { const Icon = type === 'gauge' ? Gauge : type === 'briefcase' ? BriefcaseBusiness : type === 'book' ? BookOpen : Sparkles; return <Icon size={17} />; }

export function MoreMenu() { return <MoreHorizontal size={18} className="text-slate-500" />; }
