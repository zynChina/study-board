'use client';

import { useEffect, useState } from 'react';

export default function useLocalState(key, initial) {
  const [value, setValue] = useState(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw));
    } catch (e) {
      // 本地数据损坏时回退到默认值
    }
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // 隐私模式下写入失败时静默忽略
    }
  }, [key, value, ready]);

  return [value, setValue, ready];
}
