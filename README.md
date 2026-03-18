# Inkflow

AI 驱动的无限画布设计工具，对标 Lovart。

## 技术栈

- **前端**: Next.js 15 + React 19 + TypeScript
- **画布**: tldraw
- **样式**: Tailwind CSS 4
- **状态管理**: Zustand

## 开发

```bash
pnpm dev
```

打开 http://localhost:3000

## 架构

```
src/
├── app/                    # Next.js App Router
├── components/
│   ├── canvas/             # 画布组件
│   └── ui/                 # UI 组件
├── lib/
│   └── orchestrator.ts     # AI 调度层
├── stores/
│   └── canvas.ts           # 画布状态
└── types/                  # TypeScript 类型
```

## 功能规划

- [x] 基础画布
- [ ] AI 对话面板
- [ ] 图像生成 (ComfyUI 集成)
- [ ] 文案生成
- [ ] 视觉参考检索
- [ ] 品牌一致性管理
