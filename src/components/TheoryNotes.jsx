import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, LockKeyhole, Search } from "lucide-react";
import { apiRequest } from "../lib/api";
import { THEORY_NOTE_SAMPLE_LIMIT } from "../data/theoryNoteAccess";
import TheoryNoteReader from "./TheoryNoteReader";
import "./TheoryNotes.css";

const firstYearSubjects = new Set(["anatomy", "physiology", "biochemistry"]);

function normalizeSearch(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export default function TheoryNotes({ subjectId, subjectTitle, topics, userId, onUnlock, onBack, onNavigate }) {
  const [query, setQuery] = useState("");
  const [fullNotesOnly, setFullNotesOnly] = useState(false);
  const [activeNote, setActiveNote] = useState(null);
  const listHeading = useRef(null);
  const returningToList = useRef(false);
  const [catalog, setCatalog] = useState(null);
  const [pendingTitle, setPendingTitle] = useState("");
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const endpoint = "/api/theory-notes?subjectId=" + encodeURIComponent(subjectId);

  useEffect(() => {
    let current = true;
    setError("");
    apiRequest(endpoint).then(({ notes }) => {
      if (current) setCatalog(new Map(notes.map(note => [note.title, note])));
    }).catch(error => {
      if (current) setError(error.message);
    });
    return () => { current = false; };
  }, [endpoint, retry]);

  async function openNote({ title, locked }) {
    if (locked) return onUnlock();
    setPendingTitle(title);
    setError("");
    try {
      const result = await apiRequest(endpoint + "&title=" + encodeURIComponent(title));
      if (!listHeading.current) return;
      setActiveNote(result);
      onNavigate();
    } catch (error) {
      if (!listHeading.current) return;
      if (error.status === 403) {
        setCatalog(null);
        setRetry(value => value + 1);
        onUnlock();
      } else {
        setError(error.message);
      }
    } finally {
      setPendingTitle("");
    }
  }

  const publishedNotes = catalog?.size ? catalog : null;
  const hasLockedNotes = publishedNotes && [...publishedNotes.values()].some(note => note.locked);
  const yearLabel = firstYearSubjects.has(subjectId) ? "First year" : "Second year";
  const searchTerms = normalizeSearch(query).split(" ").filter(Boolean);
  const visibleTopics = topics.filter(({ title, points }) => {
    if (fullNotesOnly && !publishedNotes?.has(title)) return false;
    const searchableText = normalizeSearch([title, ...points].join(" "));
    return searchTerms.every(term => searchableText.includes(term));
  });

  useEffect(() => {
    if (activeNote || !returningToList.current) return;
    listHeading.current?.focus({ preventScroll: true });
    returningToList.current = false;
  }, [activeNote]);

  if (activeNote) {
    return <TheoryNoteReader note={activeNote.note} subjectId={subjectId} subjectTitle={subjectTitle} yearLabel={yearLabel} classificationCharts={activeNote.charts} userId={userId} onBack={() => {
      returningToList.current = true;
      setActiveNote(null);
      onNavigate();
    }} />;
  }

  return (
    <section className="app-view theory-notes-view" aria-labelledby="theory-notes-title">
      <button className="button button-secondary theory-notes-back" type="button" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" /> All theory subjects
      </button>

      <header className="theory-notes-header">
        <p className="eyebrow">{yearLabel} / {subjectTitle}</p>
        <h2 id="theory-notes-title" tabIndex={-1} ref={listHeading}>Theory Notes</h2>
        <p className="view-subtitle">{hasLockedNotes
          ? `The first ${THEORY_NOTE_SAMPLE_LIMIT} full notes in each subject are free. Subscribe to read the rest.`
          : "Read the available notes or browse topic outlines."}</p>
      </header>

      <div className="theory-notes-toolbar">
        <label className="theory-notes-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search topics and questions"
            aria-label="Search topics and questions"
          />
        </label>
        {publishedNotes && <button className="theory-notes-filter" type="button" aria-pressed={fullNotesOnly} onClick={() => setFullNotesOnly(value => !value)}>
          Full notes ({publishedNotes.size})
        </button>}
        <span className="theory-notes-count" role="status">{visibleTopics.length} {visibleTopics.length === 1 ? "topic" : "topics"}</span>
      </div>

      {error && <div role="alert" className="theory-notes-empty">
        <p>{error}</p>
        {!catalog && <button type="button" className="button button-secondary" onClick={() => setRetry(value => value + 1)}>Retry</button>}
      </div>}
      {!catalog ? (!error && <p role="status">Loading notes…</p>) : visibleTopics.length ? (
        <ul className="theory-notes-list">
          {visibleTopics.map(({ title, points }) => {
            const note = publishedNotes?.get(title);
            return <li key={title}>
              {note ? (
                <button className="theory-notes-open" type="button" disabled={Boolean(pendingTitle)} onClick={() => openNote(note)}>
                  <span>{title}</span>
                  <span className="theory-notes-open-label">
                    {note.locked ? <><LockKeyhole size={15} aria-hidden="true" /> Locked</>
                      : pendingTitle === title ? "Opening…" : <>Read note <ArrowRight size={16} aria-hidden="true" /></>}
                  </span>
                </button>
              ) : (
                <details>
                  <summary>
                    <span>
                      {title}
                      {subjectId === "biochemistry" && (
                        <span className="theory-notes-coming-soon">Coming soon</span>
                      )}
                    </span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <ul className="theory-notes-points">
                    {points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                </details>
              )}
            </li>;
          })}
        </ul>
      ) : (
        <div className="card panel theory-notes-empty">
          <p>No topics match your search.</p>
          <button className="button button-secondary" type="button" onClick={() => setQuery("")}>Clear search</button>
        </div>
      )}
    </section>
  );
}
