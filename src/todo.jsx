import { useState, useRef } from "react";

const TAGS = ["work", "personal", "urgent", "idea"];
const TAG_LABELS = { work: "Work", personal: "Personal", urgent: "Urgent", idea: "Idea" };

const SAMPLE = [
  { id: 1, text: "Design new landing page layout", tag: "work", done: false },
  { id: 2, text: "Read Atomic Habits chapter 5", tag: "personal", done: true },
  { id: 3, text: "Fix critical login bug before 5pm", tag: "urgent", done: false },
  { id: 4, text: "Build a note-taking CLI tool", tag: "idea", done: false },
];

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 3v10M3 8h10" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M2 2l9 9M11 2l-9 9" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Syne', sans-serif;
    background: #f4f3ef;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    padding: 2.5rem 1rem;
  }

  .container {
    max-width: 600px;
    margin: 0 auto;
  }

  .header { margin-bottom: 2rem; }

  .header h1 {
    font-size: 2.8rem;
    font-weight: 800;
    color: #1a1a1a;
    line-height: 1;
    letter-spacing: -2px;
  }

  .header h1 span { color: #7F77DD; }

  .date-label {
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: #999;
    margin-top: 6px;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-bottom: 1.5rem;
  }

  .stat {
    background: #fff;
    border: 0.5px solid rgba(0,0,0,0.1);
    border-radius: 12px;
    padding: 14px 16px;
  }

  .stat-num {
    font-size: 1.8rem;
    font-weight: 800;
    color: #1a1a1a;
    line-height: 1;
  }

  .stat-num.purple { color: #7F77DD; }
  .stat-num.green  { color: #1D9E75; }

  .stat-label {
    font-size: 11px;
    color: #999;
    margin-top: 2px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .progress-bar {
    height: 3px;
    background: #e5e4e0;
    border-radius: 2px;
    margin-bottom: 1.5rem;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #7F77DD, #1D9E75);
    border-radius: 2px;
    transition: width 0.4s ease;
  }

  .input-area {
    background: #fff;
    border: 0.5px solid rgba(0,0,0,0.1);
    border-radius: 12px;
    padding: 12px 14px;
    display: flex;
    gap: 8px;
    align-items: center;
    margin-bottom: 1.5rem;
  }

  .input-area input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 500;
    color: #1a1a1a;
  }

  .input-area input::placeholder { color: #bbb; }

  .tag-select {
    background: #f4f3ef;
    border: 0.5px solid rgba(0,0,0,0.1);
    border-radius: 6px;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: #666;
    padding: 5px 8px;
    cursor: pointer;
    outline: none;
  }

  .add-btn {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: #7F77DD;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: transform 0.1s, background 0.15s;
  }

  .add-btn:hover  { background: #534AB7; transform: scale(1.05); }
  .add-btn:active { transform: scale(0.95); }

  .filter-row {
    display: flex;
    gap: 6px;
    margin-bottom: 1rem;
    flex-wrap: wrap;
  }

  .filter-btn {
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 20px;
    border: 0.5px solid rgba(0,0,0,0.1);
    background: #fff;
    color: #666;
    cursor: pointer;
    transition: all 0.15s;
    letter-spacing: 0.3px;
  }

  .filter-btn.active  { background: #7F77DD; color: #fff; border-color: #7F77DD; }
  .filter-btn:hover:not(.active) { background: #f4f3ef; }

  .todo-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .todo-item {
    background: #fff;
    border: 0.5px solid rgba(0,0,0,0.1);
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    transition: opacity 0.2s;
    position: relative;
    overflow: hidden;
  }

  .todo-item::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    border-radius: 3px 0 0 3px;
  }

  .todo-item.tag-work::before     { background: #7F77DD; }
  .todo-item.tag-personal::before { background: #1D9E75; }
  .todo-item.tag-urgent::before   { background: #E24B4A; }
  .todo-item.tag-idea::before     { background: #EF9F27; }

  .todo-item.done { opacity: 0.55; }
  .todo-item.done .todo-text {
    text-decoration: line-through;
    color: #aaa;
  }

  .check-btn {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 2px solid #ccc;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
  }

  .check-btn.checked            { background: #1D9E75; border-color: #1D9E75; }
  .check-btn:hover:not(.checked){ border-color: #7F77DD; }

  .todo-text {
    flex: 1;
    font-size: 14px;
    font-weight: 500;
    color: #1a1a1a;
    line-height: 1.4;
  }

  .todo-tag {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    font-weight: 500;
    padding: 3px 8px;
    border-radius: 4px;
    letter-spacing: 0.5px;
    flex-shrink: 0;
    text-transform: uppercase;
  }

  .tag-work-badge     { background: #EEEDFE; color: #3C3489; }
  .tag-personal-badge { background: #E1F5EE; color: #085041; }
  .tag-urgent-badge   { background: #FCEBEB; color: #791F1F; }
  .tag-idea-badge     { background: #FAEEDA; color: #633806; }

  .del-btn {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: none;
    background: transparent;
    color: #bbb;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.15s, background 0.15s, color 0.15s;
  }

  .todo-item:hover .del-btn { opacity: 1; }
  .del-btn:hover { background: #fee2e2; color: #dc2626; }

  .empty {
    text-align: center;
    padding: 3rem 1rem;
    color: #bbb;
    font-size: 14px;
  }

  .clear-btn {
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    color: #bbb;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px 0;
    margin-top: 0.5rem;
    display: block;
    margin-left: auto;
    letter-spacing: 0.3px;
  }

  .clear-btn:hover { color: #666; }
`;

export default function TodoApp() {
  const [todos, setTodos] = useState(SAMPLE);
  const [input, setInput] = useState("");
  const [tag, setTag] = useState("work");
  const [filter, setFilter] = useState("all");
  const inputRef = useRef();
  const nextId = useRef(100);

  const add = () => {
    const t = input.trim();
    if (!t) return;
    setTodos((p) => [{ id: nextId.current++, text: t, tag, done: false }, ...p]);
    setInput("");
    inputRef.current?.focus();
  };

  const toggle = (id) => setTodos((p) => p.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const del    = (id) => setTodos((p) => p.filter((t) => t.id !== id));
  const clearDone = () => setTodos((p) => p.filter((t) => !t.done));

  const filtered = todos.filter((t) => {
    if (filter === "all")    return true;
    if (filter === "active") return !t.done;
    if (filter === "done")   return t.done;
    return t.tag === filter;
  });

  const total  = todos.length;
  const done   = todos.filter((t) => t.done).length;
  const active = total - done;
  const pct    = total ? Math.round((done / total) * 100) : 0;

  const dateStr = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric",
  });

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="container">

          {/* Header */}
          <div className="header">
            <h1>my <span>tasks</span></h1>
            <div className="date-label">{dateStr}</div>
          </div>

          {/* Stats */}
          <div className="stats-row">
            <div className="stat">
              <div className="stat-num">{total}</div>
              <div className="stat-label">Total</div>
            </div>
            <div className="stat">
              <div className="stat-num purple">{active}</div>
              <div className="stat-label">Active</div>
            </div>
            <div className="stat">
              <div className="stat-num green">{done}</div>
              <div className="stat-label">Done</div>
            </div>
          </div>

          {/* Progress */}
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>

          {/* Input */}
          <div className="input-area">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              placeholder="Add a new task…"
            />
            <select
              className="tag-select"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
            >
              {TAGS.map((t) => (
                <option key={t} value={t}>{TAG_LABELS[t]}</option>
              ))}
            </select>
            <button className="add-btn" onClick={add} aria-label="Add task">
              <PlusIcon />
            </button>
          </div>

          {/* Filters */}
          <div className="filter-row">
            {["all", "active", "done", "work", "personal", "urgent", "idea"].map((f) => (
              <button
                key={f}
                className={`filter-btn${filter === f ? " active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f === "all" ? "All" : f === "active" ? "Active" : f === "done" ? "Done" : TAG_LABELS[f]}
              </button>
            ))}
          </div>

          {/* Todo List */}
          <div className="todo-list">
            {filtered.length === 0 ? (
              <div className="empty">Nothing here yet</div>
            ) : (
              filtered.map((t) => (
                <div
                  key={t.id}
                  className={`todo-item tag-${t.tag}${t.done ? " done" : ""}`}
                >
                  <button
                    className={`check-btn${t.done ? " checked" : ""}`}
                    onClick={() => toggle(t.id)}
                    aria-label={t.done ? "Mark incomplete" : "Mark complete"}
                  >
                    {t.done && <CheckIcon />}
                  </button>
                  <span className="todo-text">{t.text}</span>
                  <span className={`todo-tag tag-${t.tag}-badge`}>{TAG_LABELS[t.tag]}</span>
                  <button className="del-btn" onClick={() => del(t.id)} aria-label="Delete task">
                    <XIcon />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Clear done */}
          {done > 0 && (
            <button className="clear-btn" onClick={clearDone}>
              Clear completed ({done})
            </button>
          )}

        </div>
      </div>
    </>
  );
}