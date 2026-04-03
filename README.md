# poemcloud（诗云）

**诗词同音字压缩算法** — 用数字编码存储诗词，同音字可自由替换。

## 核心原理

```
一首诗 → 转拼音 → 变成一个大数字
例如："白日依山尽" → 139xxx... → 可还原所有同拼音诗句
```

**关键类：** `poemConvertion.js`
- `transfer(num)` — 数字 → 诗句
- `revert(poem)` — 诗句 → 数字

## 项目结构

```
poemcloud/
├── script/           # Node.js 核心算法（旧版本参考）
│   ├── poemConvertion.js   # 诗词转换核心类
│   ├── app.js              # 应用入口
│   └── data/
│       ├── word.json       # 27MB 字库
│       └── word-data.json  # 2.7MB 拼音-汉字映射
├── front/             # Svelte 前端（旧版本参考）
└── front-wasm/       # WASM 加速版本（当前活跃开发）
    └── src/
        ├── wasm/           # Rust WASM 模块（需编译）
        └── pages/
            └── indexView.vue  # 主界面
```

## 部署记录

| 日期 | 操作 |
|------|------|
| 2026-04-03 | 克隆到 develop 分支，基于 front（旧版本参考）部署到 nginx /poemcloud 路由 |

## 技术栈

- Svelte + Vite + TypeScript
- BigNumber.js（大数计算）
- Rust WASM（front-wasm，待构建）
- Node.js 算法（script/）

## 使用说明

访问：`https://claw.foo.run/poemcloud`

输入编号可还原对应诗词，支持同音字替换调整。
