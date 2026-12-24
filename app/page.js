'use client';

import { useCallback, useMemo, useState } from 'react';
import Pomodoro from '../components/Pomodoro';
import TaskBoard from '../components/TaskBoard';
import useLocalState from '../components/useLocalState';

function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function daysBetween(from, to) {
  const a = new Date(`${from}T00:00:00`);
  const b = new Date(`${to}T00:00:00`);
  return Math.round((b - a) / 86400000);
}

const SEED_TASKS = [
  { id: 'seed-1', title: '第 6 章 设计模式：单例与工厂', subject: '软件工程', priority: '高', status: 'doing', createdAt: 1 },
  { id: 'seed-2', title: '英语四级听力真题一套', subject: '英语', priority: '中', status: 'todo', createdAt: 2 },
  { id: 'seed-3', title: '整理数据库范式笔记', subject: '数据库', priority: '低', status: 'done', createdAt: 3 }
];

export default function Home() {
  const [tasks, setTasks] = useLocalState('sb_tasks', SEED_TASKS);
  const [sessions, setSessions] = useLocalState('sb_sessions', {});
  const [examDate, setExamDate] = useLocalState('sb_exam', '');

  const today = todayKey();
  const todayMinutes = sessions[today] || 0;

  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const rate = total ? Math.round((done / total) * 100) : 0;

  const week = useMemo(() => {
    const list = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = todayKey(d);
      list.push({
        key,
        label: ['日', '一', '二', '三', '四', '五', '六'][d.getDay()],
        minutes: sessions[key] || 0
      });
    }
    return list;
  }, [sessions]);

  const weekMax = Math.max(60, ...week.map((w) => w.minutes));

  const left = examDate ? daysBetween(today, examDate) : null;

  const onFocusDone = useCallback(
    (minutes) => {
      setSessions((prev) => ({ ...prev, [todayKey()]: (prev[todayKey()] || 0) + minutes }));
    },
    [setSessions]
  );

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-brand/80">Study Board</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            期末冲刺 · 学习看板
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            把复习拆成任务，用番茄钟守住专注。数据只保存在你自己的浏览器里，不需要登录。
          </p>
        </div>

        <div className="card flex items-center gap-4 px-4 py-3">
          <div>
            <p className="label">距离考试</p>
            {left === null ? (
              <p className="mt-1 text-sm text-slate-400">设置考试日期</p>
            ) : left >= 0 ? (
              <p className="mt-1 text-2xl font-semibold text-white">
                {left}
                <span className="ml-1 text-xs font-normal text-slate-500">天</span>
              </p>
            ) : (
              <p className="mt-1 text-sm text-mint">考试已结束，稳住心态</p>
            )}
          </div>
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="field !w-auto !py-2 text-xs"
          />
        </div>
      </header>

      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="card p-4">
          <p className="label">今日专注</p>
          <p className="mt-2 text-2xl font-semibold text-white">
            {todayMinutes}
            <span className="ml-1 text-xs font-normal text-slate-500">分钟</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {todayMinutes >= 100 ? '今天很扎实，注意休息' : '每完成一个番茄计 25 分钟'}
          </p>
        </div>

        <div className="card p-4">
          <p className="label">任务完成率</p>
          <p className="mt-2 text-2xl font-semibold text-white">
            {rate}
            <span className="ml-1 text-sm font-normal text-slate-500">%</span>
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${rate}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            已完成 {done} / {total} 项
          </p>
        </div>

        <div className="card p-4">
          <p className="label">近 7 天专注</p>
          <div className="mt-3 flex h-14 items-end gap-1.5">
            {week.map((w) => (
              <div key={w.key} className="flex flex-1 flex-col items-center gap-1">
                <div
                  title={`${w.key} ${w.minutes} 分钟`}
                  className={`w-full rounded-t-sm ${w.minutes ? 'bg-brand/80' : 'bg-white/10'}`}
                  style={{ height: `${Math.max(4, (w.minutes / weekMax) * 52)}px` }}
                />
                <span className="text-[10px] text-slate-600">{w.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
        <Pomodoro onFocusDone={onFocusDone} todayMinutes={todayMinutes} />
        <TaskBoard tasks={tasks} setTasks={setTasks} />
      </div>

      <footer className="mt-10 flex flex-col items-center gap-1 text-center text-xs text-slate-600">
        <p>Study Board · Next.js + Tailwind CSS 构建，部署于 Vercel</p>
        <p>所有数据保存在本地浏览器，清除浏览器数据会一并清空</p>
      </footer>
    </main>
  );
}
