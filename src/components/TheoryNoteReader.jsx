import { useEffect, useId, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, PenLine } from "lucide-react";
import TheoryAnswerNotepad from "./TheoryAnswerNotepad";

function createTermHighlighter(terms) {
  if (!terms?.length) return text => text;

  const alternatives = [...terms].sort((a, b) => b.length - a.length)
    .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(${alternatives.join("|")})(?![\\p{L}\\p{N}])`, "giu");

  return text => text.split(pattern).map((part, index) => (
    index % 2 ? <span className="theory-note-key-term" key={index}>{part}</span> : part
  ));
}

function NotePoints({ points, highlight }) {
  return <ul className="theory-note-points">{points.map(point => <li key={point}>{highlight(point)}</li>)}</ul>;
}

function NoteBlock({ block, highlight }) {
  if (block.heading) return <h4 className="theory-note-diagnostic-heading">{block.heading}</h4>;

  if (block.cbc) {
    return (
      <div className="theory-note-cbc">
        <h4>{block.title}</h4>
        <dl>{block.cbc.map(([measure, result]) => (
          <div key={measure}><dt>{measure}</dt><dd>{highlight(result)}</dd></div>
        ))}</dl>
      </div>
    );
  }

  if (block.headers) {
    const hasPointColumns = block.headers.length > 2 && block.rows.some(row => row.some(Array.isArray));
    return (
      <div className="theory-note-table-wrap">
        <table className={`theory-note-table${hasPointColumns ? " theory-note-table-stacked" : ""}`}>
          <thead><tr>{block.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
          <tbody>{block.rows.map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row">{Array.isArray(label) ? (
                <ol className="theory-note-drug-list">{label.map(drug => <li key={drug}>{highlight(drug)}</li>)}</ol>
              ) : highlight(label)}</th>
              {cells.map((cell, index) => (
                <td key={block.headers[index + 1]} data-column={block.headers[index + 1]}>
                  {Array.isArray(cell) ? (
                    <ul className="theory-note-table-points">
                      {cell.map(point => <li key={point}>{highlight(point)}</li>)}
                    </ul>
                  ) : highlight(cell)}
                </td>
              ))}
            </tr>
          ))}</tbody>
        </table>
      </div>
    );
  }

  if (block.flow) {
    return (
      <div className="theory-note-flow-block">
        <h4>{block.label}</h4>
        <ol className="theory-note-flow">
          {block.flow.map(([title, explanation], index) => (
            <li key={title}>
              <div className="theory-note-flow-step"><strong>{highlight(title)}</strong><p>{highlight(explanation)}</p></div>
              {index < block.flow.length - 1 && <ArrowDown size={17} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (block.image) {
    return (
      <figure className="theory-note-figure">
        <div className={block.halfWidth ? "theory-note-figure-image theory-note-figure-image-half-width" : "theory-note-figure-image"}>
          <img src={block.image} width={block.width} height={block.height} alt={block.alt} loading="lazy" decoding="async" />
          {block.markers?.map(([left, top], index) => (
            <span className="theory-note-figure-marker" key={index} style={{ left: `${left}%`, top: `${top}%` }} aria-hidden="true">{index + 1}</span>
          ))}
        </div>
        <figcaption>
          {block.fullSize && <a className="theory-note-figure-full-size" href={block.image} target="_blank" rel="noreferrer">Open full-size diagram</a>}
          <ul className="theory-note-figure-labels">{block.labels.map(label => <li key={label}>{highlight(label)}</li>)}</ul>
          <p>{block.caption}</p>
        </figcaption>
      </figure>
    );
  }

  if (block.title) return (
    <div className={block.drugClass ? "theory-note-subsection theory-note-drug-class" : "theory-note-subsection"}>
      <h4>{block.title}</h4>
      <NotePoints points={block.points} highlight={highlight} />
    </div>
  );
  return <NotePoints points={block.points} highlight={highlight} />;
}

function chartColumnCount({ children }) {
  return children ? children.reduce((sum, child) => sum + chartColumnCount(child), 0) : 1;
}

function ClassificationBranch({ node }) {
  return (
    <li className="theory-drug-branch" style={{ flexGrow: chartColumnCount(node) }}>
      {node.children ? (
        <>
          <strong className="theory-drug-group">{node.label}</strong>
          <ClassificationBranches nodes={node.children} />
        </>
      ) : (
        <div className="theory-drug-card">
          <strong>{node.label}</strong>
          <ul>{node.items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      )}
    </li>
  );
}

function ClassificationBranches({ nodes }) {
  return <ul className="theory-drug-branches">{nodes.map(node => <ClassificationBranch key={node.label} node={node} />)}</ul>;
}

function NoteClassification({ note, id, charts }) {
  if (charts) {
    return (
      <section className="theory-note-classification" aria-labelledby={id}>
        <h3 id={id}>Classification</h3>
        <div className="theory-drug-charts">
          {charts.map(({ label, children }) => (
            <figure className="theory-drug-chart" key={label}>
              <figcaption>{label}</figcaption>
              <ClassificationBranches nodes={children} />
            </figure>
          ))}
        </div>
      </section>
    );
  }
  const asFlowchart = note.classificationStyle === "flowchart";
  return (
    <section className="theory-note-classification" aria-labelledby={id}>
      <h3 id={id}>Classification</h3>
      {asFlowchart && <div className="theory-note-class-root"><strong>{note.title}</strong></div>}
      <div className={`theory-note-classes${asFlowchart ? " theory-note-classes-flowchart" : ""}`}>
        {note.classification.map(({ group, types }) => (
          <div key={group}>
            {asFlowchart && <ArrowDown size={16} aria-hidden="true" />}
            <h4>{group}</h4>
            {asFlowchart && <ArrowDown size={16} aria-hidden="true" />}
            <ul>{types.map(([name, example]) => <li key={name}><strong>{name}</strong><span>{example}</span></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function NoteContent({ note, subjectTitle, yearLabel, classificationCharts, prefix, heading }) {
  const highlight = createTermHighlighter(note.highlightTerms);

  return (
    <>
      <header className="theory-note-header">
        <p className="theory-note-context">{yearLabel} / {subjectTitle} / Theory Notes</p>
        <h2 id={`${prefix}-title`} ref={heading} tabIndex={-1}>{note.title}</h2>
        <h3>Definition</h3>
        <NotePoints points={note.definition} highlight={highlight} />
      </header>

      <NoteClassification note={note} id={`${prefix}-classification`} charts={classificationCharts} />

      {note.sections.map(section => (
        <section className="theory-note-section" key={section.id} aria-labelledby={`${prefix}-${section.id}`}>
          <h3 id={`${prefix}-${section.id}`} tabIndex={-1}>{section.title}</h3>
          {section.blocks.map((block, index) => <NoteBlock key={index} block={block} highlight={highlight} />)}
        </section>
      ))}

      <details className="theory-note-sources">
        <summary>Textbook and clinical references</summary>
        <ul>{note.sources.map(([label, url]) => <li key={label}><a href={url} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
      </details>
    </>
  );
}

export default function TheoryNoteReader({ note, subjectId, subjectTitle, yearLabel = "Second year", classificationCharts, userId, onBack }) {
  const heading = useRef(null);
  const annotateButton = useRef(null);
  const [annotating, setAnnotating] = useState(false);
  const prefix = useId();
  const readerClass = `theory-note-reader${note.highlightTerms ? " theory-note-reader-study-style" : ""}${note.widerTableLabels ? " theory-note-reader-wide-table-labels" : ""}`;
  const contentProps = { note, subjectTitle, yearLabel, classificationCharts };

  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);

  return (
    <article className={`app-view ${readerClass}`} aria-labelledby={`${prefix}-title`}>
      <div className="theory-note-actions">
        <button className="theory-note-back" type="button" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to {subjectTitle} topics
        </button>
        <button className="theory-note-back theory-note-annotate" ref={annotateButton} type="button" aria-haspopup="dialog" onClick={() => setAnnotating(true)}>
          <PenLine size={16} aria-hidden="true" /> Annotate
        </button>
      </div>
      <NoteContent {...contentProps} prefix={prefix} heading={heading} />
      {annotating && (
        <TheoryAnswerNotepad
          question={{ id: JSON.stringify([subjectId, note.title]), prompt: note.title }}
          userId={userId}
          noteContent={(
            <article className={`app-view ${readerClass}`} aria-labelledby={`${prefix}-annotate-title`}>
              <NoteContent {...contentProps} prefix={`${prefix}-annotate`} />
            </article>
          )}
          onClose={() => {
            setAnnotating(false);
            requestAnimationFrame(() => annotateButton.current?.focus({ preventScroll: true }));
          }}
        />
      )}
    </article>
  );
}
