import { useState, type FormEvent } from "react";
import { CATEGORIES, SAFETY_CATEGORIES, SAMPLE_DRAFTS } from "../data/mockData";
import type { LanguageCode } from "../types";

interface PostSolutionFormProps {
  onBack: () => void;
  onPublish: (data: {
    category: string;
    subcategory: string;
    title: string;
    description: string;
    steps: string[];
    tags: string[];
  }) => void;
  onNotify: (msg: string) => void;
}

export function PostSolutionForm({ onBack, onPublish, onNotify }: PostSolutionFormProps) {
  const categoryNames = Object.keys(CATEGORIES);
  const [category, setCategory] = useState(categoryNames[0]);
  const [subcategory, setSubcategory] = useState(CATEGORIES[categoryNames[0]][0]);
  const [draftLang, setDraftLang] = useState<LanguageCode>("en");
  const [translateStatus, setTranslateStatus] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [stepsText, setStepsText] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [safetyChecked, setSafetyChecked] = useState(false);

  const requiresSafety = SAFETY_CATEGORIES.includes(category);

  function handleCategoryChange(newCat: string) {
    setCategory(newCat);
    setSubcategory(CATEGORIES[newCat][0]);
    setSafetyChecked(false);
  }

  function handleLoadSample() {
    const lang: Exclude<LanguageCode, "en"> = draftLang === "en" ? "ta" : draftLang;
    if (draftLang === "en") setDraftLang("ta");
    const sample = SAMPLE_DRAFTS[lang];
    setTitle(sample.title);
    setDescription(sample.description);
    setStepsText(sample.steps);
    setTranslateStatus("Loaded sample draft. Click 'Translate Draft to English' to convert before posting.");
  }

  function handleTranslateDraft() {
    if (draftLang === "en") {
      setTranslateStatus("Draft is already set to English.");
      return;
    }
    const sample = SAMPLE_DRAFTS[draftLang];
    if (sample && title.trim() === sample.title) {
      setTitle(sample.enTitle);
      setDescription(sample.enDescription);
      setStepsText(sample.enSteps);
    } else {
      if (title.trim()) setTitle(`[English] ${title.trim()}`);
      if (description.trim()) setDescription(`[Translated to English] ${description.trim()}`);
      setStepsText(
        stepsText
          .split("\n")
          .filter((l) => l.trim())
          .map((l) => l.replace(/^(படி|चरण|Paso)\s*\d+:\s*/i, ""))
          .join("\n")
      );
    }
    setDraftLang("en");
    setTranslateStatus("✔ Draft translated to English! Review and click Publish.");
    onNotify("Draft translated to English!");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (requiresSafety && !safetyChecked) {
      onNotify(`Please confirm the Safety & Liability checkbox for ${category}.`);
      return;
    }

    const parsedSteps = stepsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (parsedSteps.length === 0) {
      onNotify("Please enter at least one solution step.");
      return;
    }

    onPublish({
      category,
      subcategory,
      title: title.trim(),
      description: description.trim(),
      steps: parsedSteps,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    });
  }

  return (
    <section className="view">
      <button className="btn btn-outline btn-sm back-btn" onClick={onBack}>
        ← Back to Solutions
      </button>

      <div className="card form-card">
        <h2>Share Your Problem-Solving Method</h2>
        <p className="muted">
          Type in your own language if you prefer, then click <strong>Translate Draft to English</strong> before posting.
        </p>

        <form onSubmit={handleSubmit} className="stack-md">
          <div className="grid-2">
            <label className="field">
              <span>Category *</span>
              <select value={category} onChange={(e) => handleCategoryChange(e.target.value)} required>
                {categoryNames.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Subcategory *</span>
              <select value={subcategory} onChange={(e) => setSubcategory(e.target.value)} required>
                {CATEGORIES[category].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="draft-translator-box">
            <div className="draft-header">
              <div>
                <strong>Draft Language Helper</strong>
                <p className="muted small">Write in your native language and translate to English in one click.</p>
              </div>
              <div className="draft-controls">
                <select
                  value={draftLang}
                  onChange={(e) => setDraftLang(e.target.value as LanguageCode)}
                >
                  <option value="en">English</option>
                  <option value="ta">Tamil (தமிழ்)</option>
                  <option value="hi">Hindi (हिन्दी)</option>
                  <option value="es">Spanish (Español)</option>
                </select>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleLoadSample}>
                  Load Sample Draft
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleTranslateDraft}>
                  Translate Draft to English
                </button>
              </div>
            </div>
            {translateStatus && <div className="small muted">{translateStatus}</div>}
          </div>

          <label className="field">
            <span>Problem Title (Published in English) *</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Windows 11 Wi-Fi icon missing after update"
              required
            />
          </label>

          <label className="field">
            <span>Problem Description &amp; Symptoms *</span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened, device model, or error code..."
              required
            />
          </label>

          <label className="field">
            <span>Step-by-Step Solution (One step per line) *</span>
            <textarea
              rows={5}
              value={stepsText}
              onChange={(e) => setStepsText(e.target.value)}
              placeholder={"Step 1: Open Device Manager\nStep 2: Expand Network Adapters\nStep 3: ..."}
              required
            />
          </label>

          <label className="field">
            <span>Tags (comma separated)</span>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="e.g. Windows 11, Wi-Fi, Dell"
            />
          </label>

          {requiresSafety && (
            <div className="safety-box">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={safetyChecked}
                  onChange={(e) => setSafetyChecked(e.target.checked)}
                />
                <span>
                  <strong>Safety &amp; Liability Confirmation:</strong> I confirm these steps include appropriate
                  electrical/hardware safety warnings (e.g., unplugging power) and do not promote hazardous DIY actions.
                </span>
              </label>
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onBack}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Publish Solution (English)
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
