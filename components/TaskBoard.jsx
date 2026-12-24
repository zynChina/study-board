'use client';

import { useMemo, useState } from 'react';

const COLUMNS = [
  { key: 'todo', name: '待开始', dot: 'bg-slate-400' },
  { key: 'doing', name: '进行中', dot: 'bg-amber' },
  { key: 'done', name: '已完成', dot: 'bg-mint' }
];

const PRIORITY = {
  高: 'border-rose-400/40 bg-rose-400/10 text-rose-300',
  中: 'border-amber/40 bg-amber/10 text-amber',
  低: 'border-brand/40 bg-brand/10 text-brand'
};

export default function TaskBoard({ tasks, setTasks }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('软件工程');
  const [priority, setPriority] = useState('中');
  const [err, setErr] = useState('');

  const grouped = useMemo(() => {
    const map = { todo: [], doing: [], done: [] };
    tasks.forEach((t) => map[t.status]?.push(t));
    return map;
  }, [tasks]);

  function addTask(e) {
    e.preventDefault();
    const name = title.trim();
    if (!name) {
      setErr('先写下要复习的内容，例如“第 6 章 设计模式”。');
      return;
    }
    setErr('');
    setTasks([
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        title: name,
        subject: subject.trim() || '其他',
        priority,
        status: 'todo',
        createdAt: Date.now()
      },
      ...tasks
    ]);
    setTitle('');
  }

  function move(id, status) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function remove(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks(tasks.filter((t) => t.status !== 'done'));
  }

  return (
    <section className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="label">复习任务</p>
          <h2 className="mt-1 text-lg font-semibold text-white">任务看板</h2>
        </div>
        <button onClick={clearDone} className="text-xs text-slate-500 transition hover:text-rose-300">
          清空已完成
        </button>
      </div>

      <form onSubmit={addTask} className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]">
        <input
          className="field"
          placeholder="要复习什么？如：第 5 章 类图与用例图"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (err) setErr('');
          }}
        />
        <input
          className="field sm:w-32"
          placeholder="科目"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <select className="field sm:w-24" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="高">高优先</option>
          <option value="中">中优先</option>
          <option value="低">低优先</option>
        </select>
        <button type="submit" className="btn-primary">
          添加
        </button>
      </form>
      {err && <p className="mt-2 text-xs text-rose-300">{err}</p>}

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {COLUMNS.map((col) => (
          <div key={col.key} className="rounded-xl border border-line/70 bg-ink/40 p-3">
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
                {col.name}
              </div>
              <span className="text-xs text-slate-600">{grouped[col.key].length}</span>
            </div>

            <div className="space-y-2">
              {grouped[col.key].length === 0 && (
                <p className="rounded-lg border border-dashed border-line/60 px-3 py-6 text-center text-xs text-slate-600">
                  暂无任务
                </p>
              )}

              {grouped[col.key].map((t) => (
                <article
                  key={t.id}
                  className="group rounded-lg border border-line/70 bg-panel/80 px-3 py-2.5 transition hover:border-brand/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={`text-sm leading-snug ${
                        t.status === 'done' ? 'text-slate-500 line-through' : 'text-slate-100'
                      }`}
                    >
                      {t.title}
                    </p>
                    <button
                      onClick={() => remove(t.id)}
                      className="shrink-0 text-xs text-slate-700 transition hover:text-rose-300"
                      aria-label="删除任务"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="chip !px-2 !py-0.5 !text-[11px]">{t.subject}</span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] ${PRIORITY[t.priority] || PRIORITY['中']}`}
                    >
                      {t.priority}
                    </span>
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    {COLUMNS.filter((c) => c.key !== t.status).map((c) => (
                      <button
                        key={c.key}
                        onClick={() => move(t.id, c.key)}
                        className="rounded-md border border-line/70 px-2 py-1 text-[11px] text-slate-400 transition hover:border-brand/50 hover:text-brand"
                      >
                        移到{c.name}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
