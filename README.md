# 期末冲刺 · 学习看板（Study Board）

一个单页的期末复习工具：番茄钟专注计时、三列任务看板、今日与近 7 天专注统计、考试倒计时。
数据全部存在浏览器 localStorage，不需要登录和数据库。

## 功能

- **番茄钟**：25 分钟专注 / 5 分钟休息，环形进度，结束提示音；每完成一个专注计 25 分钟。
- **任务看板**：待开始 / 进行中 / 已完成三列，支持科目、优先级（高/中/低）、移动状态、删除、清空已完成。
- **统计**：今日专注分钟、任务完成率进度条、近 7 天柱状图。
- **考试倒计时**：选择考试日期后显示剩余天数。
- **空值校验**：不填内容直接添加会提示，不会产生空任务。

## 技术栈

- Next.js 15（App Router）+ React 19
- Tailwind CSS 3
- 部署：Vercel

## 本地运行

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 生产构建
```

## 目录

```
app/
  layout.js        页面框架与元信息
  page.js          主页面：统计、倒计时、组合各模块
  globals.css      Tailwind 与卡片/按钮样式
components/
  Pomodoro.jsx     番茄钟
  TaskBoard.jsx    任务看板
  useLocalState.js localStorage 持久化 Hook
```

## 说明

- 首次打开带 3 条示例任务，方便直接看到三种状态；可随时删除。
- 清除浏览器数据会同时清空任务与专注记录。
