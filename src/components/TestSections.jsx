import * as Tabs from "@radix-ui/react-tabs";
import FmgePracticeTests from './FmgePracticeTests';
import { useCallback, useState } from 'react';
import { LockKeyhole } from 'lucide-react';

const testTypes = [
  { id: "practice", title: "Practice Tests" },
  { id: "grand", title: "Grand Tests" },
];

export default function TestSections({ title, onBack, exam, onSessionChange, canTakePractice = false, onUnlockPractice }) {
  const [inSession, setInSession] = useState(false);
  const sessionChanged = useCallback(value => { setInSession(value); onSessionChange?.(value); }, [onSessionChange]);
  return <section className="app-view" aria-labelledby="practice-tests-title">
    <div className="view-header" style={inSession ? { display: 'none' } : undefined}>
      <h2 id="practice-tests-title">{title}</h2>
      <button type="button" className="button button-secondary" onClick={onBack}>
        Back to Practice
      </button>
    </div>
    <Tabs.Root defaultValue={exam === 'neetpg' || !canTakePractice ? 'grand' : 'practice'}>
      <Tabs.List className="test-section-tabs" style={inSession ? { display: 'none' } : undefined} aria-label={`${title} categories`}>
        {testTypes.map(type => <Tabs.Trigger key={type.id} value={type.id} className="test-section-tab">{type.title}{type.id === 'practice' && !canTakePractice && <LockKeyhole size={14} aria-label="Premium required" />}</Tabs.Trigger>)}
      </Tabs.List>
      <Tabs.Content value="practice" className="test-section-content">
        {!canTakePractice ? <div className="ft-practice-lock">
          <LockKeyhole size={28} aria-hidden="true" /><h3>Premium Practice Tests</h3>
          <p>Practice Tests require Premium. The Grand Test is free for all signed-in members.</p>
          <button type="button" className="button button-primary" onClick={onUnlockPractice}>Unlock Practice Tests</button>
        </div> : exam === 'fmge' ? <FmgePracticeTests onSessionChange={sessionChanged} onUnlockPractice={onUnlockPractice} /> : <div className="test-card-stack">
          {[1, 2, 3].map(number => <article className="exam-test-card" key={number}>
            <span className="exam-test-number" aria-hidden="true">0{number}</span>
            <div className="exam-test-copy">
              <p className="exam-test-label">Practice test</p>
              <h3>TEST{number}</h3>
            </div>
          </article>)}
        </div>}
      </Tabs.Content>
      <Tabs.Content value="grand" className="test-section-content">
        <FmgePracticeTests exam={exam} category="grand" onSessionChange={sessionChanged} />
      </Tabs.Content>
    </Tabs.Root>
  </section>;
}
