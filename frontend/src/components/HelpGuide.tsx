interface HelpGuideProps {
  onBack: () => void;
}

export function HelpGuide({ onBack }: HelpGuideProps) {
  return (
    <section className="view">
      <button className="btn btn-outline btn-sm back-btn" onClick={onBack}>
        ← Back to Solutions
      </button>

      <div className="card form-card stack-md">
        <div>
          <h2>How to Use FixShare (Help Guide)</h2>
          <p className="muted">
            New to FixShare? Follow this quick guide to find solutions, translate them, and share your own fixes.
          </p>
        </div>

        <div className="steps-list">
          <div className="step-item">
            <div className="step-num">1</div>
            <div>
              <strong>Search or Browse by Category</strong>
              <br />
              Use the top search bar or pick a category (
              <em>Tech, Home Appliances, Wooden Products, Tailoring Machine, Electrical Products</em>) to find
              solutions for your exact problem.
            </div>
          </div>
          <div className="step-item">
            <div className="step-num">2</div>
            <div>
              <strong>Translate Any Solution to Your Language</strong>
              <br />
              Click the <strong>🌐 Language</strong> dropdown in the top bar (or inside any solution) to read
              instructions in Tamil, Hindi, Spanish, or switch back to Original English.
            </div>
          </div>
          <div className="step-item">
            <div className="step-num">3</div>
            <div>
              <strong>Check &amp; Vote &quot;Worked / Didn&apos;t Work&quot;</strong>
              <br />
              Look at the green success rate badge before trying a fix. After trying it, click{" "}
              <strong>Yes, this worked</strong> or <strong>No, didn&apos;t work</strong>. The author automatically
              receives an email notification!
            </div>
          </div>
          <div className="step-item">
            <div className="step-num">4</div>
            <div>
              <strong>Share Your Own Solution (in Any Language)</strong>
              <br />
              Click <strong>+ Share Solution</strong>, type your steps in your native language, click{" "}
              <strong>Translate Draft to English</strong>, review, and publish.
            </div>
          </div>
          <div className="step-item">
            <div className="step-num">5</div>
            <div>
              <strong>Safety First</strong>
              <br />
              For Home Appliances, Electrical Products, and Tailoring Machines, always unplug power and read the
              Safety &amp; Liability Disclaimer before starting.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
