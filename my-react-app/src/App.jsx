import { useState } from "react";

const units = [
  {
    id: 1,
    title: "Unit I",
    subtitle: "Drug Metabolism & Stereochemistry",
    color: "#2563eb",
    accent: "#dbeafe",
    topics: ["Drug metabolism phases", "Microsomal enzymes", "Stereoisomerism", "SAR basics"],
    questions: {
      two: [
        "Define drug metabolism. Name its two phases.",
        "What is Phase I and Phase II metabolism?",
        "Define pro-drug with one example.",
        "What is stereoisomerism? Give types.",
        "Define optical isomerism and chirality.",
        "What is enantiomer and diastereomer?",
        "What is the role of CYP450 enzymes in drug metabolism?",
        "Define pharmacophore and auxophore.",
        "What is SAR? Give its significance.",
        "Define bioavailability and its importance.",
        "What is soft drug? Give example.",
        "Define metabolite. Give types.",
        "What is glucuronidation?",
        "Define oxidation in drug metabolism. Give example.",
        "What is racemic mixture?",
      ],
      five: [
        "Explain Phase I reactions of drug metabolism with suitable examples.",
        "Explain Phase II reactions (conjugation reactions) with examples.",
        "Write a note on the role of microsomal enzymes in drug metabolism.",
        "Discuss the stereochemical aspects of drug action with examples.",
        "Explain the concept of pro-drug design with examples (Enalapril, Levodopa).",
        "Write a note on geometric isomerism and its effect on drug activity.",
        "Explain oxidation and reduction reactions in drug metabolism.",
        "Write short notes on first-pass metabolism and its significance.",
        "Explain the concept of optical isomerism and its importance in medicinal chemistry.",
        "Discuss factors affecting drug metabolism.",
      ],
      ten: [
        "Discuss in detail Phase I and Phase II drug metabolism reactions with examples and their significance.",
        "Explain stereoisomerism in drugs — optical, geometric, and conformational isomerism with pharmacological implications.",
        "Discuss the concept of pro-drugs: definition, design, types, and examples with pharmacological advantages.",
        "Write a detailed account of structure-activity relationship (SAR) and its applications in drug design.",
        "Explain drug metabolism in detail: definition, sites, enzymes involved, factors affecting and its clinical significance.",
      ],
    },
  },
  {
    id: 2,
    title: "Unit II",
    subtitle: "Drugs Acting on Autonomic Nervous System",
    color: "#7c3aed",
    accent: "#ede9fe",
    topics: ["Adrenergic drugs", "Cholinergic drugs", "Anticholinergics", "SAR of adrenergics"],
    questions: {
      two: [
        "Classify adrenergic drugs with examples.",
        "What are sympathomimetics? Give examples.",
        "Define cholinergic drugs. Give two examples.",
        "What is the mechanism of action of adrenaline?",
        "Classify anticholinergic drugs with examples.",
        "What are ganglionic blockers? Give examples.",
        "Define neuromuscular blocking agents. Give examples.",
        "What is the difference between direct and indirect acting sympathomimetics?",
        "What is the SAR of catecholamines?",
        "Write the structure and uses of atropine.",
        "What are adrenergic receptor types?",
        "Define mydriatics. Give examples.",
        "What is the mechanism of action of neostigmine?",
        "Define miosis and mydriasis.",
        "What is the role of acetylcholine in ANS?",
      ],
      five: [
        "Explain SAR of adrenergic drugs (catecholamines) in detail.",
        "Discuss the pharmacology and medicinal chemistry of epinephrine, norepinephrine, and dopamine.",
        "Write a note on cholinergic drugs — classification, mechanism and examples.",
        "Explain anticholinesterase agents with their mechanism, classification and examples.",
        "Write notes on anticholinergic drugs — atropine, hyoscine, and ipratropium.",
        "Discuss alpha and beta adrenergic blockers with examples and uses.",
        "Write a short note on neuromuscular blocking agents.",
        "Explain indirect-acting adrenergic drugs with mechanism and examples.",
        "Discuss synthesis and uses of isoprenaline.",
        "Write notes on ganglionic blocking agents.",
      ],
      ten: [
        "Classify adrenergic drugs and explain in detail the SAR of sympathomimetic amines with pharmacological significance.",
        "Discuss in detail the classification, mechanism of action, SAR, and medicinal uses of cholinergic drugs.",
        "Write a detailed account of anticholinergic drugs — classification, mechanism, SAR, synthesis of atropine and uses.",
        "Explain in detail the adrenergic blocking agents (alpha and beta blockers) with their SAR, classification and therapeutic uses.",
        "Discuss the neuromuscular blocking agents — classification, mechanism, SAR with examples like tubocurarine and succinylcholine.",
      ],
    },
  },
  {
    id: 3,
    title: "Unit III",
    subtitle: "Drugs Acting on Central Nervous System",
    color: "#059669",
    accent: "#d1fae5",
    topics: ["Sedative-Hypnotics", "Antiepileptics", "Antipsychotics", "Antidepressants", "Opioid analgesics"],
    questions: {
      two: [
        "Classify sedatives and hypnotics with examples.",
        "What are barbiturates? Give examples.",
        "Define antiepileptic drugs with classification.",
        "What is the mechanism of action of phenytoin?",
        "Classify antipsychotic drugs with examples.",
        "What are benzodiazepines? Give two examples.",
        "Define antidepressants. Give classification.",
        "What are MAO inhibitors? Give examples.",
        "What is the mechanism of action of morphine?",
        "Define opioid analgesics. Give examples.",
        "What is tolerance? Define drug dependence.",
        "What is the SAR of barbituric acid?",
        "Define anxiolytics. Give examples.",
        "What are tricyclic antidepressants? Give examples.",
        "Define narcotic analgesics. Give two examples.",
      ],
      five: [
        "Explain classification and SAR of barbiturates with examples.",
        "Write a note on benzodiazepines — mechanism, SAR, classification, and uses.",
        "Explain SAR and classification of antiepileptic drugs with examples.",
        "Write notes on phenothiazines as antipsychotic drugs with SAR.",
        "Discuss opioid analgesics — classification, mechanism and SAR of morphine.",
        "Write a note on tricyclic antidepressants with mechanism and examples.",
        "Explain general anesthetics — classification, mechanism, and examples.",
        "Write notes on selective serotonin reuptake inhibitors (SSRIs) with examples.",
        "Discuss local anesthetics — classification, SAR and examples.",
        "Write a note on antiparkinson drugs with mechanism and examples.",
      ],
      ten: [
        "Classify CNS depressants. Discuss in detail the SAR of barbiturates and benzodiazepines with medicinal importance.",
        "Write a detailed account of antiepileptic drugs — classification, mechanism, SAR of hydantoins, succinimides, and benzodiazepines.",
        "Discuss antipsychotic drugs in detail: classification, mechanism, SAR of phenothiazines and butyrophenones with examples.",
        "Write a comprehensive account of opioid analgesics — classification, mechanism, SAR of morphine and codeine, and synthetic alternatives.",
        "Explain antidepressants in detail — classification (TCAs, SSRIs, MAOIs), mechanism, SAR and therapeutic uses with examples.",
      ],
    },
  },
  {
    id: 4,
    title: "Unit IV",
    subtitle: "Cardiovascular Drugs & Diuretics",
    color: "#dc2626",
    accent: "#fee2e2",
    topics: ["Antihypertensives", "Antianginals", "Antiarrhythmics", "Diuretics", "Anticoagulants"],
    questions: {
      two: [
        "Classify antihypertensive drugs with examples.",
        "What are diuretics? Classify with examples.",
        "Define antianginal drugs. Give examples.",
        "What is the mechanism of action of thiazide diuretics?",
        "What are loop diuretics? Give examples.",
        "Define antiarrhythmic drugs with classification.",
        "What are ACE inhibitors? Give examples.",
        "What is the mechanism of furosemide?",
        "Define vasodilators. Give examples.",
        "What are calcium channel blockers? Give examples.",
        "Define anticoagulants. Give examples.",
        "What is the mechanism of heparin?",
        "Define fibrinolytics. Give examples.",
        "What are beta blockers used in CVS? Give examples.",
        "What is digoxin? State its use.",
      ],
      five: [
        "Explain classification and mechanism of antihypertensive drugs with examples.",
        "Write a note on diuretics — classification, mechanism, and examples (thiazides, loop diuretics, potassium-sparing).",
        "Discuss antianginal drugs — nitrates, calcium channel blockers, and beta blockers.",
        "Write a note on antiarrhythmic drugs with classification and mechanism.",
        "Explain ACE inhibitors and ARBs — mechanism, examples and uses.",
        "Write notes on anticoagulants — heparin, warfarin and their mechanism.",
        "Discuss cardiac glycosides with mechanism and therapeutic uses.",
        "Explain calcium channel blockers — SAR, classification and uses.",
        "Write a note on fibrinolytics and thrombolytics.",
        "Discuss potassium-sparing diuretics with mechanism and examples.",
      ],
      ten: [
        "Classify antihypertensive drugs and explain in detail ACE inhibitors, ARBs, calcium channel blockers, and diuretics with mechanism and SAR.",
        "Write a detailed account of diuretics — classification, mechanism, SAR, and therapeutic uses of thiazides, loop diuretics, and potassium-sparing agents.",
        "Discuss antianginal drugs comprehensively — nitrates, calcium channel blockers, beta blockers with mechanism, SAR and clinical uses.",
        "Explain antiarrhythmic drugs in detail — Vaughan Williams classification, mechanism and SAR with examples from each class.",
        "Write a comprehensive note on anticoagulants, antiplatelet drugs and fibrinolytics — mechanism, clinical uses and differences.",
      ],
    },
  },
  {
    id: 5,
    title: "Unit V",
    subtitle: "Chemotherapy & Miscellaneous Drugs",
    color: "#d97706",
    accent: "#fef3c7",
    topics: ["Sulfonamides", "Antibiotics", "Antifungals", "Antivirals", "Anticancer agents"],
    questions: {
      two: [
        "Classify sulfonamides with examples.",
        "What is the mechanism of action of sulfonamides?",
        "Define antibiotics. Give classification.",
        "What is the mechanism of penicillin?",
        "Classify cephalosporins with generations.",
        "What are antifungal drugs? Give examples.",
        "What is the mechanism of amphotericin B?",
        "Define antiviral drugs. Give examples.",
        "What are antitubercular drugs? Give first-line drugs.",
        "Define anticancer agents. Give classification.",
        "What is the mechanism of methotrexate?",
        "What are anthelmintics? Give examples.",
        "Define antimalarials. Give examples.",
        "What is the mechanism of chloroquine?",
        "What are NSAIDs? Give examples.",
      ],
      five: [
        "Explain sulfonamides — classification, mechanism, SAR and resistance.",
        "Write a note on penicillins — classification, mechanism, SAR, and examples.",
        "Explain aminoglycosides with mechanism, SAR and examples.",
        "Write a note on tetracyclines — mechanism, SAR and examples.",
        "Explain antifungal drugs — classification, mechanism and examples (azoles, polyenes).",
        "Write a note on antitubercular drugs with mechanism and examples.",
        "Explain antiviral drugs — classification, mechanism and examples (acyclovir, AZT).",
        "Write notes on anticancer drugs — classification, mechanism with examples of alkylating agents.",
        "Discuss antimalarial drugs — classification, mechanism and SAR of quinine and chloroquine.",
        "Write a note on NSAIDs — classification, mechanism and SAR.",
      ],
      ten: [
        "Classify sulfonamides and explain in detail their mechanism, SAR, resistance and clinical significance with examples.",
        "Write a detailed account of beta-lactam antibiotics — penicillins and cephalosporins: classification, mechanism, SAR, and therapeutic uses.",
        "Discuss antifungal drugs comprehensively — polyenes and azoles: mechanism, SAR, classification, and clinical uses.",
        "Explain anticancer agents in detail — classification (alkylating agents, antimetabolites, plant alkaloids), mechanism, and SAR with examples.",
        "Write a comprehensive account of antiviral drugs — classification, mechanism, SAR and clinical uses for HIV, herpes, and influenza.",
      ],
    },
  },
];

const marks = ["two", "five", "ten"];
const markLabels = { two: "2 Marks", five: "5 Marks", ten: "10 Marks" };
const markColors = { two: "#10b981", five: "#f59e0b", ten: "#ef4444" };

export default function MedChemQuestions() {
  const [activeUnit, setActiveUnit] = useState(0);
  const [activeMark, setActiveMark] = useState("two");
  const [search, setSearch] = useState("");

  const unit = units[activeUnit];

  const filtered = unit.questions[activeMark].filter((q) =>
    q.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
      fontFamily: "'Georgia', serif",
      color: "#f1f5f9",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(90deg, #1e3a5f 0%, #1e293b 100%)",
        borderBottom: "2px solid #334155",
        padding: "28px 32px 20px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(10px)",
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 4 }}>
            <span style={{ fontSize: 28 }}>💊</span>
            <div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: "bold", color: "#e2e8f0", letterSpacing: 0.5 }}>
                Medicinal Chemistry — 4th B.Pharma
              </h1>
              <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>
                PCI Syllabus · Unit 1–5 · Important Questions
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px" }}>

        {/* Unit Selector */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
          {units.map((u, i) => (
            <button
              key={u.id}
              onClick={() => { setActiveUnit(i); setSearch(""); }}
              style={{
                padding: "9px 16px",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: "600",
                transition: "all 0.2s",
                background: activeUnit === i ? u.color : "#1e293b",
                color: activeUnit === i ? "#fff" : "#94a3b8",
                boxShadow: activeUnit === i ? `0 4px 14px ${u.color}55` : "none",
                transform: activeUnit === i ? "translateY(-2px)" : "none",
              }}
            >
              {u.title}
            </button>
          ))}
        </div>

        {/* Unit Info Card */}
        <div style={{
          background: `linear-gradient(135deg, ${unit.color}22, ${unit.color}08)`,
          border: `1px solid ${unit.color}44`,
          borderRadius: 14,
          padding: "18px 22px",
          marginBottom: 20,
        }}>
          <h2 style={{ margin: "0 0 6px", fontSize: 20, color: "#f1f5f9" }}>
            {unit.title}: {unit.subtitle}
          </h2>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {unit.topics.map((t) => (
              <span key={t} style={{
                background: `${unit.color}33`,
                color: unit.accent,
                borderRadius: 20,
                padding: "3px 12px",
                fontSize: 11,
                fontFamily: "monospace",
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Marks Filter + Search */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 8 }}>
            {marks.map((m) => (
              <button
                key={m}
                onClick={() => setActiveMark(m)}
                style={{
                  padding: "8px 20px",
                  borderRadius: 8,
                  border: `2px solid ${activeMark === m ? markColors[m] : "#334155"}`,
                  cursor: "pointer",
                  background: activeMark === m ? `${markColors[m]}22` : "transparent",
                  color: activeMark === m ? markColors[m] : "#64748b",
                  fontWeight: "bold",
                  fontSize: 13,
                  fontFamily: "inherit",
                  transition: "all 0.2s",
                }}
              >
                {markLabels[m]}
              </button>
            ))}
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search questions..."
            style={{
              flex: 1,
              minWidth: 180,
              padding: "8px 14px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#1e293b",
              color: "#e2e8f0",
              fontSize: 13,
              fontFamily: "inherit",
              outline: "none",
            }}
          />
        </div>

        {/* Count Badge */}
        <div style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{
            background: `${markColors[activeMark]}22`,
            color: markColors[activeMark],
            border: `1px solid ${markColors[activeMark]}44`,
            borderRadius: 20,
            padding: "3px 14px",
            fontSize: 12,
            fontWeight: "bold",
          }}>
            {filtered.length} Questions
          </span>
          <span style={{ color: "#475569", fontSize: 12 }}>
            {markLabels[activeMark]} · {unit.title}
          </span>
        </div>

        {/* Questions List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", color: "#475569", padding: "40px 0", fontSize: 15 }}>
              No questions found for "{search}"
            </div>
          )}
          {filtered.map((q, i) => (
            <div
              key={i}
              style={{
                background: "#1e293b",
                border: "1px solid #334155",
                borderLeft: `4px solid ${markColors[activeMark]}`,
                borderRadius: 10,
                padding: "14px 18px",
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
                transition: "all 0.2s",
              }}
            >
              <span style={{
                minWidth: 28,
                height: 28,
                borderRadius: "50%",
                background: `${markColors[activeMark]}22`,
                color: markColors[activeMark],
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: "bold",
                flexShrink: 0,
              }}>{i + 1}</span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#cbd5e1" }}>
                  {q}
                </p>
                {activeMark === "ten" && (
                  <span style={{
                    display: "inline-block",
                    marginTop: 6,
                    fontSize: 10,
                    color: "#64748b",
                    background: "#0f172a",
                    borderRadius: 4,
                    padding: "2px 8px",
                  }}>★ Long Answer / Essay Type</span>
                )}
                {activeMark === "five" && (
                  <span style={{
                    display: "inline-block",
                    marginTop: 6,
                    fontSize: 10,
                    color: "#64748b",
                    background: "#0f172a",
                    borderRadius: 4,
                    padding: "2px 8px",
                  }}>✦ Short Answer Type</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: 36,
          padding: "16px 0",
          borderTop: "1px solid #1e293b",
          textAlign: "center",
          color: "#475569",
          fontSize: 12,
        }}>
          📚 Based on PCI B.Pharma 4th Semester Medicinal Chemistry Syllabus · For Academic Use Only
        </div>
      </div>
    </div>
  );
}
