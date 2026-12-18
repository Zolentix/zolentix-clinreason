import Link from 'next/link';

export const metadata = {
  title: 'ClinReason — Clinical Intelligence',
  description: 'Deterministic clinical reasoning engine. Differential diagnosis, red flag triage, drug interaction screening — offline, multilingual.',
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-paper text-ink font-body overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-6 flex justify-between items-center mix-blend-difference">
        <div className="font-display font-black text-xl tracking-tight text-white uppercase">
          ClinReason<span className="font-normal italic normal-case ml-1 text-sm opacity-60">v3</span>
        </div>
        <ul className="hidden md:flex gap-8 list-none">
          {['Diagnosis','Anatomy','Drugs','Pipeline'].map(s => (
            <li key={s}>
              <a href={`#${s.toLowerCase()}`} className="text-white text-[13px] font-medium uppercase tracking-[0.08em] no-underline hover:opacity-70 transition-opacity">{s}</a>
            </li>
          ))}
          <li>
            <Link href="/app" className="text-white text-[13px] font-medium uppercase tracking-[0.08em] no-underline hover:opacity-70 transition-opacity">Open App</Link>
          </li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="min-h-screen px-6 md:px-12 pt-40 pb-20 relative flex flex-col justify-end">
        <div className="font-mono text-[11px] font-medium tracking-[0.15em] uppercase text-teal mb-8 flex items-center gap-3">
          <span className="w-10 h-px bg-teal" />Clinical Intelligence Platform
        </div>
        <h1 className="font-display font-black text-[clamp(48px,10vw,140px)] leading-[0.88] tracking-tight max-w-5xl mb-12">
          Where <em className="italic font-normal text-teal">medicine</em><br />
          meets <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--ink)' }}>machine</span><br />
          reasoning
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-end border-t border-rule pt-8">
          <p className="text-base leading-relaxed text-warm-gray max-w-sm">
            A structured reasoning engine that processes symptoms, clinical observations, and medication history to surface differential diagnoses — deterministic, offline, multilingual.
          </p>
          <div className="text-center">
            <div className="font-display text-6xl font-black leading-none text-ink">117</div>
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-warm-gray mt-2">Conditions Analysed</div>
          </div>
          <div className="text-right">
            <Link href="/app" className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.08em] uppercase text-ink no-underline pb-4 border-b border-ink hover:text-teal hover:border-teal transition-all">
              <span>Open ClinReason</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-6 border-y border-rule overflow-hidden">
        <div className="flex gap-16 animate-marquee w-max">
          {[
            'Differential Diagnosis','Drug Interaction Analysis','Body Systems Mapping',
            'Clinical Evidence Scoring','Patient History Parsing','Red Flag Detection',
            'Multi-system Correlation','Multilingual Reports',
            'Differential Diagnosis','Drug Interaction Analysis','Body Systems Mapping',
            'Clinical Evidence Scoring','Patient History Parsing','Red Flag Detection',
            'Multi-system Correlation','Multilingual Reports',
          ].map((item, i) => (
            <span key={i} className="font-display text-lg italic text-warm-gray whitespace-nowrap flex items-center gap-5">
              <span className="w-1.5 h-1.5 rounded-full bg-red shrink-0" />{item}
            </span>
          ))}
        </div>
      </div>

      {/* 01 — Diagnostic Engine */}
      <section className="px-6 md:px-12 py-24 md:py-32 relative" id="diagnosis">
        <div className="section-label">01 — Diagnostic Engine</div>
        <div className="font-display text-[200px] font-black leading-none text-transparent absolute top-14 right-12 pointer-events-none select-none" style={{ WebkitTextStroke: '1px var(--rule)' }}>01</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 mb-40 relative">
          <div className="py-20 pr-16 lg:border-r border-rule">
            <h2 className="font-display font-black text-[clamp(32px,4vw,56px)] leading-[1.05] tracking-tight mb-8">
              Symptoms in,<br /><em className="italic font-normal text-teal">diagnoses</em> out
            </h2>
            <p className="text-base leading-relaxed text-[#5C5751] max-w-md mb-6">
              ClinReason ingests patient-reported symptoms, clinical observations, and medication data through a structured reasoning pipeline. The engine cross-references against 117 conditions across 15 medical systems, weighing probability by symptom specificity and patient demographics.
            </p>
            <p className="text-base leading-relaxed text-[#5C5751] max-w-md mb-10">
              Unlike keyword-matching tools, ClinReason understands clinical context — distinguishing chest pain from cardiac origin versus musculoskeletal, based on associated findings and patient profile.
            </p>
            <Link href="/app" className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.08em] uppercase text-ink no-underline pb-4 border-b border-ink hover:text-teal hover:border-teal transition-all">
              <span>See it work</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
          <div className="py-20 pl-0 lg:pl-16 flex items-center justify-center">
            <div className="w-full max-w-md bg-ink rounded-2xl p-8 relative -rotate-2 shadow-[0_40px_80px_rgba(0,0,0,0.15),0_16px_32px_rgba(0,0,0,0.1)] hover:rotate-0 hover:scale-[1.02] transition-transform duration-500">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
                <span className="font-mono text-[11px] text-white/40 tracking-[0.1em] uppercase">ClinReason Engine</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-green-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />Processing
                </span>
              </div>
              {[
                { name: 'Acute chest pain, left-sided', score: '0.92', color: 'border-red' },
                { name: 'Elevated troponin I', score: '0.88', color: 'border-amber-500' },
                { name: 'ST-segment depression V4-V6', score: '0.95', color: 'border-teal-light' },
              ].map((s, i) => (
                <div key={i} className={`flex items-center gap-3 px-4 py-3 bg-white/[0.04] rounded-lg mb-2 border-l-[3px] ${s.color}`}>
                  <span className="text-[13px] text-white/85 flex-1">{s.name}</span>
                  <span className="font-mono text-xs text-white/40">{s.score}</span>
                </div>
              ))}
              <div className="mt-5 p-5 bg-teal/20 border border-teal/30 rounded-xl">
                <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-teal-light mb-2">Primary Differential</div>
                <div className="font-display text-[22px] font-bold text-white">Acute Coronary Syndrome</div>
                <div className="font-mono text-[11px] text-white/40 mt-1">Confidence: 94.2% — NSTEMI subtype</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Core Capabilities */}
      <section className="bg-teal text-white px-6 md:px-12 py-32 md:py-40 relative overflow-hidden">
        <div className="font-display text-[clamp(100px,15vw,220px)] font-black absolute -bottom-10 left-12 text-white/[0.03] pointer-events-none leading-none">DIAGNOSIS</div>
        <div className="section-label" style={{ color: 'rgba(255,255,255,0.3)' }}>02 — Core Capabilities</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 max-w-6xl">
          {[
            { num: '01', title: 'Multi-layer Reasoning', body: 'Structured reasoning pipeline that cross-references symptoms against a curated medical knowledge base. Each symptom updates the diagnostic probability across all candidate conditions.' },
            { num: '02', title: 'Body Systems View', body: 'Interactive 3D anatomy maps symptoms to affected organ systems. Visualize disease progression and cross-system interactions at a glance.' },
            { num: '03', title: 'Drug Interaction Matrix', body: 'Real-time cross-referencing of prescribed medications against 158 interaction pairs. Severity-graded alerts with clinical recommendations.' },
            { num: '04', title: 'Guideline References', body: 'Each differential links to relevant clinical guideline sources — ESC, BTS, NICE, BSG, KDIGO, and more.' },
            { num: '05', title: 'Vitals Parsing', body: 'Extracts blood pressure, heart rate, temperature, SpO2, and respiratory rate from unstructured clinical notes.' },
            { num: '06', title: 'Multilingual Reports', body: 'Full diagnostic output in English, French, and Italian with automatic language detection from clinical text.' },
          ].map(card => (
            <div key={card.num} className="bg-teal p-10 md:p-12">
              <div className="font-mono text-xs text-white/30 tracking-wider mb-3">{card.num}</div>
              <h3 className="font-display text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Body Systems */}
      <section className="px-6 md:px-12 py-24 md:py-32 relative" id="anatomy">
        <div className="section-label">03 — Body Systems Intelligence</div>
        <div className="font-display text-[200px] font-black leading-none text-transparent absolute top-14 right-12 pointer-events-none select-none" style={{ WebkitTextStroke: '1px var(--rule)' }}>03</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-16">
            {[
              { tag: 'Neurological', title: 'Cranial to peripheral, mapped', desc: 'The nervous system module tracks neurological conditions, correlating presentation patterns with anatomical localization. From stroke lateralization to peripheral neuropathy distribution.', count: '13' },
              { tag: 'Cardiovascular', title: 'Every beat, every rhythm', desc: 'Integrates cardiac symptom patterns, troponin relevance, and hemodynamic context. Distinguishes between cardiac conditions with structured risk stratification.', count: '11' },
              { tag: 'Gastrointestinal', title: 'Beyond the surface', desc: 'Abdominal pain differential engine considers location, radiation, timing, and associated symptoms across hepatic, pancreatic, biliary, and intestinal pathology.', count: '18' },
              { tag: 'Musculoskeletal', title: 'Structure meets function', desc: 'Joint-by-joint analysis with inflammatory marker integration. Differentiates between orthopedic and rheumatologic conditions using examination findings.', count: '7' },
            ].map(block => (
              <div key={block.tag} className="pb-12 border-b border-rule last:border-0">
                <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-teal mb-4 px-2.5 py-1 bg-teal/10 rounded-full inline-block border border-teal/15">{block.tag}</div>
                <h3 className="font-display text-2xl font-bold mb-4">{block.title}</h3>
                <p className="text-sm text-[#5C5751] leading-relaxed mb-4 max-w-md">{block.desc}</p>
                <div className="flex gap-8">
                  <div><span className="font-display text-3xl font-black text-ink">{block.count}</span><span className="font-mono text-[9px] tracking-[0.12em] uppercase text-warm-gray ml-2">Conditions</span></div>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden lg:flex items-center justify-center">
            <div className="w-80 h-[500px] bg-cream rounded-2xl border border-rule flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-5xl font-black text-teal/20 mb-2">15</div>
                <div className="text-sm text-warm-gray">Body Systems</div>
                <div className="text-[10px] text-warm-gray/60 mt-1">117 conditions mapped</div>
                <Link href="/app" className="mt-6 inline-block text-xs text-teal hover:text-teal-light font-mono uppercase tracking-wider">Explore in 3D →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Drug Interactions */}
      <section className="px-6 md:px-12 py-24 md:py-32 bg-cream" id="drugs">
        <div className="section-label">04 — Drug Interaction Matrix</div>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold mb-2">158 Interactions</h2>
              <p className="text-sm text-warm-gray">Severity-graded drug pairs from the knowledge base</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-rule">
                  <th className="py-3 pr-4 font-mono text-[10px] tracking-wider uppercase text-warm-gray">Drug A</th>
                  <th className="py-3 pr-4 font-mono text-[10px] tracking-wider uppercase text-warm-gray">Drug B</th>
                  <th className="py-3 pr-4 font-mono text-[10px] tracking-wider uppercase text-warm-gray">Interaction</th>
                  <th className="py-3 pr-4 font-mono text-[10px] tracking-wider uppercase text-warm-gray">Severity</th>
                  <th className="py-3 font-mono text-[10px] tracking-wider uppercase text-warm-gray">Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { a: 'Warfarin', ac: 'Anticoagulant', b: 'Aspirin', bc: 'NSAID', desc: 'Increased bleeding risk via dual anticoagulation', sev: 'Critical', action: 'Monitor INR closely' },
                  { a: 'Metformin', ac: 'Biguanide', b: 'Contrast Dye', bc: 'Diagnostic', desc: 'Risk of lactic acidosis with renal impairment', sev: 'Critical', action: 'Hold 48h pre/post' },
                  { a: 'Lisinopril', ac: 'ACE Inhibitor', b: 'Spironolactone', bc: 'K-sparing', desc: 'Hyperkalemia risk via dual RAAS blockade', sev: 'Moderate', action: 'Monitor potassium' },
                  { a: 'Amiodarone', ac: 'Antiarrhythmic', b: 'Simvastatin', bc: 'Statin', desc: 'CYP3A4 inhibition increases statin levels', sev: 'Moderate', action: 'Limit statin dose' },
                  { a: 'Omeprazole', ac: 'PPI', b: 'Clopidogrel', bc: 'Antiplatelet', desc: 'Reduced antiplatelet effect via CYP2C19', sev: 'Low', action: 'Consider alt PPI' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-rule/50 hover:bg-white/60 transition-colors">
                    <td className="py-3.5 pr-4"><span className="font-medium text-ink">{row.a}</span><br /><span className="text-[10px] text-warm-gray">{row.ac}</span></td>
                    <td className="py-3.5 pr-4"><span className="font-medium text-ink">{row.b}</span><br /><span className="text-[10px] text-warm-gray">{row.bc}</span></td>
                    <td className="py-3.5 pr-4 text-[13px] text-ink/70">{row.desc}</td>
                    <td className="py-3.5 pr-4">
                      <span className={`text-[9px] font-bold uppercase px-2 py-1 rounded font-mono ${
                        row.sev === 'Critical' ? 'bg-red/15 text-red' : row.sev === 'Moderate' ? 'bg-amber-100 text-amber-700' : 'bg-teal/10 text-teal'
                      }`}>{row.sev}</span>
                    </td>
                    <td className="py-3.5 text-[13px] text-teal">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-warm-gray mt-6 text-center">Showing 5 of 158 interactions. <Link href="/app" className="text-teal hover:text-teal-light">Search the full database →</Link></p>
        </div>
      </section>

      {/* Knowledge Section */}
      <section className="px-6 md:px-12 py-24 md:py-32">
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <h2 className="font-display text-[clamp(32px,4vw,48px)] font-black leading-tight mb-4">
            The <em className="italic font-normal text-teal">knowledge</em><br />behind the engine
          </h2>
          <p className="text-base text-warm-gray max-w-lg mx-auto">ClinReason's reasoning is built on a curated medical knowledge base, structured across body systems and drug interactions.</p>
        </div>
        <div className="max-w-4xl mx-auto space-y-4">
          {[
            { cat: 'Cardiology', title: 'Cardiovascular Conditions', count: '11', pct: 55 },
            { cat: 'Neurology', title: 'Neurological Pathways', count: '13', pct: 65 },
            { cat: 'Pulmonary', title: 'Respiratory Conditions', count: '10', pct: 50 },
            { cat: 'Gastro', title: 'GI Conditions', count: '18', pct: 90 },
            { cat: 'Endocrine', title: 'Metabolic & Hormonal', count: '7', pct: 35 },
            { cat: 'Pharma', title: 'Drug Interactions Database', count: '158', pct: 100 },
          ].map(strip => (
            <div key={strip.cat} className="flex items-center gap-6 py-4 border-b border-rule">
              <div className="w-24 shrink-0">
                <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-teal">{strip.cat}</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-ink/70 mb-2">{strip.title}</div>
                <div className="w-full h-1 bg-rule rounded-full overflow-hidden">
                  <div className="h-full bg-teal rounded-full" style={{ width: `${strip.pct}%` }} />
                </div>
              </div>
              <div className="font-display text-2xl font-black text-ink w-16 text-right shrink-0">{strip.count}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 05 — Pipeline */}
      <section className="px-6 md:px-12 py-24 md:py-32 bg-cream" id="pipeline">
        <div className="section-label">05 — Engine Pipeline</div>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-[clamp(32px,4vw,48px)] font-black leading-tight mb-16">
            From intake to <em className="italic font-normal text-teal">insight</em>
          </h2>
          <div className="space-y-0 relative">
            <div className="absolute left-6 top-10 bottom-10 w-px bg-rule" />
            {[
              { n: 1, title: 'Clinical Intake', desc: 'Natural language processing extracts structured clinical data from patient descriptions — vitals, symptoms, medications, allergies, and history.', tag: 'parseIntake' },
              { n: 2, title: 'Red Flag Screening', desc: 'Emergency pattern detection against 53 rules. Flags conditions requiring immediate attention — from acute coronary syndrome to meningitis.', tag: 'screenRedFlags' },
              { n: 3, title: 'Differential Diagnosis', desc: 'Generates an ordered list of differential diagnoses, each scored by confidence and supported by matching clinical features from 117 conditions.', tag: 'generateDifferential' },
              { n: 4, title: 'Medication Safety', desc: 'Cross-checks reported medications against 158 interaction pairs. Severity-graded alerts with clinical recommendations for each flagged combination.', tag: 'checkMedSafety' },
              { n: 5, title: 'Localisation', desc: 'Full report output in English, French, or Italian. Automatic source language detection with on-the-fly translation of condition names and clinical terms.', tag: 'localiseReport' },
            ].map(step => (
              <div key={step.n} className="flex gap-6 relative pl-14 pb-12 last:pb-0">
                <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-teal/10 border border-teal/20 flex items-center justify-center font-display text-lg font-bold text-teal z-10">
                  {step.n}
                </div>
                <div className="pt-2">
                  <h4 className="text-base font-semibold text-ink mb-2">{step.title}</h4>
                  <p className="text-sm text-[#5C5751] leading-relaxed mb-3 max-w-lg">{step.desc}</p>
                  <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-teal px-2.5 py-1 bg-teal/10 rounded-full border border-teal/15">{step.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — The Reasoning Engine (was "Powered by Gemini AI") */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-rule relative">
        <div className="section-label">06 — Intelligence Layer</div>
        <div className="font-display text-[200px] font-black leading-none text-transparent absolute top-14 right-12 pointer-events-none select-none" style={{ WebkitTextStroke: '1px var(--rule)' }}>06</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="py-20 pr-16 lg:border-r border-rule">
            <h2 className="font-display font-black text-[clamp(32px,4vw,56px)] leading-[1.05] tracking-tight mb-8">
              The<br /><em className="italic font-normal text-teal">Reasoning</em> Engine
            </h2>
            <p className="text-base leading-relaxed text-[#5C5751] max-w-md mb-6">
              ClinReason uses a deterministic 5-stage pipeline — no external AI model, no cloud calls. Every diagnosis is traceable through the same logic path.
            </p>
            <p className="text-base leading-relaxed text-[#5C5751] max-w-md mb-10">
              The engine processes unstructured clinical notes, extracts vitals and medications via regex parsing, maps symptoms to conditions with weighted scoring, and generates multilingual reports — all running locally in under 2 seconds.
            </p>
            <div className="flex gap-10">
              <div><span className="font-display text-3xl font-black text-ink">3</span><span className="font-mono text-[9px] tracking-[0.12em] uppercase text-warm-gray ml-2">Languages</span></div>
              <div><span className="font-display text-3xl font-black text-ink">&lt;2s</span><span className="font-mono text-[9px] tracking-[0.12em] uppercase text-warm-gray ml-2">Response time</span></div>
              <div><span className="font-display text-3xl font-black text-ink">117</span><span className="font-mono text-[9px] tracking-[0.12em] uppercase text-warm-gray ml-2">ICD-10 Mapped</span></div>
            </div>
          </div>
          <div className="py-20 pl-0 lg:pl-16 flex items-center justify-center">
            <div className="w-full max-w-md space-y-3">
              <div className="bg-ink rounded-xl p-6 font-mono text-xs text-white/60 leading-relaxed">
                <div className="text-white/30 text-[10px] tracking-[0.1em] uppercase mb-4">ClinReason Pipeline</div>
                <div><span className="text-green-400">Input</span>  → &quot;58M, acute chest pain, diaphoresis&quot;</div>
                <div><span className="text-amber-400">Parse</span>  → symptom_extraction + vitals</div>
                <div><span className="text-indigo-400">Flags</span>  → Red flag: acute_chest_pain</div>
                <div><span className="text-teal-light">Score</span>  → ACS 0.94, PE 0.12, MSK 0.06</div>
                <div><span className="text-red">Alert</span>  → Interaction: warfarin + aspirin</div>
                <div className="mt-3 pt-3 border-t border-white/[0.08] text-green-400">✓ Differential generated — 5 stages, 0 API calls</div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { code: 'EN', name: 'English' },
                  { code: 'FR', name: 'Français' },
                  { code: 'IT', name: 'Italiano' },
                ].map(lang => (
                  <div key={lang.code} className="bg-white border border-rule rounded-lg py-3 px-2 text-center font-mono text-[10px] text-warm-gray">
                    {lang.code}<div className="text-[8px] mt-1">{lang.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-32 md:py-40 text-center bg-cream" id="cta">
        <h2 className="font-display font-black text-[clamp(40px,6vw,72px)] leading-[1.05] tracking-tight mb-6">
          Better diagnoses,<br /><em className="italic font-normal text-teal">faster</em>
        </h2>
        <p className="text-base text-warm-gray max-w-lg mx-auto mb-10">
          Decision support only — not a diagnostic device. 117 conditions, 158 interactions, 53 red flag rules, 3 languages.
        </p>
        <Link href="/app" className="inline-flex items-center gap-3 font-mono text-sm tracking-[0.08em] uppercase text-ink no-underline py-4 px-8 border-2 border-ink rounded-lg hover:bg-teal hover:border-teal hover:text-white transition-all">
          <span>Open ClinReason</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </Link>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-8 border-t border-rule flex flex-wrap items-center justify-between gap-4 text-[11px] text-warm-gray">
        <div className="font-display text-sm font-bold text-ink">ClinReason<span className="font-normal italic ml-1 text-xs text-warm-gray">Clinical Intelligence Platform</span></div>
        <div className="flex gap-6">
          <Link href="/app" className="hover:text-teal transition-colors">App</Link>
          <a href="#diagnosis" className="hover:text-teal transition-colors">Diagnosis</a>
          <a href="#anatomy" className="hover:text-teal transition-colors">Anatomy</a>
          <a href="#drugs" className="hover:text-teal transition-colors">Drugs</a>
          <a href="#pipeline" className="hover:text-teal transition-colors">Pipeline</a>
        </div>
        <div className="text-right">Built with Next.js, TypeScript, Three.js<br />© 2026 ClinReason. Decision support only — not a diagnostic device.</div>
      </footer>
    </div>
  );
}
