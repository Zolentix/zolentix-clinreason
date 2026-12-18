'use client';

import { useState, useRef, useCallback, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import type { ClinReport, Lang } from '@/lib/types';
import { t } from '@/lib/i18n/strings';
import { SAMPLE_CASES } from '@/lib/ai/samples';
import { SidebarNav, type ViewId } from '../sidebar-nav';
import AIChat from '@/components/AIChat';
import { Activity, Search, ArrowRight, Heart, Brain, Stethoscope, Shield, AlertTriangle, Pill, TrendingUp, Clipboard, ChevronRight, BarChart3 } from 'lucide-react';

const AnatomyViewer3D = dynamic(() => import('@/components/AnatomyViewer3D'), { ssr: false, loading: () => (
  <div className="w-full h-full flex items-center justify-center bg-ink rounded-xl">
    <div className="text-center">
      <div className="w-10 h-10 border-2 border-teal/30 border-t-teal rounded-full animate-spin mx-auto mb-3" />
      <p className="text-xs text-white/50">Loading 3D Anatomy Engine...</p>
    </div>
  </div>
)});

type Stage = 'idle' | 'running' | 'done' | 'error';
type ResultTab = 'overview' | 'differential' | 'medsafety' | 'assessment';

/* ------------------------------------------------------------------ */
/*  Shared UI Components                                               */
/* ------------------------------------------------------------------ */
function Panel({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return <div className={`bg-white border border-rule rounded-xl ${className || ''}`} style={style}>{children}</div>;
}

function StatCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color: string }) {
  return (
    <Panel className="p-4 flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-wider text-warm-gray font-semibold">{label}</span>
      <span className={`text-2xl font-bold font-display ${color}`}>{value}</span>
      {sub && <span className="text-[10px] text-warm-gray">{sub}</span>}
    </Panel>
  );
}

function SectionTitle({ icon, title, sub }: { icon: React.ReactNode; title: string; sub?: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-8 rounded-lg bg-teal/10 flex items-center justify-center text-teal">{icon}</div>
      <div>
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        {sub && <p className="text-[10px] text-warm-gray">{sub}</p>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                          */
/* ------------------------------------------------------------------ */
export default function AppPage() {
  const [activeView, setActiveView] = useState<ViewId>('dashboard');
  const [caseText, setCaseText] = useState('');
  const [selectedLang, setSelectedLang] = useState<Lang | 'auto'>('auto');
  const [uiLang, setUiLang] = useState<Lang>('en');
  const [stage, setStage] = useState<Stage>('idle');
  const [report, setReport] = useState<ClinReport | null>(null);
  const [baseReport, setBaseReport] = useState<ClinReport | null>(null);
  const [error, setError] = useState('');
  const [switching, setSwitching] = useState(false);
  const [resultTab, setResultTab] = useState<ResultTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [headerSearch, setHeaderSearch] = useState('');

  async function handleAnalyse(text?: string) {
    const finalText = text || caseText;
    if (!finalText.trim()) return;
    setCaseText(finalText);
    setStage('running'); setReport(null); setBaseReport(null); setError('');
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caseText: finalText, lang: selectedLang }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Analysis failed');
      setReport(data as ClinReport);
      setBaseReport(data as ClinReport);
      setUiLang(data.lang);
      setStage('done');
      setActiveView('analysis');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setStage('error');
    }
  }

  async function handleSwitchLang(lang: Lang) {
    if (!baseReport || switching) return;
    setSwitching(true);
    try {
      const res = await fetch('/api/localise', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report: baseReport, lang }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setReport(data as ClinReport);
      setUiLang(lang);
    } catch {} finally { setSwitching(false); }
  }

  function handleHeaderSearch() {
    if (headerSearch.trim()) {
      setSearchQuery(headerSearch);
      setActiveView('search');
    }
  }

  return (
    <div className="flex min-h-screen bg-paper">
      <SidebarNav activeView={activeView} onViewChange={setActiveView} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-[52px] shrink-0 border-b border-rule bg-white/80 backdrop-blur-xl flex items-center justify-between px-6 no-print">
          <div className="flex items-center gap-4">
            <h1 className="text-[15px] font-semibold text-ink tracking-tight cursor-pointer font-display" onClick={() => setActiveView('dashboard')}>ClinReason</h1>
            <div className="h-4 w-px bg-rule" />
            <span className="text-[9px] text-teal font-mono font-semibold uppercase tracking-[0.15em] border border-teal/20 rounded-full px-2.5 py-[3px] bg-teal/[0.06]">
              Clinical Decision Support
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input type="text" value={headerSearch} onChange={e => setHeaderSearch(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleHeaderSearch(); }}
                placeholder="Search conditions, drugs, ICD-10…"
                className="w-56 h-[30px] bg-cream border border-rule rounded-lg px-3 pl-7 text-[11px] text-ink/70 placeholder-warm-gray focus:outline-none focus:border-teal/40 transition-all" />
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-warm-gray" />
            </div>
            <div className="w-[30px] h-[30px] rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center">
              <span className="text-[10px] font-bold text-teal">Z</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden p-5 lg:p-6">
          {activeView === 'dashboard' && <DashboardView onNavigate={setActiveView} report={report} stage={stage} />}
          {activeView === 'patient' && <PatientView caseText={caseText} setCaseText={setCaseText} selectedLang={selectedLang} setSelectedLang={setSelectedLang} onAnalyse={handleAnalyse} stage={stage} />}
          {activeView === 'anatomy' && <AnatomyViewWrapper />}
          {activeView === 'analysis' && <AnalysisView report={report} stage={stage} error={error} resultTab={resultTab} setResultTab={setResultTab} uiLang={uiLang} onSwitchLang={handleSwitchLang} switching={switching} />}
          {activeView === 'assessment' && <AssessmentView report={report} />}
          {activeView === 'search' && <SearchView initialQuery={searchQuery} />}
          {activeView === 'tracking' && <TrackingView />}
          {activeView === 'settings' && <SettingsView />}
        </main>

        <footer className="h-7 shrink-0 border-t border-rule bg-cream/50 flex items-center justify-between px-6 no-print">
          <div className="flex items-center gap-2.5">
            <div className="w-[5px] h-[5px] rounded-full bg-teal animate-pulse" />
            <span className="text-[9px] text-warm-gray font-medium">System Online</span>
            <span className="text-[9px] text-warm-gray/50">·</span>
            <span className="text-[9px] text-warm-gray/70">v3.0 — 3D Anatomy · 117 Conditions · 158 Interactions · Deterministic Engine</span>
          </div>
          <span className="text-[9px] text-warm-gray">Built by <span className="text-ink/60 font-medium">Zolentix</span></span>
        </footer>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  DASHBOARD VIEW                                                     */
/* ================================================================== */
function DashboardView({ onNavigate, report, stage }: { onNavigate: (v: ViewId) => void; report: ClinReport | null; stage: Stage }) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-cream border border-rule p-8">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-teal flex items-center justify-center shadow-lg shadow-teal/20">
              <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-ink font-display">ClinReason Engine</h1>
              <p className="text-[11px] text-warm-gray">Deterministic Clinical Reasoning · No API Dependencies</p>
            </div>
          </div>
          <p className="text-sm text-ink/60 max-w-lg mb-6 font-body">
            Differential diagnosis, red flag triage, drug interaction screening, and multilingual support — all running locally with a comprehensive medical knowledge base.
          </p>
          <div className="flex gap-3">
            <button onClick={() => onNavigate('patient')} className="px-5 py-2.5 bg-teal hover:bg-teal-light rounded-lg text-sm font-semibold text-white transition-all flex items-center gap-2">
              <Stethoscope className="w-4 h-4" /> New Assessment <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onNavigate('anatomy')} className="px-5 py-2.5 bg-white hover:bg-paper border border-rule rounded-lg text-sm font-medium text-ink/80 transition-all flex items-center gap-2">
              <Heart className="w-4 h-4" /> 3D Anatomy Explorer
            </button>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-64 h-64 bg-teal/[0.04] rounded-full blur-3xl" />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Conditions" value="117" sub="Across 15 body systems" color="text-teal" />
        <StatCard label="Drug Interactions" value="158" sub="Severity-graded pairs" color="text-amber-600" />
        <StatCard label="Red Flag Rules" value="53" sub="Emergency detection" color="text-red" />
        <StatCard label="Drug Names" value="170+" sub="NLP recognition" color="text-teal-light" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { icon: <Brain className="w-5 h-5" />, title: 'AI Patient Intake', desc: 'Guided conversational assessment with AI-powered clinical reasoning', view: 'patient' as ViewId },
          { icon: <Heart className="w-5 h-5" />, title: '3D Anatomy Explorer', desc: '1,225 real anatomical structures, 6 system layers, interactive rotation and zoom', view: 'anatomy' as ViewId },
          { icon: <Search className="w-5 h-5" />, title: 'Knowledge Base', desc: 'Search conditions, drugs, ICD-10 codes, and clinical guidelines', view: 'search' as ViewId },
        ].map(item => (
          <button key={item.title} onClick={() => onNavigate(item.view)}
            className="p-5 rounded-xl bg-white border border-rule text-left hover:border-teal/30 hover:shadow-md hover:shadow-teal/5 transition-all group">
            <div className="text-warm-gray mb-2 group-hover:text-teal transition-colors">{item.icon}</div>
            <h3 className="text-sm font-semibold text-ink mb-1">{item.title}</h3>
            <p className="text-[11px] text-warm-gray leading-relaxed">{item.desc}</p>
          </button>
        ))}
      </div>

      {/* Engine capabilities */}
      <Panel className="p-6">
        <h3 className="text-sm font-semibold text-ink mb-4">Engine Capabilities</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: 'Differential Diagnosis', desc: 'Score-based ranking across 117 conditions' },
            { label: 'Red Flag Detection', desc: '53 rule-based emergency patterns' },
            { label: 'Drug Safety', desc: '158 interaction pairs with severity grading' },
            { label: 'NLP Intake', desc: 'Regex parsing: vitals, drugs, symptoms, history' },
            { label: 'Multilingual', desc: 'English, French, Italian translation engine' },
            { label: '15 Body Systems', desc: 'Cardiac to ophthalmological coverage' },
            { label: 'ICD-10 Coding', desc: 'Automatic classification codes' },
            { label: 'Clinical Guidelines', desc: 'ESC, BTS, NICE, KDIGO references' },
            { label: 'Zero API Calls', desc: 'Fully deterministic, offline-capable' },
          ].map(cap => (
            <div key={cap.label} className="p-3 bg-cream rounded-lg border border-rule/50">
              <div className="text-[11px] font-semibold text-ink/80 mb-0.5">{cap.label}</div>
              <div className="text-[10px] text-warm-gray">{cap.desc}</div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Recent results */}
      {report && stage === 'done' && (
        <Panel className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-ink">Last Analysis Result</h3>
            <button onClick={() => onNavigate('analysis')} className="text-[11px] text-teal hover:text-teal-light flex items-center gap-1">
              View Full Results <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 bg-cream rounded-lg"><span className="text-[10px] text-warm-gray block">Red Flags</span><span className="text-lg font-bold text-red font-display">{report.redFlags.length}</span></div>
            <div className="p-3 bg-cream rounded-lg"><span className="text-[10px] text-warm-gray block">Differentials</span><span className="text-lg font-bold text-teal font-display">{report.differential.length}</span></div>
            <div className="p-3 bg-cream rounded-lg"><span className="text-[10px] text-warm-gray block">Drug Alerts</span><span className="text-lg font-bold text-amber-600 font-display">{report.medSafety.length}</span></div>
            <div className="p-3 bg-cream rounded-lg"><span className="text-[10px] text-warm-gray block">Top Confidence</span><span className="text-lg font-bold text-teal-light font-display">{report.differential[0] ? `${Math.round(report.differential[0].confidence * 100)}%` : '—'}</span></div>
          </div>
        </Panel>
      )}
    </div>
  );
}

/* ================================================================== */
/*  PATIENT VIEW                                                       */
/* ================================================================== */
function PatientView({ caseText, setCaseText, selectedLang, setSelectedLang, onAnalyse, stage }: {
  caseText: string; setCaseText: (s: string) => void;
  selectedLang: Lang | 'auto'; setSelectedLang: (l: Lang | 'auto') => void;
  onAnalyse: (text?: string) => void; stage: Stage;
}) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <SectionTitle icon={<Stethoscope className="w-4 h-4" />} title="Patient Presentation" sub="AI-guided intake or manual case entry" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* AI Chat */}
        <div className="h-[600px]">
          <AIChat onCaseReady={(text) => onAnalyse(text)} />
        </div>

        {/* Manual Entry */}
        <div className="space-y-4">
          <Panel className="p-5">
            <h3 className="text-xs font-semibold text-ink/70 mb-3 uppercase tracking-wider font-mono">Manual Case Entry</h3>
            <textarea value={caseText} onChange={e => setCaseText(e.target.value)}
              placeholder="e.g. 58-year-old man, 2 hours of central chest pain radiating to the left arm, sweating and short of breath. History of smoking and high cholesterol. Takes simvastatin."
              className="w-full h-40 bg-cream border border-rule rounded-lg p-3 text-xs text-ink/80 resize-none outline-none focus:border-teal/40 placeholder:text-warm-gray" />

            <div className="flex items-center gap-3 mt-3">
              <span className="text-[10px] text-warm-gray font-semibold uppercase font-mono">Lang</span>
              {(['auto','en','fr','it'] as const).map(l => (
                <button key={l} onClick={() => setSelectedLang(l)}
                  className={`px-2.5 py-1 rounded text-[10px] font-medium font-mono transition-all ${
                    selectedLang === l ? 'bg-teal/15 text-teal border border-teal/25' : 'text-warm-gray hover:text-ink/60'
                  }`}>{l.toUpperCase()}</button>
              ))}
            </div>

            <button onClick={() => onAnalyse()} disabled={!caseText.trim() || stage === 'running'}
              className="w-full mt-4 py-3 bg-teal hover:bg-teal-light disabled:opacity-40 rounded-lg text-sm font-semibold text-white transition-all flex items-center justify-center gap-2">
              {stage === 'running' ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analysing...</>
              ) : (
                <><Activity className="w-4 h-4" /> Analyse</>
              )}
            </button>
          </Panel>

          {/* Quick Load Samples */}
          <Panel className="p-5">
            <h3 className="text-xs font-semibold text-ink/70 mb-3 uppercase tracking-wider font-mono">Sample Cases</h3>
            <div className="space-y-2">
              {SAMPLE_CASES.map((s, i) => (
                <button key={i} onClick={() => setCaseText(s.text)}
                  className="w-full text-left px-3 py-2.5 rounded-lg bg-cream border border-rule/50 hover:bg-paper hover:border-teal/20 transition-all group">
                  <div className="text-[11px] font-medium text-ink/70 group-hover:text-teal">{typeof s.label === 'string' ? s.label : s.label.en}</div>
                  <div className="text-[10px] text-warm-gray mt-0.5 truncate">{s.text.slice(0, 80)}…</div>
                </button>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  ANATOMY VIEW                                                       */
/* ================================================================== */
function AnatomyViewWrapper() {
  const [selectedInfo, setSelectedInfo] = useState<{ region: string; info: string } | null>(null);
  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <SectionTitle icon={<Heart className="w-4 h-4" />} title="3D Anatomy Explorer"
        sub="Interactive multi-layer anatomical model · Rotate, zoom, toggle systems" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
        <Panel className="overflow-hidden" style={{ height: '70vh', minHeight: 500 }}>
          <AnatomyViewer3D onSelectRegion={(region, info) => setSelectedInfo({ region, info })} className="w-full h-full" />
        </Panel>
        <div className="space-y-3">
          <Panel className="p-4">
            <h3 className="text-xs font-semibold text-ink/70 mb-2">Controls</h3>
            <ul className="text-[10px] text-warm-gray space-y-1.5">
              <li><span className="text-ink/60 font-medium">Left drag</span> — Rotate</li>
              <li><span className="text-ink/60 font-medium">Scroll</span> — Zoom in/out</li>
              <li><span className="text-ink/60 font-medium">Click structure</span> — View details</li>
              <li><span className="text-ink/60 font-medium">Layer toggles</span> — Show/hide systems</li>
              <li><span className="text-ink/60 font-medium">Camera presets</span> — Front, back, side, top</li>
            </ul>
          </Panel>
          {selectedInfo && (
            <Panel className="p-4">
              <h3 className="text-xs font-semibold text-teal mb-2">Selected Structure</h3>
              <p className="text-[11px] text-ink/80 leading-relaxed mb-2">{selectedInfo.info}</p>
              <span className="text-[10px] text-teal px-2 py-0.5 bg-teal/10 rounded border border-teal/15 font-mono">
                Region: {selectedInfo.region.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </span>
            </Panel>
          )}
          <Panel className="p-4">
            <h3 className="text-xs font-semibold text-ink/70 mb-2">Systems</h3>
            <div className="space-y-1.5 text-[10px]">
              {[
                { label: 'Skeletal', desc: '240 real bones', color: '#f5f0e0' },
                { label: 'Muscular', desc: '552 real muscles', color: '#cc3344' },
                { label: 'Connective', desc: '433 ligaments & discs', color: '#6688aa' },
                { label: 'Organs', desc: '17 internal organs', color: '#e05577' },
                { label: 'Vascular', desc: 'Arteries & veins', color: '#cc2200' },
                { label: 'Nervous', desc: 'Nerves & plexuses', color: '#ffd700' },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-2 text-warm-gray">
                  <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                  <span className="text-ink/70 font-medium">{s.label}</span>
                  <span className="text-warm-gray">— {s.desc}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  ANALYSIS VIEW                                                      */
/* ================================================================== */
function AnalysisView({ report, stage, error, resultTab, setResultTab, uiLang, onSwitchLang, switching }: {
  report: ClinReport | null; stage: Stage; error: string;
  resultTab: ResultTab; setResultTab: (t: ResultTab) => void;
  uiLang: Lang; onSwitchLang: (l: Lang) => void; switching: boolean;
}) {
  if (stage === 'idle') return (
    <div className="max-w-4xl mx-auto text-center py-20">
      <div className="w-16 h-16 rounded-2xl bg-teal/10 flex items-center justify-center mx-auto mb-4">
        <Stethoscope className="w-8 h-8 text-teal/50" />
      </div>
      <h2 className="text-lg font-semibold text-ink/60 mb-2 font-display">No Analysis Yet</h2>
      <p className="text-sm text-warm-gray">Go to the Patient view to submit a clinical case for analysis.</p>
    </div>
  );

  if (stage === 'running') return (
    <div className="max-w-4xl mx-auto text-center py-20">
      <div className="w-12 h-12 border-2 border-teal/30 border-t-teal rounded-full animate-spin mx-auto mb-4" />
      <p className="text-sm text-warm-gray">Running differential diagnosis engine...</p>
    </div>
  );

  if (stage === 'error') return (
    <div className="max-w-4xl mx-auto text-center py-20">
      <AlertTriangle className="w-10 h-10 text-red/60 mx-auto mb-3" />
      <h2 className="text-lg font-semibold text-red/80 mb-2 font-display">Analysis Error</h2>
      <p className="text-sm text-warm-gray">{error}</p>
    </div>
  );

  if (!report) return null;

  const riskScore = Math.min(100, report.redFlags.length * 25 + report.medSafety.length * 15 + (report.differential[0]?.confidence ?? 0) * 50);
  const riskLevel = riskScore >= 75 ? 'HIGH RISK' : riskScore >= 40 ? 'MODERATE RISK' : 'LOW RISK';
  const riskColor = riskScore >= 75 ? 'text-red' : riskScore >= 40 ? 'text-amber-600' : 'text-teal';
  const emergencies = report.redFlags.filter(f => f.severity === 'emergency').length;
  const urgent = report.redFlags.filter(f => f.severity === 'urgent').length;

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <SectionTitle icon={<BarChart3 className="w-4 h-4" />} title="Analysis Results" sub={`${report.differential.length} differentials · ${report.lang.toUpperCase()}`} />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Red Flags" value={report.redFlags.length} color="text-red" />
        <StatCard label="Differentials" value={report.differential.length} color="text-teal" />
        <StatCard label="Med Alerts" value={report.medSafety.length} color="text-amber-600" />
        <StatCard label="Top Confidence" value={report.differential[0] ? `${Math.round(report.differential[0].confidence * 100)}%` : '—'} color="text-teal-light" />
      </div>

      {/* Tabs + Language */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {(['overview','differential','medsafety','assessment'] as ResultTab[]).map(tab => (
            <button key={tab} onClick={() => setResultTab(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                resultTab === tab ? 'bg-teal/10 text-teal border border-teal/20' : 'text-warm-gray hover:text-ink/60'
              }`}>{tab === 'medsafety' ? 'Med Safety' : tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-warm-gray font-mono">Switch Language</span>
          {(['en','fr','it'] as Lang[]).map(l => (
            <button key={l} onClick={() => onSwitchLang(l)} disabled={switching}
              className={`px-2 py-0.5 rounded text-[10px] font-medium font-mono transition-all ${
                uiLang === l ? 'bg-teal/15 text-teal' : 'text-warm-gray hover:text-ink/60'
              }`}>{l.toUpperCase()}</button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <Panel className="p-5 min-h-[300px]">
        {resultTab === 'overview' && (
          <div className="space-y-5">
            <div className="flex items-center gap-6">
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" className="text-rule" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" className={riskColor} strokeWidth="3"
                    strokeDasharray={`${riskScore} ${100 - riskScore}`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-lg font-bold font-display ${riskColor}`}>{Math.round(riskScore)}</span>
                </div>
              </div>
              <div>
                <div className={`text-[10px] font-bold uppercase tracking-wider font-mono ${riskColor} mb-1`}>{riskLevel}</div>
                <div className="text-sm text-ink/70">Risk Assessment</div>
                <div className="flex gap-4 mt-2 text-[10px] text-warm-gray">
                  <span><span className="text-red font-bold">{emergencies}</span> Emergencies</span>
                  <span><span className="text-amber-600 font-bold">{urgent}</span> Urgent</span>
                  <span><span className="text-teal-light font-bold">{report.medSafety.length}</span> Drug Alerts</span>
                </div>
              </div>
            </div>
            {report.redFlags.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-ink/60 mb-2">Emergency / Urgent Flags</h4>
                {report.redFlags.map((f, i) => (
                  <div key={i} className="p-3 bg-red/[0.04] border border-red/10 rounded-lg mb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded font-mono ${f.severity === 'emergency' ? 'bg-red/15 text-red' : 'bg-amber-500/15 text-amber-600'}`}>{f.severity}</span>
                      <span className="text-xs font-medium text-ink/80">{f.pattern}</span>
                    </div>
                    <p className="text-[10px] text-warm-gray">{f.why}</p>
                    {f.action && <p className="text-[10px] text-teal mt-1">{f.action}</p>}
                  </div>
                ))}
              </div>
            )}
            {report.redFlags.length === 0 && <p className="text-xs text-warm-gray flex items-center gap-2"><Shield className="w-4 h-4 text-teal/50" /> No emergency pattern detected</p>}

            <div>
              <h4 className="text-xs font-semibold text-ink/60 mb-2">Differential Diagnosis</h4>
              {report.differential.slice(0, 3).map((d, i) => (
                <div key={i} className="flex items-center gap-3 mb-2">
                  <span className="text-[11px] font-bold text-warm-gray w-5">{i + 1}.</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-ink/80">{d.condition}</span>
                      <span className="text-[10px] font-bold text-teal font-mono">{Math.round(d.confidence * 100)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-rule rounded-full mt-1 overflow-hidden">
                      <div className="h-full bg-teal rounded-full transition-all confidence-bar" style={{ width: `${d.confidence * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {resultTab === 'differential' && (
          <div className="space-y-3">
            <div className="text-[10px] text-warm-gray mb-3">Top {report.differential.length} differential diagnoses, ranked by feature matching score</div>
            {report.differential.map((d, i) => (
              <div key={i} className="p-4 bg-cream border border-rule/50 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-sm font-semibold text-ink">{d.condition}</span>
                    {d.icd10 && <span className="text-[10px] text-warm-gray ml-2 font-mono">{d.icd10}</span>}
                  </div>
                  <span className="text-sm font-bold text-teal font-display">{Math.round(d.confidence * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-rule rounded-full mb-3 overflow-hidden">
                  <div className="h-full bg-teal rounded-full confidence-bar" style={{ width: `${d.confidence * 100}%` }} />
                </div>
                <p className="text-[11px] text-ink/50 leading-relaxed mb-2">{d.rationale}</p>
                {d.supporting.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {d.supporting.map((s, si) => <span key={si} className="text-[9px] px-2 py-0.5 rounded-full bg-teal/10 text-teal border border-teal/15 font-mono">{s}</span>)}
                  </div>
                )}
                {d.opposing.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {d.opposing.map((o, oi) => <span key={oi} className="text-[9px] px-2 py-0.5 rounded-full bg-red/10 text-red border border-red/15 font-mono">{o}</span>)}
                  </div>
                )}
                <div className="text-[10px] text-teal-light mt-2">Next step: {d.nextStep}</div>
                {d.citations?.map((c, ci) => <div key={ci} className="text-[9px] text-warm-gray mt-1">{c.source} — {c.note}</div>)}
              </div>
            ))}
          </div>
        )}

        {resultTab === 'medsafety' && (
          <div className="space-y-3">
            {report.medSafety.length === 0 ? (
              <div className="text-center py-10">
                <Shield className="w-10 h-10 text-teal/30 mx-auto mb-3" />
                <p className="text-sm text-warm-gray">No medication safety issues identified</p>
                <p className="text-[10px] text-warm-gray/60 mt-1">Add medications to the patient description to check for interactions</p>
              </div>
            ) : (
              report.medSafety.map((m, i) => (
                <div key={i} className={`p-4 rounded-lg border ${m.severity === 'severe' ? 'bg-red/[0.04] border-red/15' : m.severity === 'moderate' ? 'bg-amber-50 border-amber-200' : 'bg-teal/[0.04] border-teal/15'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded font-mono ${m.severity === 'severe' ? 'bg-red/15 text-red' : m.severity === 'moderate' ? 'bg-amber-100 text-amber-700' : 'bg-teal/10 text-teal'}`}>{m.severity}</span>
                    <span className="text-[10px] text-warm-gray">{m.kind.replace(/_/g, ' ')}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-ink/80 mb-1">{m.drugs.join(' + ')}</h4>
                  <p className="text-[11px] text-ink/50 leading-relaxed">{m.explanation}</p>
                  {m.recommendation && <p className="text-[10px] text-teal mt-2">{m.recommendation}</p>}
                </div>
              ))
            )}
          </div>
        )}

        {resultTab === 'assessment' && <AssessmentContent report={report} />}
      </Panel>
    </div>
  );
}

function AssessmentContent({ report }: { report: ClinReport }) {
  const riskScore = Math.min(100, report.redFlags.length * 25 + report.medSafety.length * 15 + (report.differential[0]?.confidence ?? 0) * 50);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 bg-cream rounded-lg"><span className="text-[10px] text-warm-gray block mb-1">Risk Score</span><span className="text-2xl font-bold text-teal font-display">{Math.round(riskScore)}/100</span></div>
        <div className="p-3 bg-cream rounded-lg"><span className="text-[10px] text-warm-gray block mb-1">Systems Involved</span><span className="text-2xl font-bold text-teal-light font-display">{new Set(report.differential.map(d => (d as any).system).filter(Boolean)).size}</span></div>
        <div className="p-3 bg-cream rounded-lg"><span className="text-[10px] text-warm-gray block mb-1">Drugs Flagged</span><span className="text-2xl font-bold text-amber-600 font-display">{report.medSafety.length}</span></div>
      </div>
      <div>
        <h4 className="text-xs font-semibold text-ink/60 mb-2">Recommended Next Steps</h4>
        <ul className="space-y-2">
          {report.differential.slice(0, 3).map((d, i) => (
            <li key={i} className="flex gap-2 text-[11px]">
              <span className="text-teal font-bold shrink-0">{i + 1}.</span>
              <div>
                <span className="text-ink/70 font-medium">{d.condition}:</span>{' '}
                <span className="text-warm-gray">{d.nextStep}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="text-[10px] text-warm-gray p-3 bg-cream rounded-lg border border-rule">
        This is a clinical decision support tool for educational purposes. It does not replace clinical judgement. Always correlate with the full clinical picture.
      </div>
    </div>
  );
}

/* ================================================================== */
/*  ASSESSMENT VIEW (standalone)                                       */
/* ================================================================== */
function AssessmentView({ report }: { report: ClinReport | null }) {
  if (!report) return (
    <div className="max-w-4xl mx-auto text-center py-20">
      <Clipboard className="w-10 h-10 text-warm-gray/40 mx-auto mb-3" />
      <h2 className="text-lg font-semibold text-ink/50 mb-2 font-display">No Assessment Available</h2>
      <p className="text-sm text-warm-gray">Run an analysis first to see the clinical assessment.</p>
    </div>
  );
  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <SectionTitle icon={<Clipboard className="w-4 h-4" />} title="Clinical Assessment" sub="Comprehensive risk evaluation" />
      <Panel className="p-6"><AssessmentContent report={report} /></Panel>
    </div>
  );
}

/* ================================================================== */
/*  SEARCH / KNOWLEDGE VIEW                                            */
/* ================================================================== */
function SearchView({ initialQuery }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery || '');
  const [results, setResults] = useState<any[]>([]);
  const [conditionsData, setConditionsData] = useState<any[]>([]);
  const [interactionsData, setInteractionsData] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) return;
    let cancelled = false;
    (async () => {
      try {
        const [cRes, iRes] = await Promise.all([
          fetch('/api/knowledge/conditions').then(r => r.ok ? r.json() : []).catch(() => []),
          fetch('/api/knowledge/interactions').then(r => r.ok ? r.json() : []).catch(() => []),
        ]);
        if (cancelled) return;
        setConditionsData(Array.isArray(cRes) ? cRes : []);
        setInteractionsData(Array.isArray(iRes) ? iRes : []);
        setLoaded(true);
      } catch { if (!cancelled) setLoaded(true); }
    })();
    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = useCallback(() => {
    if (!query.trim()) { setResults([]); return; }
    const q = query.toLowerCase();
    const found: any[] = [];
    for (const c of conditionsData) {
      if (c.name?.toLowerCase().includes(q) || c.icd10?.toLowerCase().includes(q) || c.system?.toLowerCase().includes(q)
        || c.typicalFeatures?.some((f: string) => f.toLowerCase().includes(q))) {
        found.push({ type: 'condition', ...c });
      }
    }
    for (const ix of interactionsData) {
      if (ix.pair?.toLowerCase().includes(q) || ix.drug1?.toLowerCase().includes(q) || ix.drug2?.toLowerCase().includes(q)) {
        found.push({ type: 'interaction', ...ix });
      }
    }
    setResults(found.slice(0, 20));
  }, [query, conditionsData, interactionsData]);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <SectionTitle icon={<Search className="w-4 h-4" />} title="Knowledge Base" sub="Search 117 conditions, 158 drug interactions, ICD-10 codes" />

      <div className="flex gap-2">
        <input value={query} onChange={e => setQuery(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleSearch(); }}
          placeholder="Search conditions, drugs, ICD-10 codes..."
          className="flex-1 bg-cream border border-rule rounded-lg px-4 py-3 text-sm text-ink/80 outline-none focus:border-teal/40 placeholder:text-warm-gray" />
        <button onClick={handleSearch}
          className="px-5 py-3 bg-teal hover:bg-teal-light rounded-lg text-sm font-medium text-white transition-all">
          Search
        </button>
      </div>

      <div className="text-[10px] text-warm-gray">
        Try: "chest pain", "warfarin", "I21", "cardiac", "STEMI"
      </div>

      {results.length > 0 && (
        <div className="space-y-2">
          {results.map((r, i) => (
            <Panel key={i} className="p-4">
              {r.type === 'condition' ? (
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-ink">{r.name}</span>
                    {r.icd10 && <span className="text-[9px] text-warm-gray bg-cream px-1.5 py-0.5 rounded font-mono">{r.icd10}</span>}
                    <span className="text-[9px] text-teal bg-teal/10 px-1.5 py-0.5 rounded font-mono">{r.system}</span>
                  </div>
                  {r.typicalFeatures && <p className="text-[10px] text-ink/50 mt-1">Features: {r.typicalFeatures.slice(0, 5).join(', ')}</p>}
                  {r.riskFactors && r.riskFactors.length > 0 && <p className="text-[10px] text-warm-gray mt-0.5">Risk factors: {r.riskFactors.join(', ')}</p>}
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded font-mono ${r.severity === 'severe' ? 'bg-red/15 text-red' : 'bg-amber-100 text-amber-700'}`}>{r.severity}</span>
                    <span className="text-xs font-semibold text-ink">{r.pair || `${r.drug1} + ${r.drug2}`}</span>
                  </div>
                  {r.detail && <p className="text-[10px] text-ink/50 mt-1">{r.detail}</p>}
                </div>
              )}
            </Panel>
          ))}
        </div>
      )}

      {results.length === 0 && query && loaded && (
        <div className="text-center py-10 text-sm text-warm-gray">No results found for &ldquo;{query}&rdquo;</div>
      )}
    </div>
  );
}

/* ================================================================== */
/*  TRACKING VIEW                                                      */
/* ================================================================== */
function TrackingView() {
  const [meds, setMeds] = useState<{ name: string; dose: string; time: string }[]>([
    { name: 'Aspirin', dose: '75mg', time: '08:00' },
    { name: 'Simvastatin', dose: '40mg', time: '22:00' },
  ]);
  const [newMed, setNewMed] = useState({ name: '', dose: '', time: '' });
  const [meals, setMeals] = useState<{ desc: string; time: string; cal: string }[]>([]);
  const [newMeal, setNewMeal] = useState({ desc: '', time: '', cal: '' });
  const [exercise, setExercise] = useState<{ type: string; duration: string; date: string }[]>([]);
  const [newEx, setNewEx] = useState({ type: '', duration: '', date: '' });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <SectionTitle icon={<TrendingUp className="w-4 h-4" />} title="Health Tracking" sub="Medication, nutrition, and exercise logging" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Medications */}
        <Panel className="p-4">
          <h3 className="text-xs font-semibold text-ink/70 mb-3 flex items-center gap-2"><Pill className="w-3.5 h-3.5 text-teal-light" /> Medications</h3>
          <div className="space-y-2 mb-3">
            {meds.map((m, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-cream rounded-lg text-[11px]">
                <div><span className="text-ink/70 font-medium">{m.name}</span> <span className="text-warm-gray">{m.dose}</span></div>
                <div className="flex items-center gap-2">
                  <span className="text-warm-gray/60 font-mono">{m.time}</span>
                  <button onClick={() => setMeds(prev => prev.filter((_, j) => j !== i))} className="text-red/40 hover:text-red text-[10px]">✕</button>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            <input placeholder="Drug name" value={newMed.name} onChange={e => setNewMed(p => ({...p, name: e.target.value}))} className="w-full bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none focus:border-teal/40" />
            <div className="flex gap-1.5">
              <input placeholder="Dose" value={newMed.dose} onChange={e => setNewMed(p => ({...p, dose: e.target.value}))} className="flex-1 bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none" />
              <input placeholder="Time" value={newMed.time} onChange={e => setNewMed(p => ({...p, time: e.target.value}))} className="w-16 bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none" />
            </div>
            <button onClick={() => { if(newMed.name) { setMeds(p => [...p, newMed]); setNewMed({name:'',dose:'',time:''}); } }}
              className="w-full py-1.5 bg-teal/10 hover:bg-teal/15 border border-teal/20 rounded text-[10px] text-teal font-medium transition-all">+ Add</button>
          </div>
        </Panel>

        {/* Nutrition */}
        <Panel className="p-4">
          <h3 className="text-xs font-semibold text-ink/70 mb-3 flex items-center gap-2">Nutrition</h3>
          <div className="space-y-2 mb-3">
            {meals.map((m, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-cream rounded-lg text-[11px]">
                <div><span className="text-ink/70">{m.desc}</span></div>
                <div className="flex items-center gap-2">
                  <span className="text-warm-gray/60 font-mono">{m.cal} kcal</span>
                  <button onClick={() => setMeals(prev => prev.filter((_, j) => j !== i))} className="text-red/40 hover:text-red text-[10px]">✕</button>
                </div>
              </div>
            ))}
            {meals.length === 0 && <p className="text-[10px] text-warm-gray/60 text-center py-3">No meals logged</p>}
          </div>
          <div className="space-y-1.5">
            <input placeholder="Meal description" value={newMeal.desc} onChange={e => setNewMeal(p => ({...p, desc: e.target.value}))} className="w-full bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none focus:border-teal/40" />
            <div className="flex gap-1.5">
              <input placeholder="Calories" value={newMeal.cal} onChange={e => setNewMeal(p => ({...p, cal: e.target.value}))} className="flex-1 bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none" />
              <input placeholder="Time" value={newMeal.time} onChange={e => setNewMeal(p => ({...p, time: e.target.value}))} className="w-16 bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none" />
            </div>
            <button onClick={() => { if(newMeal.desc) { setMeals(p => [...p, newMeal]); setNewMeal({desc:'',time:'',cal:''}); } }}
              className="w-full py-1.5 bg-teal/10 hover:bg-teal/15 border border-teal/20 rounded text-[10px] text-teal font-medium transition-all">+ Add</button>
          </div>
        </Panel>

        {/* Exercise */}
        <Panel className="p-4">
          <h3 className="text-xs font-semibold text-ink/70 mb-3 flex items-center gap-2">Exercise</h3>
          <div className="space-y-2 mb-3">
            {exercise.map((e, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-cream rounded-lg text-[11px]">
                <div><span className="text-ink/70">{e.type}</span></div>
                <div className="flex items-center gap-2">
                  <span className="text-warm-gray/60">{e.duration}</span>
                  <button onClick={() => setExercise(prev => prev.filter((_, j) => j !== i))} className="text-red/40 hover:text-red text-[10px]">✕</button>
                </div>
              </div>
            ))}
            {exercise.length === 0 && <p className="text-[10px] text-warm-gray/60 text-center py-3">No exercise logged</p>}
          </div>
          <div className="space-y-1.5">
            <input placeholder="Activity type" value={newEx.type} onChange={e => setNewEx(p => ({...p, type: e.target.value}))} className="w-full bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none focus:border-teal/40" />
            <div className="flex gap-1.5">
              <input placeholder="Duration" value={newEx.duration} onChange={e => setNewEx(p => ({...p, duration: e.target.value}))} className="flex-1 bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none" />
              <input placeholder="Date" value={newEx.date} onChange={e => setNewEx(p => ({...p, date: e.target.value}))} className="w-20 bg-cream border border-rule rounded px-2 py-1.5 text-[10px] text-ink/70 outline-none" />
            </div>
            <button onClick={() => { if(newEx.type) { setExercise(p => [...p, newEx]); setNewEx({type:'',duration:'',date:''}); } }}
              className="w-full py-1.5 bg-teal/10 hover:bg-teal/15 border border-teal/20 rounded text-[10px] text-teal font-medium transition-all">+ Add</button>
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  SETTINGS VIEW                                                      */
/* ================================================================== */
function SettingsView() {
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <SectionTitle icon={<Activity className="w-4 h-4" />} title="Settings" sub="Application configuration" />
      <Panel className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-cream rounded-lg">
            <div><div className="text-xs font-medium text-ink/70">Engine Mode</div><div className="text-[10px] text-warm-gray">Fully deterministic — no external API calls</div></div>
            <span className="text-[10px] text-teal bg-teal/10 px-2 py-0.5 rounded font-mono">Offline</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-cream rounded-lg">
            <div><div className="text-xs font-medium text-ink/70">Knowledge Base</div><div className="text-[10px] text-warm-gray">117 conditions · 158 interactions · 53 red flags</div></div>
            <span className="text-[10px] text-teal-light bg-teal/10 px-2 py-0.5 rounded font-mono">v3.0</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-cream rounded-lg">
            <div><div className="text-xs font-medium text-ink/70">3D Anatomy</div><div className="text-[10px] text-warm-gray">1,225+ structures · 6 system layers · Three.js WebGL</div></div>
            <span className="text-[10px] text-teal bg-teal/10 px-2 py-0.5 rounded font-mono">Active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-cream rounded-lg">
            <div><div className="text-xs font-medium text-ink/70">Languages</div><div className="text-[10px] text-warm-gray">English, French, Italian</div></div>
            <span className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded font-mono">3 langs</span>
          </div>
        </div>
      </Panel>
    </div>
  );
}
