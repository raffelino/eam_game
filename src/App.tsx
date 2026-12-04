import { useEffect, useRef, useState } from 'preact/hooks';
import { modules } from './content';
import { currentTask, isFinished, isRetry, sessionResult, startSession, submit, type Session, type SessionResult } from './engine';
import { currentStreak, emptyProgress, exportCode, importCode, isPassed, isUnlocked, loadProgress, rankFor, recordResult, saveProgress, today, type Progress } from './progress';
import { glossary, searchGlossary } from './glossary';
import { initialAnswer, isComplete, TaskView } from './TaskView';
import type { Answer, Module, Unit } from './types';

/** Hash-Routing: #/ · #/modul/m1 · #/einheit/m1-l1 */
function useHash() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const on = () => setHash(location.hash);
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return hash;
}

const unitsOf = (m: Module) => [...m.lessons, m.case];

const findUnit = (id: string): { module: Module; unit: Unit } | undefined => {
  for (const module of modules) for (const unit of unitsOf(module)) if (unit.id === id) return { module, unit };
};

export function App() {
  const hash = useHash();
  const [progress, setProgress] = useState<Progress>(() => {
    try {
      return loadProgress(localStorage);
    } catch {
      return emptyProgress(); // Speicher gesperrt (z. B. strenge Datenschutzeinstellungen)
    }
  });
  const commit = (next: Progress) => {
    try {
      saveProgress(localStorage, next);
    } catch {
      // ponytail: Speicher voll/gesperrt → Fortschritt gilt nur für diese Sitzung
    }
    setProgress(next);
  };
  const finish = (unitId: string, r: SessionResult) => commit(recordResult(progress, unitId, r, today()));

  // Bei jedem Seitenwechsel nach oben und Fokus auf die Hauptüberschrift (Screenreader, Tastatur).
  useEffect(() => {
    scrollTo(0, 0);
    document.querySelector<HTMLElement>('h1')?.focus();
  }, [hash]);

  const [, kind, id] = hash.split('/');
  const module = kind === 'modul' ? modules.find((m) => m.id === id) : undefined;
  const found = kind === 'einheit' ? findUnit(id) : undefined;

  const locked = found && !isUnlocked(progress, found.module, found.unit.id);
  // Gesperrte Einheit per Direktlink: URL aufs Modul korrigieren.
  useEffect(() => {
    if (locked) history.replaceState(null, '', `#/modul/${found.module.id}`);
  }, [locked]);

  if (found && !locked) return <Player key={found.unit.id} module={found.module} unit={found.unit} onFinish={finish} />;
  if (found) return <ModuleScreen module={found.module} progress={progress} />;
  if (module) return <ModuleScreen module={module} progress={progress} />;
  if (kind === 'begriffe') return <Glossary />;
  return <Home progress={progress} onImport={commit} />;
}

const Stars = ({ n, label = true }: { n: number; label?: boolean }) => (
  <span class="stars" role="img" aria-label={label ? `${n} von 3 Sternen` : undefined} aria-hidden={!label}>
    {[0, 1, 2].map((i) => (
      <span key={i} class={i < n ? 'star on' : 'star'}>
        ★
      </span>
    ))}
  </span>
);

const streakText = (n: number) => `${n} ${n === 1 ? 'Tag' : 'Tage'}`;

function Stats({ progress }: { progress: Progress }) {
  return (
    <dl class="stats">
      <div>
        <dt>Rang</dt>
        <dd>{rankFor(progress.xp)}</dd>
      </div>
      <div>
        <dt>XP</dt>
        <dd>{progress.xp}</dd>
      </div>
      <div>
        <dt>Serie</dt>
        <dd>{streakText(currentStreak(progress, today()))}</dd>
      </div>
    </dl>
  );
}

function Home({ progress, onImport }: { progress: Progress; onImport: (p: Progress) => void }) {
  return (
    <main class="page">
      <header class="hero">
        <p class="brand" aria-hidden="true">
          ◈ Kartograf
        </p>
        <h1 tabIndex={-1}>Enterprise Architecture lernen</h1>
        <p class="lead">
          {modules.length} Etappen von den Grundlagen bis zur Cloud. Kurze Lektionen, dazu ein Praxisfall bei der Westlicht Versicherung AG.
        </p>
        <Stats progress={progress} />
        <a href="#/begriffe" class="btn">
          Begriffe nachschlagen
        </a>
      </header>
      <ol class="route">
        {modules.map((m, i) => {
          const done = unitsOf(m).filter((u) => isPassed(progress, u.id)).length;
          const total = unitsOf(m).length;
          return (
            <li key={m.id} class={`station ${done === total ? 'complete' : ''}`}>
              <a href={`#/modul/${m.id}`} class="card station-card">
                <span class="station-no" aria-hidden="true">
                  {i + 1}
                </span>
                <span class="station-body">
                  <span class="station-title">{m.title}</span>
                  <span class="station-summary">{m.summary}</span>
                  <span class="meter" role="img" aria-label={`${done} von ${total} Einheiten bestanden`}>
                    <span style={{ width: `${(done / total) * 100}%` }} />
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <SaveGame progress={progress} onImport={onImport} />
      <footer class="foot">Fortschritt wird nur lokal in diesem Browser gespeichert.</footer>
    </main>
  );
}

function SaveGame({ progress, onImport }: { progress: Progress; onImport: (p: Progress) => void }) {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('');
  const code = exportCode(progress);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Code kopiert.');
    } catch {
      setStatus('Kopieren nicht möglich – bitte den Code markieren und von Hand kopieren.');
    }
  };
  const load = () => {
    const p = importCode(input);
    if (!p) return setStatus('Der Code ist ungültig. Bitte vollständig einfügen.');
    onImport(p);
    setInput('');
    setStatus(`Spielstand geladen: ${p.xp} XP.`);
  };
  return (
    <details class="card savegame">
      <summary>Spielstand sichern oder übertragen</summary>
      <p>Kopiere den Code und füge ihn auf einem anderen Gerät oder in einem anderen Browser wieder ein.</p>
      <label>
        Dein Spielstand-Code
        <textarea readOnly rows={3} value={code} onFocus={(e) => e.currentTarget.select()} />
      </label>
      <button type="button" class="btn" onClick={copy}>
        Code kopieren
      </button>
      <label>
        Code einfügen
        <textarea rows={3} value={input} onInput={(e) => setInput(e.currentTarget.value)} />
      </label>
      <button type="button" class="btn" onClick={load} disabled={!input.trim()}>
        Spielstand laden
      </button>
      <p role="status" aria-live="polite">{status}</p>
      <p class="hint">Achtung: Laden ersetzt den Fortschritt in diesem Browser.</p>
    </details>
  );
}

function ModuleScreen({ module, progress }: { module: Module; progress: Progress }) {
  return (
    <main class="page">
      <a href="#/" class="back">
        ← Übersicht
      </a>
      <h1 tabIndex={-1}>{module.title}</h1>
      <p class="lead">{module.summary}</p>
      <ul class="units">
        {unitsOf(module).map((u) => {
          const open = isUnlocked(progress, module, u.id);
          const stars = progress.units[u.id]?.stars ?? 0;
          const body = (
            <>
              <span class="unit-kind">{u.kind === 'case' ? 'Praxisfall' : 'Lektion'}</span>
              <span class="unit-title">{u.title}</span>
              <span class="unit-meta">
                {open ? (
                  <>
                    <Stars n={stars} /> <span>{u.tasks.length} Aufgaben</span>
                  </>
                ) : (
                  <span>🔒 {u.kind === 'case' ? 'Nach allen Lektionen' : 'Nach der vorigen Lektion'}</span>
                )}
              </span>
            </>
          );
          return (
            <li key={u.id}>
              {open ? (
                <a href={`#/einheit/${u.id}`} class={`card unit ${u.kind}`}>
                  {body}
                </a>
              ) : (
                <div class={`card unit locked ${u.kind}`} aria-disabled="true">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function Glossary() {
  const [query, setQuery] = useState('');
  const hits = searchGlossary(glossary, query);
  const title = (id: string) => modules.find((m) => m.id === id)?.title;
  return (
    <main class="page">
      <a href="#/" class="back">
        ← Übersicht
      </a>
      <h1 tabIndex={-1}>Begriffe</h1>
      <label class="search">
        <span class="sr-only">Begriffe durchsuchen</span>
        <input type="search" placeholder="Suchen, z. B. Capability" value={query} onInput={(e) => setQuery(e.currentTarget.value)} />
      </label>
      <p class="small" aria-live="polite">
        {hits.length} {hits.length === 1 ? 'Begriff' : 'Begriffe'}
      </p>
      <dl class="glossary">
        {hits.map((e) => (
          <div key={e.term} class="card">
            <dt>{e.term}</dt>
            <dd>
              {e.definition}{' '}
              <a href={`#/modul/${e.module}`} class="small">
                → {title(e.module)}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </main>
  );
}

type Phase = 'briefing' | 'answering' | 'feedback' | 'done';

function Player({ module, unit, onFinish }: { module: Module; unit: Unit; onFinish: (id: string, r: SessionResult) => void }) {
  const [session, setSession] = useState<Session>(() => startSession(unit));
  const [phase, setPhase] = useState<Phase>(unit.briefing ? 'briefing' : 'answering');
  const [answer, setAnswer] = useState<Answer | null>(() => initialAnswer(unit.tasks[0]));
  const [correct, setCorrect] = useState(false);
  const [shown, setShown] = useState(session); // Sitzung zum Zeitpunkt der angezeigten Aufgabe
  const nextRef = useRef<HTMLButtonElement>(null);

  const task = currentTask(shown)!;
  const totalSteps = unit.tasks.length + shown.queue.filter((q) => q.retry).length;
  const answered = totalSteps - shown.queue.length;

  useEffect(() => {
    if (phase === 'feedback') nextRef.current?.focus();
    else document.querySelector<HTMLElement>('h1')?.focus();
  }, [phase, shown]);

  const check = () => {
    const r = submit(session, answer!);
    setSession(r.session);
    setCorrect(r.correct);
    setPhase('feedback');
  };

  const next = () => {
    if (isFinished(session)) {
      onFinish(unit.id, sessionResult(session));
      setPhase('done');
      return;
    }
    setShown(session);
    setAnswer(initialAnswer(currentTask(session)!));
    setPhase('answering');
    scrollTo(0, 0);
  };

  if (phase === 'done') {
    const r = sessionResult(session);
    return (
      <main class="page result">
        <h1 tabIndex={-1}>{r.stars > 0 ? 'Geschafft!' : 'Noch nicht bestanden'}</h1>
        <Stars n={r.stars} />
        <p class="lead">
          {r.correctFirstTry} von {r.total} Aufgaben beim ersten Versuch richtig · <strong>+{r.xp} XP</strong>
        </p>
        {r.stars === 0 && <p>Für einen Stern brauchst du mindestens die Hälfte beim ersten Versuch. Probier's gleich noch mal!</p>}
        <div class="actions">
          <a class="btn primary" href={`#/modul/${module.id}`}>
            Weiter
          </a>
          <button class="btn" type="button" onClick={() => location.reload()}>
            Nochmal spielen
          </button>
        </div>
      </main>
    );
  }

  if (phase === 'briefing') {
    return (
      <main class="page">
        <a href={`#/modul/${module.id}`} class="back">
          ← {module.title}
        </a>
        <p class="unit-kind">Praxisfall · Westlicht Versicherung AG</p>
        <h1 tabIndex={-1}>{unit.title}</h1>
        <div class="card briefing">
          <p>{unit.briefing}</p>
        </div>
        <div class="actions">
          <button class="btn primary" type="button" onClick={() => setPhase('answering')}>
            Fall starten
          </button>
        </div>
      </main>
    );
  }

  return (
    <main class="page player">
      <div class="player-top">
        <a href={`#/modul/${module.id}`} class="back" aria-label={`Abbrechen, zurück zu ${module.title}`}>
          ✕
        </a>
        <progress max={totalSteps} value={answered} aria-label={`Aufgabe ${answered + 1} von ${totalSteps}`} />
      </div>
      {isRetry(shown) && <p class="retry">↻ Wiederholung</p>}
      {unit.briefing && (
        <details class="briefing-mini">
          <summary>Ausgangslage</summary>
          <p>{unit.briefing}</p>
        </details>
      )}
      <h1 tabIndex={-1} class="prompt">
        {task.prompt}
      </h1>
      <TaskView key={`${task.id}-${shown.queue.length}`} task={task} answer={answer} onChange={setAnswer} revealed={phase === 'feedback'} />

      <div class={`dock ${phase === 'feedback' ? (correct ? 'good' : 'wrong') : ''}`}>
        <div aria-live="polite">
          {phase === 'feedback' && (
            <div class="feedback">
              <p class="verdict">{correct ? '✓ Richtig!' : '✗ Leider falsch'}</p>
              <p>{task.explanation}</p>
              {!correct && !isRetry(shown) && <p class="small">Diese Aufgabe kommt am Ende noch einmal.</p>}
            </div>
          )}
        </div>
        {phase === 'feedback' ? (
          <button ref={nextRef} class="btn primary block" type="button" onClick={next}>
            {isFinished(session) ? 'Auswertung' : 'Weiter'}
          </button>
        ) : (
          <button class="btn primary block" type="button" disabled={!isComplete(task, answer)} onClick={check}>
            Prüfen
          </button>
        )}
      </div>
    </main>
  );
}
