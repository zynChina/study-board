'use client';

import { useEffect, useRef, useState } from 'react';

const FOCUS = 25 * 60;
const BREAK = 5 * 60;
const R = 86;
const C = 2 * Math.PI * R;

function fmt(sec) {
  const m = Math.floor(Math.max(sec, 0) / 60);
  const s = Math.max(sec, 0) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function Pomodoro({ onFocusDone, todayMinutes }) {
  const [mode, setMode] = useState('focus');
  const [left, setLeft] = useState(FOCUS);
  const [running, setRunning] = useState(false);
  const [rounds, setRounds] = useState(0);
  const doneRef = useRef(false);

  const total = mode === 'focus' ? FOCUS : BREAK;
  const progress = 1 - left / total;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft((v) => v - 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (left > 0 || doneRef.current) return;
    doneRef.current = true;
    setRunning(false);

    if (mode === 'focus') {
      onFocusDone(25);
      setRounds((r) => r + 1);
      setMode('break');
      setLeft(BREAK);
    } else {
      setMode('focus');
      setLeft(FOCUS);
    }

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      // 浏览器不支持音频时忽略提示音
    }

    setTimeout(() => {
      doneRef.current = false;
    }, 300);
  }, [left, mode, onFocusDone]);

  function switchMode(next) {
    setRunning(false);
    setMode(next);
    setLeft(next === 'focus' ? FOCUS : BREAK);
  }

  function reset() {
    setRunning(false);
    setLeft(mode === 'focus' ? FOCUS : BREAK);
  }

  return (
    <section className="card p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="label">专注计时</p>
          <h2 className="mt-1 text-lg font-semibold text-white">番茄钟</h2>
        </div>
        <div className="flex rounded-full border border-line bg-ink/60 p-1 text-xs">
          <button
            onClick={() => switchMode('focus')}
            className={`rounded-full px-3 py-1.5 transition ${
              mode === 'focus' ? 'bg-brand text-ink' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            专注 25
          </button>
          <button
            onClick={() => switchMode('break')}
            className={`rounded-full px-3 py-1.5 transition ${
              mode === 'break' ? 'bg-mint text-ink' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            休息 5
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center">
        <div className="relative h-52 w-52">
          <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
            <circle cx="100" cy="100" r={R} fill="none" stroke="#232a38" strokeWidth="10" />
            <circle
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke={mode === 'focus' ? '#6ea8fe' : '#4ade80'}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - progress)}
              style={{ transition: 'stroke-dashoffset 0.6s linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-4xl font-semibold tracking-tight text-white">{fmt(left)}</span>
            <span className="mt-1 text-xs text-slate-500">
              {mode === 'focus' ? '专注中' : '休息一下'}
            </span>
          </div>
        </div>

        <div className="mt-6 flex w-full gap-2">
          <button onClick={() => setRunning((v) => !v)} className="btn-primary flex-1">
            {running ? '暂停' : '开始专注'}
          </button>
          <button onClick={reset} className="btn-ghost">
            重置
          </button>
        </div>

        <div className="mt-5 grid w-full grid-cols-2 gap-3">
          <div className="rounded-xl border border-line bg-ink/50 px-3 py-2.5">
            <p className="label">今日专注</p>
            <p className="mt-1 text-xl font-semibold text-white">
              {todayMinutes}
              <span className="ml-1 text-xs font-normal text-slate-500">分钟</span>
            </p>
          </div>
          <div className="rounded-xl border border-line bg-ink/50 px-3 py-2.5">
            <p className="label">本次番茄</p>
            <p className="mt-1 text-xl font-semibold text-white">
              {rounds}
              <span className="ml-1 text-xs font-normal text-slate-500">个</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
