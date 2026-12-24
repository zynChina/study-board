import './globals.css';

export const metadata = {
  title: '期末冲刺 · 学习看板',
  description: '番茄钟、任务看板与专注统计，一个页面管住期末复习。'
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="bg-ink text-slate-200 antialiased">
        <div className="bg-aurora" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
