# AIT 实战用法合集

收集 AIT 的高效用法，整理成可直接阅读学习的单页 HTML，已发布到 GitHub Pages：
https://blog.linjunhalida.com/ait-usages/

## 内容

共 24 个用法：

- 01–04：用户日常实测的用法（计划任务自关、分支、双 Agent 互审、定时续跑）
- 05–24：AI 根据 AIT 已有能力补充的 20 个用法（2 个简单入门款：独立 worktree、只读调研；18 个复杂组合用法：自动迭代闭环、三角色流水线、多模型并行竞标、夜间维护批处理、CI 自动修复、生产只读诊断、项目长期管家、依赖升级批处理、前端端到端验收、调研+事实核查、发布前门禁、成本守门、分级监控值班、知识蒸馏、跨主机流水线、手机值班、任务依赖编排、发布后观察期守护）

## 修改方式

用法数据在 `usages.json`，页面模板在 `build.mjs`。改完后重新生成：

```bash
node build.mjs
```

生成的 `index.html` 无外部依赖，可直接用浏览器打开或分享。

## 发布

```bash
git add -A
git commit -m "docs: update usages"
git push
```

推送到 `main` 后 GitHub Pages 会自动重新发布。
